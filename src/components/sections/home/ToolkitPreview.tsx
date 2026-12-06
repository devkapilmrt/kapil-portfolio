import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { homeContent } from '@/config/content.config';
import { skills, skillsByCategory } from '@/config/skills.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';

export function ToolkitPreview() {
  const toolkit = homeContent.skills;

  return (
    <Section id="skills" label="Toolkit" className="border-t border-line/10">
      <Container>
        <SectionHeader
          index={toolkit.index}
          label={toolkit.label}
          title={toolkit.title}
          description={toolkit.description}
          aside={
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              {skills.length} technologies · 5 groups
            </p>
          }
        />

        <div className="mt-12 grid gap-px border border-line/12 bg-line/10 sm:grid-cols-2 lg:grid-cols-3">
          {skillsByCategory.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04}>
              <div className="h-full bg-background p-5 sm:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-[15px] font-medium tracking-[-0.02em] text-foreground">
                    {category.label}
                  </h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">{category.description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <Tag tone="subtle">
                        {skill.name}
                        {skill.note ? (
                          <span className="text-subtle">· {skill.note}</span>
                        ) : null}
                      </Tag>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <div className="flex h-full flex-col justify-between bg-surface/50 p-5 sm:p-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                  Full toolkit
                </p>
                <p className="mt-3 max-w-[28ch] font-display text-[1.15rem] leading-snug tracking-[-0.02em] text-foreground">
                  Skills grouped by how I use them, not by invented proficiency scores.
                </p>
              </div>
              <Link
                to={toolkit.cta.to}
                className="group mt-6 inline-flex items-center gap-2 text-[11.5px] font-medium text-foreground transition-colors hover:text-accent"
              >
                {toolkit.cta.label}
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
