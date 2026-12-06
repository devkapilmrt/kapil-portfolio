import type { ReactNode } from 'react';
import { Bug, Layers3, Sparkles, Users, Webhook, Workflow } from 'lucide-react';
import { aboutPageContent } from '@/config/content.config';
import { strengths } from '@/config/strengths.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

const iconMap: Record<string, ReactNode> = {
  layers: <Layers3 size={17} />,
  bug: <Bug size={17} />,
  webhook: <Webhook size={17} />,
  users: <Users size={17} />,
  workflow: <Workflow size={17} />,
};

export function Strengths() {
  const content = aboutPageContent.beyond;

  return (
    <Section id="beyond" label="Beyond code" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          description={content.description}
          aside={
            <p className="max-w-[34ch] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-subtle">
              Working style · not separate achievements
            </p>
          }
        />

        <div className="mt-12 grid gap-px border border-line/12 bg-line/10 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((strength, index) => (
            <Reveal key={strength.id} delay={index * 0.04}>
              <article className="group h-full bg-background p-6 transition-colors duration-300 hover:bg-surface/40">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-9 w-9 place-items-center border border-line/12 text-accent transition-colors duration-300 group-hover:border-accent/30">
                    {iconMap[strength.icon] ?? <Sparkles size={17} />}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">
                    {strength.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-[15px] font-medium tracking-[-0.02em] text-foreground">
                  {strength.title}
                </h3>
                <p className="mt-2 max-w-[36ch] text-[11.5px] leading-relaxed text-muted">
                  {strength.description}
                </p>

                <span className="mt-6 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.22}>
            <div className="flex h-full flex-col justify-between bg-surface/50 p-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                How I work
              </p>
              <p className="mt-6 font-display text-[1.2rem] font-medium leading-snug tracking-[-0.02em] text-foreground">
                {content.statement}
              </p>
              <span className="mt-6 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                Principles
              </span>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
