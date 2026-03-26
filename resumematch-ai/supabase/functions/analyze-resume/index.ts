import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.6";
import { GoogleGenerativeAI } from "npm:@google/generative-ai@latest";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { prompt, resumeId, userId, jobTitle, companyName, jobDescription } = await req.json();
    
    // Using GOOGLE_API_KEY as the primary key name now
    const apiKey = Deno.env.get("GOOGLE_API_KEY") || Deno.env.get("GEMINI_API_KEY");

    if (!apiKey) {
      throw new Error("Missing GOOGLE_API_KEY in Supabase Secrets.");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    // ✅ 2026 STANDARD: Using Gemini 3 Flash Preview
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-flash-preview" 
    });

    console.log(`🤖 Processing analysis for user: ${userId} using Gemini 3`);

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json", 
        temperature: 0.7,
      }
    });

    const response = await result.response;
    let text = response.text();
    
    // Safety check for JSON
    const analysisObj = JSON.parse(text);

    // Save result to Database
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);

    const { data: dbData, error: dbError } = await supabaseAdmin
      .from("analyses")
      .insert({
        user_id: userId,
        resume_id: resumeId,
        job_title: jobTitle,
        company_name: companyName,
        job_description: jobDescription,
        score: analysisObj.score || 0,
        missing_keywords: analysisObj.missing_keywords || [],
        gap_summary: analysisObj.gap_summary || "",
        rewritten_bullets: analysisObj.rewritten_bullets || [],
      })
      .select("id")
      .single();

    if (dbError) throw new Error(`DB Insert Error: ${dbError.message}`);

    return new Response(JSON.stringify({ analysisId: dbData.id, ...analysisObj }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    console.error("🔥 EDGE FUNCTION ERROR:", error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
