import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '@/config';

interface LoaderProps {
  onComplete: () => void;
}

const phases = ['Initializing experience', 'Loading modules', 'Preparing interactions'];

export function Loader({ onComplete }: LoaderProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (reduce) {
      const timer = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(timer);
    }

    const phaseTimer = window.setInterval(() => {
      setPhase((current) => Math.min(phases.length - 1, current + 1));
    }, 380);

    const progressTimer = window.setInterval(() => {
      setPercent((current) => Math.min(100, current + Math.ceil(Math.random() * 14)));
    }, 85);

    const timer = window.setTimeout(onComplete, 1450);

    return () => {
      window.clearInterval(phaseTimer);
      window.clearInterval(progressTimer);
      window.clearTimeout(timer);
    };
  }, [onComplete, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-violet-400/20 border-t-violet-400/80"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border border-cyan-300/15 border-b-cyan-300/60"
          animate={reduce ? undefined : { rotate: -360 }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-6 rounded-full bg-gradient-to-br from-violet-500/25 to-cyan-400/10 blur-md"
          animate={reduce ? undefined : { opacity: [0.5, 1, 0.5], scale: [0.94, 1.06, 0.94] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="relative font-display text-2xl font-bold tracking-tight text-foreground">
          {personalInfo.initials}<span className="text-accent-strong">.</span>
        </span>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2">
        <span className="font-display text-sm font-medium tracking-[0.32em] text-foreground">
          {personalInfo.name.toUpperCase()}
        </span>
        <div className="flex h-4 items-center overflow-hidden">
          <motion.span
            key={phase}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted"
          >
            {phases[phase]}
          </motion.span>
        </div>
      </div>

      <div className="mt-6 w-full max-w-[220px]">
        <div className="h-px w-full overflow-hidden rounded-full bg-foreground/10">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-300"
            animate={{ width: `${reduce ? 100 : percent}%` }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
          <span>Portfolio 2026</span>
          <span>{reduce ? 100 : percent}%</span>
        </div>
      </div>
    </motion.div>
  );
}
