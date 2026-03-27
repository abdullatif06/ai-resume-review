import { useState } from 'react';
import { Copy, Check, Sparkles, MoveRight } from 'lucide-react';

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
    <div className="bg-white rounded-[20px] md:rounded-card border border-slate-200 shadow-premium overflow-hidden group">
      <div className="flex flex-col md:flex-row">
        {/* Original */}
        <div className="flex-1 p-5 md:p-6 bg-canvas border-b md:border-b-0 md:border-r border-slate-100">
          <div className="flex items-center gap-2 mb-3 md:mb-4">
            <div className="w-2 h-2 rounded-full bg-slate-400" />
            <span className="text-[9px] md:text-[11px] font-black text-slate-400 uppercase tracking-widest">Original Phrase</span>
          </div>
          <p className="text-[13px] md:text-[14px] text-slate-600 leading-relaxed font-medium">
            {original}
          </p>
        </div>

        {/* Arrow (Desktop) */}
        <div className="hidden md:flex items-center justify-center px-2 bg-white relative z-10 -mx-4 group-hover:scale-110 transition-transform">
           <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm">
              <MoveRight className="w-4 h-4 text-indigo-600" />
           </div>
        </div>

        {/* Rewritten */}
        <div className="flex-1 p-5 md:p-6 relative bg-white">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[9px] md:text-[11px] font-black text-emerald-600 uppercase tracking-widest">Optimized Bullet</span>
            </div>
            <button 
              onClick={handleCopy}
              className="p-2 h-9 w-9 md:h-8 md:w-8 rounded-lg bg-canvas text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all active:scale-95 flex items-center justify-center"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[13px] md:text-[14px] text-slate-900 leading-relaxed font-bold">
            {rewritten}
          </p>
          <Sparkles className="absolute bottom-4 right-4 w-4 h-4 text-indigo-200 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </div>
  );
}
