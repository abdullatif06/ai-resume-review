import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.6";
import { GoogleGenerativeAI } from "npm:@google/generative-ai@latest";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const { profileText, profileUrl, userId, goal, simulationMode } = await req.json();
    
    const apiKey = Deno.env.get("GEMINI_API_KEY") || 
                   Deno.env.get("GOOGLE_API_KEY") || 
                   Deno.env.get("VITE_GEMINI_API_KEY");

    if (!apiKey) {
      throw new Error("Missing GEMINI_API_KEY in Supabase Secrets.");
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const modelConfiguration = { 
      model: Deno.env.get("GEMINI_MODEL_NAME") || "gemini-1.5-flash" 
    };
    const model = genAI.getGenerativeModel(modelConfiguration);

    const prompt = `
      Perform an Advanced Strategic LinkedIn Audit for the goal: "${goal || 'job_hunting'}".
      ${profileUrl ? `TARGET PROFILE URL: ${profileUrl}` : ''}
      ${profileText ? `PROFILE CONTENT: ${profileText}` : 'Note: Only a URL/Goal was provided. Use your expert knowledge of professional branding for this specific goal.'}

      Provide a comprehensive analysis across these 5 Core Categories:
      1. IDENTITY & FIRST IMPRESSION: Headline SEO, Photo/Banner Strategy, Custom Slug, Contact Info.
      2. CONTENT & NARRATIVE: "About" Storytelling, Experience Quantifier (Metrics), Skills Density, Education.
      3. SEARCH & ALGORITHM (SEO): Keyword Gap, Industry Tagging, Endorsement Strategy, Open-to-Work.
      4. TRUST & CONSISTENCY: Resume-to-LinkedIn Alignment, Gap Detection, Tone, Recommendations.
      5. ENGAGEMENT & AUTHORITY: Activity/Posting Score, Featured Section Quality.

      Output ONLY valid JSON.
      JSON Structure:
      {
        "overallScore": number (0-100),
        "categories": {
          "identity": {
            "score": number,
            "headline": { "current": "string", "suggestions": ["3 options"], "seo_tags": ["tags"] },
            "visuals": { "photo_advice": "string", "banner_advice": "string" },
            "slug_check": "string"
          },
          "content": {
            "score": number,
            "about_storytelling": "analysis",
            "experience_quantified": "how to add metrics",
            "top_skills": ["top 5 skills to emphasize"],
            "education_verification": "advice"
          },
          "seo": {
            "score": number,
            "keyword_gaps": ["missing keywords"],
            "tagging_audit": "string",
            "endorsement_strategy": "string"
          },
          "trust": {
            "score": number,
            "resume_consistency": "alignment check",
            "gap_detection": "advice on employment gaps",
            "tone": "Professional/Creative/Authoritative",
            "recommendation_status": "advice"
          },
          "engagement": {
            "score": number,
            "activity_frequency": "suggested posting schedule",
            "featured_content": "what to feature for this goal"
          }
        },
        "critical_checklist": [
          { "category": "group", "item": "action", "done": false }
        ]
      }
    `;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json", 
        temperature: 0.7,
      }
    });

    const response = await result.response;
    const text = response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Could not find valid JSON in AI response.");
    const analysisObj = JSON.parse(jsonMatch[0]);

    return new Response(JSON.stringify(analysisObj), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
