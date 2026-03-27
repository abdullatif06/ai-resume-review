import { useState, useEffect, useRef } from 'react';
import { 
  FileText, 
  Search, 
  BrainCircuit, 
  Trophy, 
  ArrowDown, 
  CheckCircle2, 
  Zap,
  ShieldCheck,
  MousePointer2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function ProcessScroll() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    let intervalId;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Play animation only when visible
          intervalId = setInterval(() => {
            setActiveStep((prev) => (prev < 3 ? prev + 1 : 0));
          }, 4000);
        } else {
          clearInterval(intervalId);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      clearInterval(intervalId);
    };
  }, []);

  const steps = [
    {
      title: "Share your Resume",
      desc: "Simply upload your PDF. We use secure encryption to ensure your data stays 100% private.",
      icon: FileText,
      accent: "bg-indigo-600",
      visual: (
        <div className="flex flex-col items-center justify-center h-full p-8 animate-fade-in">
           <div className={`w-32 h-44 bg-white rounded-2xl shadow-premium border-2 border-slate-50 flex flex-col items-center justify-center gap-4 transition-all duration-1000 ${activeStep === 0 ? 'scale-105 shadow-2xl translate-y-0' : 'scale-90 opacity-40 translate-y-10'}`}>
              <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center">
                 <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="space-y-2 w-full px-5">
                 <div className="h-1.5 w-full bg-slate-50 rounded-full" />
                 <div className="h-1.5 w-[70%] bg-slate-50 rounded-full" />
              </div>
           </div>
           <div className={`mt-8 px-4 py-2 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/20 transition-all duration-700 ${activeStep === 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Secure Upload
           </div>
        </div>
      )
    },
    {
      title: "Smart AI Audit",
      desc: "Our localized Gemini assistant reads your resume like a hiring manager would, finding hidden potential.",
      icon: BrainCircuit,
      accent: "bg-purple-600",
      visual: (
        <div className="flex flex-col items-center justify-center h-full p-8 animate-fade-in relative">
           <div className={`w-40 h-56 bg-slate-900 rounded-2xl shadow-2xl relative overflow-hidden transition-all duration-1000 ${activeStep === 1 ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
              <div className="absolute inset-x-0 h-1 bg-indigo-500 shadow-[0_0_15px_#6366f1] animate-scan-line top-0 z-20" />
              <div className="p-4 space-y-3 opacity-30">
                 <div className="h-2 w-20 bg-white/40 rounded-full" />
                 <div className="space-y-1.5">
                    {[...Array(8)].map((_, i) => <div key={i} className="h-1 w-full bg-white/10 rounded-full" />)}
                 </div>
              </div>
           </div>
           <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center transition-all duration-1000 ${activeStep === 1 ? 'scale-110 opacity-100' : 'scale-0 opacity-0'}`}>
              <Sparkles className="w-8 h-8 text-indigo-400" />
           </div>
        </div>
      )
    },
    {
      title: "Discover Strengths",
      desc: "We extract your top skills and map them to industry trends, pinpointing exactly where you shine.",
      icon: Search,
      accent: "bg-sky-500",
      visual: (
        <div className="flex flex-col items-center justify-center h-full p-8 animate-fade-in">
           <div className="flex flex-wrap gap-2 justify-center max-w-[200px]">
              {['AWS', 'Strategy', 'React', 'Management'].map((skill, i) => (
                <div 
                  key={i} 
                  className={`px-4 py-2 bg-white border border-slate-100 rounded-xl shadow-lg text-[10px] font-black text-slate-800 transition-all duration-700 ${activeStep === 2 ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                   {skill}
                </div>
              ))}
           </div>
           <div className={`mt-6 w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center transition-all duration-700 ${activeStep === 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              <Search className="w-6 h-6 text-sky-500" />
           </div>
        </div>
      )
    },
    {
      title: "Get Hired Faster",
      desc: "Receive actionable tips and a professional match score to dominate your next interview.",
      icon: Trophy,
      accent: "bg-emerald-500",
      visual: (
        <div className="flex flex-col items-center justify-center h-full p-8 animate-fade-in relative">
           <div className={`w-40 h-40 rounded-full border-[10px] border-slate-50 bg-white shadow-premium flex flex-col items-center justify-center transition-all duration-1000 ${activeStep === 3 ? 'scale-100 opacity-100 rotate-0' : 'scale-50 opacity-0 rotate-90'}`}>
              <div className="text-4xl font-black text-slate-900 tracking-tighter">94%</div>
              <div className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mt-1">Excellent Fit</div>
           </div>
           <div className={`absolute -bottom-2 px-6 py-2 bg-emerald-500 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl transition-all duration-1000 delay-300 ${activeStep === 3 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              VERIFIED
           </div>
        </div>
      )
    }
  ];

  return (
    <div ref={containerRef} className="w-full space-y-10 md:space-y-0 md:flex md:items-start md:gap-16">
      {/* Narrative Side */}
      <div className="w-full md:w-[45%] space-y-3">
        {steps.map((step, index) => (
          <div 
            key={index}
            className={`p-6 md:p-8 rounded-[32px] cursor-pointer transition-all duration-500 border-2 ${activeStep === index ? 'bg-white border-indigo-100 shadow-2xl translate-x-1 md:translate-x-4' : 'opacity-40 hover:opacity-60 border-transparent translate-x-0'}`}
            onClick={() => setActiveStep(index)}
          >
            <div className="flex items-start gap-5">
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 shadow-sm ${activeStep === index ? step.accent + ' text-white scale-110' : 'bg-canvas text-slate-300'}`}>
                <step.icon className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div className="space-y-1.5 flex-1 min-w-0">
                <h4 className={`text-lg md:text-xl font-bold transition-all duration-500 ${activeStep === index ? 'text-slate-900' : 'text-slate-400'}`}>
                  {step.title}
                </h4>
                <p className={`text-xs md:text-sm font-medium leading-relaxed transition-all duration-500 ${activeStep === index ? 'text-slate-500' : 'text-slate-300'}`}>
                   {step.desc}
                </p>
              </div>
              {activeStep === index && <ArrowRight className="w-5 h-5 text-indigo-400 mt-2 shrink-0 hidden md:block" />}
            </div>
          </div>
        ))}
      </div>

      {/* Visual Side */}
      <div className="w-full md:w-[55%] h-[400px] md:h-[600px] bg-canvas rounded-[40px] md:rounded-[56px] border-[6px] md:border-[10px] border-white shadow-premium overflow-hidden sticky top-32">
         {/* Background pattern - simplified for memory */}
         <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
         
         <div className="relative h-full w-full">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${activeStep === index ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-90 pointer-events-none'}`}
              >
                 {step.visual}
              </div>
            ))}
         </div>

         {/* Trust badge */}
         <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 p-5 md:p-6 glass rounded-[24px] md:rounded-[32px] flex items-center gap-4 border border-white/40 shadow-2xl">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
               <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
               <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Secure Protocol</div>
               <div className="text-xs font-bold text-slate-900 leading-none">Privacy Guaranteed</div>
            </div>
         </div>
      </div>
    </div>
  );
}
