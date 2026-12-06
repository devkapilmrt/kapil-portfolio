import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Lock,
  Sparkles,
} from 'lucide-react';
import { education, experiences, type ExperienceEntry } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(
    experiences.find((entry) => entry.status === 'current')?.id ?? experiences[0]?.id ?? null,
  );
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" aria-label="Professional experience" className="section-shell">
      <div className="container-wide">
        <SectionHeading
          eyebrow="04 · Experience"
          title={
            <>
              My professional <span className="text-gradient">journey</span>.
            </>
          }
          description="From a frontend internship to contributing to a large-scale School ERP platform — here is where I have grown."
        />

        <div ref={timelineRef} className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute bottom-2 left-[19px] top-2 w-px bg-foreground/[0.08]" aria-hidden="true" />
          <motion.div
            className="absolute bottom-2 left-[19px] top-2 w-px origin-top bg-gradient-to-b from-violet-400 via-fuchsia-400 to-cyan-300 shadow-[0_0_12px_rgba(167,139,250,0.5)]"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />

          <div className="space-y-5">
            {experiences.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.08}>
                <div className="relative pl-14 sm:pl-16">
                  <div className="absolute left-0 top-1 z-10">
                    <div
                      className={cn(
                        'relative grid h-10 w-10 place-items-center rounded-full border bg-surface font-display text-[10px] font-bold tracking-tight text-foreground',
                        entry.status === 'current'
                          ? 'border-violet-300/40 shadow-[0_0_24px_rgba(139,92,246,0.35)]'
                          : 'border-foreground/15',
                      )}
                    >
                      <span
                        className={cn(
                          'absolute inset-1.5 rounded-full bg-gradient-to-br opacity-20',
                          entry.accent,
                        )}
                        aria-hidden="true"
                      />
                      <span className="relative">{entry.monogram}</span>
                      {entry.status === 'current' ? (
                        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                      ) : null}
                    </div>
                  </div>

                  <ExperienceCard
                    entry={entry}
                    open={expanded === entry.id}
                    onToggle={() => setExpanded((current) => (current === entry.id ? null : entry.id))}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 flex max-w-4xl items-start gap-2 pl-14 text-[10px] leading-relaxed text-subtle sm:pl-16">
            <Lock size={11} className="mt-px shrink-0" />
            Company source code, internal APIs and confidential implementation details are intentionally not shown.
          </p>
        </Reveal>

        {/* Education */}
        <div className="mx-auto mt-16 max-w-4xl">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Foundation</span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  Education &amp; training
                </h3>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-subtle sm:block">
                CS + MERN
              </span>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.025] p-5 transition-colors duration-500 hover:border-foreground/[0.15] hover:bg-foreground/[0.04]">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/[0.08] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-foreground/10 bg-foreground/[0.04] text-accent">
                      {item.icon === 'graduation' ? <GraduationCap size={16} /> : <Award size={16} />}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{item.period}</span>
                  </div>
                  <h4 className="relative mt-4 font-display text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="relative mt-1 text-[11px] text-secondary">{item.institution}</p>
                  <p className="relative mt-2 text-[11px] leading-relaxed text-subtle">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-10 flex max-w-4xl items-center gap-2.5 rounded-xl border border-violet-300/10 bg-violet-400/[0.035] px-4 py-3">
            <Sparkles size={14} className="shrink-0 text-accent" />
            <p className="text-[11px] leading-relaxed text-muted">
              Enterprise work and personal projects are documented separately across this portfolio.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface ExperienceCardProps {
  entry: ExperienceEntry;
  open: boolean;
  onToggle: () => void;
}

