import { useEffect, useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ProcessScroll from '../components/ProcessScroll';
import PricingSection from '../components/PricingSection';
import { 
  Sparkles, 
  CheckCircle2, 
  Target, 
  Zap, 
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Award,
  Star,
  Play,
  X,
  ChevronRight,
  ShieldCheck,
  MousePointer2,
  Rocket,
  Search,
  Mail,
  Linkedin,
  Globe
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const [showToast, setShowToast] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard', { replace: true });
    }
    
    if (searchParams.get('logout') === 'success') {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [user, loading, navigate, searchParams]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#FDFDFF] flex flex-col font-sans overflow-x-hidden relative">
      {/* Sign out Toast */}
      {showToast && (
        <div className="fixed top-24 right-4 md:right-8 z-[100] animate-scale-in">
          <div className="bg-slate-900 text-white px-4 md:px-6 py-4 rounded-card shadow-2xl flex items-center gap-3 border border-slate-700">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
            <div className="pr-2 md:pr-4">
              <p className="text-sm font-bold">You've been signed out successfully</p>
            </div>
            <button 
              onClick={() => setShowToast(false)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modern Background Decor */}
      <div className="absolute top-0 inset-x-0 h-[800px] pointer-events-none overflow-hidden">
        <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[100px] right-[-150px] w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-0 inset-x-0 bottom-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
      </div>

      {/* Navbar */}
      <nav className="h-20 px-6 md:px-12 flex items-center justify-between sticky top-0 z-[60] bg-white/70 backdrop-blur-xl border-b border-slate-200/60 transition-all">
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-10 h-10 rounded-[12px] bg-gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Sparkles className="w-5.5 h-5.5 text-white" />
          </div>
          <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">ResumeMatch</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-10">
          <a href="#features" className="text-[14px] font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Features</a>
          <a href="#testimonials" className="text-[14px] font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Success Stories</a>
          <a href="#pricing" className="text-[14px] font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/auth" className="hidden sm:block text-[14px] font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest">Login</Link>
          <Link 
            to="/auth" 
            className="px-6 h-11 bg-slate-900 text-white text-[13px] font-black rounded-full hover:bg-slate-800 hover:shadow-xl active:scale-[0.98] transition-all flex items-center uppercase tracking-widest"
          >
            Get started
          </Link>
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <Play className="w-6 h-6 rotate-90" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="absolute top-[88px] left-4 right-4 bg-white/90 backdrop-blur-2xl rounded-[24px] border border-slate-200/50 p-8 flex flex-col gap-6 lg:hidden animate-slide-down shadow-2xl">
            <a href="#features" onClick={() => setShowMobileMenu(false)} className="text-xl font-black text-slate-900 flex items-center justify-between">Features <ChevronRight className="w-5 h-5" /></a>
            <a href="#testimonials" onClick={() => setShowMobileMenu(false)} className="text-xl font-black text-slate-900 flex items-center justify-between">Success Stories <ChevronRight className="w-5 h-5" /></a>
            <a href="#pricing" onClick={() => setShowMobileMenu(false)} className="text-xl font-black text-slate-900 flex items-center justify-between">Pricing <ChevronRight className="w-5 h-5" /></a>
            <hr className="border-slate-100" />
            <Link to="/auth" className="text-xl font-black text-indigo-600">Get Started Free</Link>
          </div>
        )}
      </nav>

      <main className="flex-1 relative z-10 overflow-x-hidden">
        {/* Full-Screen Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center pt-20 pb-32 px-6 relative overflow-hidden">
          <div className="max-w-[1240px] mx-auto flex flex-col items-center text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100 mb-10 animate-fade-in shadow-sm">
              <Zap className="w-4 h-4 fill-indigo-600" />
              <span className="text-[11px] font-black tracking-[0.1em] uppercase">Supercharged by Gemini 1.5 Pro</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[1] mb-8 md:mb-10 max-w-[1000px]">
              Land the role. <br />
              <span className="text-gradient">Beat the algorithm.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-2xl leading-relaxed font-medium">
              Analyze your resume with precision. Identify keyword gaps, optimize for ATS, and transform your bullets into metric-driven achievements.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-5 mb-24">
              <Link 
                to="/auth" 
                className="px-10 h-14 bg-gradient-primary text-white text-base font-black rounded-full flex items-center gap-3 shadow-2xl shadow-indigo-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest text-[13px]"
              >
                Launch your analysis <Rocket className="w-5 h-5" />
              </Link>
            </div>

            {/* Static Workflow Infographic */}
            <div className="w-full relative group perspective-1000 max-w-[1000px] mx-auto">
              <div className="absolute inset-0 bg-indigo-600/5 rounded-[40px] blur-3xl -z-10 group-hover:bg-indigo-600/10 transition-colors" />
              
              <div className="w-full transition-all duration-700 ease-out transform group-hover:translate-y-[-10px]">
                 <img 
                   src="/images/the-workflow-hero.jpeg" 
                   alt="ResumeMatch Workflow: Upload -> AI Analysis -> Match Score"
                   className="w-full h-auto rounded-[32px] shadow-2xl border border-slate-100/50 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                 />
              </div>

              {/* Action Hint */}
              <div className="mt-12 flex items-center justify-center gap-3 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                 <MousePointer2 className="w-4 h-4 animate-bounce" /> Your journey to a perfect resume starts here
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-slate-400 animate-fade-in opacity-50">
             <span className="text-[10px] font-black uppercase tracking-widest">Scroll to explore</span>
             <div className="w-[1px] h-12 bg-gradient-to-b from-slate-400 to-transparent" />
          </div>
        </section>

        {/* Features Section - Redesigned */}
        <section id="features" className="py-32 md:py-48 bg-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-50/50 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-[1240px] mx-auto px-6">
            <div className="text-center mb-24 space-y-4">
              <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-200/60">Toolkit Overview</div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Built for the high-performance engineer</h2>
              <p className="text-slate-500 max-w-xl mx-auto font-medium">Stop guessing what recruiters want. Our AI simulates the hiring manager's perspective.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { 
                  title: 'Advanced Match Score', 
                  desc: 'A multi-dimensional analysis of your profile context, experience weight, and role alignment.',
                  icon: Target,
                  accent: 'bg-indigo-600 shadow-indigo-500/40',
                  light: 'bg-indigo-50'
                },
                { 
                  title: 'Deep Keyword Audit', 
                  desc: 'We extract semantic requirements from job descriptions and tell you exactly what you\'re missing.',
                  icon: Search,
                  accent: 'bg-sky-500 shadow-sky-500/40',
                  light: 'bg-sky-50'
                },
                { 
                  title: 'Metric Rewriter', 
                  desc: 'Transform passive duties into data-backed outcomes that catch the eye of top-tier companies.',
                  icon: BrainCircuit,
                  accent: 'bg-emerald-500 shadow-emerald-500/40',
                  light: 'bg-emerald-50'
                }
              ].map((feature, idx) => (
                <div key={idx} className="bg-white p-10 rounded-[32px] border border-slate-200/60 hover:border-indigo-200 transition-all group relative hover:-translate-y-2 duration-500 shadow-sm hover:shadow-2xl">
                   <div className={`w-14 h-14 rounded-2xl ${feature.light} flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500`}>
                      <feature.icon className={`w-7 h-7 text-slate-900`} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{feature.title}</h3>
                   <p className="text-slate-500 text-[15px] leading-relaxed font-medium mb-8">{feature.desc}</p>
                   <div className={`h-1.5 w-12 rounded-full ${feature.accent}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trusted By Section - Infinite Marquee */}
        <section className="py-20 border-y border-slate-100 bg-slate-50/30 overflow-hidden">
           <div className="max-w-[1240px] mx-auto px-6 mb-12 text-center">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Professionals HIRED BY TOP COMPANIES</p>
           </div>
           
           <div className="flex gap-12 whitespace-nowrap animate-marquee hover:[animation-play-state:paused] pointer-events-none select-none">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-24 items-center justify-around min-w-full italic text-3xl md:text-5xl font-black text-slate-200 uppercase tracking-tighter transition-all">
                  <span className="hover:text-slate-400">KFC</span>
                  <span className="hover:text-slate-400">NASA</span>
                  <span className="hover:text-slate-400">Apple</span>
                  <span className="hover:text-slate-400">Harvard</span>
                  <span className="hover:text-slate-400">Unilever</span>
                  <span className="hover:text-slate-400">Pepsi</span>
                  <span className="hover:text-slate-400">Google</span>
                  <span className="hover:text-slate-400">Coca-Cola</span>
                  <span className="hover:text-slate-400">Amazon</span>
                  <span className="hover:text-slate-400">Nike</span>
                </div>
              ))}
           </div>
        </section>

        {/* Testimonials - Refined Grid */}
        <section id="testimonials" className="py-24 md:py-32 bg-white">
          <div className="max-w-[1240px] mx-auto px-6">
            <div className="flex flex-col md:flex-row items-end justify-between gap-10 mb-20">
              <div className="max-w-xl space-y-4">
                <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">Success Stories</div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">Hear it from our successful members</h2>
              </div>
              <div className="flex items-center gap-4 p-6 bg-slate-50 rounded-[32px] border border-slate-100 shadow-inner">
                <div className="flex -space-x-3">
                   {[...Array(4)].map((_, i) => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                   ))}
                </div>
                <div>
                   <div className="text-lg font-black text-slate-900">48,000+</div>
                   <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Members</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: 'Sarah Jenkins', role: 'SWE @ Google', text: '"Identified missing context in my distributed systems experience. Got the interview within 48 hours."' },
                { name: 'Michael Klein', role: 'Product @ Stripe', text: '"The metric-based bullet point rewriter transformed my profile from flat to high-impact instantly."' },
                { name: 'Alex Thompson', role: 'Design Lead @ Adobe', text: '"The most professional tool I\'ve ever used. The AI feedback is constructive, accurate, and actionable."' }
              ].map((t, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-10 rounded-[40px] flex flex-col justify-between hover:shadow-premium transition-all duration-500 hover:-translate-y-2 group">
                  <div className="space-y-6">
                    <div className="flex text-amber-400 gap-0.5">
                       {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
                    </div>
                    <p className="text-slate-700 text-lg leading-relaxed font-bold italic">
                       {t.text}
                    </p>
                  </div>
                  <div className="mt-12 pt-8 border-t border-slate-50 flex items-center gap-4">
                     <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black shadow-sm group-hover:scale-110 transition-transform">
                        {t.name.split(' ').map(n=>n[0]).join('')}
                     </div>
                     <div>
                        <div className="text-[15px] font-black text-slate-900">{t.name}</div>
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.role}</div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section replacing the final CTA */}
        <PricingSection />
      </main>

      {/* Footer - Modern & Clean */}
      <footer className="bg-white border-t border-slate-200 pt-24 pb-12 px-8">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 mb-20">
          <div className="md:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
                  <Sparkles className="w-5.5 h-5.5 text-white" />
               </div>
               <span className="text-2xl font-black text-slate-900">ResumeMatch</span>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed">
              Precision AI tools for the modern career journey. We help you translate your experience into the metrics recruiters search for.
            </p>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product</h4>
            <ul className="space-y-4 text-[14px] font-bold text-slate-900">
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Features</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Career Hub</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Pricing</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Company</h4>
            <ul className="space-y-4 text-[14px] font-bold text-slate-900">
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Success Stories</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a></li>
               <li><a href="#" className="hover:text-indigo-600 transition-colors">Terms</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact</h4>
             <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-[28px] space-y-4">
                <div className="flex items-center gap-3 text-slate-900 font-bold text-[14px]">
                   <Mail className="w-4 h-4 text-slate-400" /> support@resumematch.ai
                </div>
                <p className="text-[12px] text-slate-500 font-medium">Have questions? Our support team is here 24/7 for our Pro members.</p>
             </div>
          </div>
        </div>
        
        <div className="max-w-[1240px] mx-auto pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="text-[13px] font-bold text-slate-400">© 2024 ResumeMatch AI. Precision Career Intelligence.</div>
           <div className="flex items-center gap-8">
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors shadow-sm"><Globe className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-slate-900 transition-colors shadow-sm"><Linkedin className="w-5 h-5" /></a>
           </div>
        </div>
      </footer>
    </div>
  );
}
