import { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useAnalyses } from '../hooks/useAnalyses';
import { useResumes } from '../hooks/useResumes';
import { 
  User, 
  MapPin, 
  Briefcase, 
  ShieldCheck, 
  Mail, 
  Phone, 
  Linkedin, 
  Globe, 
  Bell, 
  TrendingUp, 
  Sliders, 
  Camera, 
  Loader2,
  CheckCircle2,
  AlertCircle,
  Lock,
  ChevronRight
} from 'lucide-react';

export default function Profile() {
  const { user } = useAuth();
  const { analyses } = useAnalyses();
  const { resumes } = useResumes();
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  // Form State
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    location: '',
    job_title: '',
    industry: '',
    experience_level: '',
    linkedin_url: '',
    portfolio_url: '',
    email_notifications: true,
    weekly_tips: true,
    default_resume_id: ''
  });

  useEffect(() => {
    if (user?.user_metadata) {
      const meta = user.user_metadata;
      setFormData({
        first_name: meta.first_name || '',
        last_name: meta.last_name || '',
        phone: meta.phone || '',
        location: meta.location || '',
        job_title: meta.job_title || '',
        industry: meta.industry || '',
        experience_level: meta.experience_level || '',
        linkedin_url: meta.linkedin_url || '',
        portfolio_url: meta.portfolio_url || '',
        email_notifications: meta.email_notifications ?? true,
        weekly_tips: meta.weekly_tips ?? true,
        default_resume_id: meta.default_resume_id || ''
      });
    }
  }, [user]);

  const avgScore = analyses.length > 0 
    ? Math.round(analyses.reduce((acc, curr) => acc + (curr.score || 0), 0) / analyses.length) 
    : 0;

  // Career Readiness Calculation
  const fields = ['first_name', 'last_name', 'job_title', 'industry', 'experience_level', 'linkedin_url', 'phone'];
  const completedFields = fields.filter(f => formData[f]);
  const completeness = Math.round((completedFields.length / fields.length) * 100);
  const nextMissingField = fields.find(f => !formData[f]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const [cropModal, setCropModal] = useState({ 
    open: false, 
    src: null, 
    file: null, 
    zoom: 1, 
    pan: { x: 0, y: 0 } 
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  const onFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setCropModal({ open: true, src: reader.result, file, zoom: 1, pan: { x: 0, y: 0 } });
    };
    reader.readAsDataURL(file);
    e.target.value = ''; // Reset input
  };

  const handleApplyCrop = async () => {
    if (!cropModal.src || !user) return;

    try {
      setUploading(true);
      setCropModal(prev => ({ ...prev, open: false }));

      const img = new Image();
      img.src = cropModal.src;
      await new Promise(resolve => img.onload = resolve);

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const zoom = cropModal.zoom;
      const pan = cropModal.pan;
      
      canvas.width = 400; 
      canvas.height = 400;
      
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 400, 400);

      const aspect = img.width / img.height;
      let sw, sh, sx, sy;

      if (aspect > 1) {
        sh = img.height / zoom;
        sw = sh;
      } else {
        sw = img.width / zoom;
        sh = sw;
      }

      // Calculate source coordinates based on pan
      // Pan is in pixels in the 256px preview (ratio 400/256 = 1.56)
      // But it's easier to think in terms of the original image
      const scaleToOrig = (aspect > 1 ? img.height : img.width) / 256;
      sx = (img.width - sw) / 2 - (pan.x * scaleToOrig / zoom);
      sy = (img.height - sh) / 2 - (pan.y * scaleToOrig / zoom);

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 400, 400);

      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      const fileExt = 'jpg';
      const filePath = `${user.id}/avatar-${Date.now()}.${fileExt}`;

      // Upload
      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(filePath, blob); // Remove upsert to avoid UPDATE policy checks

      if (uploadError) throw uploadError;

      // Get Signed URL (10 years expiry)
      const { data: signedData, error: signedError } = await supabase.storage
        .from('resumes')
        .createSignedUrl(filePath, 315360000);

      if (signedError) throw signedError;

      const finalUrl = signedData.signedUrl;

      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: finalUrl }
      });

      if (updateError) throw updateError;
      
      setMessage({ type: 'success', text: 'Profile photo updated!' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setUploading(false);
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - cropModal.pan.x, y: e.clientY - cropModal.pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setCropModal(prev => ({
      ...prev,
      pan: { x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }
    }));
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleSave = async () => {
    if (!formData.first_name || !formData.last_name) {
      setMessage({ type: 'error', text: 'First and Last name are required.' });
      return;
    }

    try {
      setLoading(true);
      const { error } = await supabase.auth.updateUser({
        data: formData
      });

      if (error) throw error;
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const getInitials = () => {
    const f = formData.first_name?.[0] || user?.email?.[0] || '';
    const l = formData.last_name?.[0] || '';
    return (f + l).toUpperCase();
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      {/* Toast Notification */}
      {message.text && (
        <div className={`fixed top-24 right-8 z-50 animate-scale-in flex items-center gap-3 px-6 py-4 rounded-card shadow-2xl border ${
          message.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-coral-50 border-coral-200 text-coral-700'
        }`}>
          {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          <span className="font-bold text-sm">{message.text}</span>
        </div>
      )}

      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">My Profile</h1>
        <p className="text-slate-500 text-[15px]">Personalize your career identity and AI settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT COLUMN (35%) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-card shadow-premium p-8 text-center">
            {/* Avatar Section */}
            <div className="relative mx-auto w-24 h-24 mb-6">
              <div className={`w-full h-full rounded-full flex items-center justify-center text-white text-[28px] font-bold font-mono shadow-lg transition-transform hover:scale-105 overflow-hidden ${!user?.user_metadata?.avatar_url ? 'bg-gradient-primary' : ''}`}>
                {user?.user_metadata?.avatar_url ? (
                  <img 
                    src={`${user.user_metadata.avatar_url}${user.user_metadata.avatar_url.includes('?') ? '&' : '?'}t=${Date.now()}`} 
                    alt="Avatar" 
                    className="w-full h-full object-cover" 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-primary flex items-center justify-center text-white text-[28px] font-bold font-mono">${getInitials()}</div>`;
                    }}
                  />
                ) : (
                  getInitials()
                )}
                {uploading && (
                  <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center rounded-full">
                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                  </div>
                )}
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center text-sky-500 shadow-sm hover:bg-slate-50 transition-colors"
                title="Edit photo"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={onFileSelect} 
              />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-bold text-slate-900 leading-tight">
                {formData.first_name} {formData.last_name || ''}
              </h2>
              <p className={`text-[15px] font-medium ${formData.job_title ? 'text-slate-600' : 'text-slate-400 italic'}`}>
                {formData.job_title || 'Add your job title'}
              </p>
              {formData.location && (
                <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs mt-2">
                  <MapPin className="w-3.5 h-3.5" />
                  {formData.location}
                </div>
              )}
            </div>

            <div className="mt-6 inline-block">
              <span className={`px-4 py-1.5 rounded-pill text-[11px] font-black uppercase tracking-widest ${user?.user_metadata?.plan === 'pro' ? 'bg-gradient-gold text-white shadow-button' : 'bg-purple-100 text-purple-600 border border-purple-200'}`}>
                {user?.user_metadata?.plan === 'pro' ? 'PRO MEMBER' : 'FREE PLAN'}
              </span>
            </div>

            {/* Stats Mini-Row */}
            <div className="grid grid-cols-3 gap-2 mt-8 pt-6 border-t border-slate-100">
              <div>
                <div className="text-lg font-bold text-purple-600">{analyses.length}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Analyses</div>
              </div>
              <div>
                <div className="text-lg font-bold text-sky-500">{avgScore}%</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avg Score</div>
              </div>
              <div>
                <div className="text-lg font-bold text-emerald-500">{resumes.length}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Resumes</div>
              </div>
            </div>
          </div>

          {/* Career Readiness Card */}
          <div className="bg-[#F5F3FF] border border-slate-200 rounded-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="text-[15px] font-bold text-slate-900">Career Readiness</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                 <span className="text-sm font-bold text-slate-600">{completeness}% complete</span>
              </div>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-100">
                 <div 
                   className="h-full bg-gradient-to-r from-purple-600 to-sky-400 transition-all duration-700"
                   style={{ width: `${completeness}%` }}
                 />
              </div>
              <p className="text-[13px] text-slate-500 font-medium">
                {completeness < 100 
                  ? `Add ${nextMissingField?.replace('_', ' ')} to improve` 
                  : 'Your profile is fully optimized!'}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (65%) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Section: Personal information */}
          <div className="bg-white border border-slate-200 rounded-card shadow-premium overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex items-center gap-3">
              <User className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-slate-900">Personal information</h3>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">First Name</label>
                  <input 
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Last Name</label>
                  <input 
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                  <div className="relative">
                    <input 
                      disabled
                      value={user?.email || ''}
                      className="w-full h-11 px-4 bg-slate-50 border border-slate-100 rounded-input text-sm text-slate-400 font-medium cursor-not-allowed pr-10" 
                    />
                    <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Location</label>
                <input 
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g. New York, USA"
                  className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                />
              </div>
            </div>
          </div>

          {/* Section: Career details */}
          <div className="bg-white border border-slate-200 rounded-card shadow-premium overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex items-center gap-3">
              <Briefcase className="w-5 h-5 text-sky-500" />
              <h3 className="font-bold text-slate-900">Career details</h3>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Current Job Title</label>
                <input 
                  name="job_title"
                  value={formData.job_title}
                  onChange={handleInputChange}
                  placeholder="e.g. Senior Product Designer"
                  className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Industry</label>
                  <select 
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium appearance-none"
                  >
                    <option value="">Select Industry</option>
                    <option value="Technology & Software">Technology & Software</option>
                    <option value="Finance">Finance</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Design">Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Experience Level</label>
                  <select 
                    name="experience_level"
                    value={formData.experience_level}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium appearance-none"
                  >
                    <option value="">Select Level</option>
                    <option value="Junior (0-2 years)">Junior (0-2 years)</option>
                    <option value="Mid (2-5 years)">Mid (2-5 years)</option>
                    <option value="Senior (5-8 years)">Senior (5-8 years)</option>
                    <option value="Lead (8+ years)">Lead (8+ years)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">LinkedIn URL</label>
                  <div className="relative">
                    <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      name="linkedin_url"
                      value={formData.linkedin_url}
                      onChange={handleInputChange}
                      placeholder="linkedin.com/in/yourname"
                      className="w-full h-11 pl-10 pr-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Portfolio URL</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      name="portfolio_url"
                      value={formData.portfolio_url}
                      onChange={handleInputChange}
                      placeholder="yourname.design"
                      className="w-full h-11 pl-10 pr-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 focus:ring-4 focus:ring-purple-600/10 transition-all font-medium" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section: Preferences */}
          <div className="bg-white border border-slate-200 rounded-card shadow-premium overflow-hidden">
            <div className="px-8 py-5 border-b border-slate-100 flex items-center gap-3">
              <Sliders className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900">Preferences</h3>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Email notifications</h4>
                  <p className="text-xs text-slate-500">Get notified when analysis is complete</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="email_notifications"
                    checked={formData.email_notifications}
                    onChange={handleInputChange}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Weekly career tips</h4>
                  <p className="text-xs text-slate-500">Curated AI insights for your industry</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    name="weekly_tips"
                    checked={formData.weekly_tips}
                    onChange={handleInputChange}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-50">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Default Resume</label>
                <select 
                  name="default_resume_id"
                  value={formData.default_resume_id}
                  onChange={handleInputChange}
                  className="w-full h-11 px-4 bg-canvas border border-slate-200 rounded-input text-sm text-slate-900 focus:outline-none focus:border-purple-600 font-medium appearance-none"
                >
                  <option value="">No default resume</option>
                  {resumes.map(res => (
                    <option key={res.id} value={res.id}>{res.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button 
            onClick={handleSave}
            disabled={loading}
            className="w-full h-14 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Save Changes'}
          </button>
        </div>
      </div>
      {/* Hidden Canvas for Cropping */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Crop Modal */}
      {cropModal.open && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white rounded-[32px] p-10 max-w-sm w-full shadow-2xl animate-scale-in flex flex-col items-center">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Resize Photo</h3>
            
            <div 
              className="w-64 h-64 rounded-full overflow-hidden border-4 border-slate-100 mb-4 flex items-center justify-center bg-slate-50 ring-4 ring-purple-600/10 relative cursor-move select-none active:rotate-1"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
               <img 
                 src={cropModal.src} 
                 alt="Preview" 
                 className="max-w-none transition-transform duration-100 pointer-events-none"
                 style={{ 
                   transform: `scale(${cropModal.zoom}) translate(${cropModal.pan.x / cropModal.zoom}px, ${cropModal.pan.y / cropModal.zoom}px)`,
                   position: 'absolute'
                 }}
               />
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8">Drag to reposition photo</p>

            <div className="w-full space-y-4 mb-10">
               <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">
                  <span>Zoom Out</span>
                  <span>Zoom In</span>
               </div>
               <input 
                 type="range" 
                 min="0.5" 
                 max="4" 
                 step="0.01"
                 value={cropModal.zoom}
                 onChange={(e) => setCropModal(prev => ({ ...prev, zoom: parseFloat(e.target.value) }))}
                 className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer accent-purple-600"
               />
               <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                 {Math.round(cropModal.zoom * 100)}% Scale
               </p>
            </div>

            <div className="flex gap-3 w-full">
               <button 
                 onClick={() => setCropModal({ open: false, src: null, file: null, zoom: 1 })}
                 className="flex-1 h-12 bg-slate-50 text-slate-600 font-bold rounded-btn border border-slate-100 hover:bg-slate-100 transition-colors"
               >
                 Cancel
               </button>
               <button 
                 onClick={handleApplyCrop}
                 className="flex-2 h-12 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 active:scale-95 transition-all px-8"
               >
                 Apply Changes
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
