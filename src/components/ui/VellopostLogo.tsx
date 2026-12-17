import React from 'react';

interface VellopostLogoProps {
  className?: string;
  showTagline?: boolean;
}

export const VellopostLogo: React.FC<VellopostLogoProps> = ({
  className = '',
  showTagline = false,
}) => {
  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <img
        src="/vellopost-logo.png"
        alt="Vellopost"
        className="h-7 w-auto object-contain brightness-0 invert sm:h-8"
      />
      {showTagline && (
        <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-400">
          Scholarship Initiative
        </span>
      )}
    </div>
  );
};
