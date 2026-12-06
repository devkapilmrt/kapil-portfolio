import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TagProps {
  children: ReactNode;
  className?: string;
  tone?: 'default' | 'accent' | 'subtle';
}

const tones = {
  default: 'border-line/12 bg-foreground/[0.025] text-secondary',
  accent: 'border-accent/20 bg-accent/[0.06] text-accent',
  subtle: 'border-line/10 bg-transparent text-muted',
} as const;

export function Tag({ children, className, tone = 'default' }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] leading-none tracking-[0.02em] transition-colors duration-300',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
