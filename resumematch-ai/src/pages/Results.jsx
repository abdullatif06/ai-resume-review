import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { usePlan } from '../hooks/usePlan';
import DiffCard from '../components/DiffCard';
import { 
  ArrowLeft, 
  Loader2, 
  ChevronRight, 
  Target, 
  Zap, 
  History, 
  Download,
  Share2,
  BrainCircuit,
  MessageSquareQuote,
  AlertCircle,
  Lock,
  Crown,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

import html2pdf from 'html2pdf.js';

export default function Results() {
  const { id } = useParams();
  const { user } = useAuth();
  const { isPro } = usePlan();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [analysis, setAnalysis] = useState(location.state?.analysis || null);
  const [loading, setLoading] = useState(!analysis);
  const [error, setError] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadClick = async () => {
    if (!isPro) {
      navigate('/upgrade');
      return;
    }

    setIsDownloading(true);
    const element = document.getElementById('results-content');
    const opt = {
      margin: 10,
      filename: `Match_Report_${analysis?.job_title || 'Analysis'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error('PDF export failed:', err);
    } finally {
      setIsDownloading(false);
    }
  };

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
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
        <p className="mt-4 text-slate-500 font-medium">Loading analysis...</p>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center p-6">
        <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mb-6">
           <AlertCircle className="w-8 h-8 text-coral-500" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Analysis Not Found</h2>
        <p className="text-slate-500 mb-8 max-w-sm">{error || "The analysis record you are looking for does not exist or has been removed."}</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-6 h-11 bg-slate-900 text-white font-bold rounded-btn hover:bg-slate-800 transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const { job_title, company_name, score, missing_keywords, gap_summary, rewritten_bullets, created_at } = analysis;
  
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div id="results-content" className="space-y-8 md:space-y-10 animate-fade-in p-2 pb-20">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3 md:mb-4 text-sm font-medium no-print">
            <Link to="/dashboard" className="text-slate-400 hover:text-purple-600 transition-colors">Dashboard</Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900">Analysis Result</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
             {job_title || 'Untitled Role'}
             {company_name && <span className="text-indigo-600 font-bold text-lg md:text-2xl">@ {company_name}</span>}
          </h1>
          <div className="mt-2 flex items-center gap-3 text-[10px] md:text-[12px] font-black text-slate-400 uppercase tracking-widest">
            <History className="w-3.5 h-3.5" />
            {new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(created_at || Date.now()))}
          </div>
        </div>
        
        <div className="flex items-center gap-3 no-print">
          <button 
            onClick={handleDownloadClick}
            disabled={isDownloading}
            className={`h-11 px-5 border text-slate-700 font-black text-[11px] md:text-xs uppercase tracking-widest rounded-full flex items-center gap-2 transition-all active:scale-95 shadow-sm relative group ${isPro ? 'bg-white border-slate-200 hover:bg-slate-50' : 'bg-slate-50 border-slate-100'}`}
          >
             {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} 
             {isDownloading ? '...' : 'PDF'}
             {!isPro && (
               <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                 Pro Feature
               </div>
             )}
          </button>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert('Link copied to clipboard!');
            }}
            className="h-11 w-11 bg-white border border-slate-200 text-slate-700 rounded-full flex items-center justify-center hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
             <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Stats Card */}
      <div className="bg-white border border-slate-200 rounded-[24px] md:rounded-[32px] shadow-premium p-6 md:p-10 overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-[300px] h-full bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 relative z-10">
          {/* Circular Score */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center shrink-0">
             <svg className="w-full h-full transform -rotate-90 drop-shadow-sm" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r={radius} stroke="#F8FAFF" strokeWidth="6" fill="transparent" />
                <circle 
                   cx="40" cy="40" r={radius} 
                   stroke="url(#scoreGradient)" 
                   strokeWidth="7" 
                   fill="transparent"
                   strokeLinecap="round"
                   style={{ strokeDasharray: circumference, strokeDashoffset, transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
                <defs>
                   <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                   </linearGradient>
                </defs>
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter leading-none">{score}%</span>
                <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Match</span>
             </div>
          </div>

          <div className="flex-1 space-y-6 relative text-center lg:text-left w-full">
            <div className="space-y-2 relative">
              <h3 className="text-lg md:text-xl font-black text-slate-900 flex items-center justify-center lg:justify-start gap-2">
                 <BrainCircuit className="w-5 h-5 text-indigo-600" /> Gap Analysis
              </h3>
              <div className={`relative ${!isPro ? 'min-h-[60px]' : ''}`}>
                <p className={`text-slate-600 leading-relaxed text-sm md:text-[15px] font-medium transition-all duration-500 ${!isPro ? 'blur-[4px] select-none opacity-40' : ''}`}>
                  "{gap_summary}"
                </p>
                {!isPro && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      onClick={() => navigate('/upgrade')}
                      className="bg-white/80 backdrop-blur-sm border border-purple-100 px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm hover:bg-white transition-all active:scale-95"
                    >
                      <Crown className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-bold text-slate-900">Unlock Deep Analysis</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex flex-wrap gap-6 pt-2 border-t border-slate-100">
               <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords Identified</div>
                  <div className="text-lg font-bold text-slate-900">{missing_keywords?.length || 0} missing</div>
               </div>
               <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Optimizations Made</div>
                  <div className="text-lg font-bold text-slate-900">{rewritten_bullets?.length || 0} bullets</div>
               </div>
             {/* Match Breakdown Chart */}
             <div className="relative group">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Match Breakdown</div>
                  {!isPro ? (
                    <div 
                      onClick={() => navigate('/upgrade')}
                      className="flex items-center gap-1.5 font-bold text-amber-500 text-[14px] cursor-pointer hover:text-amber-600 transition-colors"
                    >
                      <Crown className="w-3.5 h-3.5" /> Unlock
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 font-bold text-emerald-500 text-[14px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Activated
                    </div>
                  )}
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Match Breakdown Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500 fill-amber-500" /> Match Breakdown Chart
          </h2>
          {!isPro && <span className="text-[10px] font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full uppercase tracking-widest border border-amber-100">Pro Feature</span>}
        </div>
        
        <div className="relative group overflow-hidden bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">
           {/* Chart Mockup */}
           <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-700 ${!isPro ? 'blur-md opacity-30 select-none' : ''}`}>
              {[
                { label: 'Skills Match', val: 85, color: 'bg-purple-500' },
                { label: 'Experience Level', val: 70, color: 'bg-sky-500' },
                { label: 'Keyword Density', val: 92, color: 'bg-emerald-500' }
              ].map(stat => (
                <div key={stat.label} className="space-y-3">
                   <div className="flex justify-between items-end">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">{stat.label}</span>
                      <span className="text-sm font-black text-slate-900">{stat.val}%</span>
                   </div>
                   <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${stat.color} rounded-full`} style={{ width: `${stat.val}%` }} />
                   </div>
                </div>
              ))}
           </div>

           {!isPro && (
             <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-purple-50 text-purple-600">
                   <Crown className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                   <h4 className="text-base font-bold text-slate-900">Visualize your match breakdown</h4>
                   <p className="text-xs text-slate-500 max-w-[240px] font-medium leading-relaxed">Upgrade to Pro to see precisely how your skills, experience, and keywords stack up.</p>
                </div>
                <button 
                  onClick={() => navigate('/upgrade')}
                  className="px-6 h-10 bg-gradient-primary text-white text-xs font-bold rounded-btn shadow-button hover:brightness-110 transition-all active:scale-95"
                >
                  Unlock with Pro
                </button>
             </div>
           )}
        </div>
      </div>

      {/* Keywords Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-500 fill-amber-500" /> Critical Missing Keywords
        </h2>
        <p className="text-sm text-slate-500 max-w-2xl">These are the industry-specific terms our AI identified as missing or under-represented in your current resume compared to the job description.</p>
        
        <div className="flex flex-wrap gap-3 pt-2">
          {missing_keywords?.length > 0 ? missing_keywords.map((kw, idx) => {
            const colors = [
              'border-purple-200 text-purple-600 bg-purple-50',
              'border-sky-200 text-sky-600 bg-sky-50',
              'border-emerald-200 text-emerald-600 bg-emerald-50',
              'border-amber-200 text-amber-600 bg-amber-50'
            ];
            const colorClass = colors[idx % colors.length];
            return (
              <span key={idx} className={`px-4 py-2 border rounded-pill text-[13px] font-bold tracking-wide shadow-sm transition-transform hover:scale-105 cursor-default ${colorClass}`}>
                {kw}
              </span>
            );
          }) : (
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-card text-emerald-700 font-bold flex items-center gap-3">
               <CheckCircle2 className="w-5 h-5" /> All critical keywords are present!
            </div>
          )}
        </div>
      </div>

      {/* Bullet Comparison Section */}
      <div className="space-y-4 pb-20">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-purple-600" /> AI Bullet Point Rewriter
          </h2>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{rewritten_bullets?.length || 0} transformations</span>
        </div>
        <p className="text-sm text-slate-500 max-w-2xl">We've rewritten your existing experience bullets to better align with the metrics and outcomes expected for this specific role.</p>
        
        <div className="space-y-6 pt-4">
          {rewritten_bullets?.slice(0, isPro ? rewritten_bullets.length : 1).map((item, idx) => (
            <DiffCard key={idx} original={item.original} rewritten={item.rewritten} />
          ))}
          {!isPro && rewritten_bullets?.length > 1 && (
            <div className="bg-slate-50 border border-slate-200 border-dashed rounded-[24px] p-10 flex flex-col items-center text-center space-y-4 group cursor-pointer hover:bg-white transition-all" onClick={() => navigate('/upgrade')}>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 text-purple-600 group-hover:scale-110 transition-transform">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-900 flex items-center justify-center gap-2">
                  <Crown className="w-4 h-4 text-amber-500" /> 
                  Unlock {rewritten_bullets.length - 1} more optimizations
                </h4>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">Upgrade to Pro to see the full list of AI-enhanced bullet points for your resume.</p>
              </div>
              <div className="pt-2">
                <span className="text-xs font-bold text-purple-600 group-hover:underline">Upgrade Now →</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA Footer */}
      <div className="sticky bottom-8 left-0 right-0 flex justify-center z-50 no-print">
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-10 h-14 bg-slate-900 text-white font-bold rounded-btn shadow-2xl hover:bg-slate-800 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-2 border border-slate-700"
        >
          Save & Exit Analysis <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
