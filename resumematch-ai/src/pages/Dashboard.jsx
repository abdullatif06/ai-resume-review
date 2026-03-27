import { useAnalyses } from '../hooks/useAnalyses';
import { usePlan } from '../hooks/usePlan';
import { useNavigate } from 'react-router-dom';
import ScoreBadge from '../components/ScoreBadge';
import { 
  Plus, 
  Briefcase, 
  BarChart3, 
  Trophy, 
  Calendar,
  Eye,
  Trash2,
  ChevronRight,
  Loader2,
  Laptop,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

export default function Dashboard() {
  const { analyses, loading, error } = useAnalyses();
  const { isPro } = usePlan();
  const navigate = useNavigate();

  // Derived stats
  const totalCount = analyses.length;
  const analysisLimit = 3;
  const isLimitReached = !isPro && totalCount >= analysisLimit;

  const handleNewAnalysis = () => {
    if (isLimitReached) {
      navigate('/upgrade');
    } else {
      navigate('/new');
    }
  };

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

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Dashboard
          </h1>
          <p className="text-slate-600 text-[15px]">
            Welcome back! Here's what's happening with your job search.
          </p>
        </div>
        <button 
          onClick={handleNewAnalysis}
          className="h-11 px-6 bg-gradient-primary text-white font-bold rounded-btn shadow-button hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>New Analysis</span>
        </button>
      </div>

      {/* Pro Limit Warning Banner */}
      {isLimitReached && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-card p-5 animate-slide-in">
           <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center border border-amber-200 shadow-sm">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                 </div>
                 <div className="space-y-1">
                    <h3 className="text-[15px] font-bold text-slate-900">Analysis Limit Reached</h3>
                    <p className="text-sm text-slate-600 font-medium leading-relaxed">You've used all {analysisLimit} free analyses this month. Upgrade to Pro for unlimited access.</p>
                 </div>
              </div>
              <button 
                onClick={() => navigate('/upgrade')}
                className="whitespace-nowrap px-6 h-10 bg-gradient-to-r from-amber-400 to-amber-600 text-white font-black rounded-btn shadow-md hover:brightness-110 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
              >
                Upgrade Now <ArrowRight className="w-4 h-4" />
              </button>
           </div>
        </div>
      )}

      {/* Stat Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Analyses */}
        <div className="bg-gradient-primary rounded-card p-5 md:p-6 h-[120px] md:h-[140px] relative overflow-hidden group shadow-lg">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-[10px] md:text-[11px] font-bold text-white/70 uppercase tracking-widest">Total Analyses</span>
            <div className="font-mono text-2xl md:text-3xl font-bold text-white tracking-tight">
              {loading ? '...' : totalCount}
            </div>
            <span className="text-[12px] md:text-[13px] text-white/60 font-medium">All-time assessments</span>
          </div>
          <Briefcase className="absolute top-4 right-4 w-10 md:w-12 h-10 md:h-12 text-white/10 group-hover:scale-110 transition-transform" />
        </div>

        {/* Average Score */}
        <div className="bg-gradient-info rounded-card p-5 md:p-6 h-[120px] md:h-[140px] relative overflow-hidden group shadow-lg">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-[10px] md:text-[11px] font-bold text-white/70 uppercase tracking-widest">Average Score</span>
            <div className="font-mono text-2xl md:text-3xl font-bold text-white tracking-tight">
              {loading ? '...' : averageScore ? `${averageScore}%` : '--'}
            </div>
            <span className="text-[12px] md:text-[13px] text-white/60 font-medium">Across all roles</span>
          </div>
          <BarChart3 className="absolute top-4 right-4 w-10 md:w-12 h-10 md:h-12 text-white/10 group-hover:scale-110 transition-transform" />
        </div>

        {/* Best Match */}
        <div className="bg-gradient-success rounded-card p-5 md:p-6 h-[120px] md:h-[140px] relative overflow-hidden group shadow-lg">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-[10px] md:text-[11px] font-bold text-white/70 uppercase tracking-widest">Best Match</span>
            <div className="font-mono text-2xl md:text-3xl font-bold text-white tracking-tight">
              {loading ? '...' : bestMatch ? `${bestMatch}%` : '--'}
            </div>
            <span className="text-[12px] md:text-[13px] text-white/60 font-medium">Top performance</span>
          </div>
          <Trophy className="absolute top-4 right-4 w-10 md:w-12 h-10 md:h-12 text-white/10 group-hover:scale-110 transition-transform" />
        </div>

        {/* This Week */}
        <div className="bg-gradient-warning rounded-card p-5 md:p-6 h-[120px] md:h-[140px] relative overflow-hidden group shadow-lg">
          <div className="relative z-10 flex flex-col justify-between h-full">
            <span className="text-[10px] md:text-[11px] font-bold text-white/70 uppercase tracking-widest">This Week</span>
            <div className="font-mono text-2xl md:text-3xl font-bold text-white tracking-tight">
              {loading ? '...' : analyses.filter(a => new Date(a.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
            </div>
            <span className="text-[12px] md:text-[13px] text-white/60 font-medium">Active analyses</span>
          </div>
          <Calendar className="absolute top-4 right-4 w-10 md:w-12 h-10 md:h-12 text-white/10 group-hover:scale-110 transition-transform" />
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 gap-8">
        {/* Recent Analyses Card */}
        <div className="bg-white border border-slate-200 rounded-card shadow-premium overflow-hidden">
          <div className="p-4 md:p-6 border-b border-slate-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">Recent Analyses</h3>
            <button className="text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors">
              View all
            </button>
          </div>

          {loading ? (
            <div className="p-12 flex justify-center">
              <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
            </div>
          ) : error ? (
            <div className="p-12 text-center text-slate-500">
               Error loading data. Please try again.
            </div>
          ) : totalCount === 0 ? (
            <div className="p-12 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-canvas rounded-full flex items-center justify-center">
                <Plus className="w-8 h-8 text-slate-300" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">No analyses yet</h4>
                <p className="text-sm text-slate-500">Upload your first resume to get started.</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-hide">
              <table className="w-full min-w-[600px] md:min-w-0">
                <thead>
                  <tr className="bg-canvas border-b border-slate-200">
                    <th className="px-6 py-3 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Role & Company</th>
                    <th className="px-6 py-3 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Score</th>
                    <th className="px-6 py-3 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-3 text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {analyses.slice(0, 5).map((analysis) => (
                    <tr 
                      key={analysis.id} 
                      onClick={() => navigate(`/results/${analysis.id}`)}
                      className="group hover:bg-canvas cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-canvas rounded-lg flex items-center justify-center border border-slate-200 group-hover:border-purple-200 transition-colors">
                            <Briefcase className="w-5 h-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
                          </div>
                          <div>
                            <div className="text-[14px] md:text-[15px] font-semibold text-slate-900 leading-none mb-1 truncate max-w-[120px] md:max-w-none">
                              {analysis.job_title || 'Unknown Role'}
                            </div>
                            <div className="text-xs md:text-sm text-slate-600 truncate max-w-[120px] md:max-w-none">
                               {analysis.company_name || 'Unknown Company'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <ScoreBadge score={analysis.score} />
                      </td>
                      <td className="px-6 py-4 text-xs md:text-sm text-slate-600">
                        {formatDate(analysis.created_at)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 h-8 w-8 rounded-lg flex items-center justify-center hover:bg-sky-100 text-slate-400 hover:text-sky-500 transition-all">
                            <Eye className="w-4 h-4" />
                          </button>
                          <ChevronRight className="w-4 h-4 text-slate-300" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-primary rounded-card p-6 md:p-10 relative overflow-hidden shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 relative z-10">
            <div className="text-center md:text-left">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Ready to land your next role?</h2>
              <p className="text-white/80 text-sm md:text-base max-w-[400px]">
                Analyze your resume against any job description and beat the ATS with 
                Gemini-powered insights.
              </p>
              <button 
                onClick={handleNewAnalysis}
                className="mt-6 w-full md:w-auto px-8 h-12 border-2 border-white/30 hover:border-white bg-white/10 hover:bg-white/20 text-white font-bold rounded-btn transition-all active:scale-95"
              >
                Start New Analysis
              </button>
            </div>
            
            <div className="hidden lg:block relative">
              <div className="w-[320px] h-[200px] bg-white/10 backdrop-blur-3xl rounded-xl border border-white/20 p-2 shadow-2xl skew-y-3">
                <div className="w-full h-full bg-slate-900 rounded-lg overflow-hidden relative">
                   <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-sky-500/10" />
                   <div className="p-4 space-y-3">
                      <div className="h-2 w-20 bg-white/20 rounded" />
                      <div className="h-8 w-full bg-white/10 rounded" />
                      <div className="flex gap-2">
                        <div className="h-12 w-12 bg-purple-500/40 rounded-lg" />
                        <div className="h-12 w-12 bg-sky-500/40 rounded-lg" />
                        <div className="h-12 w-12 bg-emerald-500/40 rounded-lg" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative blobs */}
          <div className="absolute top-[-50px] left-[20%] w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-white/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
