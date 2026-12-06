import { ArrowUpRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { notFoundContent } from '@/config/content.config';
import { primaryNavigation } from '@/config/navigation.config';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';

export default function NotFoundPage() {
  useDocumentMeta({
    title: `404 — Page not found | Kapil Kumar`,
    description: notFoundContent.description,
    path: '/404',
    noindex: true,
  });

  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden pb-20 pt-32 sm:pt-40">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div>
            <Reveal>
              <SectionLabel index={notFoundContent.index} label={notFoundContent.label} />
            </Reveal>

            <Reveal delay={0.06}>
              <p
                aria-hidden="true"
                className="mt-6 font-display text-[clamp(4.5rem,15vw,10rem)] font-medium leading-[0.8] tracking-[-0.07em] text-line-strong/[0.09]"
              >
                404
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="-mt-2 max-w-[14ch] font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-foreground">
                {notFoundContent.title}
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-[48ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
                {notFoundContent.description}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button to={notFoundContent.cta.to} icon={<Home size={14} />} size="md">
                  {notFoundContent.cta.label}
                </Button>
                <Button
                  to={notFoundContent.secondaryCta.to}
                  variant="secondary"
                  size="md"
                  icon={<ArrowUpRight size={14} />}
                >
                  {notFoundContent.secondaryCta.label}
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14}>
            <div className="border-t border-line/15 pt-5 lg:min-w-[220px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                Available pages
              </p>
              <ul className="mt-4 space-y-2.5">
                {primaryNavigation.map((page) => (
                  <li key={page.path}>
                    <Link
                      to={page.path}
                      className="group flex items-baseline justify-between gap-6 border-b border-line/10 pb-2.5 text-[12px] text-secondary transition-colors hover:text-foreground"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                          {page.index}
                        </span>
                        {page.label}
                      </span>
                      <ArrowUpRight
                        size={11}
                        className="text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
