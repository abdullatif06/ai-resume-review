import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import Navbar from '../components/Navbar';
import DiffCard from '../components/DiffCard';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function Results() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [analysis, setAnalysis] = useState(location.state?.analysis || null);
  const [loading, setLoading] = useState(!analysis);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!analysis) {
      const fetchAnalysis = async () => {
        try {
          const { data, error } = await supabase
            .from('analyses')
            .select('*')
            .eq('id', id)
            .single();

          if (error) throw error;
          setAnalysis(data);
        } catch (err) {
          setError("Failed to load analysis details.");
        } finally {
          setLoading(false);
        }
      };
      
      fetchAnalysis();
    }
  }, [id, analysis]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-card text-center max-w-sm shadow-sm border border-gray-100">
          <p className="text-danger font-medium mb-4">{error || "Analysis not found"}</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-primary hover:underline font-medium text-sm"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const { job_title, company_name, score, missing_keywords, gap_summary, rewritten_bullets, created_at } = analysis;
  
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const scoreColor = score >= 80 ? '#1D9E75' : score >= 50 ? '#F59E0B' : '#E53935';

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col pb-36">
      <Navbar />

      <main className="flex-1 w-full max-w-[720px] mx-auto px-4 mt-8">
        {/* Header */}
        <div className="flex items-center mb-10 pb-6 border-b border-gray-100">
           <button onClick={() => navigate('/dashboard')} className="mr-4 text-gray-500 hover:text-gray-900 transition-colors shrink-0">
              <ArrowLeft className="w-5 h-5" />
           </button>
           <div className="flex-1 min-w-0">
             <h1 className="text-xl font-bold text-[#085041] tracking-tight flex items-center gap-2 truncate">
               {job_title || 'Untitled Role'} 
               {company_name && <span className="text-primary font-normal truncate">— {company_name}</span>}
             </h1>
             <div className="flex items-center gap-2 mt-1.5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
               <span>{new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(created_at || Date.now()))}</span>
               <span className="bg-[#E1F5EE] text-[#085041] px-2 py-0.5 rounded-full font-bold">SAVED</span>
             </div>
           </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Score Card */}
          <div className="bg-white px-6 py-8 rounded-[16px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-center">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Match Score</h3>
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r={radius} stroke="#F3F4F6" strokeWidth="5" fill="transparent" />
                <circle 
                  cx="40" cy="40" r={radius} 
                  stroke={scoreColor} 
                  strokeWidth="6" 
                  fill="transparent"
                  strokeLinecap="round"
                  style={{ strokeDasharray: circumference, strokeDashoffset, transition: 'stroke-dashoffset 1s ease-in-out' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-[28px] text-gray-900">
                {score}%
              </div>
            </div>
          </div>

          {/* Missing Keywords Card */}
          <div className="bg-white px-6 py-8 rounded-[16px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-6 text-center">Missing<br/>Keywords</h3>
            <div className="flex flex-col items-center w-full mt-auto mb-2">
              <span className="text-[34px] font-bold text-[#E53935] leading-none mb-3">{missing_keywords?.length || 0}</span>
              <div className="w-16 h-[5px] bg-[#FCEBEB] rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-[#E53935]"></div>
              </div>
            </div>
          </div>

          {/* Bullets Rewritten Card */}
          <div className="bg-white px-6 py-8 rounded-[16px] border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center">
            <h3 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-6 text-center">Bullets<br/>Rewritten</h3>
            <div className="flex flex-col items-center w-full mt-auto mb-2">
              <span className="text-[34px] font-bold text-[#1D9E75] leading-none mb-3">{rewritten_bullets?.length || 0}</span>
              <div className="w-16 h-[5px] bg-[#E1F5EE] rounded-full overflow-hidden">
                <div className="w-full h-full bg-[#1D9E75]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Missing Keywords Details */}
        <div className="mb-14">
          <h2 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Missing Keywords</h2>
          <div className="flex flex-wrap gap-2.5">
            {missing_keywords?.length > 0 ? missing_keywords.map((kw, idx) => (
              <span key={idx} className="px-3.5 py-1.5 border border-[#E53935]/20 text-[#E53935] bg-[#FCEBEB]/40 rounded-full text-[13px] font-medium tracking-wide shadow-sm">
                {kw}
              </span>
            )) : <span className="text-success font-medium text-sm">No missing keywords found. Great job!</span>}
          </div>
        </div>

        {/* Gap Summary */}
        <div className="mb-14">
          <h2 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Gap Summary</h2>
          <div className="bg-white p-6 rounded-[12px] border-l-[3px] border-[#0F6E56] shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-y-gray-100 border-r-gray-100">
            <p className="text-gray-800 italic leading-relaxed text-[15px] font-serif">
              "{gap_summary}"
            </p>
          </div>
        </div>

        {/* Rewritten Bullets */}
        <div className="mb-8">
          <h2 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Rewritten Bullets</h2>
          <div className="space-y-6">
            {rewritten_bullets?.map((item, idx) => (
              <DiffCard key={idx} original={item.original} rewritten={item.rewritten} />
            ))}
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA] to-transparent flex justify-center pb-8 z-50 pointer-events-none">
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full max-w-[720px] pointer-events-auto h-[54px] bg-[#0A5D4A] text-white font-bold tracking-widest uppercase text-xs rounded-card shadow-[0_8px_20px_rgba(10,93,74,0.3)] hover:bg-[#085041] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          Save & Go To Dashboard
        </button>
      </div>
    </div>
  );
}
