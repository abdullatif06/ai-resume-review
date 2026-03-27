import { FileText, Download, Trash2, ExternalLink, Plus, Loader2, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResumes } from '../hooks/useResumes';
import { useSearch } from '../context/SearchContext';
import ConfirmModal from '../components/ConfirmModal';
import { useState } from 'react';

export default function MyResumes() {
  const { resumes, loading, error, deleteResume, clearAllResumes, getDownloadUrl } = useResumes();
  const { searchQuery } = useSearch();
  const [deletingId, setDeletingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [isClearingAll, setIsClearingAll] = useState(false);

  const filteredResumes = resumes.filter(r => 
    (r.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatSize = (bytes) => {
    if (!bytes) return '0 KB';
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    const mb = kb / 1024;
    return `${mb.toFixed(1)} MB`;
  };

  const formatDate = (dateStr) => {
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }).format(new Date(dateStr));
  };

  const handleDownload = async (filePath) => {
    const url = await getDownloadUrl(filePath);
    if (url) {
      window.open(url, '_blank');
    } else {
      alert('Failed to generate download link.');
    }
  };

  const handleDeleteClick = (resume) => {
    setResumeToDelete(resume);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!resumeToDelete) return;
    
    setDeletingId(resumeToDelete.id);
    const { success, error } = await deleteResume(resumeToDelete.id, resumeToDelete.file_path);
    if (!success) {
      alert(`Delete failed: ${error}`);
    }
    setDeletingId(null);
    setShowDeleteModal(false);
    setResumeToDelete(null);
  };

  const handleConfirmClearAll = async () => {
    setIsClearingAll(true);
    const { success, error } = await clearAllResumes();
    if (!success) {
      alert(`Clear all failed: ${error}`);
    }
    setIsClearingAll(false);
    setShowClearModal(false);
  };

  if (loading && resumes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
        <p className="mt-4 text-slate-500 font-medium tracking-tight">Loading your resumes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 md:space-y-10 animate-fade-in pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-2">My Resumes</h1>
          <p className="text-slate-600 text-sm md:text-[15px] font-medium leading-relaxed">Manage and access your uploaded resumes securely.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {resumes.length > 0 && (
            <button 
              onClick={() => setShowClearModal(true)}
              className="h-11 px-4 md:px-6 border border-slate-200 text-slate-500 font-black text-[10px] md:text-xs uppercase tracking-widest rounded-full hover:bg-coral-50 hover:text-coral-500 hover:border-coral-100 transition-all flex items-center gap-2 group"
            >
              <Trash2 className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
              <span>Clear All</span>
            </button>
          )}
          <Link 
            to="/new" 
            className="h-11 px-6 bg-gradient-primary text-white font-black text-[10px] md:text-xs uppercase tracking-widest rounded-full shadow-button hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 md:w-5 md:h-5" />
            <span>Upload New</span>
          </Link>
        </div>
      </div>

      {resumes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-200 border-dashed rounded-[32px] text-center space-y-6">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100 shadow-sm">
            <FileText className="w-10 h-10 text-slate-300" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900">No resumes found</h2>
            <p className="text-slate-500 max-w-sm mx-auto font-medium">You haven't uploaded any resumes yet. Start a new analysis to upload your first document.</p>
          </div>
          <Link to="/new" className="px-8 h-12 bg-slate-900 text-white font-bold rounded-btn shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" /> Upload Now
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResumes.map((resume) => (
            <div 
              key={resume.id} 
              className="bg-white border border-slate-200 rounded-card p-6 shadow-premium hover:border-purple-200 transition-all group relative overflow-hidden"
            >
              {/* Decorative background element */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-canvas rounded-xl flex items-center justify-center border border-slate-100 group-hover:border-purple-200 group-hover:bg-purple-50 transition-colors">
                  <FileText className="w-6 h-6 text-slate-400 group-hover:text-purple-600 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 truncate pr-4 text-[15px]" title={resume.name}>
                    {resume.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>{formatSize(resume.size)}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-200" />
                    <span>{formatDate(resume.created_at)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-8">
                <button 
                  onClick={() => handleDownload(resume.file_path)}
                  className="flex-1 h-10 bg-slate-900 text-white text-[13px] font-bold rounded-btn hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button 
                  onClick={() => handleDeleteClick(resume)}
                  disabled={deletingId === resume.id}
                  className="w-10 h-10 bg-white border border-slate-200 text-slate-400 hover:text-coral-500 hover:border-coral-200 hover:bg-coral-50 rounded-btn transition-all flex items-center justify-center"
                >
                  {deletingId === resume.id ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Info */}
      {resumes.length > 0 && !searchQuery && (
         <div className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 text-sm">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span>Resumes are stored securely in your private cloud storage.</span>
         </div>
      )}

      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Resume"
        message={`Are you sure you want to delete "${resumeToDelete?.name}"? This will also remove any analyses associated with this file.`}
        loading={deletingId !== null}
      />

      <ConfirmModal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleConfirmClearAll}
        title="Clear All Resumes"
        message="Are you sure you want to delete ALL your uploaded resumes? This will permanently remove all files and their associated analyses."
        confirmText="Clear Everything"
        loading={isClearingAll}
      />
    </div>
  );
}
