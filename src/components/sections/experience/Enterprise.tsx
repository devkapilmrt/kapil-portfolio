import { Layers3, Lock } from 'lucide-react';
import {
  experiences,
  tsmModules,
  tsmProjects,
} from '@/config/experience.config';
import { personalInfo } from '@/config/personal.config';
import { experiencePageContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { ModuleGlyph } from '@/components/ui/ModuleGlyph';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';

const currentExperience = experiences.find((entry) => entry.status === 'current');

function formatList(items: readonly string[]) {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

const stats = [
  {
    value: String(tsmModules.length),
    label: 'Module areas',
    caption: 'Named in my verified experience',
  },
  {
    value: String(tsmProjects.length),
    label: 'Related projects',
    caption: 'Additional frontend work',
  },
  {
    value: '1',
    label: 'Enterprise platform',
    caption: personalInfo.currentProjectShort,
  },
  {
    value: currentExperience?.period.match(/\d{4}/)?.[0] ?? '2026',
    label: 'Contributing since',
    caption: 'Frontend role',
  },
];

export function Enterprise() {
  const content = experiencePageContent.enterprise;

  return (
    <Section id="enterprise" label="Enterprise work" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          description={content.description}
          aside={
            <span className="inline-flex items-center gap-2 border border-line/12 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              <Lock size={10} className="text-accent" />
              Team-built · no confidential data
            </span>
          }
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="max-w-[58ch] text-[15px] leading-relaxed text-secondary sm:text-base">
                I contribute to frontend development and maintenance for{' '}
                <span className="text-foreground">
                  {personalInfo.currentProject} ({personalInfo.currentProjectAbbr})
                </span>
                , a large-scale School ERP platform.
              </p>
            </Reveal>

            <div className="mt-5 space-y-3.5">
              <Reveal delay={0.05}>
                <p className="max-w-[60ch] text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                  My work spans {formatList(tsmModules.map((module) => module.name))} modules.
                </p>
              </Reveal>
              <Reveal delay={0.09}>
                <p className="max-w-[60ch] text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                  I build responsive UI screens and reusable component architecture using React.js,
                  integrate REST APIs with Axios, and manage client and server state with Redux and React
                  Query.
                </p>
              </Reveal>
              <Reveal delay={0.13}>
                <p className="max-w-[60ch] text-[13px] leading-relaxed text-muted sm:text-[13.5px]">
                  I also contribute frontend features and UI enhancements to{' '}
                  {formatList(tsmProjects)} projects.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.16}>
              <dl className="mt-9 grid gap-px border border-line/12 bg-line/10 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-background p-4">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-medium tracking-[-0.04em] text-foreground">
                        {stat.value}
                      </span>
                      <span className="mt-1.5 block text-[11px] font-medium text-secondary">
                        {stat.label}
                      </span>
                      <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.12em] text-subtle">
                        {stat.caption}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-subtle">
                <Layers3 size={11} className="mt-px shrink-0" />
                A team-built product: I contribute as a software engineer focused on the frontend, not as the sole owner of
                the platform.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="border border-line/12 bg-surface/40 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center border border-line/12 text-accent">
                    <Layers3 size={14} />
                  </span>
                  <div>
                    <p className="font-display text-[12px] font-medium text-foreground">
                      {personalInfo.currentProjectAbbr} module areas
                    </p>
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                      frontend contribution
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                  {tsmModules.length} modules
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-px border border-line/10 bg-line/10">
                {tsmModules.map((module, index) => (
                  <div key={module.id} className="group bg-background p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="grid h-7 w-7 place-items-center border border-line/10 text-accent/80 transition-colors duration-300 group-hover:border-accent/30 group-hover:text-accent">
                        <ModuleGlyph icon={module.icon} size={13} />
                      </span>
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-3 text-[11px] font-medium leading-snug text-foreground">
                      {module.name}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-line/10 pt-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                  Related projects
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tsmProjects.map((project) => (
                    <Tag key={project} tone="subtle">
                      {project}
                    </Tag>
                  ))}
                </div>
              </div>

              <p className="mt-4 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-subtle">
                <Lock size={10} className="mt-px shrink-0" />
                {content.note}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
