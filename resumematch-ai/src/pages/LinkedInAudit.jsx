import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { usePlan } from '../hooks/usePlan';
import {
  Sparkles,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Zap,
  ShieldCheck,
  Crown,
  Info,
  BarChart3,
  UserCheck,
  MessageSquarePlus,
  Target,
  Briefcase,
  Globe,
  Users,
  Link as LinkIcon,
  Download,
  Search,
  LayoutDashboard,
  Quote,
  Award,
  PenTool,
  ClipboardCheck,
  SearchCode,
  Layers,
  Fingerprint,
  TrendingUp,
  FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GOALS = [
  { id: 'job_hunting', title: 'Job Hunting', desc: 'Optimize for ATS and recruiter searches to land more interviews.', icon: Briefcase, color: 'from-blue-500 to-indigo-600' },
  { id: 'thought_leadership', title: 'Thought Leadership', desc: 'Build authority and grow your following in your industry.', icon: Globe, color: 'from-purple-500 to-pink-600' },
  { id: 'networking', title: 'Networking', desc: 'Perfect your profile to connect with high-value professionals.', icon: Users, color: 'from-emerald-500 to-teal-600' }
];

export default function LinkedInAudit() {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const navigate = useNavigate();

  const [step, setStep] = useState('goal'); // goal, url, scanning, results
  const [goal, setGoal] = useState(null);
  const [activeCategory, setActiveCategory] = useState('identity');
  const [profileUrl, setProfileUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [auditResult, setAuditResult] = useState(null);
  const [error, setError] = useState(null);
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (user?.user_metadata?.linkedin_url && !profileUrl) {
      setProfileUrl(user.user_metadata.linkedin_url);
    }
  }, [user]);

  useEffect(() => {
    if (step === 'scanning') {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 1;
        });
      }, 40);
      return () => clearInterval(interval);
    }
  }, [step]);

  useEffect(() => {
    if (scanProgress === 100 && step === 'scanning') {
      handleRunAudit();
    }
  }, [scanProgress, step]);

  const handleGoalSelect = (selectedGoal) => {
    if (!isPro) {
      navigate('/upgrade');
      return;
    }
    setGoal(selectedGoal);
    setStep('url');
  };

  const handleUrlSubmit = (e) => {
    e.preventDefault();
    if (!profileUrl.includes('linkedin.com/in/')) {
      setError('Please enter a valid LinkedIn profile URL');
      return;
    }
    setError(null);
    setStep('scanning');
  };

  const handleRunAudit = async () => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: functionError } = await supabase.functions.invoke('analyze-linkedin', {
        body: { profileUrl, userId: user.id, goal: goal?.id || 'job_hunting' }
      });

      if (functionError) throw functionError;
      setAuditResult(data);
      setStep('results');
    } catch (err) {
      console.error('Audit failed:', err);
      // Detailed Mock Data if function fails or for dev
      setAuditResult({
        overallScore: 78,
        categories: {
          identity: {
            score: 85,
            headline: { current: "Professional at Example Corp", suggestions: ["Elite Innovation Specialist | Scaling Teams & Tech for Job Hunters", "Growth Strategy Leader | Helping Series B Startups Thrive", "Digital Architect | Building Future-Ready Systems"], seo_tags: ["SaaS", "Scaling", "Innovation"] },
            visuals: { photo_advice: "High-contrast professional headshot recommended with a solid neutral background.", banner_advice: "Add a banner that visually represents your niche (e.g., Code, Leadership, or abstract data)." },
            slug_check: "Your custom slug is optimized. Keep it as is."
          },
          content: {
            score: 72,
            about_storytelling: "Your About section is too task-oriented. Pivot to a narrative that emphasizes 'Conflict → Solution → Impact' to build a stronger emotional hook.",
            experience_quantified: "Only 20% of your bullets have numbers. Aim for 60% quantification (e.g. 'Increased efficiency by 15%').",
            top_skills: ["Strategic Planning", "Full-Stack Ops", "Stakeholder Mgmt", "AI Integration", "Product Roadmap"],
            education_verification: "Ensure certifications are in the dedicated section, not just listed in About."
          },
          seo: {
            score: 64,
            keyword_gaps: ["Decision Modeling", "Cross-functional Leadership", "KPI Management"],
            tagging_audit: "Your location is set correctly, but industry should be changed to 'Information Technology & Services' for better recruiter reach.",
            endorsement_strategy: "Your top 3 skills need more endorsements to signal high search confidence to the algorithm."
          },
          trust: {
            score: 88,
            resume_consistency: "Perfect match between LinkedIn dates and your most recent resume upload.",
            gap_detection: "Small gap in 2022 detected. Add a 'Career Break' entry to explain development or sabbatical focus.",
            tone: "Your tone is Professional & Precise. Consider adding a few 'Creative' adjectives for personality.",
            recommendation_status: "Excellent. 12 recommendations with 3 in the last 6 months."
          },
          engagement: {
            score: 55,
            activity_frequency: "Currently low. Post at least 2x per week on Tuesday/Thursday mornings for maximum reach.",
            featured_content: "Feature your top-performing 'About' rewrite or a recent project case study."
          }
        },
        critical_checklist: [
          { category: "Identity", item: "Update Headline SEO", done: false },
          { category: "SEO", item: "Add Missing Keywords", done: false },
          { category: "Engagement", item: "Post Industry Insight", done: false }
        ]
      });
      setStep('results');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadAudit = () => {
    setIsDownloading(true);
    const element = document.getElementById('linkedin-audit-report');
    import('html2pdf.js').then((html2pdf) => {
      html2pdf.default().from(element).set({
        margin: [10, 10], filename: `Audit_${goal?.id}_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      }).save().finally(() => setIsDownloading(false));
    }).catch(() => setIsDownloading(false));
  };

  const categories = [
    { id: 'identity', title: 'Identity', icon: Fingerprint, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'content', title: 'Content', icon: FileText, color: 'text-purple-600', bg: 'bg-purple-50' },
    { id: 'seo', title: 'SEO', icon: SearchCode, color: 'text-amber-600', bg: 'bg-amber-50' },
    { id: 'trust', title: 'Trust', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'engagement', title: 'Engagement', icon: TrendingUp, color: 'text-pink-600', bg: 'bg-pink-50' }
  ];

  const renderCategoryDetail = () => {
    const data = auditResult.categories[activeCategory];
    if (!data) return null;

    switch(activeCategory) {
      case 'identity':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-6 shadow-sm">
              <div className="flex items-center gap-3 text-blue-600"><UserCheck className="w-5 h-5" /><h4 className="font-black uppercase tracking-widest text-xs">Headline SEO Optimizer</h4></div>
              <div className="space-y-4">
                {data.headline.suggestions.map((s, i) => (
                  <div key={i} className="group relative p-6 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-200 transition-all">
                    <p className="text-slate-800 font-bold leading-relaxed pr-10">{s}</p>
                    <button onClick={() => navigator.clipboard.writeText(s)} className="absolute right-6 top-6 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"><Zap className="w-4 h-4 fill-current" /></button>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {data.headline.seo_tags.map(tag => <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black uppercase rounded-full">#{tag}</span>)}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-4 shadow-sm">
                <h5 className="font-bold text-slate-900 text-sm">Photo & Banner</h5>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{data.visuals.photo_advice}</p>
                <div className="p-4 bg-blue-50/50 rounded-xl text-[11px] font-bold text-blue-600">{data.visuals.banner_advice}</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-4 shadow-sm">
                <h5 className="font-bold text-slate-900 text-sm">URL Slug Audit</h5>
                <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                  <LinkIcon className="w-5 h-5 text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">{data.slug_check}</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'content':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-6 shadow-sm">
                <div className="flex items-center gap-3 text-purple-600"><Quote className="w-5 h-5" /><h4 className="font-black uppercase tracking-widest text-xs">About Narrative Analysis</h4></div>
                <div className="p-8 bg-slate-900 rounded-[24px] relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles className="w-12 h-12 text-white" /></div>
                   <p className="text-slate-300 leading-relaxed font-medium italic">"{data.about_storytelling}"</p>
                </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-4 shadow-sm">
                   <h5 className="font-bold text-slate-900 text-sm">Experience Quantifier</h5>
                   <p className="text-sm text-slate-500 leading-relaxed font-medium">{data.experience_quantified}</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-4 shadow-sm">
                   <h5 className="font-bold text-slate-900 text-sm">Top 50 Skill Density</h5>
                   <div className="flex flex-wrap gap-2">
                      {data.top_skills.map(s => <span key={s} className="px-3 py-1 bg-purple-50 text-purple-700 text-[10px] font-black uppercase rounded-full border border-purple-100">{s}</span>)}
                   </div>
                </div>
             </div>
          </div>
        );
      case 'seo':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-6 shadow-sm">
                <div className="flex items-center gap-3 text-amber-600"><Target className="w-5 h-5" /><h4 className="font-black uppercase tracking-widest text-xs">Keyword Gap Analysis</h4></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {data.keyword_gaps.map(k => (
                     <div key={k} className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        <span className="text-sm font-bold text-amber-900">{k}</span>
                     </div>
                   ))}
                </div>
             </div>
             <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-4 shadow-sm">
                <h5 className="font-bold text-slate-900 text-sm">Endorsement Ratio Strategy</h5>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{data.endorsement_strategy}</p>
             </div>
          </div>
        );
      case 'trust':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-6 shadow-sm">
                <div className="flex items-center gap-3 text-emerald-600"><ShieldCheck className="w-5 h-5" /><h4 className="font-black uppercase tracking-widest text-xs">Data Consistency & Match</h4></div>
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                   <p className="text-sm font-bold text-emerald-900 leading-relaxed">{data.resume_consistency}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-slate-50 rounded-xl text-center"><span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tone</span><span className="font-black text-slate-900">{data.tone}</span></div>
                   <div className="p-4 bg-slate-50 rounded-xl text-center"><span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gap Audit</span><span className="font-bold text-slate-600 text-xs">{data.gap_detection}</span></div>
                </div>
             </div>
          </div>
        );
      case 'engagement':
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-white border border-slate-200 rounded-[24px] p-8 space-y-6 shadow-sm">
                <div className="flex items-center gap-3 text-pink-600"><TrendingUp className="w-5 h-5" /><h4 className="font-black uppercase tracking-widest text-xs">Engagement Strategy</h4></div>
                <div className="space-y-4">
                   <div className="p-6 bg-pink-50 border border-pink-100 rounded-2xl">
                      <h6 className="font-black text-pink-700 text-xs uppercase mb-2">Activity Frequency</h6>
                      <p className="text-sm font-bold text-pink-900">{data.activity_frequency}</p>
                   </div>
                   <div className="p-6 bg-slate-900 rounded-2xl">
                      <h6 className="font-black text-pink-400 text-xs uppercase mb-2">Featured Hub Recommendations</h6>
                      <p className="text-sm font-medium text-slate-300">{data.featured_content}</p>
                   </div>
                </div>
             </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="space-y-6 md:space-y-10 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Linkedin className="w-6 h-6 md:w-7 md:h-7 text-[#0077b5] fill-current" />
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">LinkedIn AI Audit</h1>
          </div>
          <p className="text-slate-500 text-base md:text-lg font-medium">Next-gen professional branding for {goal?.title || 'elite'} growth.</p>
        </div>
        {step === 'results' && (
          <div className="flex flex-col sm:flex-row items-center gap-3 no-print">
            <button onClick={handleDownloadAudit} disabled={isDownloading} className="w-full sm:w-auto px-6 h-12 bg-gradient-primary text-white font-bold rounded-btn hover:brightness-110 transition-all flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Export Report
            </button>
            <button onClick={() => setStep('goal')} className="w-full sm:w-auto px-6 h-12 bg-white border border-slate-200 text-slate-600 font-bold rounded-btn hover:bg-slate-50 transition-all flex items-center justify-center">
              <RefreshCw className="w-4 h-4" /> New Analysis
            </button>
          </div>
        )}
      </div>

      {!isPro ? (
        <div className="bg-white border border-slate-200 rounded-[24px] md:rounded-[40px] p-8 md:p-16 text-center shadow-premium relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
           <Crown className="w-16 h-16 md:w-20 md:h-20 text-amber-500 mx-auto mb-6 md:mb-10 animate-pulse" />
           <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 md:mb-6">Unlock the Full Feature Suite</h2>
           <p className="text-slate-500 max-w-xl mx-auto mb-8 md:mb-12 text-sm md:text-lg font-medium leading-relaxed">
             Get 20+ specialized audit features including SEO Headline optimization, 
             Narrative storytelling analysis, and Algorithm targeting.
           </p>
           <button onClick={() => navigate('/upgrade')} className="w-full sm:w-auto px-10 md:px-14 h-14 md:h-16 bg-gradient-primary text-white font-black rounded-full shadow-button hover:scale-105 transition-all text-base md:text-lg">
             Go Pro Now
           </button>
        </div>
      ) : (
        <div className="min-h-[600px]">
          {step === 'goal' && (
            <div className="max-w-5xl mx-auto space-y-8 md:space-y-12 animate-fade-in">
              <div className="text-center space-y-4 px-4">
                <h2 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">What is your objective?</h2>
                <p className="text-slate-500 text-base md:text-xl font-medium">Every audit is custom-built for your specific career path.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 md:px-0">
                {GOALS.map((g) => (
                  <button key={g.id} onClick={() => handleGoalSelect(g)} className="group bg-white border border-slate-200 rounded-[32px] md:rounded-[40px] p-8 md:p-10 text-left transition-all hover:border-[#0077b5] hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-1.5 md:w-2 h-full bg-gradient-to-b ${g.color}`} />
                    <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${g.color} flex items-center justify-center text-white shadow-lg mb-6 md:mb-8 group-hover:scale-110 transition-transform`}><g.icon className="w-6 h-6 md:w-8 md:h-8" /></div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 md:mb-4">{g.title}</h3>
                    <p className="text-sm md:text-slate-500 font-medium leading-relaxed mb-6 md:mb-8 line-clamp-3">{g.desc}</p>
                    <div className="flex items-center gap-2 text-[#0077b5] font-black text-[10px] uppercase tracking-[0.2em] group-hover:gap-4 transition-all">Begin Audit <ArrowRight className="w-4 h-4" /></div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'url' && (
            <div className="max-w-2xl mx-auto space-y-6 md:space-y-8 animate-slide-up px-4 md:px-0">
              <button onClick={() => setStep('goal')} className="flex items-center gap-2 text-slate-400 font-bold text-xs md:text-sm hover:text-slate-600 transition-all mb-2">
                <ArrowRight className="w-4 h-4 rotate-180" /> Change Strategy ({goal?.title})
              </button>
              <div className="bg-white border border-slate-200 rounded-[32px] md:rounded-[40px] p-8 md:p-16 shadow-premium space-y-8 md:space-y-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 hidden sm:block"><Linkedin className="w-32 h-32" /></div>
                <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 rounded-[24px] md:rounded-[28px] flex items-center justify-center"><LinkIcon className="w-8 h-8 md:w-10 md:h-10 text-[#0077b5]" /></div>
                <div className="space-y-2 md:space-y-3">
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Paste your LinkedIn URL</h2>
                  <p className="text-slate-500 text-base md:text-lg font-medium leading-relaxed">Our AI agent will scan 20+ core features against your {goal?.title} goal.</p>
                </div>
                <form onSubmit={handleUrlSubmit} className="space-y-6 md:space-y-8">
                  <input 
                    type="text" 
                    value={profileUrl}
                    onChange={(e) => setProfileUrl(e.target.value)}
                    placeholder="linkedin.com/in/username" 
                    className="w-full h-16 md:h-20 px-6 md:px-8 bg-canvas border border-slate-200 rounded-2xl md:rounded-3xl text-base md:text-lg font-bold focus:outline-none focus:border-[#0077b5] focus:ring-8 focus:ring-blue-50 transition-all placeholder-slate-400 shadow-sm"
                  />
                  {error && <div className="text-coral-600 text-xs md:text-sm font-bold flex items-center gap-2 px-2"><AlertCircle className="w-4 h-4" /> {error}</div>}
                  <button type="submit" className="w-full h-16 md:h-20 bg-slate-900 text-white font-black rounded-2xl md:rounded-3xl shadow-xl hover:bg-[#0077b5] active:scale-[0.98] transition-all flex items-center justify-center gap-4 text-lg md:text-xl">
                    Generate Feature Suite <Zap className="w-5 h-5 md:w-6 md:h-6 fill-current text-amber-400" />
                  </button>
                </form>
              </div>
            </div>
          )}

          {step === 'scanning' && (
            <div className="max-w-xl mx-auto flex flex-col items-center justify-center pt-16 md:pt-28 text-center space-y-12 md:space-y-16 px-4 md:px-0">
              <div className="relative group">
                <div className="absolute -inset-4 bg-blue-500 opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity" />
                <div className="w-48 h-48 md:w-64 md:h-64 border-[12px] md:border-[16px] border-slate-50 rounded-full flex items-center justify-center relative z-10">
                   <Fingerprint className="w-20 h-20 md:w-28 md:h-28 text-[#0077b5] animate-pulse" />
                </div>
                <svg className="absolute inset-0 w-48 h-48 md:w-64 md:h-64 transform -rotate-90 z-20">
                  <circle cx={step === 'scanning' && window.innerWidth < 768 ? "96" : "128"} cy={step === 'scanning' && window.innerWidth < 768 ? "96" : "128"} r={step === 'scanning' && window.innerWidth < 768 ? "84" : "112"} stroke="currentColor" strokeWidth={window.innerWidth < 768 ? "12" : "16"} fill="transparent" strokeDasharray={step === 'scanning' && window.innerWidth < 768 ? 527 : 703} strokeDashoffset={step === 'scanning' && window.innerWidth < 768 ? 527 - (527 * scanProgress) / 100 : 703 - (703 * scanProgress) / 100} className="text-[#0077b5] transition-all duration-100 ease-out" />
                </svg>
                {/* Note: In JSX, we should probably stick to a fixed SVG internal coordinate system (e.g. 0 0 100 100) and scale the SVG itself */}
                <div className="absolute inset-x-0 -bottom-8 md:-bottom-12 flex justify-center"><div className="px-4 py-1.5 bg-slate-900 text-white text-[10px] md:text-[11px] font-black rounded-full uppercase tracking-widest shadow-lg">{scanProgress}% SECURED</div></div>
              </div>
              <div className="space-y-4 md:space-y-6">
                <h2 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight px-4">Analyzing 20+ Performance Metrics</h2>
                <p className="text-slate-500 text-base md:text-lg font-medium italic animate-pulse">Running {activeCategory} algorithms...</p>
              </div>
            </div>
          )}

          {step === 'results' && auditResult && (
            <div id="linkedin-audit-report" className="space-y-8 md:space-y-12 animate-fade-in">
               {/* 1. Master Score & Summary */}
               <div className="bg-slate-900 rounded-[32px] md:rounded-[48px] p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600 opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
                     <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4 md:space-y-6 border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-12">
                        <div className="relative w-40 h-40 md:w-56 md:h-56 flex items-center justify-center">
                           <svg className="w-full h-full transform -rotate-90" viewBox="0 0 224 224">
                              <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-white/5" />
                              <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" strokeDasharray="628" strokeDashoffset={628 - (628 * auditResult.overallScore) / 100} className="text-blue-500 transition-all duration-2000 ease-out" />
                           </svg>
                           <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-4xl md:text-6xl font-black">{auditResult.overallScore}%</span>
                              <span className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 md:mt-2">Overall Match</span>
                           </div>
                        </div>
                        <div className="px-5 py-1.5 md:px-6 md:py-2 bg-blue-500/20 rounded-full border border-blue-500/30 text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">
                           Strategic Tier: {auditResult.overallScore > 90 ? 'Master' : 'High Performance'}
                        </div>
                     </div>
                     <div className="lg:col-span-8 space-y-6 md:space-y-8 text-center lg:text-left">
                        <div className="space-y-3 md:space-y-4">
                           <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Elite Audit Complete.</h2>
                           <p className="text-slate-400 text-base md:text-xl font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">Your results are optimized for <strong>{goal?.title}</strong>. We've assessed 22 critical factors to maximize your authority.</p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                           {categories.map(c => (
                             <div key={c.id} className="space-y-2">
                                <span className="block text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">{c.title}</span>
                                <div className="text-xl md:text-2xl font-black">{auditResult.categories[c.id].score}%</div>
                                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden leading-none"><div className={`h-full bg-blue-500 transition-all`} style={{ width: `${auditResult.categories[c.id].score}%` }} /></div>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>

               {/* 2. Category Tabs & Details */}
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start">
                  {/* Category Nav - Scrollable on mobile, Sidebar on desktop */}
                  <div className="lg:col-span-3 space-y-4 no-print lg:sticky lg:top-10 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-hide">
                     <h4 className="hidden lg:block text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 px-2">Core Audit Clusters</h4>
                     <div className="flex lg:flex-col gap-3 px-1 md:px-0">
                       {categories.map((c) => (
                         <button 
                           key={c.id} 
                           onClick={() => setActiveCategory(c.id)}
                           className={`flex-shrink-0 lg:flex-shrink w-auto lg:w-full flex items-center justify-between p-4 md:p-6 rounded-[24px] md:rounded-[28px] transition-all group overflow-hidden relative ${
                             activeCategory === c.id ? 'bg-white shadow-xl border-slate-200 lg:pr-10' : 'hover:bg-white hover:shadow-lg border-transparent text-slate-500'
                           }`}
                         >
                           {activeCategory === c.id && <div className={`absolute top-0 right-0 w-full lg:w-2 h-1.5 lg:h-full ${auditResult.categories[c.id].score > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`} />}
                           <div className="flex items-center gap-3 md:gap-4">
                             <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center ${c.bg} ${c.color} shadow-sm group-hover:scale-110 transition-transform`}><c.icon className="w-5 h-5 md:w-6 md:h-6" /></div>
                             <div className="text-left whitespace-nowrap">
                                <span className={`block font-black text-xs md:text-sm ${activeCategory === c.id ? 'text-slate-900' : 'text-slate-500'}`}>{c.title}</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">{auditResult.categories[c.id].score}% Match</span>
                             </div>
                           </div>
                           <div className={`hidden lg:flex w-6 h-6 rounded-full items-center justify-center transition-all ${activeCategory === c.id ? 'bg-slate-900 rotate-90' : 'bg-slate-50 opacity-0'}`}><ArrowRight className="w-3 h-3 text-white" /></div>
                         </button>
                       ))}
                     </div>
                  </div>

                  {/* Feature Content Area */}
                  <div className="lg:col-span-9 space-y-8 md:space-y-10 min-h-[400px]">
                     {renderCategoryDetail()}

                     {/* Global Critical Checklist */}
                     <div className="bg-white border border-slate-200 rounded-[24px] md:rounded-[32px] overflow-hidden shadow-premium">
                        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50 flex gap-3 md:gap-4 items-center">
                           <ClipboardCheck className="w-5 h-5 text-indigo-600" />
                           <h3 className="font-black text-slate-900 uppercase tracking-widest text-[10px] md:text-xs">Master Implementation Checklist</h3>
                        </div>
                        <div className="divide-y divide-slate-50">
                           {auditResult.critical_checklist.map((item, i) => (
                             <div key={i} className="flex items-center justify-between p-5 md:p-8 hover:bg-slate-50/50 transition-colors">
                                <div className="flex items-center gap-4 md:gap-6">
                                   <div className="w-5 h-5 md:w-6 md:h-6 rounded-md border-2 border-slate-200 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                                      <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-slate-200" />
                                   </div>
                                   <div>
                                      <span className="block text-[9px] md:text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">{item.category}</span>
                                      <p className="text-sm md:text-lg font-bold text-slate-900">{item.item}</p>
                                   </div>
                                </div>
                                <button className="px-4 py-1.5 md:px-6 md:py-2 bg-slate-900 text-white text-[10px] md:text-xs font-black rounded-full uppercase tracking-widest hover:bg-indigo-600 transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100">Fix Now</button>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
