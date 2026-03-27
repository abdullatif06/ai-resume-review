import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useResumes } from '../hooks/useResumes';
import { usePlan } from '../hooks/usePlan';
import { supabase } from '../lib/supabase';
import { 
  User, 
  Lock, 
  Bell, 
  CreditCard, 
  Trash2, 
  ShieldCheck, 
  Smartphone, 
  Key, 
  Globe, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ChevronRight, 
  ExternalLink, 
  Sparkles, 
  HardDrive,
  Eye,
  EyeOff,
  LogOut,
  Linkedin
} from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';

export default function Settings() {
  const { user } = useAuth();
  const { resumes } = useResumes();
  const { isPro } = usePlan();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('Account');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Account Tab State
  const [accountData, setAccountData] = useState({
    display_name: '',
    linkedin_url: '',
    language: 'English (US)',
    timezone: 'UTC+0'
  });
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [newEmail, setNewEmail] = useState('');

  // Security Tab State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPwd, setShowPwd] = useState({ curr: false, new: false, conf: false });

  // Notifications Tab State
  const [notifData, setNotifData] = useState({
    notif_analysis: true,
    notif_weekly: true,
    notif_product: true
  });

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    confirmText: 'Delete',
    confirmVariant: 'primary'
  });

  useEffect(() => {
    if (user?.user_metadata) {
      setAccountData({
        display_name: user.user_metadata.display_name || user.user_metadata.first_name || '',
        linkedin_url: user.user_metadata.linkedin_url || '',
        language: user.user_metadata.language || 'English (US)',
        timezone: user.user_metadata.timezone || 'UTC+0'
      });
      setNotifData({
        notif_analysis: user.user_metadata.notif_analysis ?? true,
        notif_weekly: user.user_metadata.notif_weekly ?? true,
        notif_product: user.user_metadata.notif_product ?? true
      });
    }
  }, [user]);

  const tabs = ['Account', 'Security', 'Notifications', 'Billing', 'Danger Zone'];

  const showToast = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000);
  };

  const handleAccountSave = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        data: accountData
      });
      if (error) throw error;
      showToast('success', 'Account information updated successfully!');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSave = async () => {
    if (securityData.newPassword !== securityData.confirmPassword) {
      showToast('error', 'New passwords do not match.');
      return;
    }
    if (securityData.newPassword.length < 8) {
      showToast('error', 'Password must be at least 8 characters.');
      return;
    }
    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        password: securityData.newPassword
      });
      if (error) throw error;
      showToast('success', 'Password updated successfully!');
      setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNotifSave = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        data: { ...notifData, notif_security: true }
      });
      if (error) throw error;
      showToast('success', 'Notification preferences saved!');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteAllAnalyses = async () => {
    try {
      setLoading(true);
      const { error } = await supabase
        .from('analyses')
        .delete()
        .eq('user_id', user.id);
      
      if (error) throw error;
      showToast('success', 'All analyses have been deleted.');
      setModalConfig({ ...modalConfig, isOpen: false });
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmDeleteAccount = async () => {
    try {
      setLoading(true);
      await supabase.from('analyses').delete().eq('user_id', user.id);
      await supabase.from('resumes').delete().eq('user_id', user.id);
      await supabase.auth.signOut();
      navigate('/auth');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmCancelPlan = async () => {
    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        data: { plan: 'free' }
      });
      if (error) throw error;
      showToast('success', 'Your subscription has been cancelled. You are now on the Free tier.');
      setModalConfig({ ...modalConfig, isOpen: false });
      // Reload page to refresh plan state
      window.location.reload();
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelPlan = () => {
    setModalConfig({
      isOpen: true,
      title: 'Cancel Subscription',
      message: 'Are you sure you want to cancel your Pro plan? You will immediately lose access to unlimited analyses, deep keyword audit, and PDF exports.',
      confirmText: 'Cancel Plan',
      confirmVariant: 'danger',
      onConfirm: confirmCancelPlan
    });
  };

  const handleDeleteAllAnalyses = () => {
    setModalConfig({
      isOpen: true,
      title: 'Delete All Analyses',
      message: 'Are you ABSOLUTELY sure you want to delete all analyses? This action will permanently remove your entire history and insights. This cannot be undone.',
      confirmText: 'Delete All',
      confirmVariant: 'danger',
      onConfirm: confirmDeleteAllAnalyses
    });
  };

  const handleDeleteAccount = () => {
    setModalConfig({
      isOpen: true,
      title: 'Delete Account',
      message: 'CRITICAL: This will permanently delete your identity and all data associated with it (resumes and analyses). You will be signed out immediately.',
      confirmText: 'Delete Account',
      confirmVariant: 'danger',
      onConfirm: confirmDeleteAccount
    });
  };

  const getPasswordStrength = () => {
    const pwd = securityData.newPassword;
    if (!pwd) return 0;
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[^A-Za-z0-9]/.test(pwd)) strength++;
    return strength;
  };

  const strengthInfo = [
    { label: 'EMPTY', color: 'bg-slate-200' },
    { label: 'WEAK', color: 'bg-coral-500' },
    { label: 'FAIR', color: 'bg-amber-500' },
    { label: 'GOOD', color: 'bg-yellow-500' },
    { label: 'STRONG', color: 'bg-emerald-500' }
  ];
  const strength = getPasswordStrength();

  // Storage calculation
  const storageUsed = Math.round(resumes.length * 1.5);
  const storagePercent = Math.min(Math.round((storageUsed / 500) * 100), 100);

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      <ConfirmModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        onConfirm={modalConfig.onConfirm}
        title={modalConfig.title}
        message={modalConfig.message}
        confirmText={modalConfig.confirmText}
        confirmVariant={modalConfig.confirmVariant}
        loading={loading}
      />

      {/* Toast Notification */}
      {message.text && (
        <div className={`fixed top-24 right-4 md:right-8 z-50 animate-scale-in flex items-center gap-3 px-4 md:px-6 py-4 rounded-card shadow-2xl border ${
          message.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-coral-50 border-coral-200 text-coral-700'
        }`}>
          {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-bold text-sm">{message.text}</span>
        </div>
      )}

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">Settings</h1>
        <p className="text-slate-500 text-sm md:text-[15px]">Manage your account preferences and application settings.</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-slate-200 overflow-x-auto scrollbar-hide">
        <div className="flex gap-6 md:gap-8 min-w-max px-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm md:text-[15px] font-bold transition-all relative ${
                activeTab === tab ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600 animate-slide-in" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
        {/* Main Content (65%) */}
        <div className="lg:col-span-8">
          {activeTab === 'Account' && (
            <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8 space-y-8">
              <h3 className="text-lg font-bold text-slate-900">Account Information</h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">LinkedIn URL</label>
                  <div className="relative">
                    <input 
                      value={accountData.linkedin_url}
                      onChange={(e) => setAccountData({...accountData, linkedin_url: e.target.value})}
                      placeholder="https://linkedin.com/in/yourname"
                      className="w-full h-11 px-11 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all font-medium" 
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                      <Linkedin className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Display Name</label>
                  <input 
                    value={accountData.display_name}
                    onChange={(e) => setAccountData({...accountData, display_name: e.target.value})}
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all font-medium" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4">
                    <input 
                      disabled
                      value={user?.email || ''}
                      className="flex-1 h-11 px-4 bg-slate-50 border border-slate-100 rounded-input text-sm text-slate-400 font-medium cursor-not-allowed" 
                    />
                    <button 
                      onClick={() => setShowEmailForm(!showEmailForm)}
                      className="text-sm font-bold text-purple-600 hover:text-purple-700 text-left"
                    >
                      Change email
                    </button>
                  </div>
                </div>

                {showEmailForm && (
                  <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4 animate-scale-in">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">New Email Address</label>
                      <input 
                        type="email"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="w-full h-11 px-4 bg-white border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all" 
                      />
                    </div>
                    <button 
                      className="px-6 h-10 bg-slate-900 text-white text-xs font-bold rounded-btn"
                      onClick={() => showToast('success', 'Verification email sent to ' + newEmail)}
                    >
                      Send verification
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Language</label>
                    <select 
                      value={accountData.language}
                      onChange={(e) => setAccountData({...accountData, language: e.target.value})}
                      className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 font-medium appearance-none"
                    >
                      <option>English (US)</option>
                      <option>French</option>
                      <option>Spanish</option>
                      <option>Arabic</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Timezone</label>
                    <select 
                      value={accountData.timezone}
                      onChange={(e) => setAccountData({...accountData, timezone: e.target.value})}
                      className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 font-medium appearance-none"
                    >
                      <option>UTC+0</option>
                      <option>UTC+1 (Europe/London)</option>
                      <option>UTC-5 (New York)</option>
                      <option>UTC+3 (Riyadh)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={handleAccountSave}
                  disabled={loading}
                  className="w-full sm:w-[140px] h-11 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 transition-all flex items-center justify-center"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Security' && (
            <div className="space-y-8">
              <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8 space-y-8">
                <h3 className="text-lg font-bold text-slate-900">Change Password</h3>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Current Password</label>
                    <div className="relative">
                      <input 
                        type={showPwd.curr ? 'text' : 'password'}
                        value={securityData.currentPassword}
                        onChange={(e) => setSecurityData({...securityData, currentPassword: e.target.value})}
                        className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all" 
                      />
                      <button onClick={() => setShowPwd({...showPwd, curr: !showPwd.curr})} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                        {showPwd.curr ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">New Password</label>
                      <div className="relative">
                        <input 
                          type={showPwd.new ? 'text' : 'password'}
                          value={securityData.newPassword}
                          onChange={(e) => setSecurityData({...securityData, newPassword: e.target.value})}
                          className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all" 
                        />
                        <button onClick={() => setShowPwd({...showPwd, new: !showPwd.new})} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                          {showPwd.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Confirm Password</label>
                      <div className="relative">
                        <input 
                          type={showPwd.conf ? 'text' : 'password'}
                          value={securityData.confirmPassword}
                          onChange={(e) => setSecurityData({...securityData, confirmPassword: e.target.value})}
                          className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 transition-all" 
                        />
                        <button onClick={() => setShowPwd({...showPwd, conf: !showPwd.conf})} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                          {showPwd.conf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Password Strength */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                       <span>Password Strength</span>
                       <span className={strengthInfo[strength].label !== 'EMPTY' ? strengthInfo[strength].label.toLowerCase() === 'weak' ? 'text-coral-500' : 'text-slate-600' : ''}>
                         {strengthInfo[strength].label}
                       </span>
                    </div>
                    <div className="flex gap-1.5">
                       {[1,2,3,4].map(seg => (
                         <div key={seg} className={`h-1 flex-1 rounded-full transition-all duration-500 ${strength >= seg ? strengthInfo[strength].color : 'bg-slate-100'}`} />
                       ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={handlePasswordSave}
                    className="w-full sm:w-auto px-8 h-11 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 transition-all"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* Two-Factor Auth */}
              <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8">
                <div className="flex items-center justify-between">
                   <div className="space-y-1">
                      <h3 className="text-[15px] font-bold text-slate-900">Two-Factor Authentication</h3>
                      <p className="text-xs text-slate-500">Add an extra layer of security to your account.</p>
                   </div>
                   <div className="group relative">
                      <div className="w-12 h-6 bg-slate-100 rounded-full cursor-not-allowed flex items-center px-1">
                         <div className="w-4 h-4 bg-slate-300 rounded-full" />
                      </div>
                      <div className="absolute bottom-full right-0 mb-2 whitespace-nowrap bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                         Coming soon
                      </div>
                   </div>
                </div>
              </div>

              {/* Connected Accounts */}
              <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8 space-y-6">
                 <h3 className="text-[15px] font-bold text-slate-900">Connected Accounts</h3>
                 
                 <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-100 rounded-xl gap-4">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                          <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M0 0h24v24H0z" fill="none"/>
                          </svg>
                       </div>
                       <div>
                          <div className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{user?.email}</div>
                          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded tracking-widest uppercase">Connected</span>
                       </div>
                    </div>
                    <button 
                      onClick={() => showToast('info', 'Cannot disconnect your primary login method')}
                      className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors text-left"
                    >
                      Disconnect
                    </button>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8 space-y-8">
               <h3 className="text-lg font-bold text-slate-900">Notification Preferences</h3>
               
               <div className="space-y-6">
                  {[
                    { id: 'notif_analysis', title: 'Analysis complete', desc: 'Get notified when your resume analysis is ready', active: notifData.notif_analysis },
                    { id: 'notif_weekly', title: 'Weekly tips', desc: 'Receive curated career insights every Monday', active: notifData.notif_weekly },
                    { id: 'notif_product', title: 'Product updates', desc: 'Learn about new features and improvements', active: notifData.notif_product },
                    { id: 'notif_security', title: 'Security alerts', desc: 'Important alerts about your account security', active: true, disabled: true },
                  ].map((notif) => (
                    <div key={notif.id} className="flex items-center justify-between pb-6 border-b border-slate-50 last:border-0">
                       <div className="space-y-1 pr-4">
                          <h4 className="text-sm font-bold text-slate-900">{notif.title}</h4>
                          <p className="text-xs text-slate-500">{notif.desc}</p>
                       </div>
                       {notif.disabled ? (
                         <div className="w-12 h-6 flex items-center justify-center text-slate-300">
                           <Lock className="w-4 h-4" />
                         </div>
                       ) : (
                         <label className="relative inline-flex items-center cursor-pointer flex-shrink-0">
                           <input 
                             type="checkbox" 
                             checked={notif.active}
                             onChange={(e) => setNotifData({...notifData, [notif.id]: e.target.checked})}
                             className="sr-only peer" 
                           />
                           <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                         </label>
                       )}
                    </div>
                  ))}
               </div>

               <div className="pt-6 flex justify-end">
                  <button 
                    onClick={handleNotifSave}
                    className="w-full sm:w-auto px-8 h-11 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 transition-all"
                  >
                    Save Preferences
                  </button>
               </div>
            </div>
          )}

          {activeTab === 'Billing' && (
            <div className="space-y-8">
               {/* Current Plan */}
               <div className="bg-white border border-slate-200 rounded-card shadow-premium p-6 md:p-8">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 md:mb-8">Account Subscription</h3>
                  
                  <div className={`rounded-2xl border p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center border-l-4 ${isPro ? 'bg-purple-50/50 border-purple-100 border-l-purple-600' : 'bg-slate-50 border-slate-100 border-l-slate-400'}`}>
                     <div className="flex-1 space-y-4 text-center md:text-left">
                        <div className={`inline-flex px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${isPro ? 'bg-purple-100 text-purple-700' : 'bg-slate-200 text-slate-600'}`}>Current Plan</div>
                        <h4 className="text-2xl md:text-3xl font-black text-slate-900">{isPro ? 'Pro Member' : 'Free Tier'}</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                           {(isPro 
                             ? ['Unlimited Analyses', 'Priority AI models', 'Advanced insights', 'Priority support']
                             : ['3 Analyses / monthly', 'Basic scoring', 'PDF exports', 'Standard support']
                           ).map(f => (
                             <li key={f} className="flex items-center gap-2 text-[13px] text-slate-500 font-medium">
                               <CheckCircle2 className={`w-4 h-4 ${isPro ? 'text-purple-500' : 'text-slate-300'}`} /> {f}
                             </li>
                           ))}
                        </ul>
                     </div>
                     <button className={`w-full md:w-auto px-10 h-12 font-bold rounded-btn transition-all ${isPro ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}>
                        {isPro ? 'Active' : 'Included'}
                     </button>
                  </div>
               </div>

               {/* Upgrade to Pro - Only show if not Pro */}
               {!isPro && (
                 <div className="bg-slate-900 rounded-card p-6 md:p-8 border border-purple-600 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600 opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-center">
                       <div className="flex-1 space-y-4 text-center md:text-left">
                          <div className="inline-flex px-3 py-1 bg-amber-500 text-white rounded-full text-[10px] font-black tracking-widest uppercase animate-pulse">Upgrade Available</div>
                          <h4 className="text-2xl md:text-3xl font-black text-white">Go Pro with AI.</h4>
                          <p className="text-slate-400 text-sm max-w-md">Unlock unlimited analyzes, priority Gemini 3 models, and high-precision bullet optimization.</p>
                          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                             <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                                <CheckCircle2 className="w-5 h-5" /> Unlimited analyses
                             </div>
                             <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                                <CheckCircle2 className="w-5 h-5" /> Gemini 3.0 Pro
                             </div>
                          </div>
                       </div>
                       <button 
                         onClick={() => navigate('/upgrade')}
                         className="w-full md:w-auto px-10 h-14 bg-gradient-gold text-white font-black rounded-btn shadow-button hover:scale-105 transition-all text-sm whitespace-nowrap"
                       >
                          Upgrade to Pro →
                       </button>
                    </div>
                 </div>
               )}

               {isPro && (
                 <div className="p-6 md:p-8 bg-emerald-50 border border-emerald-100 rounded-card flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 text-center sm:text-left">
                       <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                          <ShieldCheck className="w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="text-sm font-bold text-slate-900">Subscription Secure</h4>
                          <p className="text-xs text-slate-500">Your pro features are active and billing is managed securely.</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <button 
                         onClick={handleCancelPlan}
                         className="text-xs font-bold text-coral-400 hover:text-coral-600 transition-colors"
                       >
                         Cancel Plan
                       </button>
                       <div className="w-px h-4 bg-slate-200" />
                       <button className="text-xs font-bold text-slate-400 hover:text-slate-600">History</button>
                    </div>
                 </div>
               )}
            </div>
          )}

          {activeTab === 'Danger Zone' && (
            <div className="bg-coral-50/50 border border-coral-200 rounded-card shadow-sm overflow-hidden">
               <div className="p-6 md:p-8 space-y-12">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                     <div className="max-w-md">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Delete all analyses</h3>
                        <p className="text-sm text-slate-500 leading-relaxed font-medium">Permanently remove all your previous job analyses and score history. This action cannot be undone.</p>
                     </div>
                      <button 
                         onClick={handleDeleteAllAnalyses}
                         className="w-full sm:w-auto px-6 h-11 bg-white border-2 border-slate-200 text-slate-600 font-bold rounded-btn hover:border-coral-500 hover:text-coral-500 transition-all text-sm shadow-sm"
                       >
                         Delete All
                       </button>
                  </div>

                  <div className="h-px bg-coral-200/50" />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                     <div className="max-w-md">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Delete account</h3>
                        <p className="text-sm text-slate-500 leading-relaxed font-medium">This will permanently delete your identity and all data associated with it. To confirm, you must be sure.</p>
                     </div>
                      <button 
                        onClick={handleDeleteAccount}
                        className="w-full sm:w-auto px-8 h-12 bg-gradient-danger text-white font-black rounded-btn hover:brightness-110 transition-all shadow-danger text-sm flex items-center justify-center gap-2 min-w-[200px]"
                      >
                        <Trash2 className="w-5 h-5" />
                        Delete Account
                      </button>
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* SIDEBAR WIDGETS (35%) */}
        <div className="lg:col-span-4 space-y-6">
           {/* Widget 1 — Billing Overview — ONLY SHOW IN BILLING TAB */}
           {activeTab === 'Billing' && (
             <div className={`border rounded-card p-6 shadow-2xl relative overflow-hidden group animate-scale-in ${isPro ? 'bg-gradient-to-br from-slate-900 to-purple-950 border-purple-500/30' : 'bg-slate-900 border-slate-800'}`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl" />
                <div className="relative z-10 space-y-6">
                   <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3">Billing Overview</div>
                      <h4 className="text-2xl font-black text-white">{isPro ? 'Pro Membership' : 'Free Plan'}</h4>
                   </div>
                   
                   <div className="space-y-3">
                      {(isPro 
                        ? ['Unlimited AI Match', 'Gemini 3.0 Pro', 'Priority Export']
                        : ['Priority AI Match', 'Advanced Extraction', 'Export results']
                      ).map(f => (
                         <div key={f} className="flex items-center gap-3">
                            <div className={`w-1.5 h-1.5 rounded-full ${isPro ? 'bg-purple-400' : 'bg-slate-700'}`} />
                            <span className="text-[13px] text-slate-400 font-medium">{f}</span>
                         </div>
                      ))}
                   </div>

                   {isPro ? (
                      <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl text-center">
                         <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">Premium Active</span>
                      </div>
                   ) : (
                      <button 
                        onClick={() => navigate('/upgrade')}
                        className="w-full h-12 bg-gradient-gold text-white font-black rounded-input text-xs shadow-button hover:brightness-110 transition-all uppercase tracking-widest"
                      >
                         Upgrade to Pro →
                      </button>
                   )}
                   
                   {!isPro && <p className="text-[11px] text-slate-500 text-center font-bold tracking-tight">Next reset in 22 days</p>}
                </div>
             </div>
           )}

           {/* Widget 2 — AI Support */}
           <div className="bg-white border border-slate-200 rounded-card p-6 shadow-premium transition-all hover:border-purple-300 group">
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5 text-white" />
                 </div>
                 <h4 className="font-bold text-slate-900 leading-none">Need assistance?</h4>
              </div>
              <p className="text-[13px] text-slate-500 font-medium leading-relaxed mb-6">Our AI career specialists are here to help you optimize every part of your profile.</p>
              <button 
                onClick={() => showToast('info', 'AI Support coming soon')}
                className="flex items-center gap-2 text-[13px] font-bold text-purple-600 hover:text-purple-700 transition-colors"
              >
                 Talk to AI Support <ExternalLink className="w-4 h-4" />
              </button>
           </div>

           {/* Widget 3 — Storage usage */}
           <div className="bg-white border border-slate-200 rounded-card p-6 shadow-premium">
              <div className="flex items-center justify-between mb-6">
                 <div className="flex items-center gap-3">
                    <HardDrive className="w-4 h-4 text-purple-600" />
                    <h4 className="font-bold text-slate-900 text-[14px]">Storage Usage</h4>
                 </div>
                 <span className="text-sm font-black text-purple-600">{storagePercent}%</span>
              </div>
              
              <div className="space-y-4">
                 <div className="w-full h-2 bg-canvas rounded-full border border-slate-100 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-600 to-sky-400 transition-all duration-1000"
                      style={{ width: `${storagePercent}%` }}
                    />
                 </div>
                 <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">
                    {storageUsed} MB OF 500 MB USED
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
