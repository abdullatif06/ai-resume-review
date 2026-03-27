import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.6";
import { GoogleGenerativeAI } from "npm:@google/generative-ai@latest";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  // Handle CORS Preflight
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { prompt, resumeId, userId, jobTitle, companyName, jobDescription } = await req.json();
    
    // Priority: GEMINI_API_KEY (from user guide) -> GOOGLE_API_KEY -> VITE_GEMINI_API_KEY
    const apiKey = Deno.env.get("GEMINI_API_KEY") || 
                   Deno.env.get("GOOGLE_API_KEY") || 
                   Deno.env.get("GOOGLE_AI_KEY") || 
                   Deno.env.get("VITE_GEMINI_API_KEY");

    if (!apiKey) {
      console.error("🔥 ERROR: Missing GEMINI_API_KEY secret in Supabase!");
      throw new Error("Missing GEMINI_API_KEY in Supabase Secrets. Please run 'supabase secrets set GEMINI_API_KEY=...'");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Truncate resume text to ~20k characters to avoid token limits
    const truncatedPrompt = prompt.length > 20000 ? prompt.substring(0, 20000) + "... [truncated]" : prompt;

    // ✅ 2026 PREVIEW: Using Gemini 3 Flash Preview as per guide
    const model = genAI.getGenerativeModel({ 
      model: Deno.env.get("GEMINI_MODEL_NAME") || "gemini-3-flash-preview" 
    });

    console.log(`🤖 Processing analysis using Gemini 3 Preview model`);

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: truncatedPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json", 
        temperature: 0.7,
      }
    });

    const response = await result.response;
    
    // Safety check: handle blocked content
    if (response.promptFeedback?.blockReason) {
      throw new Error(`Content blocked by AI safety filters: ${response.promptFeedback.blockReason}`);
    }

    const text = response.text();
    console.log("📄 AI RAW RESPONSE:", text);

    // Safety check for JSON - strip markdown if present
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("❌ NO JSON FOUND. RAW TEXT:", text);
      throw new Error("Could not find valid JSON in AI response.");
    }
    const analysisObj = JSON.parse(jsonMatch[0]);

    // DB Clients (use Service Role Key)
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);

    // Normalize and sanitize data for DB
    const sanitizedScore = typeof analysisObj.score === 'string' 
      ? parseInt(analysisObj.score.replace(/[^0-9]/g, '')) 
      : (analysisObj.score || 85);

    const { data: dbData, error: dbError } = await supabaseAdmin
      .from("analyses")
      .insert({
        user_id: userId,
        resume_id: resumeId,
        job_title: jobTitle || analysisObj.extracted_job_title || "Unknown Role",
        company_name: companyName || analysisObj.extracted_company || "Unknown Company",
        job_description: jobDescription,
        score: sanitizedScore,
        missing_keywords: Array.isArray(analysisObj.missing_keywords) ? analysisObj.missing_keywords : [],
        gap_summary: analysisObj.gap_summary || "No summary available",
        rewritten_bullets: Array.isArray(analysisObj.rewritten_bullets) ? analysisObj.rewritten_bullets : [],
      })
      .select("id")
      .single();

    if (dbError) throw new Error(`DB Insert Error: ${dbError.message}`);

    return new Response(JSON.stringify({ analysisId: dbData.id, ...analysisObj }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error("🔥 EDGE FUNCTION ERROR:", error);
    return new Response(JSON.stringify({ 
      error: error.message,
      details: "Check Supabase function logs for more info"
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
