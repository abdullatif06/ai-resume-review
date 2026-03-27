import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePlan } from '../hooks/usePlan';
import { useSearch } from '../context/SearchContext';
import { Search, Bell, Sparkles, AlertCircle, CheckCircle2, MoreVertical, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ onMenuClick }) {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const { searchQuery, setSearchQuery } = useSearch();
  const navigate = useNavigate();
  const [showNotifs, setShowNotifs] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'Analysis Complete',
      desc: 'Your analysis for "Senior Software Engineer" is ready.',
      time: '2 mins ago',
      type: 'success'
    },
    {
      id: 2,
      title: 'Pro Plan Active',
      desc: 'You now have unlimited resume analyses!',
      time: '1 hour ago',
      type: 'info'
    }
  ];

  const avatarUrl = user?.user_metadata?.avatar_url;
  const planName = isPro ? 'Pro Plan' : 'Free Plan';
  
  const firstName = user?.user_metadata?.first_name || user?.email?.split('@')[0] || '';
  const lastName = user?.user_metadata?.last_name || '';
  const initials = (firstName[0] + (lastName[0] || '')).toUpperCase();
  
  const displayAvatar = avatarUrl 
    ? `${avatarUrl}${avatarUrl.includes('?') ? '&' : '?'}t=${Date.now()}` 
    : null;

  return (
    <nav className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Left Area (Logo for mobile/fallback & Search) */}
      <div className="flex items-center gap-4 md:gap-8 flex-1">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 text-slate-600 hover:bg-slate-50 rounded-lg lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>

        <Link 
          to="/" 
          className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer md:hidden shrink-0"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-slate-900 tracking-tight hidden xs:block">ResumeMatch</span>
        </Link>

        <div className="relative w-full max-w-[300px] hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search everywhere..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className={`w-10 h-10 rounded-full flex items-center justify-center hover:bg-canvas text-slate-600 relative transition-colors ${showNotifs ? 'bg-canvas' : ''}`}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-coral-500 rounded-full border-2 border-white"></span>
          </button>

          {showNotifs && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowNotifs(false)}
              />
              <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-scale-in">
                <div className="p-4 border-b border-slate-50 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">Notifications</span>
                  <span className="text-[10px] font-bold text-coral-500 bg-coral-50 px-2 py-0.5 rounded-full uppercase">New</span>
                </div>
                <div className="max-h-[360px] overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-none group">
                      <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          n.type === 'success' ? 'bg-emerald-50 text-emerald-500' : 'bg-blue-50 text-blue-500'
                        }`}>
                          {n.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xs font-bold text-slate-900 group-hover:text-purple-600 transition-colors">{n.title}</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{n.desc}</p>
                          <span className="text-[10px] text-slate-400 mt-2 block font-medium">{n.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-slate-50/50 text-center">
                  <button className="text-[11px] font-bold text-slate-500 hover:text-purple-600 transition-colors">Mark all as read</button>
                </div>
              </div>
            </>
          )}
        </div>
        
        <div 
          onClick={() => navigate('/settings')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center p-[2px]">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
              {displayAvatar ? (
                <img 
                  src={displayAvatar} 
                  alt="User" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<div class="w-full h-full bg-slate-100 flex items-center justify-center text-[13px] font-bold text-slate-400">${initials}</div>`;
                  }}
                />
              ) : (
                <div className="w-full h-full bg-slate-100 flex items-center justify-center text-[13px] font-bold text-slate-400">
                  {initials}
                </div>
              )}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="text-sm font-semibold text-slate-900 leading-none mb-0.5 truncate max-w-[120px]">
              {firstName}
            </div>
            <div className={`text-[11px] font-bold uppercase tracking-wider leading-none ${isPro ? 'text-amber-500' : 'text-slate-400'}`}>
              {planName}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
