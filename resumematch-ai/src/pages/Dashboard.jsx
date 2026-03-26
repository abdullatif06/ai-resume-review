import { useAnalyses } from '../hooks/useAnalyses';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ScoreBadge from '../components/ScoreBadge';
import { Plus, FileText, ChevronRight, Loader2, SearchX } from 'lucide-react';

export default function Dashboard() {
  const { analyses, loading, error } = useAnalyses();
  const navigate = useNavigate();

  // Derived stats
  const totalCount = analyses.length;
  const bestMatch = totalCount > 0 ? Math.max(...analyses.map(a => a.score)) : null;
  const averageScore = totalCount > 0 
    ? Math.round(analyses.reduce((acc, curr) => acc + curr.score, 0) / totalCount) 
    : null;

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }).format(new Date(dateStr));
  };

  const getBorderColor = (score) => {
    if (score >= 80) return 'border-l-[#1D9E75]';
    if (score >= 50) return 'border-l-[#F59E0B]';
    return 'border-l-[#E53935]';
  };

  return (
    <div className="min-h-screen bg-white flex flex-col pb-24">
      <Navbar />

      <main className="flex-1 w-full max-w-[780px] mx-auto px-4 mt-12">
        <h1 className="text-[32px] font-medium text-gray-900 tracking-tight mb-2">
          Your analyses
        </h1>
        <p className="text-gray-500 mb-10 text-[15px]">
          Track your job application progress
        </p>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-surface rounded-card p-6 flex flex-col justify-center h-[120px]">
            <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-2">Total Analyses</h3>
            <div className="text-3xl font-medium text-gray-900">{loading ? '-' : totalCount}</div>
          </div>
          <div className="bg-surface rounded-card p-6 flex flex-col justify-center h-[120px]">
            <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-2">Average Score</h3>
            <div className="text-3xl font-medium text-primary">{loading ? '-' : averageScore ? `${averageScore}%` : '--'}</div>
          </div>
          <div className="bg-[#0A5D4A] rounded-card p-6 flex flex-col justify-center h-[120px] shadow-sm">
            <h3 className="text-[11px] font-semibold text-[#A7F3D0] uppercase tracking-widest mb-2">Best Match</h3>
            <div className="text-3xl font-medium text-white">{loading ? '-' : bestMatch ? `${bestMatch}%` : '--'}</div>
          </div>
        </div>

        {error && (
          <div className="text-sm text-danger mt-4 bg-danger/10 p-4 rounded-card mb-8">
            Error loading analyses: {error}
          </div>
        )}

        {!loading && totalCount > 0 && (
          <>
            <h2 className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-4 mt-8">
              Recent Analyses
            </h2>
            <div className="space-y-4">
              {analyses.map(analysis => (
                <div 
                  key={analysis.id}
                  onClick={() => navigate(`/results/${analysis.id}`)}
                  className={`bg-white border text-left flex items-center p-5 rounded-card shadow-[0_2px_8px_rgba(0,0,0,0.02)] cursor-pointer hover:shadow-md transition-shadow border-gray-100 border-l-[4px] ${getBorderColor(analysis.score)}`}
                >
                  <div className="w-10 h-10 bg-surface rounded-[8px] flex items-center justify-center shrink-0 mr-4 border border-gray-100">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold text-gray-900 truncate tracking-tight">
                      {analysis.job_title || 'Untitled Role'}
                    </h3>
                    <div className="text-[13px] text-gray-500 mt-1 flex items-center gap-1.5 truncate">
                      <span>{analysis.company_name || 'Unknown Company'}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span>{formatDate(analysis.created_at)}</span>
                    </div>
                  </div>

                  <ScoreBadge score={analysis.score} className="ml-4" />
                  <ChevronRight className="w-5 h-5 text-gray-300 ml-3 shrink-0" />
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && totalCount === 0 && (
          <div className="mt-8 bg-white border border-gray-100 rounded-card p-16 flex flex-col items-center justify-center text-center shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-6">
               <SearchX className="w-8 h-8 text-gray-400 stroke-[1.5]" />
            </div>
            <h2 className="text-lg font-medium text-gray-900 mb-2 mt-2">No analyses yet</h2>
            <p className="text-gray-500 mb-8 text-sm">Upload your resume to get started</p>
            <Link 
              to="/new"
              className="px-6 h-[44px] bg-primary text-white rounded-[12px] font-medium hover:bg-primary-dark transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Start new analysis
            </Link>
          </div>
        )}

        {loading && (
          <div className="flex justify-center p-12 mt-8">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        )}
      </main>

      {/* FAB - Only show if there are analyses (if empty, they have the big button) */}
      {!loading && totalCount > 0 && (
        <Link 
          to="/new"
          className="fixed bottom-8 right-8 px-6 h-[52px] bg-primary text-white rounded-pill font-medium hover:bg-primary-dark transition-colors flex items-center justify-center shadow-lg gap-2 z-50 hover:scale-105 active:scale-95 duration-200"
        >
          <Plus className="w-5 h-5" />
          New analysis
        </Link>
      )}

      {/* Footer from design */}
      <div className="mt-auto pt-24 pb-8 flex justify-center text-xs text-gray-400 font-medium tracking-wide">
         {/* Simple footer for inner pages based on design */}
      </div>
    </div>
  );
}
