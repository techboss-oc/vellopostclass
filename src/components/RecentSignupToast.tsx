import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

interface SignupEntry {
  name: string;
  location: string;
  timeAgo: string;
}

const NIGERIAN_SIGNUPS: SignupEntry[] = [
  { name: 'Chinedu Okafor', location: 'Lagos', timeAgo: 'Just now' },
  { name: 'Amina Bello', location: 'Abuja', timeAgo: '12s ago' },
  { name: 'Tunde Adeyemi', location: 'Ibadan', timeAgo: '24s ago' },
  { name: 'Ngozi Eze', location: 'Enugu', timeAgo: '38s ago' },
  { name: 'Ibrahim Musa', location: 'Kano', timeAgo: '45s ago' },
  { name: 'Blessing Okonkwo', location: 'Port Harcourt', timeAgo: '1m ago' },
  { name: 'Sadiq Abdullahi', location: 'Kaduna', timeAgo: '1m ago' },
  { name: 'Funke Balogun', location: 'Abeokuta', timeAgo: '2m ago' },
  { name: 'Emeka Nwosu', location: 'Owerri', timeAgo: '2m ago' },
  { name: 'Zainab Lawal', location: 'Ilorin', timeAgo: '3m ago' },
  { name: 'Damilola Ogunleye', location: 'Lagos', timeAgo: '3m ago' },
  { name: 'Uchechukwu Obi', location: 'Benin City', timeAgo: '4m ago' },
];

export const RecentSignupToast: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % NIGERIAN_SIGNUPS.length);
        setVisible(true);
      }, 350);
    }, 3000);

    return () => clearInterval(interval);
  }, [dismissed]);

  if (dismissed) return null;

  const current = NIGERIAN_SIGNUPS[index];

  return (
    <div className="pointer-events-none fixed bottom-20 left-4 z-40 sm:bottom-6 sm:left-6">
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-white/[0.12] bg-[#0f1114]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#a3e635]/15 text-[#a3e635]">
              <CheckCircle2 className="h-4 w-4" />
            </div>

            <div className="min-w-0 pr-2">
              <p className="truncate text-xs font-semibold text-white">
                {current.name}{' '}
                <span className="font-normal text-zinc-400">from {current.location}</span>
              </p>
              <p className="text-[11px] text-zinc-400">
                Just claimed a free scholarship •{' '}
                <span className="text-[#a3e635]">{current.timeAgo}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

