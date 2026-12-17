import React from 'react';
import { FadeIn } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

export const FinalCTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[360px] w-[680px] -translate-x-1/2 rounded-full bg-[#a3e635]/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            YOU CAN CLOSE THIS PAGE AND KEEP FIGURING THINGS OUT. OR YOU CAN{' '}
            <span className="text-[#a3e635]">CLAIM YOUR FREE SCHOLARSHIP</span> AND START LEARNING.
          </h2>

          <div className="mx-auto mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-zinc-400 sm:text-lg">
            <p>
              100 scholarship opportunities. Practical digital skills. AI-powered tools.
              Professional learning resources. Client acquisition training.
            </p>
            <p>Everything you need to get started, without paying tuition.</p>
            <p className="font-medium text-zinc-200">
              Your next opportunity could begin with one click.
            </p>
          </div>

          <div className="mt-9 flex flex-col items-center gap-3">
            <ScholarshipCTA
              label="YES! I WANT MY FREE SCHOLARSHIP"
              location="final-cta"
              variant="primary"
              className="w-full sm:w-auto"
            />
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Free registration. Limited scholarship places. No tuition fees.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

