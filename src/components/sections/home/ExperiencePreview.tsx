import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { experiences } from '@/config/experience.config';
import { homeContent } from '@/config/content.config';
import { routePaths } from '@/config/routes.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';

export function ExperiencePreview() {
  const preview = homeContent.experience;

  return (
    <Section id="experience" label="Experience" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={preview.index}
          label={preview.label}
          title={preview.title}
          description={preview.description}
          aside={
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              02 roles · 2025 — Present
            </p>
          }
        />

        <ol className="mt-12 border-t border-line/15">
          {experiences.map((entry, index) => (
            <Reveal key={entry.id} delay={index * 0.06}>
              <li className="border-b border-line/10">
                <Link
                  to={routePaths.experience}
                  className="group grid gap-5 py-7 sm:py-8 lg:grid-cols-[150px_minmax(0,1fr)_auto] lg:items-start lg:gap-10"
                >
                  <div className="flex items-center justify-between gap-3 lg:block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                      {entry.period}
                    </span>
                    {entry.status === 'current' ? (
                      <Tag tone="accent" className="lg:mt-3">
                        <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                        Current
                      </Tag>
                    ) : null}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-[clamp(1.3rem,2.2vw,1.75rem)] font-medium tracking-[-0.03em] text-foreground">
                        {entry.company}
                      </h3>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                        {entry.location}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-secondary">{entry.role}</p>
                    <p className="mt-3 max-w-[62ch] text-[12.5px] leading-relaxed text-muted">
                      {entry.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.stack.slice(0, 5).map((tech) => (
                        <Tag key={tech} tone="subtle">
                          {tech}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <span className="hidden h-9 w-9 place-items-center rounded-full border border-line/15 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:text-accent lg:grid">
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[60ch] text-[10px] leading-relaxed text-subtle">
              Enterprise work, client applications and personal projects are kept separate throughout this
              portfolio.
            </p>
            <Link
              to={preview.cta.to}
              className="group inline-flex shrink-0 items-center gap-2 text-[12px] font-medium text-foreground transition-colors hover:text-accent"
            >
              {preview.cta.label}
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
