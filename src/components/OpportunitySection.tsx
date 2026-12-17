import React from 'react';
import { ArrowUpRight, Layers, Target, Zap } from 'lucide-react';
import { FadeIn } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

export const OpportunitySection: React.FC = () => {
  return (
    <section id="opportunity" className="border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
              01 / THE OPPORTUNITY
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              TIRED OF WATCHING BILLS PILE UP WHILE YOUR PHONE ONLY{' '}
              <span className="text-[#a3e635]">DRAINS YOUR DATA?</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-400">
              <p>
                Let&apos;s be honest: the economy is not smiling. Prices keep climbing, jobs are
                scarce, and sending out CVs without getting a single reply is exhausting.
              </p>
              <p>
                Meanwhile, you spend hours every day on Instagram, TikTok, X, and Facebook —
                watching other people make money from the exact same apps that are only eating your
                data and time.
              </p>
              <p>
                Every single day, thousands of Nigerian businesses and global brands are desperate
                for people who can manage their social media, create content that sells, and keep
                their pages active.
              </p>
              <p className="border-l-2 border-[#a3e635] pl-4 font-medium text-zinc-200">
                You don&apos;t need another motivational quote. You need a practical, in-demand
                digital skill, the AI tools to execute faster, and a clear system to pitch
                businesses that are ready to pay.
              </p>
              <p className="text-sm italic text-zinc-500">
                &ldquo;Stop just scrolling social media. Learn how the business behind it works.&rdquo;
              </p>
              <div className="pt-2">
                <ScholarshipCTA
                  label="JOIN THE FREE CLASS NOW"
                  location="opportunity"
                  variant="primary"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12} className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0f1114] shadow-2xl">
              <img
                src="/images/opportunity-creator.jpg"
                alt="Nigerian digital creative managing social media content on a laptop"
                loading="lazy"
                className="h-56 w-full object-cover object-center sm:h-64"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0f1114] p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3e635]/10 text-[#a3e635]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">Businesses Are Desperate</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Brands need visibility to survive. Somebody has to create, schedule, and manage
                  their content every week.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0f1114] p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3e635]/10 text-[#a3e635]">
                  <Zap className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">AI-Powered Leverage</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Use modern AI workflows to research, write, and plan in minutes instead of
                  struggling for hours.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0f1114] p-6 sm:col-span-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#a3e635]/10 text-[#a3e635]">
                      <Layers className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      Skill + Tools + Portfolio + Client System
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      No be another course where you watch videos and remain broke. You build real
                      assets and learn how to pitch businesses that need your help.
                    </p>
                  </div>
                  <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-[#a3e635] sm:block" />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
