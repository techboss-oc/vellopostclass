import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FadeIn } from './ui/MotionPrimitives';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'Is this training really free?',
    answer:
      'Yes. The scholarship covers tuition. There is no tuition payment required to participate.',
  },
  {
    question: 'Who can apply?',
    answer:
      'Nigerians interested in content marketing, social media management, freelancing, entrepreneurship and digital skills.',
  },
  {
    question: 'Do I need previous experience?',
    answer: 'No. Beginners are welcome.',
  },
  {
    question: 'Will I receive access to AI tools?',
    answer:
      "Yes. Participants will receive access to selected AI-powered tools and Vellopost resources according to the programme's access arrangements.",
  },
  {
    question: 'Will I learn how to get clients?',
    answer:
      'Yes. Client prospecting, service packaging, pitching, portfolio building and freelancing are included.',
  },
  {
    question: 'Will I get an e-book and templates?',
    answer: 'Yes. Digital learning resources, templates and practical systems are included.',
  },
  {
    question: 'How do I join?',
    answer:
      'Click the application button, join the official WhatsApp community and complete your registration form.',
  },
  {
    question: 'Is there a certificate?',
    answer:
      'Yes, a certificate of completion is available to participants who satisfy the programme requirements.',
  },
  {
    question: 'When does the class begin?',
    answer:
      'The confirmed commencement date and schedule will be communicated to registered participants through the official WhatsApp community.',
  },
  {
    question: 'How many people can participate?',
    answer: 'Only 100 scholarship places are available.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-white/[0.06] bg-[#0c0e11] py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            10 / FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            GOT QUESTIONS? <span className="text-[#a3e635]">WE HAVE ANSWERS.</span>
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#a3e635]/35 bg-[#0f1114]'
                    : 'border-white/[0.07] bg-[#0f1114]/60 hover:border-white/[0.14]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {item.question}
                  </span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#a3e635]">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/[0.06] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

