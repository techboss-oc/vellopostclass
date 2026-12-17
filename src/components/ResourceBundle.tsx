import React from 'react';
import {
  BookOpenCheck,
  CalendarRange,
  Compass,
  Terminal,
  FileSignature,
  BarChart2,
  GitBranch,
  Cpu,
} from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';

const BUNDLE_ITEMS = [
  { icon: BookOpenCheck, label: 'Content Marketing E-Book' },
  { icon: CalendarRange, label: 'Content Calendar' },
  { icon: Compass, label: 'Social Media Strategy Templates' },
  { icon: Terminal, label: 'AI Prompt Library' },
  { icon: FileSignature, label: 'Client Proposal Templates' },
  { icon: BarChart2, label: 'Reporting Templates' },
  { icon: GitBranch, label: 'Automation Workflows' },
  { icon: Cpu, label: 'Vellopost Platform Access' },
];

export const ResourceBundle: React.FC = () => {
  return (
    <section id="included" className="border-b border-white/[0.06] bg-[#0c0e11] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            06 / WHAT YOU GET
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            LOOK AT EVERYTHING INCLUDED IN{' '}
            <span className="text-[#a3e635]">YOUR SCHOLARSHIP.</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BUNDLE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.label}>
                <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#0f1114] p-4 transition-colors hover:border-[#a3e635]/35">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#a3e635]/10 text-[#a3e635]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-white">{item.label}</span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-10">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#a3e635]/30 bg-[#08090a] px-6 py-8 text-center shadow-[0_0_40px_-15px_rgba(163,230,53,0.25)]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              Total Scholarship Tuition &amp; Materials
            </p>
            <div className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
              YOUR ENTIRE LEARNING EXPERIENCE:{' '}
              <span className="text-[#a3e635]">₦0</span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

