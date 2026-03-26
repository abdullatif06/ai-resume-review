import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { FileUp, FileText, X } from 'lucide-react';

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
      <div className="w-full border-2 border-dashed border-[#1D9E75]/40 bg-[#F8F9FA]/50 rounded-[12px] p-12 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-[#E1F5EE] rounded-[8px] flex items-center justify-center mb-4">
          <FileText className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-[15px] font-bold text-gray-900">{file.name}</h3>
        <p className="text-[13px] text-gray-500 mt-1">{formatSize(file.size)} • PDF File</p>
        
        <button 
          onClick={removeFile}
          className="mt-6 px-5 py-2 border border-[#E53935]/30 text-[#E53935] rounded-full text-[11px] font-bold tracking-widest flex items-center gap-1.5 hover:bg-danger/5 transition-colors uppercase"
        >
          <X className="w-3.5 h-3.5" /> Remove file
        </button>
      </div>
    );
  }

  return (
    <div 
      {...getRootProps()} 
      className={`w-full border-2 border-dashed rounded-[12px] p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
        isDragActive ? 'border-primary bg-primary/5' : 'border-gray-300 bg-white hover:border-gray-400'
      }`}
    >
      <input {...getInputProps()} />
      <div className="w-12 h-12 bg-surface rounded-full flex items-center justify-center mb-4 border border-gray-100">
        <FileUp className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-[15px] font-medium text-gray-900 mb-2">
        Drop your resume PDF here or click to browse
      </h3>
      <p className="text-[13px] text-gray-400">PDF only, max 5MB</p>
    </div>
  );
}
