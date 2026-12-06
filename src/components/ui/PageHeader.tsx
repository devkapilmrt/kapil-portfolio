import type { ReactNode } from 'react';
import type { RouteMeta } from '@/config/routes.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  meta: RouteMeta;
  title?: string;
  description?: string;
  aside?: ReactNode;
  titleClassName?: string;
}

export function PageHeader({ meta, title, description, aside, titleClassName }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden pb-12 pt-32 sm:pt-40 lg:pb-16">
      <Container>
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{meta.index}</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">/</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">{meta.eyebrow}</span>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
          <div>
            <Reveal delay={0.06}>
              <h1
                className={cn(
                  'font-display text-[clamp(2.8rem,7.5vw,6rem)] font-medium leading-[0.96] tracking-[-0.05em] text-foreground',
                  titleClassName ?? 'max-w-[15ch]',
                )}
              >
                {title ?? meta.label}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[58ch] text-[15px] leading-relaxed text-muted sm:text-base">
                {description ?? meta.description}
              </p>
            </Reveal>
          </div>

          {aside ? (
            <Reveal delay={0.18} className="lg:pb-1">
              {aside}
            </Reveal>
          ) : null}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 h-px w-full bg-line/10 sm:mt-16" aria-hidden="true" />
        </Reveal>
      </Container>
    </header>
  );
}
