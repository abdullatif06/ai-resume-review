import { useAnalyses } from '../hooks/useAnalyses';
import { useSearch } from '../context/SearchContext';
import { useNavigate, Link } from 'react-router-dom';
import ScoreBadge from '../components/ScoreBadge';
import ConfirmModal from '../components/ConfirmModal';
import { 
  Plus, 
  Briefcase, 
  Clock, 
  Trash2, 
  Eye, 
  ChevronRight, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';

export default function History() {
  const { analyses, loading, error, deleteAnalysis, clearAllAnalyses } = useAnalyses();
  const { searchQuery } = useSearch();
  const [deletingId, setDeletingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [analysisToDelete, setAnalysisToDelete] = useState(null);
  const [isClearingAll, setIsClearingAll] = useState(false);
  const navigate = useNavigate();

  const handleConfirmClearAll = async () => {
    setIsClearingAll(true);
    const { success, error } = await clearAllAnalyses();
    if (!success) {
      alert(`Clear history failed: ${error}`);
    }
    setIsClearingAll(false);
    setShowClearModal(false);
  };

  const filteredAnalyses = analyses.filter(a => 
    (a.job_title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (a.company_name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }).format(new Date(dateStr));
  };

  const handleDeleteClick = (e, analysis) => {
    e.stopPropagation();
    setAnalysisToDelete(analysis);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!analysisToDelete) return;
    
    setDeletingId(analysisToDelete.id);
    const { success, error } = await deleteAnalysis(analysisToDelete.id);
    if (!success) {
      alert(`Delete failed: ${error}`);
    }
    setDeletingId(null);
    setShowDeleteModal(false);
    setAnalysisToDelete(null);
  };

  if (loading && analyses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
        <p className="mt-4 text-slate-500 font-medium">Loading your history...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-2">Analysis History</h1>
          <p className="text-slate-600 text-sm md:text-[15px] font-medium leading-relaxed">Review your past matches and AI insights.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {analyses.length > 0 && (
            <button 
              onClick={() => setShowClearModal(true)}
              className="h-11 px-4 md:px-6 border border-slate-200 text-slate-500 font-black text-[10px] md:text-xs uppercase tracking-widest rounded-full hover:bg-coral-50 hover:text-coral-500 hover:border-coral-100 transition-all flex items-center gap-2 group"
            >
              <Trash2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>Clear History</span>
            </button>
          )}
          <Link 
            to="/new" 
            className="h-11 px-6 bg-gradient-primary text-white font-black text-[10px] md:text-xs uppercase tracking-widest rounded-full shadow-button hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span>New Analysis</span>
          </Link>
        </div>
      </div>

      {analyses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 border-dashed rounded-[32px] text-center space-y-6">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
            <Clock className="w-10 h-10 text-slate-300" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">No history found</h2>
            <p className="text-slate-500 max-w-sm mx-auto font-medium">You haven't run any AI analyses yet. Start one now to see your results here.</p>
          </div>
          <Link to="/new" className="px-8 h-12 bg-slate-900 text-white font-bold rounded-btn shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" /> Start First Analysis
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-[32px] shadow-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-canvas border-b border-slate-200">
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Role & Company</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Match Score</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Date</th>
                  <th className="px-8 py-5 text-right text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAnalyses.map((analysis) => (
                  <tr 
                    key={analysis.id} 
                    onClick={() => navigate(`/results/${analysis.id}`)}
                    className="group hover:bg-canvas cursor-pointer transition-all duration-200"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-canvas rounded-xl flex items-center justify-center border border-slate-200 group-hover:border-purple-200 group-hover:bg-purple-50 transition-colors">
                          <Briefcase className="w-5 h-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[16px] font-bold text-slate-900 leading-none mb-1.5 truncate group-hover:text-purple-600 transition-colors">
                            {analysis.job_title || 'Unknown Role'}
                          </div>
                          <div className="text-[13px] text-slate-500 font-medium">
                             {analysis.company_name || 'Unknown Company'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <ScoreBadge score={analysis.score} />
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {formatDate(analysis.created_at)}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="h-9 px-4 bg-slate-50 text-slate-600 text-xs font-bold rounded-btn hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 transition-all active:scale-95 flex items-center gap-2">
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                        <button 
                          onClick={(e) => handleDeleteClick(e, analysis)}
                          disabled={deletingId === analysis.id}
                          className="h-9 w-9 bg-slate-50 text-slate-400 hover:text-coral-500 hover:bg-coral-50 border border-transparent hover:border-coral-100 rounded-btn transition-all flex items-center justify-center active:scale-95"
                        >
                          {deletingId === analysis.id ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="p-6 bg-purple-50 border border-purple-100 rounded-[24px] flex items-start gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-purple-100">
               <AlertCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="space-y-1">
               <h4 className="text-sm font-bold text-slate-900 uppercase tracking-tight">AI Memory</h4>
               <p className="text-[13px] text-slate-600 leading-relaxed font-medium">
                 Past results help our AI calibrate its matching algorithm specifically for your experience level.
               </p>
            </div>
         </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Analysis"
        message={`Are you sure you want to delete the analysis for "${analysisToDelete?.job_title}" at ${analysisToDelete?.company_name}? This action cannot be undone.`}
        loading={deletingId !== null}
      />

      <ConfirmModal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleConfirmClearAll}
        title="Clear Analysis History"
        message="Are you sure you want to delete ALL your past analyses? This action is permanent and helpful AI context will be lost."
        confirmText="Clear Everything"
        loading={isClearingAll}
      />
    </div>
  );
}
