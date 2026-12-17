import React from 'react';
import { Check } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';

const AUDIENCES = [
  'University students who want a practical digital skill.',
  'Graduates looking for additional career opportunities.',
  'Aspiring freelancers who want to start earning online.',
  'Entrepreneurs who want to grow their businesses.',
  'Business owners who want to understand content marketing.',
  'Existing social media managers who want to improve their systems.',
  'People interested in AI-powered digital marketing.',
];

export const TargetAudience: React.FC = () => {
  return (
    <section className="border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            07 / WHO SHOULD APPLY
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            IF ANY OF THESE SOUND LIKE YOU,{' '}
            <span className="text-[#a3e635]">THIS SCHOLARSHIP IS FOR YOU.</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-3.5 sm:grid-cols-2">
          {AUDIENCES.map((item) => (
            <StaggerItem key={item}>
              <div className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0f1114] p-4">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#a3e635]/15 text-[#a3e635]">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium text-zinc-200">{item}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-8 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            You don&apos;t need to be an expert. You don&apos;t need previous professional
            experience. You only need the willingness to learn, practise and apply what you are
            taught.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

