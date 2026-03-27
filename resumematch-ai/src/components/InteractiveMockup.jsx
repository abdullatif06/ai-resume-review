import { useState, useEffect } from 'react';
import { 
  Plus, 
  Briefcase, 
  BarChart3, 
  Trophy, 
  Target, 
  Zap, 
  Search, 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  PieChart, 
  Settings,
  Bell,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  Globe
} from 'lucide-react';

export default function InteractiveMockup() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setScore(87), 500);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: 'Overall Match', value: `${score}%`, change: '+12.5%', icon: Target, color: 'bg-gradient-to-br from-indigo-500 to-indigo-600' },
    { label: 'Keyword Coverage', value: '94%', change: '+8.1%', icon: Search, color: 'bg-gradient-to-br from-purple-500 to-purple-600' },
    { label: 'Market Value', value: '$145K', change: '+19.3%', icon: DollarSign, color: 'bg-gradient-to-br from-emerald-400 to-emerald-600' },
    { label: 'Success Rate', value: '1.8%', change: '-0.4%', icon: TrendingUp, color: 'bg-gradient-to-br from-sky-400 to-sky-600' },
  ];

  return (
    <div className="w-full bg-slate-50 border border-slate-200 rounded-[32px] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full min-h-[500px] md:min-h-[600px] animate-scale-in">
      {/* Sidebar - Mock */}
      <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-r border-slate-200 p-6 hidden lg:flex flex-col gap-8">
        <div className="flex items-center gap-2 mb-2">
           <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
           </div>
           <span className="font-bold text-slate-900 tracking-tight">Career Hub</span>
        </div>

        <div className="space-y-1">
          {[
            { name: 'Dashboard', icon: LayoutDashboard },
            { name: 'Role Match', icon: Target },
            { name: 'Job Market', icon: Globe },
            { name: 'Analytics', icon: BarChart3 },
            { name: 'Network', icon: Users },
            { name: 'Settings', icon: Settings },
          ].map((item, idx) => (
            <div 
              key={item.name}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${idx === 0 ? 'bg-slate-100 text-indigo-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}`}
            >
              <item.icon className="w-4.5 h-4.5" />
              {item.name}
            </div>
          ))}
        </div>

        <div className="mt-auto border-t border-slate-100 pt-6 flex items-center gap-3">
           <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
              <img src="https://ui-avatars.com/api/?name=Alex+Carter&background=6366f1&color=fff" alt="User" />
           </div>
           <div>
              <div className="text-xs font-bold text-slate-900 leading-none mb-1">Alex Carter</div>
              <div className="text-[10px] font-medium text-slate-400">Pro Account</div>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 md:p-10 space-y-8 flex flex-col">
        {/* Header Mock */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900">Welcome back, Alex</h2>
            <p className="text-sm text-slate-400 font-medium">Your resume is currently matching <span className="text-indigo-600 font-bold">14 new roles</span> today.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="h-10 px-4 bg-white border border-slate-200 rounded-xl flex items-center gap-2 text-xs font-bold text-slate-600 shadow-sm cursor-pointer hover:bg-slate-50 transition-all">
                <LayoutDashboard className="w-4 h-4" /> Oct 24, 2024
             </div>
             <button className="h-10 w-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                <Bell className="w-4.5 h-4.5" />
             </button>
          </div>
        </div>

        {/* Hero Section of Dashboard - Mocked */}
        <div className="space-y-4">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Resume Statistics</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className={`${stat.color} rounded-[24px] p-6 text-white shadow-lg relative overflow-hidden group cursor-pointer hover:-translate-y-1 transition-all`}>
                   <div className="relative z-10 flex flex-col justify-between h-full min-h-[80px]">
                      <div className="flex items-center justify-between">
                         <span className="text-[11px] font-bold text-white/70 uppercase tracking-widest leading-none">{stat.label}</span>
                         <stat.icon className="w-5 h-5 opacity-40" />
                      </div>
                      <div>
                         <div className="text-3xl font-black tracking-tight mb-1">{stat.value}</div>
                         <div className="text-[11px] font-medium text-white/60">({stat.change})</div>
                      </div>
                   </div>
                   {/* Background Decorative */}
                   <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-x-[-20%] translate-y-[-20%] group-hover:scale-150 transition-transform duration-700" />
                </div>
              ))}
           </div>
        </div>

        {/* Charts Mockup */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 flex-1">
          {/* Main Growth Chart Area */}
          <div className="xl:col-span-2 bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h4 className="font-bold text-slate-900">Career Market Fit</h4>
                  <p className="text-[11px] text-slate-400 font-medium tracking-tight">Predicted role fit for the next 6 months</p>
               </div>
               <select className="h-9 px-3 bg-slate-50 border border-slate-100 rounded-lg text-[11px] font-bold text-slate-500 focus:outline-none">
                  <option>Last 6 months</option>
                  <option>Last year</option>
               </select>
            </div>
            
            {/* SVG Chart Mock */}
            <div className="flex-1 relative min-h-[200px] flex items-end justify-between px-2">
               <svg className="absolute inset-0 w-full h-full pr-4" viewBox="0 0 400 200" preserveAspectRatio="none">
                  <path d="M0,200 L0,180 C20,160 40,170 60,150 C80,130 100,140 120,100 C140,60 160,80 180,70 C200,60 220,90 240,50 C260,10 280,30 300,20 C320,10 340,40 360,30 L400,0 L400,200 Z" fill="url(#fitGradient)" fillOpacity="0.1" />
                  <path d="M0,180 C20,160 40,170 60,150 C80,130 100,140 120,100 C140,60 160,80 180,70 C200,60 220,90 240,50 C260,10 280,30 300,20 C320,10 340,40 360,30 L400,0" fill="none" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="fitGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                    </linearGradient>
                  </defs>
               </svg>
               {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map(m => (
                 <span key={m} className="text-[10px] font-bold text-slate-300 uppercase tracking-widest pb-1 z-10">{m}</span>
               ))}
            </div>
          </div>

          {/* Source Engagement Bar Chart Area */}
          <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">
             <div className="mb-8">
                <h4 className="font-bold text-slate-900">Skill Authority</h4>
                <p className="text-[11px] text-slate-400 font-medium tracking-tight">Top performing domains</p>
             </div>
             
             <div className="space-y-6">
                {[
                  { label: 'Technical Ops', progress: 85, color: 'bg-indigo-500', val: '32%' },
                  { label: 'Cloud Architecture', progress: 70, color: 'bg-sky-500', val: '42%' },
                  { label: 'DevOps & CI/CD', progress: 55, color: 'bg-purple-500', val: '15%' },
                  { label: 'Product Strategy', progress: 40, color: 'bg-emerald-500', val: '11%' },
                ].map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-end">
                       <span className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">{skill.label}</span>
                       <span className="text-[11px] font-bold text-slate-400">{skill.val}</span>
                    </div>
                    <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                       <div 
                         className={`absolute top-0 left-0 h-full ${skill.color} rounded-full transition-all duration-1000 delay-${idx * 200}`}
                         style={{ width: `${skill.progress}%` }}
                       />
                       <div className="absolute top-0 right-0 h-full w-2 bg-white/20" />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
