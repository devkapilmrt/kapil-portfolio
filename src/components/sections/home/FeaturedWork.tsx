import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProject } from '@/config/projects.config';
import { homeContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';

export function FeaturedWork() {
  const work = homeContent.work;
  const project = featuredProject;

  return (
    <Section id="work" label="Selected work" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={work.index}
          label={work.label}
          title={work.title}
          description={work.description}
          aside={
            <div className="text-left lg:text-right">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                Personal / standalone
              </p>
              <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                01 project
              </p>
            </div>
          }
        />

        <div className="mt-12 grid overflow-hidden border border-line/12 lg:grid-cols-[1.04fr_0.96fr]">
          <Reveal className="relative min-h-[280px] bg-surface sm:min-h-[360px]">
            <div className="group relative h-full overflow-hidden">
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
                  {project.context}
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/60">
                  Preview
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col border-t border-line/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                  Case study / 01
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                  React.js
                </span>
              </div>

              <h3 className="mt-5 max-w-[16ch] font-display text-[clamp(1.7rem,3vw,2.5rem)] font-medium leading-[1.03] tracking-[-0.04em] text-foreground">
                {project.title}
              </h3>

              <p className="mt-4 max-w-[42ch] text-[13.5px] leading-relaxed text-muted">
                {project.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {project.features.slice(0, 2).map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[12px] leading-relaxed text-secondary">
                    <span className="mt-1 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-accent/25 text-accent">
                      <Check size={8} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <Tag key={tech} tone="subtle">
                    {tech}
                  </Tag>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-4 border-t border-line/10 pt-6">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                  Built independently
                </span>
                <Link
                  to={work.cta.to}
                  className="group inline-flex items-center gap-2 text-[12px] font-medium text-foreground transition-colors hover:text-accent"
                >
                  {work.cta.label}
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-4 flex flex-col gap-2 text-[10px] leading-relaxed text-subtle sm:flex-row sm:items-center sm:justify-between">
            <span>{project.note}</span>
            <Link
              to="/experience"
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-foreground"
            >
              Enterprise work lives in Experience →
            </Link>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
