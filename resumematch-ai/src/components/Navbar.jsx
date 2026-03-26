import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FileText, LogOut, Settings as SettingsIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };
  
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md px-4 flex justify-center w-full z-50">
      <div className="w-full max-w-[780px] h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <FileText className="w-6 h-6 text-primary fill-primary group-hover:scale-110 transition-transform" />
          <span className="font-bold text-gray-900 tracking-tight">ResumeMatch AI</span>
        </Link>
        
        {/* Nav Center */}
        {user && (
          <div className="hidden md:flex items-center gap-8 h-full">
            <Link 
              to="/dashboard" 
              className={`text-sm font-medium transition-all h-full flex items-center border-b-2 ${
                isActive('/dashboard') 
                  ? 'text-gray-900 border-primary' 
                  : 'text-gray-400 border-transparent hover:text-gray-900'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/settings" 
              className={`text-sm font-medium transition-all h-full flex items-center border-b-2 ${
                isActive('/settings') 
                  ? 'text-gray-900 border-primary' 
                  : 'text-gray-400 border-transparent hover:text-gray-900'
              }`}
            >
              Settings
            </Link>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <Link 
                to="/settings" 
                className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all"
              >
                <img 
                  src={`https://ui-avatars.com/api/?name=${user.email}&background=F0FDF4&color=15803D&bold=true`} 
                  alt="avatar" 
                />
              </Link>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Log out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link 
              to="/auth" 
              className="px-5 py-2 bg-primary text-white text-sm font-medium rounded-pill hover:bg-primary-dark transition-all shadow-sm"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
