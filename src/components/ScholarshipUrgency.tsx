import React from 'react';
import { SCHOLARSHIP_LIMIT } from '../config/campaign';
import { FadeIn } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

export const ScholarshipUrgency: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a3e635]/[0.08] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            09 / STRICTLY LIMITED COHORT
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            ONLY {SCHOLARSHIP_LIMIT} SCHOLARSHIPS. NOT 1,000.{' '}
            <span className="text-[#a3e635]">JUST {SCHOLARSHIP_LIMIT}.</span>
          </h2>

          <div className="mx-auto mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-zinc-400">
            <p>
              We deliberately limited this scholarship programme to just {SCHOLARSHIP_LIMIT}{' '}
              participants.
            </p>
            <p>
              We want to create a focused learning experience where students can participate,
              complete assignments and get meaningful value from the training.
            </p>
            <p className="font-medium text-zinc-200">
              Once all {SCHOLARSHIP_LIMIT} scholarship places have been allocated, applications will
              close.
            </p>
          </div>

          <div className="mx-auto mt-8 inline-flex flex-col items-center rounded-2xl border border-[#a3e635]/35 bg-[#0f1114] px-8 py-5">
            <span className="font-display text-4xl font-extrabold text-[#a3e635] sm:text-5xl">
              {SCHOLARSHIP_LIMIT}
            </span>
            <span className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">
              SCHOLARSHIPS AVAILABLE
            </span>
          </div>

          <div className="mt-8 flex justify-center">
            <ScholarshipCTA
              label="SECURE MY SCHOLARSHIP NOW"
              location="urgency"
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

