import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Lock } from 'lucide-react';
import { experiences } from '@/config/experience.config';
import { experiencePageContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Tag } from '@/components/ui/Tag';
import { cn } from '@/lib/utils';

export function Timeline() {
  const [expanded, setExpanded] = useState<string | null>(
    experiences.find((entry) => entry.status === 'current')?.id ?? experiences[0]?.id ?? null,
  );

  return (
    <Section id="roles" label="Roles" className="border-t border-line/10">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionLabel index="01" label={experiencePageContent.intro.label} />
          </Reveal>
          <Reveal delay={0.06}>
            <p className="max-w-[52ch] text-[10px] leading-relaxed text-subtle sm:text-right">
              {experiencePageContent.intro.note}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 border-t border-line/15">
          {experiences.map((entry, index) => (
            <Reveal key={entry.id} delay={index * 0.06}>
              <article className="border-b border-line/10 py-8 sm:py-10">
                <div className="grid gap-6 lg:grid-cols-[150px_minmax(0,1fr)] lg:gap-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 lg:block">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                        {entry.period}
                      </span>
                      <Tag
                        tone={entry.status === 'current' ? 'accent' : 'subtle'}
                        className="lg:mt-3"
                      >
                        {entry.status === 'current' ? (
                          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                        ) : null}
                        {entry.status === 'current' ? 'Current' : 'Previous'}
                      </Tag>
                    </div>
                    <span className="mt-5 hidden font-display text-3xl font-medium tracking-[-0.04em] text-line-strong/20 lg:block">
                      {entry.monogram}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] font-medium tracking-[-0.035em] text-foreground">
                        {entry.company}
                      </h2>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
                        {entry.location}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-secondary">{entry.role}</p>
                    <p className="mt-4 max-w-[66ch] text-[12.5px] leading-relaxed text-muted">
                      {entry.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.stack.map((tech) => (
                        <Tag key={tech} tone="subtle">
                          {tech}
                        </Tag>
                      ))}
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((current) => (current === entry.id ? null : entry.id))
                        }
                        aria-expanded={expanded === entry.id}
                        aria-controls={`role-panel-${entry.id}`}
                        className="group inline-flex items-center gap-2 text-[11px] font-medium text-muted transition-colors hover:text-foreground"
                      >
                        {expanded === entry.id ? 'Hide details' : 'View details'}
                        <ChevronDown
                          size={13}
                          className={cn(
                            'transition-transform duration-300',
                            expanded === entry.id && 'rotate-180',
                          )}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded === entry.id ? (
                          <motion.div
                            id={`role-panel-${entry.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 grid gap-7 border-t border-line/10 pt-6 lg:grid-cols-[1.15fr_0.85fr]">
                              <div>
                                <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                                  What I work on
                                </h3>
                                <ul className="mt-3 space-y-2.5">
                                  {entry.responsibilities.map((responsibility) => (
                                    <li
                                      key={responsibility}
                                      className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-secondary"
                                    >
                                      <Check
                                        size={11}
                                        className="mt-0.5 shrink-0 text-accent"
                                        strokeWidth={2.6}
                                      />
                                      {responsibility}
                                    </li>
                                  ))}
                                </ul>

                                {entry.clients?.length ? (
                                  <div className="mt-6">
                                    <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                                      Client applications
                                    </h3>
                                    <div className="mt-3 space-y-px border border-line/10 bg-line/10">
                                      {entry.clients.map((client) => (
                                        <div key={client.name} className="bg-background p-3.5">
                                          <div className="flex items-start justify-between gap-3">
                                            <p className="text-[11.5px] font-medium text-foreground">
                                              {client.name}
                                            </p>
                                            {client.url ? (
                                              <a
                                                href={client.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Open ${client.name} website`}
                                                className="grid h-6 w-6 shrink-0 place-items-center border border-line/12 text-muted transition-colors hover:border-accent/40 hover:text-accent"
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
                                    <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                                      TSM module areas
                                    </h3>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                      {entry.modules.map((module) => (
                                        <Tag key={module} tone="accent">
                                          {module}
                                        </Tag>
                                      ))}
                                    </div>
                                  </>
                                ) : null}

                                {entry.projects?.length ? (
                                  <>
                                    <h3 className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                                      Related projects
                                    </h3>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                      {entry.projects.map((project) => (
                                        <Tag key={project} tone="subtle">
                                          {project}
                                        </Tag>
                                      ))}
                                    </div>
                                  </>
                                ) : null}

                                {entry.note ? (
                                  <p className="mt-5 flex items-start gap-2 text-[9.5px] leading-relaxed text-subtle">
                                    <Lock size={10} className="mt-px shrink-0" />
                                    {entry.note}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
