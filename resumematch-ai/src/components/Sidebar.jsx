import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePlan } from '../hooks/usePlan';
import { useAnalyses } from '../hooks/useAnalyses';
import { 
  LayoutDashboard, 
  PlusCircle, 
  User,
  Settings as SettingsIcon, 
  LogOut,
  Zap,
  Sparkles,
  FileText,
  Clock,
  HelpCircle,
  CheckCircle2,
  Lock,
  X
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const { analyses } = useAnalyses();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: PlusCircle, label: 'New Analysis', path: '/new' },
    { icon: FileText, label: 'My Resumes', path: '/resumes' },
    { icon: Clock, label: 'History', path: '/history' },
    { icon: Sparkles, label: 'LinkedIn Audit', path: '/linkedin', isPro: true },
    { icon: User, label: 'Profile', path: '/profile' },
    { icon: SettingsIcon, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/?logout=success');
  };

  const handleHelp = () => {
    // Show a simple alert as a toast placeholder
    alert('Help Center coming soon');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-[260px] bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static h-full
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Logo & Close Button */}
      <div className="p-6 mb-2 flex items-center justify-between">
        <Link 
          to="/" 
          onClick={onClose}
          className="flex items-center gap-3 hover:opacity-85 transition-opacity cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">ResumeMatch</span>
        </Link>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={`flex items-center justify-between px-3 h-10 rounded-input transition-all duration-200 group ${
              isActive(item.path)
                ? 'bg-gradient-primary text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <item.icon className={`w-[18px] h-[18px] ${isActive(item.path) ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
              <span className="text-sm font-medium">{item.label}</span>
            </div>
            {item.isPro && !isPro && (
              <Lock className="w-3 h-3 text-slate-500 group-hover:text-amber-500 transition-colors" />
            )}
          </Link>
        ))}
      </nav>

      <div className="px-4 mb-6">
        <div className="h-px bg-slate-800 mb-6" />
        
        {/* Pro Status / Upgrade Card */}
        {isPro ? (
          <div className="px-3 py-4 bg-emerald-500/10 border border-emerald-500/20 rounded-card flex flex-col gap-1">
            <div className="flex items-center gap-2 text-emerald-500">
               <CheckCircle2 className="w-4 h-4" />
               <span className="text-xs font-bold uppercase tracking-wider">Pro Member</span>
            </div>
            <span className="text-[10px] text-emerald-500/60 font-medium">Plan renews in 28 days</span>
          </div>
        ) : (
          <div className="bg-slate-800 border border-purple-600 rounded-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-purple-500 fill-purple-500" />
              <span className="text-sm font-semibold text-white">Upgrade to Pro</span>
            </div>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Get unlimited analyses and priority AI support.
            </p>
            <Link 
              to="/upgrade"
              className="w-full h-8 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-input transition-colors shadow-button flex items-center justify-center"
            >
              Upgrade Now
            </Link>
          </div>
        )}

        {/* Help Center */}
        <button 
          onClick={handleHelp}
          className="w-full flex items-center gap-3 px-3 h-10 rounded-input text-slate-400 hover:bg-slate-800 hover:text-slate-200 mt-4 transition-all group"
        >
          <HelpCircle className="w-[18px] h-[18px] text-slate-400 group-hover:text-slate-200" />
          <span className="text-sm font-medium">Help Center</span>
        </button>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 h-10 rounded-input text-slate-400 hover:bg-slate-800 hover:text-coral-500 mt-1 transition-all group"
        >
          <LogOut className="w-[18px] h-[18px] text-slate-400 group-hover:text-coral-500" />
          <span className="text-sm font-medium">Log out</span>
        </button>
      </div>
    </aside>
  );
}
