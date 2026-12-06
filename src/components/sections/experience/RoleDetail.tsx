import type { ReactNode } from 'react';
import { Code2, Lock, Network, ShieldCheck, UsersRound } from 'lucide-react';
import { frontendLayers, roleGroups } from '@/config/experience.config';
import { experiencePageContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

const iconMap: Record<string, ReactNode> = {
  code: <Code2 size={16} />,
  network: <Network size={16} />,
  shield: <ShieldCheck size={16} />,
  users: <UsersRound size={16} />,
};

export function RoleDetail() {
  const content = experiencePageContent.role;

  return (
    <Section id="role" label="The role" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          description={content.description}
          aside={
            <p className="max-w-[34ch] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-subtle">
              Frontend focus · team-built product
            </p>
          }
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <Reveal>
            <div className="border border-line/12 bg-surface/40 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                    Frontend architecture
                  </p>
                  <p className="mt-1.5 font-display text-[13px] font-medium text-foreground">
                    How the interface is put together
                  </p>
                </div>
                <span className="shrink-0 border border-line/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                  Illustrative
                </span>
              </div>

              <div className="relative mt-6">
                <span
                  className="absolute bottom-5 left-[15px] top-5 w-px bg-line/15"
                  aria-hidden="true"
                />
                <div className="space-y-2.5">
                  {frontendLayers.map((layer, index) => (
                    <div
                      key={layer.id}
                      className="relative flex items-center gap-3 border border-line/10 bg-background p-2.5 pl-3"
                    >
                      <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center border border-line/10 bg-background font-mono text-[9px] text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-medium text-foreground">
                          {layer.label}
                        </span>
                        <span className="mt-0.5 block text-[9.5px] leading-snug text-subtle">
                          {layer.detail}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 flex items-start gap-1.5 border-t border-line/10 pt-4 text-[9.5px] leading-relaxed text-subtle">
                <Lock size={10} className="mt-px shrink-0" />
                Simplified illustration of a common pattern. It does not represent proprietary source
                code.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-px border border-line/12 bg-line/10 sm:grid-cols-2">
            {roleGroups.map((group, index) => (
              <Reveal key={group.id} delay={index * 0.04}>
                <article className="group h-full bg-background p-5 transition-colors duration-300 hover:bg-surface/40">
                  <div className="flex items-start justify-between gap-2">
                    <span className="grid h-9 w-9 place-items-center border border-line/12 text-accent transition-colors duration-300 group-hover:border-accent/30">
                      {iconMap[group.icon]}
                    </span>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                      {group.caption}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[14px] font-medium tracking-[-0.02em] text-foreground">
                    {group.title}
                  </h3>

                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[10.5px] leading-snug text-muted">
                        <span
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent/70"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 flex items-start gap-2.5 border border-line/10 px-4 py-3 text-[10.5px] leading-relaxed text-muted">
            <Lock size={12} className="mt-px shrink-0 text-accent" />
            {content.note}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
