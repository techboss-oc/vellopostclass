import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_GROUP_URL, trackCTAClick } from '../../config/campaign';

interface ScholarshipCTAProps {
  label: string;
  location: string;
  variant?: 'primary' | 'compact' | 'outline';
  className?: string;
  showArrow?: boolean;
}

export const ScholarshipCTA: React.FC<ScholarshipCTAProps> = ({
  label,
  location,
  variant = 'primary',
  className = '',
  showArrow = true,
}) => {
  const handleClick = () => {
    trackCTAClick(location, label);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a3e635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090a]';

  const variantStyles = {
    primary:
      'rounded-xl bg-[#a3e635] px-7 py-4 text-sm sm:text-base text-[#08090a] font-bold lime-glow-shadow hover:bg-[#bef264] active:scale-[0.98]',
    compact:
      'rounded-lg bg-[#a3e635] px-4 py-2.5 text-xs sm:text-sm text-[#08090a] font-bold hover:bg-[#bef264] shadow-[0_0_20px_-4px_rgba(163,230,53,0.4)] active:scale-[0.98]',
    outline:
      'rounded-xl border border-[#a3e635]/40 bg-[#a3e635]/10 px-6 py-3.5 text-sm sm:text-base text-[#a3e635] hover:bg-[#a3e635] hover:text-[#08090a] active:scale-[0.98]',
  };

  return (
    <motion.a
      href={WHATSAPP_GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      )}
    </motion.a>
  );
};

