import React from 'react';
import { Building2, Globe2, Rocket } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';

const TRACKS = [
  {
    icon: Building2,
    number: '01',
    title: 'LOCAL CLIENTS',
    description:
      'Learn how to offer social media management services to Nigerian businesses, startups, restaurants, real estate companies, schools and other brands.',
  },
  {
    icon: Globe2,
    number: '02',
    title: 'INTERNATIONAL CLIENTS',
    description:
      'Understand how to position your services for businesses and clients outside Nigeria.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'YOUR OWN BUSINESS',
    description:
      'Learn how to build a freelance or social media management business with repeatable systems.',
  },
];

export const ClientAcquisition: React.FC = () => {
  return (
    <section className="border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            05 / THE MONEY &amp; CLIENT OPPORTUNITY
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            LEARN THE SKILL. THEN LEARN HOW TO{' '}
            <span className="text-[#a3e635]">SELL IT.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Knowing how to create content is one thing. Knowing how to turn that ability into a
            professional service is another. We are going beyond teaching you the skill. We are
            teaching you how to approach businesses, demonstrate value, build a portfolio and
            position yourself for paid opportunities.
          </p>
        </FadeIn>

        <FadeIn delay={0.08} className="mt-10 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0f1114] shadow-2xl">
          <img
            src="/images/client-success.jpg"
            alt="Nigerian digital marketer reviewing a social media campaign"
            loading="lazy"
            className="h-56 w-full object-cover object-center sm:h-72"
          />
        </FadeIn>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <StaggerItem key={track.title}>
                <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0f1114] p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#a3e635]/10 text-[#a3e635]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-600">
                      {track.number}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{track.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {track.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-10">
          <div className="mx-auto max-w-4xl rounded-2xl border border-[#a3e635]/25 bg-[#a3e635]/[0.06] p-6 text-center sm:p-8">
            <p className="text-base font-medium leading-relaxed text-zinc-100 sm:text-lg">
              &ldquo;Your goal shouldn&apos;t be to finish this training with only a certificate.
              Your goal should be to finish with a{' '}
              <span className="text-[#a3e635]">practical skill</span>, a{' '}
              <span className="text-[#a3e635]">portfolio</span> and a{' '}
              <span className="text-[#a3e635]">clear understanding</span> of how to pursue your
              first client.&rdquo;
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

