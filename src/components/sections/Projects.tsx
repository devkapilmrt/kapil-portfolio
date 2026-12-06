import { ArrowUpRight, CheckCircle2, Github, Sparkles } from 'lucide-react';
import { personalInfo, projectCategoryMeta, projects } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export function Projects() {
  const project = projects[0];
  const meta = projectCategoryMeta[project.category];

  return (
    <section id="projects" aria-label="Personal project" className="section-shell">
      <div className="container-wide">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="05 · Projects"
            title={
              <>
                Personal <span className="text-gradient">project</span>.
              </>
            }
            description="Standalone work built outside enterprise projects — kept separate from my professional experience."
          />

          <Reveal delay={0.1} className="shrink-0">
            <div className="flex items-center gap-2 rounded-full border border-foreground/[0.08] bg-foreground/[0.025] px-3.5 py-2">
              <Sparkles size={12} className="text-accent" />
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                {projects.length} personal project
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="group relative h-full overflow-hidden rounded-3xl border border-foreground/[0.08] bg-foreground/[0.025]">
              <div className="absolute inset-x-3.5 top-3.5 z-10 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[8.5px] font-medium backdrop-blur-md',
                    meta.className,
                  )}
                >
                  <span className={cn('h-1 w-1 rounded-full', meta.dot)} />
                  {meta.label}
                </span>
                <span className="rounded-full border border-foreground/10 bg-black/35 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-secondary backdrop-blur-md">
                  Standalone
                </span>
              </div>

              <img
                src={project.image}
                alt={`${project.title} preview`}
                width={720}
                height={540}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[280px] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025] sm:min-h-[360px] lg:min-h-[480px]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                    Application preview
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-foreground">{project.title}</p>
                </div>
                <span className="rounded-full border border-foreground/10 bg-black/40 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-secondary backdrop-blur-md">
                  React · Bootstrap · Firebase
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/[0.09] bg-foreground/[0.025] p-5 shadow-[0_40px_100px_-50px_rgba(0,0,0,1)] backdrop-blur-xl sm:p-7">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-aqua/80">
                  {project.year}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-secondary">{project.longDescription}</p>
              </div>

              <div className="relative mt-6">
                <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Highlights</h4>
                <ul className="mt-3 space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[11.5px] leading-relaxed text-secondary"
                    >
                      <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-aqua-strong/80" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6">
                <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Tech stack</h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-foreground/[0.08] bg-foreground/[0.03] px-2.5 py-1 text-[10px] text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.note ? (
                <p className="relative mt-6 text-[9.5px] leading-relaxed text-subtle">{project.note}</p>
              ) : null}

              <div className="relative mt-auto flex flex-col gap-3 border-t border-foreground/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-subtle">
                  Built independently
                </span>
                <a
                  href={personalInfo.socials[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[11px] font-medium text-accent transition-colors hover:text-foreground"
                >
                  <Github size={13} />
                  View GitHub profile
                  <ArrowUpRight
                    size={12}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col gap-2 rounded-xl border border-foreground/[0.06] bg-foreground/[0.02] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] leading-relaxed text-muted">
              Enterprise work is documented separately in the Enterprise and Experience sections.
            </p>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
              Personal / standalone
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
