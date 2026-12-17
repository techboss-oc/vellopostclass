import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VellopostLogo } from './ui/VellopostLogo';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

const NAV_LINKS = [
  { label: 'Scholarship Programme', href: '#opportunity' },
  { label: "What You'll Learn", href: '#curriculum' },
  { label: "What's Included", href: '#included' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#08090a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" aria-label="Vellopost Scholarship Home" className="focus:outline-none">
          <VellopostLogo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <ScholarshipCTA
              label="CLAIM MY FREE SCHOLARSHIP"
              location="navbar"
              variant="compact"
              showArrow={false}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] p-2 text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#0f1114] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <ScholarshipCTA
                label="CLAIM MY FREE SCHOLARSHIP"
                location="mobile-navbar"
                variant="primary"
                className="w-full justify-center py-3 text-sm"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

