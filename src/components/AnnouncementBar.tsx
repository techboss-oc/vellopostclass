import React from 'react';
import { Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="relative z-40 border-b border-white/[0.08] bg-[#0f1114]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[11px] font-semibold tracking-[0.12em] text-zinc-200 sm:text-xs">
        <span className="inline-flex h-2 w-2 rounded-full bg-[#a3e635] shadow-[0_0_8px_#a3e635]" />
        <Sparkles className="hidden h-3.5 w-3.5 text-[#a3e635] sm:inline-block" />
        <span>
          VELLOPOST IS GIVING OUT{' '}
          <span className="text-[#a3e635]">100 FREE SCHOLARSHIPS</span>. APPLICATIONS ARE NOW OPEN.
        </span>
      </div>
    </div>
  );
};

