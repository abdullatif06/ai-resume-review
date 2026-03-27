import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useAnalyses } from '../hooks/useAnalyses';
import { 
  Crown, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  ShieldCheck, 
  Lock, 
  Zap,
  Star,
  Sparkles,
  CreditCard
} from 'lucide-react';

export default function Upgrade() {
  const { user } = useAuth();
  const { analyses } = useAnalyses();
  const navigate = useNavigate();
  
  const [isUpgrading, setIsUpgrading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const analysisCount = analyses.length;
  const limit = 3;
  const usagePercent = Math.min((analysisCount / limit) * 100, 100);

  const handleUpgrade = async () => {
    setIsUpgrading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const { error } = await supabase.auth.updateUser({
        data: { plan: 'pro', upgrade_date: new Date().toISOString() }
      });
      
      if (error) throw error;
      
      setIsSuccess(true);
      
      // Auto-redirect after success overlay
      setTimeout(() => {
        navigate('/dashboard');
      }, 2500);
    } catch (err) {
      setIsUpgrading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center animate-fade-in overflow-hidden">
        {/* Confetti Animation Elements */}
        {[...Array(30)].map((_, i) => (
          <div 
            key={i} 
            className={`absolute w-3 h-3 rounded-sm animate-confetti opacity-80`}
            style={{
              backgroundColor: ['#7C3AED', '#0EA5E9', '#F59E0B', '#10B981', '#F43F5E'][i % 5],
              left: `${Math.random() * 100}%`,
              top: `-20px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}

        <div className="relative z-10 text-center space-y-6 max-w-md px-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto shadow-lg animate-scale-in">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">You're now a Pro member!</h2>
            <p className="text-slate-500 font-medium leading-relaxed">Enjoy unlimited analyses and all premium features. Your career is officially supercharged.</p>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full h-14 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            Go to dashboard <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 animate-fade-in">
      {/* TOP SECTION: Hero */}
      <section className="pt-8 md:pt-12 pb-12 md:pb-16 text-center space-y-4 md:space-y-6 px-4">
        <div className="inline-flex w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-400 to-coral-500 rounded-2xl items-center justify-center shadow-lg shadow-amber-500/20">
           <Crown className="w-6 h-6 md:w-8 md:h-8 text-white" />
        </div>
        <div className="space-y-3">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            Unlock the full power <br className="sm:hidden" /> of ResumeMatch
          </h1>
          <p className="text-sm md:text-[17px] text-slate-500 max-w-[560px] mx-auto font-medium leading-relaxed">
            You're on the Free plan. Upgrade to Pro and get unlimited AI-powered resume analyses, advanced insights, and priority support.
          </p>
        </div>

        {/* Usage Bar */}
        <div className="max-w-[320px] md:max-w-[400px] mx-auto space-y-2 md:space-y-3 pt-4">
          <div className="flex justify-between items-end text-[10px] md:text-sm font-bold">
             <span className="text-slate-400 uppercase tracking-widest text-[9px] md:text-[11px]">{analysisCount} / {limit} free analyses used</span>
             <span className={analysisCount >= limit ? 'text-coral-500' : 'text-amber-500'}>
               {analysisCount >= limit ? 'Limit reached' : 'Trial in progress'}
             </span>
          </div>
          <div className="w-full h-1.5 md:h-2 bg-slate-100 rounded-full overflow-hidden">
             <div 
               className={`h-full transition-all duration-1000 rounded-full ${analysisCount >= limit ? 'bg-gradient-to-r from-coral-500 to-red-600' : 'bg-gradient-to-r from-amber-400 to-amber-600'}`}
               style={{ width: `${usagePercent}%` }}
             />
          </div>
        </div>
      </section>

      {/* MIDDLE SECTION: Plan Comparison */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-[800px] mx-auto px-4 relative">
        {/* FREE Card */}
        <div className="bg-white border border-slate-200 rounded-[24px] md:rounded-card p-6 md:p-8 flex flex-col shadow-sm">
           <div className="mb-4 md:mb-6 space-y-1">
              <span className="text-[9px] md:text-[10px] font-black text-slate-400 tracking-[0.2em] uppercase">Current Plan</span>
              <h3 className="text-xl md:text-2xl font-black text-slate-900">Free Tier</h3>
           </div>
           <div className="text-3xl md:text-4xl font-black text-slate-900 mb-6 md:mb-8">$0 <span className="text-sm font-medium text-slate-400">/ month</span></div>
           
           <div className="h-px bg-slate-100 mb-6 md:mb-8" />
           
           <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-1">
              {[
                '3 analyses per month',
                'Basic ATS match score',
                'Missing keywords list',
                'Standard templates'
              ].map(f => (
                <li key={f} className="flex items-center gap-3 text-xs md:text-sm text-slate-500 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-slate-300" /> {f}
                </li>
              ))}
           </ul>
           
           <button disabled className="w-full h-12 bg-slate-50 border border-slate-100 text-slate-400 font-bold rounded-btn cursor-not-allowed">
              Current Plan
           </button>
        </div>

        {/* PRO Card */}
        <div className="relative">
          {/* RECOMMENDED Badge */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 bg-gradient-to-r from-amber-400 to-coral-500 text-white text-[11px] font-black tracking-widest uppercase rounded-full shadow-lg">
             Recommended
          </div>
          
          <div className="h-full bg-white rounded-card p-8 flex flex-col shadow-2xl border-2 border-transparent relative overflow-hidden group">
             {/* Gradient Border Hack */}
             <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-coral-500 -z-10 opacity-10 group-hover:opacity-20 transition-opacity" />
             <div className="absolute inset-[2px] bg-white rounded-[14px] -z-10" />

             <div className="mb-6 space-y-1">
                <span className="text-[10px] font-black text-amber-500 tracking-[0.2em] uppercase">Premium AI</span>
                <h3 className="text-2xl font-black text-slate-900">Pro Power</h3>
             </div>
             <div className="text-4xl font-black text-amber-500 mb-8">$12 <span className="text-sm font-medium text-slate-400">/ month</span></div>
             
             <div className="h-px bg-slate-100 mb-8" />
             
             <ul className="space-y-4 mb-10 flex-1">
                {[
                  ['Unlimited', 'analyses'],
                  ['Deep', 'keyword gap analysis'],
                  ['AI', 'bullet point rewriter'],
                  ['Match', 'breakdown chart'],
                  ['Export', 'optimized PDF'],
                  ['LinkedIn', 'profile audit'],
                  ['Priority', 'AI support']
                ].map(([bold, rest]) => (
                  <li key={bold} className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 fill-emerald-50" /> 
                    <span><strong className="font-bold">{bold}</strong> {rest}</span>
                  </li>
                ))}
             </ul>
             
             <button 
               onClick={handleUpgrade}
               disabled={isUpgrading}
               className="w-full h-14 bg-gradient-to-r from-amber-400 to-coral-500 text-white font-black rounded-btn shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 uppercase tracking-wider text-xs"
             >
                {isUpgrading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Upgrade to Pro — $12/month →'}
             </button>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION: Payment Area */}
      <section className="mt-16 text-center space-y-8">
         <div className="max-w-[520px] mx-auto space-y-6">
            <div className="flex flex-col items-center gap-4">
               <div className="flex gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                  <CreditCard className="w-8 h-8" />
                  <div className="w-8 h-8 bg-slate-200 rounded-sm" />
                  <div className="w-8 h-8 bg-slate-300 rounded-sm" />
               </div>
               <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  <ShieldCheck className="w-3.5 h-3.5" /> SECURE 256-BIT SSL ENCRYPTION
               </div>
            </div>
            
            <p className="text-[13px] text-slate-400 font-medium">
               Cancel anytime · No hidden fees · Instant access
            </p>

            <Link to="/dashboard" className="inline-block text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
               Maybe later
            </Link>
         </div>
      </section>

      {/* Add Confetti CSS to Index.css if needed, but here's an inline keyframe approach for small components */}
      <style>{`
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-confetti {
          animation: confetti linear infinite;
        }
      `}</style>
    </div>
  );
}
