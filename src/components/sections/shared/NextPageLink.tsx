import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';

interface NextPageLinkProps {
  index: string;
  label: string;
  title: string;
  to: string;
  meta?: ReactNode;
}

/** Quiet end-of-page navigation between routes. */
export function NextPageLink({ index, label, title, to, meta }: NextPageLinkProps) {
  return (
    <div className="border-t border-line/10">
      <Container>
        <Reveal>
          <Link
            to={to}
            className="group flex flex-col gap-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:py-16"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {index}
                </span>
                <span className="h-px w-8 bg-line/20" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  {label}
                </span>
              </div>
              <p className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground transition-colors duration-300 group-hover:text-accent">
                {title}
              </p>
            </div>

            <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
              {meta ? (
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                  {meta}
                </span>
              ) : null}
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line/15 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:text-accent">
                <ArrowUpRight size={16} />
              </span>
            </div>
          </Link>
        </Reveal>
      </Container>
    </div>
  );
}
