import { useEffect, useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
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
  X
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showToast, setShowToast] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard', { replace: true });
    }
    
    if (searchParams.get('logout') === 'success') {
      setShowToast(true);
      // Clean up the URL
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('logout');
      setSearchParams(newParams, { replace: true });
      
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [user, loading, navigate, searchParams, setSearchParams]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-canvas flex flex-col font-sans overflow-x-hidden relative">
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
      {/* Blurred decorative blobs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[400px] left-[-150px] w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <nav className="h-20 px-6 md:px-8 flex items-center justify-between sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">ResumeMatch</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#features" className="text-[15px] font-medium text-slate-600 hover:text-purple-600 transition-colors">Features</a>
          <a href="#testimonials" className="text-[15px] font-medium text-slate-600 hover:text-purple-600 transition-colors">Testimonials</a>
          <a href="#pricing" className="text-[15px] font-medium text-slate-600 hover:text-purple-600 transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/auth" className="hidden sm:block text-[15px] font-semibold text-slate-600 hover:text-slate-900 transition-colors">Sign in</Link>
          <Link 
            to="/auth" 
            className="px-4 md:px-6 h-11 bg-gradient-primary text-white text-[14px] font-bold rounded-btn hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center shadow-button"
          >
            Get started free
          </Link>
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg md:hidden"
          >
            {showMobileMenu ? <X className="w-6 h-6" /> : <Play className="w-6 h-6 rotate-90" />} {/* Using Play as a placeholder for Menu if Menu not available, but let's assume lucide icons are there */}
          </button>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="absolute top-20 left-0 right-0 bg-white border-b border-slate-200 p-6 flex flex-col gap-6 md:hidden animate-slide-down">
            <a href="#features" onClick={() => setShowMobileMenu(false)} className="text-[16px] font-bold text-slate-900">Features</a>
            <a href="#testimonials" onClick={() => setShowMobileMenu(false)} className="text-[16px] font-bold text-slate-900">Testimonials</a>
            <a href="#pricing" onClick={() => setShowMobileMenu(false)} className="text-[16px] font-bold text-slate-900">Pricing</a>
            <hr className="border-slate-100" />
            <Link to="/auth" className="text-[16px] font-bold text-purple-600">Sign in</Link>
          </div>
        )}
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-16 md:pt-24 pb-24 md:pb-32 px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-purple-600 rounded-pill border border-purple-200 mb-8 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] md:text-[12px] font-bold tracking-wide uppercase">Powered by Gemini AI</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] md:leading-[1.05] mb-6 md:mb-8 max-w-[900px]">
              Land your dream job <span className="text-gradient">faster.</span>
            </h1>

            <p className="text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
              Analyze your resume with AI precision. Get instant ATS scores, identify missing keywords, and rewrite your story for maximum impact.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
              <Link 
                to="/auth" 
                className="px-8 h-12 bg-gradient-primary text-white text-base font-bold rounded-btn flex items-center gap-2 shadow-button hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Get started free <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 h-12 border-2 border-slate-200 bg-white text-slate-900 text-base font-bold rounded-btn flex items-center gap-2 hover:bg-slate-50 transition-all">
                <Play className="w-4 h-4 fill-slate-900" /> Watch demo
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col items-center gap-4 mb-16">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gradient-primary overflow-hidden shadow-sm flex items-center justify-center text-white text-[10px] font-bold">
                     UI
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                  48k+
                </div>
              </div>
              <p className="text-[13px] font-semibold text-slate-500">
                Trusted by 48,000+ job seekers globally <span className="text-amber-500 ml-1">★★★★★</span>
              </p>
            </div>

            {/* Hero Visual */}
            <div className="w-full max-w-[1000px] bg-white rounded-[24px] border border-slate-200 shadow-2xl p-4 md:p-6 transition-transform hover:scale-[1.01] duration-500">
              <div className="rounded-[16px] overflow-hidden bg-canvas aspect-[16/9] relative group">
                <img 
                  src="/dashboard_preview.png" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-[12px] font-bold text-purple-600 uppercase tracking-[0.2em] mb-4 block">Capabilities</span>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything you need to beat the ATS</h2>
              <p className="text-slate-600 max-w-xl mx-auto">Our toolkit is designed by career experts and AI engineers to give you a competitive edge.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-card border border-slate-200 hover:border-purple-300 hover:shadow-premium transition-all group hover:-translate-y-1 duration-300">
                <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:bg-purple-600">
                  <Target className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">Smart Match Score</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">Instant semantic analysis of how your profile fits the role, identifying gaps in seconds.</p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-card border border-slate-200 hover:border-sky-300 hover:shadow-premium transition-all group hover:-translate-y-1 duration-300">
                <div className="w-14 h-14 rounded-xl bg-sky-100 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:bg-sky-500">
                  <TrendingUp className="w-7 h-7 text-sky-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">Keyword Extraction</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">Never miss a critical skill again. We highlight exactly what industry terms recruiters are searching for.</p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-card border border-slate-200 hover:border-emerald-300 hover:shadow-premium transition-all group hover:-translate-y-1 duration-300">
                <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:bg-emerald-500">
                  <BrainCircuit className="w-7 h-7 text-emerald-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">AI Bullet Rewriting</h3>
                <p className="text-slate-600 text-[15px] leading-relaxed">Transform passive duties into impactful achievements with our context-aware AI editor.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Section (Dark) */}
        <section id="testimonials" className="py-32 bg-slate-900 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,#7C3AED_0%,transparent_40%)] opacity-[0.05]" />
          
          <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20">
              <div className="max-w-xl">
                <h2 className="text-4xl font-bold text-white mb-4">Loved by job seekers at top tech companies</h2>
                <p className="text-slate-400">Join thousands of software engineers, designers, and managers who landed roles at Google, Stripe, and Meta.</p>
              </div>
              <div className="flex gap-2">
                 <Award className="w-10 h-10 text-white/20" />
                 <Star className="w-10 h-10 text-white/20" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-slate-800 p-8 rounded-card border border-slate-700 border-l-4 border-l-purple-600">
                <div className="flex text-amber-500 mb-6 font-bold text-lg">★★★★★</div>
                <p className="text-slate-300 mb-8 italic leading-relaxed font-medium">"ResumeMatch helped me identify that I was missing 'Distributed Systems' as a keyword. Added it, and got an interview at AWS the next day."</p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-[10px] font-bold">SJ</div>
                   <div>
                      <div className="text-white font-bold">Sarah Jenkins</div>
                      <div className="text-slate-500 text-xs mt-0.5">Software Engineer @ AWS</div>
                   </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-slate-800 p-8 rounded-card border border-slate-700 border-l-4 border-l-sky-500">
                <div className="flex text-amber-500 mb-6 font-bold text-lg">★★★★★</div>
                <p className="text-slate-300 mb-8 italic leading-relaxed font-medium">"The AI bullet rewriter is magic. It made my mundane project descriptions sound like executive achievements. Absolutely worth it."</p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-gradient-info flex items-center justify-center text-white text-[10px] font-bold">MK</div>
                   <div>
                      <div className="text-white font-bold">Michael Klein</div>
                      <div className="text-slate-500 text-xs mt-0.5">Product Manager @ Stripe</div>
                   </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-slate-800 p-8 rounded-card border border-slate-700 border-l-4 border-l-emerald-500">
                <div className="flex text-amber-500 mb-6 font-bold text-lg">★★★★★</div>
                <p className="text-slate-300 mb-8 italic leading-relaxed font-medium">"Everything was so professional. The analytics matched exactly what recruiters were telling me in feedback loops."</p>
                <div className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-gradient-success flex items-center justify-center text-white text-[10px] font-bold">AT</div>
                   <div>
                      <div className="text-white font-bold">Alex Thompson</div>
                      <div className="text-slate-500 text-xs mt-0.5">UI/UX Designer @ Meta</div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-32 bg-canvas">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Transparent Pricing</h2>
              <p className="text-slate-600">Start free and upgrade when you're serious about the climb.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Plan */}
              <div className="bg-white p-10 rounded-card border border-slate-200 flex flex-col items-center">
                <span className="text-slate-500 font-bold text-sm mb-4 uppercase tracking-[0.1em]">Free Plan</span>
                <div className="text-5xl font-extrabold text-slate-900 mb-8">$0<span className="text-lg text-slate-400 font-medium">/forever</span></div>
                <ul className="space-y-4 mb-10 w-full">
                  {[ '3 Analyses per month', 'Basic match score', 'Keyword identification', 'Community support' ].map(f => (
                    <li key={f} className="flex items-center gap-3 text-slate-600 text-[15px]">
                      <CheckCircle2 className="w-5 h-5 text-slate-300" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/auth" className="w-full h-12 border-2 border-slate-200 text-slate-900 font-bold rounded-btn flex items-center justify-center hover:bg-slate-50 transition-all">
                  Get started
                </Link>
              </div>

              {/* Pro Plan */}
              <div className="bg-slate-900 p-[2px] rounded-card relative group transition-transform hover:scale-[1.02] duration-300 shadow-2xl">
                {/* Gradient Border Trick */}
                <div className="absolute inset-0 bg-gradient-gold rounded-card opacity-100" />
                <div className="bg-slate-900 rounded-card p-10 relative z-10 flex flex-col items-center h-full">
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">Most Popular</div>
                  <span className="text-slate-400 font-bold text-sm mb-4 uppercase tracking-[0.1em]">Pro Plan</span>
                  <div className="text-5xl font-extrabold text-white mb-8">$19<span className="text-lg text-slate-500 font-medium">/mo</span></div>
                  <ul className="space-y-4 mb-10 w-full">
                    {[ 'Unlimited AI analyses', 'Priority Gemini 1.5 Pro access', 'AI Bullet rewriting', 'Direct PDF downloads', 'Priority human support' ].map(f => (
                      <li key={f} className="flex items-center gap-3 text-white text-[15px]">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/auth" className="w-full h-12 bg-gradient-gold text-white font-bold rounded-btn flex items-center justify-center shadow-lg transition-transform active:scale-95">
                    Upgrade to Pro <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6">
          <div className="max-w-[1200px] mx-auto bg-slate-900 rounded-[32px] p-12 md:p-24 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none translate-x-[50%] translate-y-[-50%]" />
            <div className="relative z-10 flex flex-col items-center">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight">Ready to transform your<br/>application strategy?</h1>
              <p className="text-slate-400 text-lg mb-12 max-w-xl">Join thousand of professionals and get your AI-powered resume review today.</p>
              <Link 
                to="/auth" 
                className="px-10 h-14 bg-gradient-primary text-white text-[17px] font-bold rounded-btn flex items-center gap-2 shadow-button hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                Start for free today <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10 px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">ResumeMatch</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed">
              Empowering job seekers with state-of-the-art AI editorial intelligence to beat the ATS and land dream roles.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
               <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
               <li><a href="#" className="hover:text-white transition-colors">AI Guide</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
               <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
               <li><a href="#" className="hover:text-white transition-colors">GDPR</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-slate-800">
           <div className="text-slate-600 text-[13px] font-medium">© 2024 ResumeMatch AI. All rights reserved.</div>
           <div className="bg-slate-800 px-4 py-2 rounded-pill border border-slate-700 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-slate-300 text-[11px] font-bold tracking-widest uppercase">System Operational</span>
           </div>
        </div>
      </footer>
    </div>
  );
}
