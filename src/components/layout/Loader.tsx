import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '@/config';
import { APP } from '@/constants/app.constants';
import { EASE } from '@/animations/variants';

interface LoaderProps {
  onComplete: () => void;
}

/** First-visit curtain. Content is already mounted underneath, so URLs never wait on it. */
export function Loader({ onComplete }: LoaderProps) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      onComplete,
      reduce ? APP.loaderReducedMotionDurationMs : APP.loaderDurationMs,
    );
    return () => window.clearTimeout(timer);
  }, [onComplete, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col bg-background"
      initial={{ opacity: 1 }}
      exit={reduce ? { opacity: 0 } : { y: '-100%' }}
      transition={{ duration: reduce ? 0.2 : 0.6, ease: EASE }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="container-wide flex h-full flex-col justify-between py-7 sm:py-10">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
          <span>{personalInfo.name}</span>
          <span>Portfolio / 2026</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="relative">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="block font-display text-5xl font-medium tracking-[-0.05em] text-foreground sm:text-6xl"
            >
              {personalInfo.initials}
              <span className="text-accent">.</span>
            </motion.span>
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-5 font-mono text-[9px] uppercase tracking-[0.24em] text-subtle"
          >
            {personalInfo.title}
          </motion.p>

          <div className="mt-10 h-px w-48 overflow-hidden bg-line/15 sm:w-60">
            <motion.div
              className="h-full origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce ? 0.2 : APP.loaderDurationMs / 1000,
                ease: 'linear',
              }}
            />
          </div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
            {personalInfo.location}
          </p>
          <button
            type="button"
            onClick={onComplete}
            className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Skip intro
          </button>
        </div>
      </div>
    </motion.div>
  );
}
