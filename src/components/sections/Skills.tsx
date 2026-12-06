import { useMemo, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Database,
  FileCode2,
  Info,
  Sparkles,
  Webhook,
} from 'lucide-react';
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNodedotjs,
  SiPostman,
  SiPostgresql,
  SiReact,
  SiReactquery,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import {
  featuredTech,
  skillCategories,
  skills,
  type Skill,
  type SkillCategory,
} from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { cn } from '@/lib/utils';

type Filter = SkillCategory | 'all';

const iconMap: Record<string, ReactNode> = {
  react: <SiReact size={20} className="text-aqua" />,
  javascript: <SiJavascript size={19} className="rounded-[3px] bg-amber-300 text-slate-950" />,
  typescript: <SiTypescript size={19} className="rounded-[3px] bg-sky-400 text-slate-950" />,
  html: <SiHtml5 size={19} className="text-orange-400" />,
  css: <SiCss size={19} className="text-blue-400" />,
  tailwind: <SiTailwindcss size={20} className="text-aqua-strong" />,
  bootstrap: <SiBootstrap size={19} className="text-purple-400" />,
  redux: <SiRedux size={19} className="text-accent-strong" />,
  reactquery: <SiReactquery size={19} className="text-danger" />,
  mui: <SiMui size={19} className="text-blue-400" />,
  node: <SiNodedotjs size={19} className="text-positive" />,
  express: <SiExpress size={19} className="text-foreground" />,
  rest: <Webhook size={19} className="text-accent" />,
  mongodb: <SiMongodb size={19} className="text-positive" />,
  sql: <Database size={19} className="text-syntax-property" />,
  postgresql: <SiPostgresql size={19} className="text-sky-400" />,
  git: <SiGit size={19} className="text-orange-400" />,
  github: <SiGithub size={19} className="text-foreground" />,
  vscode: <FileCode2 size={19} className="text-sky-400" />,
  postman: <SiPostman size={19} className="text-orange-400" />,
};

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'state', label: 'State Management' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

export function Skills() {
  const [filter, setFilter] = useState<Filter>('all');

  const visibleSkills = useMemo(
    () => (filter === 'all' ? skills : skills.filter((skill) => skill.category === filter)),
    [filter],
  );

  const activeMeta = filter === 'all' ? null : skillCategories[filter];

  return (
    <section id="skills" aria-label="Technical skills" className="section-shell">
      <div className="container-wide">
        <SectionHeading
          eyebrow="03 · Skills"
          title={
            <>
              Technologies I <span className="text-gradient">work with</span>.
            </>
          }
          description="A practical toolkit built through real product work — interfaces, API integration, state, and the tools that keep the process moving."
        />

        <Reveal delay={0.1}>
          <div className="mask-fade-x mt-9 overflow-hidden">
            <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
              {[...featuredTech, ...featuredTech].map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="flex items-center gap-8 pr-8 font-mono text-[10px] uppercase tracking-[0.22em] text-subtle"
                >
                  {tech}
                  <span className="h-1 w-1 rounded-full bg-violet-400/40" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter skills by category">
              {filters.map((item) => {
                const active = filter === item.id;
                const count = item.id === 'all' ? skills.length : skills.filter((skill) => skill.category === item.id).length;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    aria-pressed={active}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-[11.5px] font-medium transition-colors duration-300',
                      active ? 'text-foreground' : 'text-muted hover:text-foreground',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="skill-filter-pill"
                        className="absolute inset-0 rounded-full border border-foreground/10 bg-foreground/[0.07]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                    <span className="relative flex items-center gap-1.5">
                      {item.label}
                      <span className={cn('font-mono text-[9px]', active ? 'text-accent' : 'text-subtle')}>
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
              {activeMeta ? activeMeta.description : 'A living toolkit'}
            </p>
          </div>
        </Reveal>

        <motion.div layout className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.12}>
          <div className="mt-7 flex flex-col gap-3 rounded-xl border border-foreground/[0.06] bg-foreground/[0.02] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted">
              <Info size={13} className="mt-px shrink-0 text-accent/70" />
              No arbitrary proficiency percentages — just the technologies I use professionally.
            </p>
            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              {skills.length} technologies in the toolkit
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  const meta = skillCategories[skill.category];

  return (
    <TiltCard wrapperClassName="h-full" className="h-full" maxTilt={8}>
      <div className="group relative flex h-full min-h-[148px] flex-col overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.025] p-4 transition-colors duration-500 hover:border-foreground/[0.15] hover:bg-foreground/[0.04]">
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-0 transition-opacity duration-500 group-hover:opacity-100',
            meta.accent,
          )}
        />
        <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-violet-500/[0.08] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex items-start justify-between gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-foreground/10 bg-foreground/[0.035] transition-all duration-500 group-hover:scale-105 group-hover:border-foreground/20 group-hover:bg-foreground/[0.06]">
            <span className="transition-transform duration-500 group-hover:-rotate-6">{iconMap[skill.icon] ?? <Sparkles size={18} className="text-accent" />}</span>
          </span>

          {skill.note ? (
            <span className="rounded-full border border-emerald-300/15 bg-emerald-400/[0.07] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-positive/80">
              {skill.note}
            </span>
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400/60 opacity-0 shadow-[0_0_8px_rgba(167,139,250,0.8)] transition-opacity duration-300 group-hover:opacity-100" />
          )}
        </div>

        <div className="relative mt-auto pt-5">
          <h3 className="font-display text-[13.5px] font-semibold text-foreground">{skill.name}</h3>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-violet-400/70" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
              {meta.label}
            </span>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
