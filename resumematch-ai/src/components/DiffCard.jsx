import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function DiffCard({ original, rewritten }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rewritten);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="flex flex-col gap-[2px] mb-6 shadow-sm rounded-r-card overflow-hidden">
      {/* Before */}
      <div className="bg-[#FFF5F5] border-l-[3px] border-[#E53935] p-5">
        <div className="text-[10px] font-bold text-[#E53935] uppercase tracking-wider mb-2">Before</div>
        <p className="text-[14px] text-gray-800 leading-relaxed font-medium">{original}</p>
      </div>
      
      {/* After */}
      <div className="bg-[#F0FDF4] border-l-[3px] border-[#1D9E75] p-5 relative group">
        <div className="flex justify-between items-start mb-2">
          <div className="text-[10px] font-bold text-[#1D9E75] uppercase tracking-wider">After</div>
          <button 
            onClick={handleCopy}
            className="text-gray-400 hover:text-[#1D9E75] transition-colors bg-white p-1.5 rounded-md shadow-sm opacity-0 group-hover:opacity-100 focus:opacity-100 absolute top-4 right-4"
            title="Copy rewritten bullet"
          >
            {copied ? <Check className="w-4 h-4 text-[#1D9E75]" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        <p className="text-[14px] text-gray-800 leading-relaxed font-medium pr-8">{rewritten}</p>
      </div>
    </div>
  );
}
