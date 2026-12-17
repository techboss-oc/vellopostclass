import React from 'react';
import { CalendarDays, Lightbulb, PenTool, FolderKanban, Send, Repeat } from 'lucide-react';
import { FadeIn } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

const CAPABILITIES = [
  { icon: CalendarDays, text: 'Generate 30-day content plans.' },
  { icon: Lightbulb, text: "Develop content ideas around a business's industry and audience." },
  { icon: PenTool, text: 'Generate captions and content.' },
  { icon: FolderKanban, text: 'Plan and organise content.' },
  { icon: Send, text: 'Schedule social media content.' },
  { icon: Repeat, text: 'Simplify repetitive content management tasks.' },
];

export const VellopostShowcase: React.FC = () => {
  return (
    <section className="border-b border-white/[0.06] bg-[#0c0e11] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
              04 / THE VELLOPOST ADVANTAGE
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              WHY WORK HARDER WHEN YOU CAN{' '}
              <span className="text-[#a3e635]">WORK SMARTER?</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              The difference between struggling to manage five social media accounts manually and
              building a professional content management system could be the tools you use.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              During the scholarship, you&apos;ll learn how to pair strategic thinking with{' '}
              <span className="font-semibold text-white">Vellopost</span> — a modern content
              operations platform built to streamline your workflow:
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <li
                    key={cap.text}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#0f1114] p-3 text-xs leading-relaxed text-zinc-300"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]" />
                    <span>{cap.text}</span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8">
              <ScholarshipCTA
                label="EXPERIENCE THE POWER OF SMARTER CONTENT MANAGEMENT"
                location="vellopost-showcase"
                variant="outline"
                className="w-full sm:w-auto"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.1] bg-[#0f1114] p-5 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
                <span className="font-mono text-xs font-semibold text-white">
                  Vellopost AI Studio
                </span>
                <span className="rounded-full border border-[#a3e635]/30 bg-[#a3e635]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#a3e635]">
                  30-DAY PLANNER
                </span>
              </div>

              <div className="mb-4 overflow-hidden rounded-xl border border-white/[0.08]">
                <img
                  src="/images/vellopost-studio.jpg"
                  alt="Vellopost AI content calendar and analytics dashboard"
                  loading="lazy"
                  className="h-44 w-full object-cover object-center sm:h-52"
                />
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/[0.06] bg-[#16181d] p-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    Industry Input
                  </div>
                  <div className="mt-1 text-sm font-medium text-white">
                    Lagos Specialty Coffee &amp; Bakery Brand
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: 'Content Pillars', value: '4 Core' },
                    { label: 'Posts Planned', value: '30 Days' },
                    { label: 'Auto-Scheduled', value: '100%' },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-white/[0.06] bg-[#16181d] p-3 text-center"
                    >
                      <div className="font-display text-lg font-extrabold text-[#a3e635]">
                        {stat.value}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-400">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#a3e635]/20 bg-[#a3e635]/[0.04] p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#a3e635]">
                    <span>Generated Caption Preview</span>
                    <span className="font-mono text-[10px] text-zinc-400">READY TO SCHEDULE</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    &ldquo;Your morning routine deserves better than instant coffee. Stop by our
                    Victoria Island roastery before 9 AM for freshly pulled espresso and warm
                    croissants...&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

