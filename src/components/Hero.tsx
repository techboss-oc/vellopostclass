import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Wand2,
  BarChart3,
} from 'lucide-react';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#08090a] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle atmospheric lighting & grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[#a3e635]/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct-response copy & CTA */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#a3e635]/25 bg-[#a3e635]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#a3e635]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>100% FREE SCHOLARSHIP • NIGERIA COHORT</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
            >
              LEARN A <span className="text-[#a3e635]">HIGH-INCOME DIGITAL SKILL</span>, GET THE
              TOOLS &amp; LAND <span className="text-[#a3e635]">PAYING CLIENTS</span> — FOR ₦0.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 space-y-3 text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              <p>
                <strong className="text-white">100 free scholarships</strong> for Nigerians ready to
                master Content Marketing, Social Media Management &amp; AI workflows.
              </p>
              <p className="font-medium text-zinc-200">
                No tuition. No expensive materials. Just practical skills businesses pay for.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-8 flex flex-col items-start gap-3"
            >
              <ScholarshipCTA
                label="CLAIM MY FREE SCHOLARSHIP"
                location="hero"
                variant="primary"
                className="w-full sm:w-auto"
              />
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                100 scholarships only. Free registration. No tuition fees.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Layered Digital Workspace Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-white/[0.1] bg-[#0f1114]/90 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
              {/* Top Window Chrome */}
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a3e635]" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-400">
                    vellopost.workspace / client-campaign
                  </span>
                </div>
                <span className="rounded-md bg-[#a3e635]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#a3e635]">
                  AI ACTIVE
                </span>
              </div>

              {/* Main Workspace Grid */}
              <div className="grid gap-3 sm:grid-cols-12">
                {/* Content Calendar Panel */}
                <div className="rounded-xl border border-white/[0.07] bg-[#16181d] p-3.5 sm:col-span-7">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <Calendar className="h-3.5 w-3.5 text-[#a3e635]" />
                      <span>30-Day Content Calendar</span>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500">WEEK 01</span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { day: 'MON', title: 'Authority Carousel: Brand Story', status: 'Scheduled' },
                      { day: 'WED', title: 'Short-Form Reel: Product Demo', status: 'AI Drafted' },
                      { day: 'FRI', title: 'Client Case Study Breakdown', status: 'Approved' },
                    ].map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-[#0f1114] px-2.5 py-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10px] font-semibold text-[#a3e635]">
                            {item.day}
                          </span>
                          <span className="text-xs text-zinc-300">{item.title}</span>
                        </div>
                        <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-zinc-400">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Analytics & Scheduling Panel */}
                <div className="flex flex-col gap-3 sm:col-span-5">
                  <div className="rounded-xl border border-white/[0.07] bg-[#16181d] p-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-white">
                        <BarChart3 className="h-3.5 w-3.5 text-[#a3e635]" />
                        Reach Growth
                      </span>
                      <TrendingUp className="h-3.5 w-3.5 text-[#a3e635]" />
                    </div>
                    <div className="flex items-end gap-1.5 pt-2">
                      {[35, 52, 46, 68, 84, 96].map((h, i) => (
                        <div
                          key={i}
                          style={{ height: `${Math.round(h * 0.42)}px` }}
                          className={`w-full rounded-sm ${
                            i === 5 ? 'bg-[#a3e635]' : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#16181d] p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <Clock className="h-3.5 w-3.5 text-[#a3e635]" />
                      <span>Auto-Scheduler</span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-zinc-400">
                      14 posts queued across Instagram, LinkedIn &amp; X.
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Content Generator Bar */}
              <div className="mt-3 rounded-xl border border-[#a3e635]/20 bg-[#a3e635]/[0.05] p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Wand2 className="h-4 w-4 text-[#a3e635]" />
                    <span className="text-xs font-medium text-zinc-200">
                      AI Caption &amp; Hook Generator
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#a3e635]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Ready
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

