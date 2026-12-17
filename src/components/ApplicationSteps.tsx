import React from 'react';
import { MousePointerClick, MessageCircle, ClipboardCheck, Sparkles, AlertCircle } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

const STEPS = [
  {
    step: 'STEP 1',
    icon: MousePointerClick,
    title: 'CLAIM YOUR PLACE',
    description: 'Click the scholarship application button.',
  },
  {
    step: 'STEP 2',
    icon: MessageCircle,
    title: 'JOIN THE WHATSAPP COMMUNITY',
    description: 'Join the official class community to receive announcements and programme updates.',
  },
  {
    step: 'STEP 3',
    icon: ClipboardCheck,
    title: 'COMPLETE YOUR REGISTRATION',
    description: 'Fill out the official registration form to confirm your participation.',
  },
  {
    step: 'STEP 4',
    icon: Sparkles,
    title: 'GET READY TO LEARN',
    description: 'Receive class information and prepare for the commencement of training.',
  },
];

export const ApplicationSteps: React.FC = () => {
  return (
    <section className="border-b border-white/[0.06] bg-[#0c0e11] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            08 / APPLICATION PROCESS
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            SECURING YOUR SCHOLARSHIP IS <span className="text-[#a3e635]">SIMPLE.</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.step}>
                <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0f1114] p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#a3e635]">{item.step}</span>
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#a3e635]/10 text-[#a3e635]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-8">
          <div className="mx-auto flex max-w-2xl items-center justify-center gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-4 py-3 text-center text-xs font-medium text-amber-200 sm:text-sm">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Important: Joining the WhatsApp community alone does not complete your registration.
              You must also submit the official registration form shared inside.
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-10 flex justify-center">
          <ScholarshipCTA
            label="SECURE MY PLACE IN THE CLASS"
            location="application-steps"
            variant="primary"
            className="w-full sm:w-auto"
          />
        </FadeIn>
      </div>
    </section>
  );
};

