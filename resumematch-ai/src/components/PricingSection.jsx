import { CheckCircle2, Zap, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PricingSection() {
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      price: "0",
      desc: "Perfect for testing the waters and occasional job updates.",
      features: [
        "3 Resume Analyses / mo",
        "Basic Keyword Optimization",
        "ATS Format Suggestions",
        "Community Support",
      ],
      cta: "Get Started Free",
      accent: "border-slate-200 bg-white",
      button: "bg-slate-900 text-white hover:bg-slate-800"
    },
    {
      name: "Pro",
      price: "19",
      desc: "The complete toolkit for serious career growth and hiring hacks.",
      features: [
        "Unlimited Resume Analyses",
        "Full LinkedIn Audit Suite",
        "AI Interview Match Analysis",
        "Priority 24/7 Support",
        "Exclusive Industry Insights",
        "One-Click ATS Formatting",
      ],
      cta: "Upgrade to Pro",
      isPro: true,
      accent: "border-indigo-500 ring-2 ring-indigo-500/20 bg-indigo-50/30 shadow-indigo-500/10",
      button: "bg-gradient-primary text-white hover:brightness-110 shadow-lg shadow-indigo-500/30"
    }
  ];

  return (
    <div id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">Transparent Pricing</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Invest in your career's future</h2>
          <p className="text-slate-500 max-w-xl mx-auto font-medium">Simple, clear tiers that scale with your job search needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`p-10 rounded-[40px] border flex flex-col justify-between transition-all duration-500 hover:-translate-y-2 group ${plan.accent}`}
            >
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <h3 className="text-xl font-black text-slate-900">{plan.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{plan.desc}</p>
                   </div>
                   {plan.isPro && (
                     <div className="px-3 py-1 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 animate-pulse-slow">
                        <Star className="w-3 h-3 fill-white" /> Recommended
                     </div>
                   )}
                </div>

                <div className="flex items-baseline gap-1">
                   <span className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">${plan.price}</span>
                   <span className="text-slate-400 font-bold text-sm">/month</span>
                </div>

                <ul className="space-y-5">
                   {plan.features.map((feature, i) => (
                     <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.isPro ? 'text-indigo-600' : 'text-slate-400'}`} />
                        <span className="text-sm font-bold text-slate-700">{feature}</span>
                     </li>
                   ))}
                </ul>
              </div>

              <button 
                onClick={() => navigate('/auth')}
                className={`mt-10 w-full h-14 rounded-full text-[13px] font-black uppercase tracking-widest transition-all active:scale-[0.98] ${plan.button}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <Zap className="w-3.5 h-3.5 fill-indigo-400" /> Secure checkout with Stripe. Cancel any time.
           </p>
        </div>
      </div>
    </div>
  );
}
