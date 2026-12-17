import React from 'react';
import { VELLOPOST_WEBSITE_URL } from '../config/campaign';
import { VellopostLogo } from './ui/VellopostLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#08090a] pt-12 pb-24 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/[0.06] pb-8 md:flex-row md:items-center">
          <div>
            <VellopostLogo showTagline />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-zinc-500">
              Vellopost 100 Free Scholarship Initiative — Professional Content Marketing and Social
              Media Management Training.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
            <a
              href={VELLOPOST_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#a3e635]"
            >
              vellopost.com
            </a>
            <a href="#opportunity" className="transition-colors hover:text-white">
              Programme
            </a>
            <a href="#curriculum" className="transition-colors hover:text-white">
              Curriculum
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              FAQ
            </a>
            <a
              href={`${VELLOPOST_WEBSITE_URL}/privacy`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href={`${VELLOPOST_WEBSITE_URL}/terms`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[11px] text-zinc-600 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Vellopost. All rights reserved.</p>
          <p>100 Free Scholarships • Content Marketing &amp; Social Media Management</p>
        </div>
      </div>
    </footer>
  );
};

