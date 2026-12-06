import { Info } from 'lucide-react';
import { aboutPageContent } from '@/config/content.config';
import { skills, skillsByCategory } from '@/config/skills.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';

export function Skills() {
  const content = aboutPageContent.skills;

  return (
    <Section id="skills" label="Toolkit" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          description={content.description}
          aside={
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              {skills.length} technologies · 5 groups
            </p>
          }
        />

        <div className="mt-12 border-t border-line/15">
          {skillsByCategory.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04}>
              <div className="grid gap-5 border-b border-line/10 py-7 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-[15px] font-medium tracking-[-0.02em] text-foreground">
                      {category.label}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[30ch] text-[11px] leading-relaxed text-muted">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 self-start">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <Tag className="px-3 py-1.5 text-[11px]">
                        {skill.name}
                        {skill.note ? <span className="text-subtle">· {skill.note}</span> : null}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-5 flex max-w-[70ch] items-start gap-2 text-[10px] leading-relaxed text-subtle">
            <Info size={11} className="mt-px shrink-0" />
            {content.note}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
