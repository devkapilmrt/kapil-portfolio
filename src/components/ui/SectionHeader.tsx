import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  index?: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
  titleClassName?: string;
}

/**
 * Shared editorial section header: indexed mono label, a large display title
 * and an optional right-aligned aside. Used on every page for rhythm.
 */
export function SectionHeader({
  index,
  label,
  title,
  description,
  aside,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16',
        className,
      )}
    >
      <div>
        <Reveal>
          <div className="flex items-center gap-3">
            {index ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                {index}
              </span>
            ) : null}
            <span className="h-px w-10 bg-line/20" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
              {label}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            className={cn(
              'mt-6 max-w-[19ch] font-display text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground',
              titleClassName,
            )}
          >
            {title}
          </h2>
        </Reveal>

        {description ? (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[58ch] text-[15px] leading-relaxed text-muted">{description}</p>
          </Reveal>
        ) : null}
      </div>

      {aside ? (
        <Reveal delay={0.16} className="lg:pb-1">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
