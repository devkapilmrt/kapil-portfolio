import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  dot?: boolean;
  dotClassName?: string;
}

export function Badge({ children, className, dot = false, dotClassName }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 py-1.5 text-[11px] font-medium text-secondary backdrop-blur-md',
        className,
      )}
    >
      {dot ? (
        <span className={cn('relative flex h-1.5 w-1.5', dotClassName)}>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
      ) : null}
      {children}
    </span>
  );
}