function ExperienceCard({ entry, open, onToggle }: ExperienceCardProps) {
  const panelId = `experience-panel-${entry.id}`;

  return (
    <article className="relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.025] transition-colors duration-500 hover:border-foreground/[0.14]">
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-70',
          entry.accent,
        )}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -right-20 top-0 h-48 w-48 rounded-full bg-violet-500/[0.06] blur-3xl" />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="relative flex w-full flex-col p-5 text-left sm:p-6"
      >
        <span className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <span className="flex items-center gap-3">
            <span
              className={cn(
                'grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-on-image/10 bg-gradient-to-br text-sm font-bold text-on-image',
                entry.accent,
                'bg-opacity-20',
              )}
            >
              {entry.monogram}
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-semibold tracking-tight text-foreground">
                {entry.company}
              </span>
              <span className="mt-0.5 block text-[12px] text-secondary">{entry.role}</span>
              <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                {entry.location}
              </span>
            </span>
          </span>

          <span className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end">
            {entry.status === 'current' ? (
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-medium text-positive">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Current
              </span>
            ) : (
              <span className="rounded-full border border-foreground/10 bg-foreground/[0.04] px-2.5 py-1 text-[9px] font-medium text-secondary">
                Previous
              </span>
            )}
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">{entry.period}</span>
          </span>
        </span>

        <span className="mt-4 block max-w-2xl text-[13px] leading-relaxed text-secondary">{entry.summary}</span>

        <span className="mt-4 flex items-center justify-between gap-3 border-t border-foreground/[0.06] pt-3">
          <span className="flex flex-wrap gap-1.5">
            {entry.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-foreground/[0.07] bg-foreground/[0.025] px-2 py-0.5 font-mono text-[8.5px] text-muted"
              >
                {tech}
              </span>
            ))}
            {entry.stack.length > 4 ? (
              <span className="rounded-full border border-foreground/[0.07] bg-foreground/[0.025] px-2 py-0.5 font-mono text-[8.5px] text-subtle">
                +{entry.stack.length - 4}
              </span>
            ) : null}
          </span>

          <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-medium text-accent">
            {open ? 'Hide details' : 'View details'}
            <ChevronDown
              size={13}
              className={cn('transition-transform duration-300', open && 'rotate-180')}
            />
          </span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-foreground/[0.06] px-5 pb-5 pt-4 sm:px-6">
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                <div>
                  <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    What I work on
                  </h4>
                  <ul className="mt-3 grid gap-2">
                    {entry.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex items-start gap-2 text-[11.5px] leading-relaxed text-secondary"
                      >
                        <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-accent-strong/80" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>

                  {entry.clients?.length ? (
                    <div className="mt-6">
                      <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        Client projects
                      </h4>
                      <div className="mt-3 space-y-2">
                        {entry.clients.map((client) => (
                          <div
                            key={client.name}
                            className="rounded-xl border border-foreground/[0.07] bg-foreground/[0.02] p-3"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[11.5px] font-medium text-foreground">{client.name}</p>
                              {client.url ? (
                                <a
                                  href={client.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Open ${client.name} website`}
                                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-foreground/10 text-muted transition-colors hover:border-violet-300/30 hover:text-foreground"
                                >
                                  <ArrowUpRight size={11} />
                                </a>
                              ) : null}
                            </div>
                            <p className="mt-1 text-[10.5px] leading-relaxed text-muted">
                              {client.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div>
                  {entry.modules?.length ? (
                    <>
                      <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        TSM modules
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.modules.map((module) => (
                          <span
                            key={module}
                            className="rounded-full border border-violet-300/15 bg-violet-400/[0.06] px-2.5 py-1 text-[10px] text-accent-soft/80"
                          >
                            {module}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : null}

                  {entry.projects?.length ? (
                    <>
                      <h4 className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                        Related projects
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.projects.map((project) => (
                          <span
                            key={project}
                            className="rounded-full border border-cyan-300/15 bg-cyan-400/[0.06] px-2.5 py-1 text-[10px] text-aqua/80"
                          >
                            {project}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : null}

                  <h4 className="mt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Stack</h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-foreground/[0.07] bg-foreground/[0.03] px-2.5 py-1 text-[10px] text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {entry.note ? (
                    <p className="mt-5 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-subtle">
                      <Lock size={10} className="mt-px shrink-0" />
                      {entry.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}
