import { Award, GraduationCap } from 'lucide-react';
import { aboutPageContent } from '@/config/content.config';
import { education } from '@/config/education.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function Education() {
  const content = aboutPageContent.education;

  return (
    <Section id="education" label="Education" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={content.index}
          label={content.label}
          title={content.title}
          description={content.description}
          aside={
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              CS / IT · MERN
            </p>
          }
        />

        <div className="mt-12 grid gap-px border border-line/12 bg-line/10 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="h-full bg-background p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-9 w-9 place-items-center border border-line/12 text-accent">
                    {item.icon === 'graduation' ? (
                      <GraduationCap size={16} />
                    ) : (
                      <Award size={16} />
                    )}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-6 max-w-[26ch] font-display text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12px] text-secondary">{item.institution}</p>
                <p className="mt-3 text-[11px] leading-relaxed text-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
