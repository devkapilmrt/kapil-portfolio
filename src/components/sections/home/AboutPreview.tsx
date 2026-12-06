import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '@/config/personal.config';
import { homeContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function AboutPreview() {
  const about = homeContent.about;

  return (
    <Section id="about" label="About" className="border-t border-line/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel index={about.index} label={about.label} />
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="mt-8 max-w-[260px]">
                <div className="overflow-hidden border border-line/12 bg-surface">
                  <img
                    src={personalInfo.profileImage}
                    alt={`Portrait of ${personalInfo.name}`}
                    width={900}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top grayscale-[0.15]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-3 font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                  <span>{personalInfo.name}</span>
                  <span>{personalInfo.location}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1.01] tracking-[-0.045em] text-foreground">
                {about.title}
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-7 max-w-[58ch] border-l border-accent/50 pl-5 font-display text-[1.05rem] leading-relaxed tracking-[-0.01em] text-secondary sm:text-[1.2rem]">
                {about.statement}
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-[60ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
                {about.body}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <dl className="mt-9 grid gap-x-8 gap-y-5 border-t border-line/10 pt-6 sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-[13px] leading-snug text-secondary">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.22}>
              <Link
                to={about.cta.to}
                className="group mt-8 inline-flex items-center gap-2 text-[12px] font-medium text-foreground transition-colors hover:text-accent"
              >
                {about.cta.label}
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
