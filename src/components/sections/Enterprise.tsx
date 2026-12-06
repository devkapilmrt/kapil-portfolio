import { Layers3, Lock, Sparkles } from 'lucide-react';
import { experiences, personalInfo, tsmModules, tsmProjects } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { ModuleGlyph } from '@/components/ui/ModuleGlyph';
import { cn } from '@/lib/utils';

const currentExperience = experiences.find((entry) => entry.status === 'current');

function formatList(items: readonly string[]) {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

const stats = [
  { value: String(tsmModules.length), label: `${personalInfo.currentProjectAbbr} module areas`, caption: 'Named in my experience' },
  { value: String(tsmProjects.length), label: 'Related projects', caption: 'Additional frontend work' },
  { value: '1', label: 'Enterprise platform', caption: personalInfo.currentProjectShort },
  { value: currentExperience?.period.match(/\d{4}/)?.[0] ?? '', label: 'Contributing since', caption: currentExperience?.period ?? '' },
];

export function Enterprise() {
  return (
    <section
      id="tsm"
      aria-label="Enterprise platform experience"
      className="section-shell relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={`02 · ${personalInfo.currentProjectAbbr} Enterprise platform`}
            title={
              <>
                Inside <span className="text-gradient">{personalInfo.currentProjectShort}</span>.
              </>
            }
            description={`A large-scale School ERP platform at ${personalInfo.currentCompany}.`}
            className="max-w-3xl"
          />

          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <Lock size={10} className="text-accent/80" />
              Team-built · no confidential data
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
          <div>
            <Reveal>
              <p className="max-w-xl text-[16px] leading-relaxed text-secondary sm:text-[17px]">
                I contribute to frontend development and maintenance for{' '}
                <span className="text-foreground">{personalInfo.currentProject} ({personalInfo.currentProjectAbbr})</span>, a large-scale School ERP
                platform.
              </p>
            </Reveal>

            <div className="mt-4 space-y-3.5">
              <Reveal delay={0.05}>
                <p className="max-w-xl text-[13.5px] leading-relaxed text-muted">
                  My work spans {formatList(tsmModules.map((module) => module.name))} modules.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-xl text-[13.5px] leading-relaxed text-muted">
                  I build responsive UI screens and reusable component architectures using React.js, integrate
                  REST APIs with Axios, and manage client and server state with Redux and React Query.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="max-w-xl text-[13.5px] leading-relaxed text-muted">
                  I also contribute frontend features and UI enhancements to {formatList(tsmProjects)} projects.
                </p>
              </Reveal>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={0.08 + index * 0.05}>
                  <div className="h-full rounded-2xl border border-foreground/[0.07] bg-foreground/[0.025] p-3.5">
                    <p className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[10px] font-medium leading-snug text-secondary">{stat.label}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-subtle">
                      {stat.caption}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-violet-300/10 bg-violet-400/[0.035] px-3.5 py-3">
                <Sparkles size={13} className="mt-px shrink-0 text-accent" />
                <p className="text-[10.5px] leading-relaxed text-muted">
                  A team-built product: I contribute as a frontend developer, not as the sole owner of the
                  platform.
                </p>
              </div>
            </Reveal>
          </div>

          {/* TSM module areas */}
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-3xl border border-foreground/[0.08] bg-foreground/[0.025] p-4 sm:p-5">
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-foreground/10 bg-foreground/[0.04] text-accent">
                    <Layers3 size={14} />
                  </span>
                  <div>
                    <p className="font-display text-[12.5px] font-semibold text-foreground">TSM module areas</p>
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                      frontend contribution
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-foreground/10 bg-overlay/20 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                  {tsmModules.length} modules
                </span>
              </div>

              <div className="relative mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {tsmModules.map((module) => (
                  <div
                    key={module.id}
                    className="group relative overflow-hidden rounded-2xl border border-foreground/[0.07] bg-foreground/[0.02] p-3.5 transition-colors duration-300 hover:border-foreground/[0.16] hover:bg-foreground/[0.04]"
                  >
                    <span
                      className={cn(
                        'pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25',
                        module.accent,
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'relative grid h-8 w-8 place-items-center rounded-lg border border-on-image/10 bg-gradient-to-br text-on-image',
                        module.accent,
                      )}
                    >
                      <ModuleGlyph icon={module.icon} size={14} />
                    </span>
                    <p className="relative mt-3 text-[11.5px] font-medium leading-snug text-foreground">
                      {module.name}
                    </p>
                    <span className="relative mt-1 block font-mono text-[8px] uppercase tracking-[0.12em] text-subtle">
                      {personalInfo.currentProjectAbbr} module
                    </span>
                  </div>
                ))}
              </div>

              <div className="relative mt-4 rounded-2xl border border-foreground/[0.07] bg-overlay/20 p-3.5">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                  Related projects
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tsmProjects.map((project) => (
                    <span
                      key={project}
                      className="rounded-full border border-violet-300/15 bg-violet-400/[0.06] px-2.5 py-1 text-[10px] text-accent-soft/80"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              </div>

              <p className="relative mt-3 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-subtle">
                <Lock size={10} className="mt-px shrink-0" />
                Module names reflect the verified experience. Internal screens and workflows stay private.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
