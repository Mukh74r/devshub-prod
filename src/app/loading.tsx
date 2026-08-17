import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
          <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
        </div>
        <p className="text-xs font-semibold text-slate-400 tracking-wide uppercase animate-pulse">
          Loading DevsHub Arena...
        </p>
      </div>
    </div>
  );
}
