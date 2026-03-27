import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { usePlan } from '../hooks/usePlan';
import { useAnalyses } from '../hooks/useAnalyses';
import UploadZone from '../components/UploadZone';
import { extractTextFromPdf } from '../lib/pdfExtract';
import { 
  ArrowLeft, 
  Lightbulb, 
  Loader2, 
  ArrowRight, 
  Sparkles,
  Zap,
  Info,
  Star
} from 'lucide-react';

export default function NewAnalysis() {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const { analyses } = useAnalyses();
  const navigate = useNavigate();
  
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isPro && analyses.length >= 3) {
      navigate('/upgrade');
    }
  }, [isPro, analyses, navigate]);

  const isFormValid = file && jobDescription.length >= 100;

  const handleAnalyze = async () => {
    if (!isFormValid || !user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const resumeText = await extractTextFromPdf(file);
      const uuid = crypto.randomUUID();
      const filePath = `${user.id}/${uuid}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);
        
      if (uploadError) throw new Error(uploadError.message);

      const { data: resumeData, error: dbError } = await supabase
        .from('resumes')
        .insert({
          user_id: user.id,
          file_path: filePath,
          name: file.name,
          size: file.size
        })
        .select()
        .single();
        
      if (dbError) throw new Error("Failed to save resume record.");

      const prompt = `
Analyze this resume for a job role. Return raw JSON ONLY. No text before or after.
JSON Structure:
{
  "extracted_job_title": "Optimized job title based on JD",
  "extracted_company": "Company name if found, else 'Unknown'",
  "score": percentage match as integer (0-100),
  "missing_keywords": ["keyword1", "keyword2"],
  "gap_summary": "Short actionable summary of why they are or aren't a fit",
  "rewritten_bullets": [{"original": "OLD BULLET", "rewritten": "SMARTER BULLET METRICS"}]
}

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}
      `;
      
      const { data, error: functionError } = await supabase.functions.invoke('analyze-resume', {
        body: {
          prompt,
          resumeId: resumeData.id,
          userId: user.id,
          jobDescription
        }
      });

      if (functionError) throw new Error(functionError.message);

      if (data && data.analysisId) {
        navigate(`/results/${data.analysisId}`, { state: { analysis: data } });
      } else {
        throw new Error("Invalid response from Edge Function.");
      }

    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 md:p-6">
          <div className="bg-white rounded-[24px] md:rounded-[32px] p-8 md:p-12 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-scale-in">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-primary rounded-[20px] md:rounded-[24px] flex items-center justify-center mb-6 md:mb-8 animate-pulse shadow-button">
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-3">Analyzing Resume</h2>
            <p className="text-slate-500 mb-6 md:mb-8 text-sm md:text-[15px]">Our AI is matching your skills against the job requirements...</p>
            
            {/* Progress Bar */}
            <div className="w-full h-2 bg-canvas rounded-full overflow-hidden mb-2">
              <div className="h-full bg-gradient-primary w-2/3 rounded-full animate-progress" />
            </div>
            <div className="text-[10px] md:text-[11px] font-bold text-purple-600 uppercase tracking-widest">Processing...</div>
          </div>
        </div>
      )}

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-sm font-medium">
        <Link to="/dashboard" className="text-slate-400 hover:text-purple-600 transition-colors">Dashboard</Link>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900">New Analysis</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Main Form Left */}
        <div className="flex-1 space-y-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">New Analysis</h1>
            <p className="text-slate-600">Get tailored feedback for your next application.</p>
          </div>

          {error && (
            <div className="p-4 bg-coral-50 border border-coral-200 rounded-card text-coral-600 text-sm font-bold flex items-center gap-3 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-coral-500 animate-pulse" />
               {error}
            </div>
          )}

          <div className="space-y-8">
            {/* Step 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold">1</div>
                <h3 className="text-lg font-bold text-slate-900">Upload Resume</h3>
              </div>
              <UploadZone file={file} setFile={setFile} />
            </div>

            {/* Step 2 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold">2</div>
                   <h3 className="text-lg font-bold text-slate-900">Job Description</h3>
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {jobDescription.length} / 5000
                </span>
              </div>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description here (Role, Requirements, Qualifications)..."
                className="w-full h-[250px] md:h-[300px] p-5 md:p-6 bg-canvas border border-slate-200 rounded-card resize-none text-sm md:text-[15px] leading-relaxed text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all"
                maxLength={5000}
              />
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!isFormValid || loading}
            className={`w-full h-14 rounded-btn font-bold text-lg shadow-button transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${
              isFormValid 
                ? 'bg-gradient-primary text-white hover:brightness-110' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            Run AI Analysis <Zap className="w-5 h-5" />
          </button>
        </div>

        {/* Aside Right 40% */}
        <div className="lg:w-[320px] shrink-0 space-y-6">
          <div className="bg-white border border-slate-200 rounded-card p-6 shadow-premium">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" /> Improvement Tips
            </h4>
            
            <div className="space-y-6">
               <div className="space-y-2">
                  <div className="text-[13px] font-bold text-slate-900 uppercase tracking-tight">Full Content</div>
                  <p className="text-[13px] text-slate-500 leading-relaxed">Include the full job description. The AI looks for subtle culture signals beyond just bullet points.</p>
               </div>
               <div className="space-y-2">
                  <div className="text-[13px] font-bold text-slate-900 uppercase tracking-tight">Text Clarity</div>
                  <p className="text-[13px] text-slate-500 leading-relaxed">Ensure your resume PDF has selectable text. Scanned images may fail to extract correctly.</p>
               </div>
               <div className="space-y-2">
                  <div className="text-[13px] font-bold text-slate-900 uppercase tracking-tight">ATS Score</div>
                  <p className="text-[13px] text-slate-500 leading-relaxed">We provide a match score that simulates how modern Applicant Tracking Systems view your profile.</p>
               </div>
            </div>

            <div className="mt-8 p-4 bg-purple-50 rounded-xl border border-purple-100 flex items-start gap-3">
               <Info className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
               <p className="text-[12px] text-purple-700 font-medium">
                 Analyses consume 1 credit from your monthly allowance.
               </p>
            </div>
          </div>

          {!isPro && (
            <div className="bg-gradient-primary rounded-card p-6 text-white text-center">
               <Star className="w-8 h-8 text-white/30 mx-auto mb-3" />
               <h5 className="font-bold mb-2">Need unlimited access?</h5>
               <p className="text-xs text-white/70 mb-4 px-2">Upgrade to Pro for bulk analysis and priority AI models.</p>
               <button 
                 onClick={() => navigate('/upgrade')}
                 className="w-full h-10 bg-white text-purple-600 font-bold text-xs rounded-input hover:bg-slate-50 transition-colors"
               >
                 View Pro Plans
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
