import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import UploadZone from '../components/UploadZone';
import { extractTextFromPdf } from '../lib/pdfExtract';
import { ArrowLeft, Lightbulb, Loader2, ArrowRight } from 'lucide-react';

export default function NewAnalysis() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isFormValid = file && jobDescription.length >= 100;

  const handleAnalyze = async () => {
    if (!isFormValid || !user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // 1. Extract text from PDF
      const resumeText = await extractTextFromPdf(file);
      
      // 2. Upload PDF to Storage
      const uuid = crypto.randomUUID();
      const filePath = `${user.id}/${uuid}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);
        
      if (uploadError) {
        console.error("Storage upload error:", uploadError);
        throw new Error(`Failed to upload resume PDF: ${uploadError.message || "Unknown storage error"}`);
      }

      // 3. Insert row into resumes table
      const { data: resumeData, error: dbError } = await supabase
        .from('resumes')
        .insert({
          user_id: user.id,
          file_path: filePath,
          filename: file.name
        })
        .select()
        .single();
        
      if (dbError) throw new Error("Failed to save resume record in database.");

      // 4. Call Edge Function analyze-resume
      const prompt = `
Analyze this resume for a job role. Return raw JSON ONLY. No text before or after.
JSON Structure:
{
  "score": percentage match,
  "missing_keywords": ["keyword1"],
  "gap_summary": "Short actionable summary",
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

      if (functionError) {
        throw new Error(functionError.message || "Analysis failed, please try again.");
      }

      // 5. Navigate to results with the returned ID
      if (data && data.analysisId) {
        navigate(`/results/${data.analysisId}`, { state: { analysis: data } });
      } else {
        throw new Error("Invalid response from Edge Function.");
      }

    } catch (err) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col pb-24">
      <Navbar />

      <main className="flex-1 w-full max-w-[720px] mx-auto px-4 mt-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 border-b border-gray-100 pb-6">
          <Link to="/dashboard" className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <h1 className="text-xl font-bold tracking-tight">New analysis</h1>
          </Link>
          <div className="hidden sm:block text-sm font-semibold tracking-tight text-gray-400">
            ResumeMatch AI
          </div>
        </div>

        {/* Stepper */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">1</div>
            <span className="text-sm font-medium text-gray-900">Upload</span>
          </div>
          <div className="w-16 h-px bg-gray-200 mx-4"></div>
          <div className="flex items-center gap-3 opacity-50">
            <div className="w-7 h-7 bg-surface text-gray-500 rounded-full flex items-center justify-center text-xs font-bold">2</div>
            <span className="text-sm font-medium text-gray-500">Results</span>
          </div>
        </div>

        {error && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-white border border-[#E53935] shadow-lg rounded-pill text-[#E53935] text-sm font-bold tracking-wide flex items-center gap-3 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-[#E53935]"></span>
            {error}
          </div>
        )}

        {/* Step 1: Upload */}
        <div className="mb-10 w-full max-w-[580px] mx-auto">
          <UploadZone file={file} setFile={setFile} />
        </div>

        {/* Step 2: Job Description */}
        <div className="border-t border-gray-100 pt-10">
          <div className="flex justify-between items-end mb-3">
            <label className="text-sm font-semibold text-gray-900 tracking-wide">Job description</label>
            <span className="text-xs font-medium text-gray-400 tracking-widest uppercase">
              {jobDescription.length} / 5000
            </span>
          </div>
          
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job description here..."
            className="w-full h-[240px] p-6 bg-surface border-none rounded-card resize-none text-[15px] leading-relaxed text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-primary outline-none"
            maxLength={5000}
          />
        </div>

        {/* Submit */}
        <div className="mt-10">
          {loading ? (
            <div className="w-full h-[52px] bg-surface text-gray-500 rounded-pill font-medium flex items-center justify-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing your analysis...
            </div>
          ) : (
            <button
              onClick={handleAnalyze}
              disabled={!isFormValid}
              className={`w-full h-[52px] rounded-pill font-medium transition-all flex items-center justify-center gap-2 ${
                isFormValid 
                  ? 'bg-primary text-white hover:bg-primary-dark shadow-[0_4px_14px_rgba(15,110,86,0.25)]' 
                  : 'bg-surface text-gray-400 cursor-not-allowed'
              }`}
            >
              Analyze my resume <ArrowRight className="w-5 h-5" />
            </button>
          )}

          {/* Pro Tip */}
          <div className="mt-6 p-5 bg-surface rounded-card flex gap-4 text-sm border border-gray-100/50">
            <Lightbulb className="w-5 h-5 text-primary shrink-0" />
            <p className="text-gray-600 leading-relaxed">
              <span className="font-semibold text-gray-900 pr-1">Pro Tip:</span>
              Including the full job description—including requirements and culture sections—helps our AI identify subtle keyword matches.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
