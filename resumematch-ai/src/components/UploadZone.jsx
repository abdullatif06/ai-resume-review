import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileUp, FileText, X, CheckCircle2 } from 'lucide-react';

export default function UploadZone({ file, setFile }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, [setFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 5 * 1024 * 1024,
    multiple: false
  });

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
  };

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  if (file) {
    return (
      <div className="w-full border-2 border-dashed border-emerald-500/30 bg-emerald-50 rounded-card p-10 flex flex-col items-center justify-center text-center group transition-all">
        <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 border border-emerald-200 shadow-sm transition-transform group-hover:scale-105">
          <FileText className="w-7 h-7 text-emerald-600" />
        </div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-[15px] font-bold text-slate-900 truncate max-w-[200px]">{file.name}</h3>
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
        </div>
        <p className="text-[13px] font-medium text-slate-500">{formatSize(file.size)} • PDF Document</p>
        
        <button 
          onClick={removeFile}
          className="mt-6 px-5 py-2 border border-coral-200 text-coral-600 rounded-pill text-[11px] font-bold tracking-widest flex items-center gap-2 hover:bg-coral-100 transition-all uppercase active:scale-95"
        >
          <X className="w-3.5 h-3.5" /> Remove file
        </button>
      </div>
    );
  }

  return (
    <div 
      {...getRootProps()} 
      className={`w-full border-2 border-dashed rounded-card p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group ${
        isDragActive 
          ? 'border-purple-600 bg-purple-50 scale-[0.99]' 
          : 'border-slate-200 bg-white hover:border-purple-400 hover:bg-purple-50/30'
      }`}
    >
      <input {...getInputProps()} />
      <div className="w-16 h-16 bg-canvas rounded-2xl flex items-center justify-center mb-6 border border-slate-100 shadow-sm group-hover:bg-purple-100 group-hover:border-purple-200 transition-colors">
        <FileUp className={`w-8 h-8 transition-colors ${isDragActive ? 'text-purple-600' : 'text-slate-400 group-hover:text-purple-600'}`} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        {isDragActive ? 'Drop it here!' : 'Click or drop resume here'}
      </h3>
      <p className="text-[14px] font-medium text-slate-400">PDF files only, up to 5MB</p>
    </div>
  );
}
