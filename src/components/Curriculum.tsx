import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { FadeIn } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

interface ModuleItem {
  number: string;
  title: string;
  topics: string[];
}

const MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'SOCIAL MEDIA FUNDAMENTALS',
    topics: [
      'Understanding social media platforms.',
      'How social media algorithms work.',
      'Audience research and consumer behaviour.',
      'Brand positioning.',
      'Understanding target audiences.',
    ],
  },
  {
    number: '02',
    title: 'CONTENT MARKETING STRATEGY',
    topics: [
      'Content pillars.',
      'Content strategy development.',
      'Storytelling and copywriting.',
      'Creating content that attracts attention.',
      'Engagement and conversion strategies.',
    ],
  },
  {
    number: '03',
    title: 'CONTENT CREATION',
    topics: [
      'Content research and ideation.',
      'Graphic content creation.',
      'Short-form video content.',
      'Captions and persuasive writing.',
      'AI-assisted content creation.',
    ],
  },
  {
    number: '04',
    title: 'PROFESSIONAL SOCIAL MEDIA MANAGEMENT',
    topics: [
      'Account management.',
      'Content scheduling.',
      'Community management.',
      'Content calendars.',
      'Analytics and reporting.',
    ],
  },
  {
    number: '05',
    title: 'AI AND AUTOMATION',
    topics: [
      'AI-powered content research.',
      'AI prompts and workflows.',
      'Content planning automation.',
      'Social media management automation.',
      'Using Vellopost to streamline content operations.',
    ],
  },
  {
    number: '06',
    title: 'CLIENT MANAGEMENT SYSTEMS',
    topics: [
      'Client onboarding.',
      'Content briefs.',
      'Content approval systems.',
      'Monthly reporting.',
      'Managing multiple client accounts.',
    ],
  },
  {
    number: '07',
    title: 'HOW TO GET PAYING CLIENTS',
    topics: [
      'Finding businesses that need your skills.',
      'Prospecting and lead generation.',
      'Writing professional pitches.',
      'Pricing your services.',
      'Creating proposals.',
      'Building a portfolio.',
      'Client retention.',
    ],
  },
  {
    number: '08',
    title: 'FREELANCING AND GROWTH',
    topics: [
      'Finding local clients.',
      'Finding international clients.',
      'Positioning yourself professionally.',
      'Freelancing platforms.',
      'Building a sustainable service business.',
    ],
  },
];

export const Curriculum: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="curriculum" className="border-b border-white/[0.06] bg-[#08090a] py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            03 / THE CURRICULUM
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            FROM ZERO KNOWLEDGE TO{' '}
            <span className="text-[#a3e635]">PROFESSIONAL EXECUTION.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-zinc-400">
            We are teaching you more than how to create posts. We are teaching you how to operate
            as a professional social media manager and content marketer.
          </p>
        </FadeIn>

        <div className="mt-12 space-y-3">
          {MODULES.map((mod, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={mod.number}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#a3e635]/40 bg-[#0f1114]'
                    : 'border-white/[0.07] bg-[#0f1114]/60 hover:border-white/[0.14]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold tracking-wider ${
                        isOpen ? 'text-[#a3e635]' : 'text-zinc-500'
                      }`}
                    >
                      MODULE {mod.number}
                    </span>
                    <span className="font-display text-sm font-bold text-white sm:text-base">
                      {mod.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#a3e635]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/[0.06] px-5 pt-4 pb-5 sm:px-6">
                        <ul className="grid gap-2.5 sm:grid-cols-2">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2.5 text-sm text-zinc-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <FadeIn delay={0.15} className="mt-12 flex justify-center">
          <ScholarshipCTA
            label="JOIN THE WHATSAPP CLASS"
            location="curriculum"
            variant="primary"
            className="w-full sm:w-auto"
          />
        </FadeIn>
      </div>
    </section>
  );
};

