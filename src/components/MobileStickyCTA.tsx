import React from 'react';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

export const MobileStickyCTA: React.FC = () => {
  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-white/[0.1] bg-[#08090a]/90 px-4 py-3 backdrop-blur-xl sm:hidden">
      <ScholarshipCTA
        label="Claim My Free Scholarship"
        location="mobile-sticky"
        variant="primary"
        className="w-full justify-center py-3 text-sm"
      />
    </div>
  );
};

