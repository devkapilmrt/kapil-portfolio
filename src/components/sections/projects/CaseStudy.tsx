import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProject } from '@/config/projects.config';
import { projectsPageContent } from '@/config/content.config';
import { routePaths } from '@/config/routes.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Tag } from '@/components/ui/Tag';

export function CaseStudy() {
  const project = featuredProject;

  return (
    <Section id="case-study" label="Case study" className="border-t border-line/10">
      <Container>
        <Reveal>
          <figure>
            <div className="overflow-hidden border border-line/12 bg-surface">
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                width={1280}
                height={720}
                decoding="async"
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
              <span>{project.context}</span>
              <span>Application preview</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index="01" label={projectsPageContent.caseStudyLabel} />
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1.01] tracking-[-0.045em] text-foreground">
                {project.title}
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[64ch] text-[14px] leading-relaxed text-secondary sm:text-[15px]">
                {project.longDescription}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <h3 className="mt-10 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                What I built
              </h3>
            </Reveal>

            <ol className="mt-4 border-t border-line/15">
              {project.features.map((feature, index) => (
                <Reveal key={feature} delay={0.2 + index * 0.04}>
                  <li className="flex items-start gap-4 border-b border-line/10 py-4">
                    <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex items-start gap-2.5">
                      <Check size={11} className="mt-1 shrink-0 text-accent" strokeWidth={2.6} />
                      <span className="text-[12px] leading-relaxed text-secondary">{feature}</span>
                    </span>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.22}>
              <p className="mt-6 flex items-start gap-2 border-l border-accent/50 pl-4 text-[10.5px] leading-relaxed text-muted">
                <Lock size={11} className="mt-px shrink-0 text-accent" />
                {project.note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <aside className="lg:sticky lg:top-28">
              <dl className="border-t border-line/15">
                <div className="flex items-baseline justify-between gap-6 border-b border-line/10 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Context</dt>
                  <dd className="text-right text-[11.5px] text-secondary">{project.context}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-line/10 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Type</dt>
                  <dd className="text-right text-[11.5px] text-secondary">Web application</dd>
                </div>
                <div className="flex items-baseline justify-between gap-6 border-b border-line/10 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Build</dt>
                  <dd className="text-right text-[11.5px] text-secondary">Independent</dd>
                </div>
                <div className="border-b border-line/10 py-3.5">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Stack</dt>
                  <dd className="mt-2 flex flex-wrap justify-end gap-1.5">
                    {project.tech.map((tech) => (
                      <Tag key={tech} tone="subtle">
                        {tech}
                      </Tag>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">Explore</p>
                <div className="mt-3 flex flex-col gap-2">
                  <Link
                    to={projectsPageContent.enterpriseCta.to}
                    className="group flex items-center justify-between gap-3 border border-line/12 px-4 py-3 text-[11.5px] font-medium text-foreground transition-colors hover:border-accent/30 hover:text-accent"
                  >
                    {projectsPageContent.enterpriseCta.label}
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                  <Link
                    to={routePaths.contact}
                    className="group flex items-center justify-between gap-3 border border-line/12 px-4 py-3 text-[11.5px] font-medium text-foreground transition-colors hover:border-accent/30 hover:text-accent"
                  >
                    Discuss this project
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
