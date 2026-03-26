import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import { Sparkles, CheckCircle2, TrendingUp, Target, Tag, Edit3 } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard', { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-[780px] mx-auto px-4 flex flex-col items-center pb-20">
        {/* Hero Section */}
        <div className="mt-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E1F5EE] text-[#085041] rounded-pill text-[11px] font-semibold uppercase tracking-wider mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Precision
          </div>
          
          <h1 className="text-5xl font-medium text-gray-900 tracking-tight leading-[1.1] mb-6">
            Get hired faster. <span className="text-primary italic font-serif">Match</span> your<br/>resume to any job.
          </h1>
          
          <p className="text-base text-gray-600 mb-10 max-w-lg leading-relaxed">
            Paste a job description, upload your resume — get an AI score, missing keywords, and rewritten bullet points in seconds.
          </p>

          <Link 
            to="/auth"
            className="px-8 h-[44px] bg-primary text-white rounded-[12px] font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
          >
            Get started free
          </Link>
        </div>

        {/* Feature Preview */}
        <div className="mt-24 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left pseudo-image */}
          <div className="relative w-full aspect-[4/3] bg-[#E8ECEB] rounded-card overflow-hidden flex items-center justify-center p-8 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-gray-200 to-gray-300">
             <div className="w-[85%] h-[120%] bg-white shadow-sm p-4 flex flex-col gap-3 opacity-90">
                <div className="w-1/3 h-5 bg-gray-200"></div>
                <div className="w-full h-px bg-gray-100 my-2"></div>
                <div className="space-y-2">
                  <div className="w-full h-2 bg-gray-200"></div>
                  <div className="w-5/6 h-2 bg-gray-100"></div>
                  <div className="w-4/5 h-2 bg-gray-100"></div>
                </div>
                <div className="space-y-2 mt-4">
                  <div className="w-full h-2 bg-gray-200"></div>
                  <div className="w-5/6 h-2 bg-gray-100"></div>
                  <div className="w-4/5 h-2 bg-gray-100"></div>
                </div>
             </div>
             {/* Match badge floating */}
             <div className="absolute top-8 right-8 bg-white p-4 rounded-[16px] shadow-lg flex flex-col items-center min-w-[100px]">
               <span className="text-3xl font-semibold text-primary">98%</span>
               <span className="text-[10px] font-semibold text-gray-400 tracking-wider mt-1">MATCH SCORE</span>
             </div>
          </div>

          <div className="flex flex-col">
            <h2 className="text-[22px] font-medium text-gray-900 tracking-tight mb-4">
              The Clinical Editor for your Career.
            </h2>
            <p className="text-sm text-gray-600 mb-8 leading-relaxed">
              Stop guessing what recruiters want. Our AI analyzes the semantic intent of job descriptions to align your professional story perfectly.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-surface p-5 rounded-card border border-gray-100">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-success flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900">ATS Optimization</h3>
                  <p className="text-xs text-gray-500 mt-1">Bypass automated filters with ease.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-surface p-5 rounded-card border border-gray-100">
                <div className="mt-0.5 shrink-0 text-primary">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900">Strategic Insights</h3>
                  <p className="text-xs text-gray-500 mt-1">Know exactly which skills to highlight.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Cards */}
        <div className="mt-32 w-full grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface p-8 rounded-card border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E1F5EE] rounded-card flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-base font-medium text-gray-900 mb-3">Match score</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Instant semantic analysis of how your profile fits the role.</p>
          </div>
          
          <div className="bg-surface p-8 rounded-card border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E1F5EE] rounded-card flex items-center justify-center mb-6">
              <Tag className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-base font-medium text-gray-900 mb-3">Missing keywords</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Identify critical industry terms missing from your content.</p>
          </div>
          
          <div className="bg-surface p-8 rounded-card border border-gray-100 flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E1F5EE] rounded-card flex items-center justify-center mb-6">
              <Edit3 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-base font-medium text-gray-900 mb-3">Rewritten bullets</h3>
            <p className="text-sm text-gray-500 leading-relaxed">AI-enhanced phrasing to emphasize your achievements.</p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 w-full bg-primary rounded-[24px] p-12 py-16 flex flex-col items-center text-center bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNGRkZGRkYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')]">
          <h2 className="text-[28px] font-medium text-white tracking-tight mb-4">
            Ready to transform your application?
          </h2>
          <p className="text-[#A7F3D0] mb-8 text-sm">
            Join 50,000+ professionals using AI to land their dream roles.
          </p>
          <Link 
            to="/auth"
            className="px-8 h-[44px] bg-white text-primary rounded-full font-medium hover:bg-gray-50 transition-colors flex items-center justify-center"
          >
            Get started now
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface py-12">
        <div className="max-w-[780px] mx-auto flex flex-col items-center gap-4 text-[10px] font-medium text-gray-400 uppercase tracking-widest px-4">
          <div className="flex items-center gap-1.5 mb-2 text-primary fill-primary">
            <span className="capitalize text-xs font-bold tracking-tight">ResumeMatch AI</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Support</a>
          </div>
          <div className="text-gray-400 mt-2 font-medium normal-case tracking-normal">
            © 2024 ResumeMatch AI. Precision editorial framework.
          </div>
        </div>
      </footer>
    </div>
  );
}
