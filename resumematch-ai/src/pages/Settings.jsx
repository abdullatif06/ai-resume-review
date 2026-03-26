import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import { ChevronLeft, CheckCircle } from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background font-body text-on-surface antialiased pb-24">
      <Navbar />
      
      <main className="max-w-[780px] mx-auto px-6 py-12">
        {/* Header Section */}
        <header className="mb-12">
          <Link to="/dashboard" className="flex items-center gap-2 text-primary hover:text-primary-container transition-colors mb-4 group">
            <ChevronLeft className="w-[18px] h-[18px]" />
            <span className="text-sm font-medium">Back to Dashboard</span>
          </Link>
          <h1 className="text-3xl font-medium text-on-surface tracking-tight">Settings</h1>
        </header>

        <div className="space-y-10">
          {/* Profile Section */}
          <section>
            <div className="pb-2 mb-6">
              <h2 className="text-lg font-medium text-on-surface">Account Details</h2>
              <p className="text-sm text-on-surface-variant">Update your personal information and login credentials.</p>
            </div>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-surface-container">
                <div className="max-w-xs">
                  <label className="block text-sm font-medium text-on-surface">Full Name</label>
                  <p className="text-xs text-on-surface-variant">Used for your resume profiles and correspondence.</p>
                </div>
                <input 
                  className="w-full md:w-64 bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg px-4 py-2 text-sm transition-all outline-none" 
                  type="text" 
                  defaultValue={user?.user_metadata?.full_name || "Alexander Sterling"}
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 border-b border-surface-container">
                <div className="max-w-xs">
                  <label className="block text-sm font-medium text-on-surface">Email Address</label>
                  <p className="text-xs text-on-surface-variant">Your primary login and notification email.</p>
                </div>
                <input 
                  className="w-full md:w-64 bg-surface-container-low border-none focus:ring-1 focus:ring-primary rounded-lg px-4 py-2 text-sm transition-all outline-none disabled:opacity-70" 
                  type="email" 
                  readOnly
                  value={user?.email || "alex.sterling@editorial.ai"}
                />
              </div>
            </div>
          </section>

          {/* AI Intelligence Settings */}
          <section>
            <div className="pb-2 mb-6">
              <h2 className="text-lg font-medium text-on-surface">AI Intelligence</h2>
              <p className="text-sm text-on-surface-variant">Configure how the Clinical Editor interacts with your data.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-surface-container">
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-on-surface">Deep Scan Analysis</label>
                  <p className="text-xs text-on-surface-variant">Enable comprehensive semantic matching for highly technical roles.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                  <span className="inline-block h-4 w-4 translate-x-6 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-surface-container">
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-on-surface">Editorial Feedback</label>
                  <p className="text-xs text-on-surface-variant">Show real-time tone of voice suggestions while editing resumes.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-surface-container-high transition-colors">
                  <span className="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
            </div>
          </section>

          {/* Privacy & Visibility */}
          <section>
            <div className="pb-2 mb-6">
              <h2 className="text-lg font-medium text-on-surface">Privacy & Visibility</h2>
              <p className="text-sm text-on-surface-variant">Manage how your professional profile is discovered.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-surface-container">
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-on-surface">Public Profile</label>
                  <p className="text-xs text-on-surface-variant">Allow recruiters to find your optimized profile via search.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-surface-container-high transition-colors">
                  <span className="inline-block h-4 w-4 translate-x-1 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-surface-container">
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-on-surface">Anonymous Job Matching</label>
                  <p className="text-xs text-on-surface-variant">Hide your name and photo during the initial matching phase.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                  <span className="inline-block h-4 w-4 translate-x-6 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section>
            <div className="pb-2 mb-6">
              <h2 className="text-lg font-medium text-on-surface">Notifications</h2>
              <p className="text-sm text-on-surface-variant">Control when and how you receive match updates.</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-surface-container">
                <div className="max-w-sm">
                  <label className="block text-sm font-medium text-on-surface">Email Digests</label>
                  <p className="text-xs text-on-surface-variant">Receive a weekly summary of new job matches and insights.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary transition-colors">
                  <span className="inline-block h-4 w-4 translate-x-6 transform rounded-full bg-white transition-transform"></span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Success Toast / Save button */}
        <div className="mt-16 flex justify-end items-center gap-4">
          <div className={`flex items-center gap-2 text-primary transition-opacity duration-300 ${saved ? 'opacity-100' : 'opacity-0'}`}>
            <CheckCircle className="w-5 h-5 fill-primary text-white" />
            <span className="text-sm font-semibold">Saved!</span>
          </div>
          <button 
            onClick={handleSave}
            className="bg-gradient-to-br from-primary to-primary-container text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-all active:scale-[0.98] shadow-sm"
          >
            Save Changes
          </button>
        </div>
      </main>
      
      {/* Footer (Simplified as in design) */}
      <footer className="bg-stone-50 py-12 border-t border-neutral-200/20 mt-24">
        <div className="max-w-[780px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-teal-900">ResumeMatch AI</span>
            <p className="text-sm font-normal text-neutral-500">© 2024 ResumeMatch AI. The Editorial Intelligence Framework.</p>
          </div>
          <div className="flex gap-6">
            <a className="text-neutral-500 hover:text-teal-600 text-sm underline decoration-teal-500/30 underline-offset-4" href="#">Privacy Policy</a>
            <a className="text-neutral-500 hover:text-teal-600 text-sm underline decoration-teal-500/30 underline-offset-4" href="#">Terms of Service</a>
            <a className="text-neutral-500 hover:text-teal-600 text-sm underline decoration-teal-500/30 underline-offset-4" href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
