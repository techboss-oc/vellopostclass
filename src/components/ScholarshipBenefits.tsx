import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Bot,
  BookOpen,
  FileSpreadsheet,
  Workflow,
  Briefcase,
  Globe,
  Users,
  Award,
} from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './ui/MotionPrimitives';
import { ScholarshipCTA } from './ui/ScholarshipCTA';

const BENEFITS = [
  {
    icon: GraduationCap,
    title: 'ZERO-COST PROFESSIONAL TRAINING',
    description:
      'Learn content marketing and social media management from the fundamentals to professional execution. No tuition fees.',
  },
  {
    icon: Bot,
    title: 'FREE AI AND AUTOMATION TOOLS',
    description:
      'Discover how to use AI and automation to research, plan, create and manage content more efficiently.',
  },
  {
    icon: BookOpen,
    title: 'FREE E-BOOK AND LEARNING MATERIALS',
    description:
      'Get practical educational resources you can revisit long after the training.',
  },
  {
    icon: FileSpreadsheet,
    title: 'FREE PROFESSIONAL TEMPLATES',
    description:
      'Access ready-to-use content calendars, caption frameworks, content strategy templates and reporting documents.',
  },
  {
    icon: Workflow,
    title: 'READY-MADE BUSINESS SYSTEMS',
    description:
      'Learn professional workflows for managing multiple social media accounts and delivering quality work to clients.',
  },
  {
    icon: Briefcase,
    title: 'CLIENT ACQUISITION TRAINING',
    description:
      'Learn how to identify potential clients, pitch businesses, package your services and position yourself professionally.',
  },
  {
    icon: Globe,
    title: 'INTERNATIONAL FREELANCING',
    description:
      'Understand how to position your skills for opportunities beyond Nigeria.',
  },
  {
    icon: Users,
    title: 'PRIVATE LEARNING COMMUNITY',
    description:
      'Learn alongside other ambitious people, participate in assignments and connect with fellow students.',
  },
  {
    icon: Award,
    title: 'CERTIFICATE OF COMPLETION',
    description:
      "Earn a certificate after meeting the programme's completion requirements.",
  },
];

export const ScholarshipBenefits: React.FC = () => {
  return (
    <section className="border-b border-white/[0.06] bg-[#0c0e11] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#a3e635]">
            02 / THE BIG OFFER
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            THIS IS NOT JUST A FREE CLASS. IT&apos;S YOUR COMPLETE{' '}
            <span className="text-[#a3e635]">DIGITAL SKILLS STARTER PACK.</span>
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            You don&apos;t need to spend thousands to get started. Everything you need to learn,
            practise, and position yourself is included.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="group h-full rounded-2xl border border-white/[0.07] bg-[#0f1114] p-6 transition-all duration-200 hover:border-[#a3e635]/35 hover:bg-[#14171c]">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                    transition={{ duration: 0.35 }}
                    className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#a3e635]/20 bg-[#a3e635]/10 text-[#a3e635]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="font-display text-sm font-bold tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <FadeIn delay={0.15} className="mt-12 flex justify-center">
          <ScholarshipCTA
            label="CLAIM MY FREE SCHOLARSHIP"
            location="benefits"
            variant="primary"
            className="w-full sm:w-auto"
          />
        </FadeIn>
      </div>
    </section>
  );
};

