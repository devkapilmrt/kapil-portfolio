import { Check, MapPin } from 'lucide-react';
import { personalInfo } from '@/config/personal.config';
import { aboutPageContent } from '@/config/content.config';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Tag } from '@/components/ui/Tag';

export function Profile() {
  return (
    <Section id="profile" label={aboutPageContent.profileLabel} className="border-t border-line/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel index="01" label={aboutPageContent.profileLabel} />
            </Reveal>

            <Reveal delay={0.06}>
              <figure className="mt-8 max-w-[320px]">
                <div className="overflow-hidden border border-line/12 bg-surface">
                  <img
                    src={personalInfo.profileImage}
                    alt={`Portrait of ${personalInfo.name}`}
                    width={900}
                    height={1200}
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top grayscale-[0.15]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                    {personalInfo.name}
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.16em] text-subtle">
                    <MapPin size={10} className="text-accent" />
                    {personalInfo.location}
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-7 flex flex-wrap gap-1.5">
                {personalInfo.primaryStack.map((tech) => (
                  <Tag key={tech} tone="subtle">
                    {tech}
                  </Tag>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-[54ch] font-display text-[clamp(1.35rem,2.6vw,1.9rem)] font-medium leading-[1.28] tracking-[-0.03em] text-foreground">
                {personalInfo.summary.lead}
              </p>
            </Reveal>

            <div className="mt-6 space-y-4">
              {personalInfo.summary.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.08 + index * 0.05}>
                  <p className="max-w-[62ch] text-[13.5px] leading-relaxed text-muted sm:text-[14.5px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <h3 className="mt-10 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                What I bring
              </h3>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {personalInfo.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-[12px] leading-snug text-secondary">
                    <span className="mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border border-accent/25 text-accent">
                      <Check size={8} strokeWidth={3} />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-8 border-t border-line/10 pt-5 text-[10px] leading-relaxed text-subtle">
                Enterprise experience and personal projects are kept separate throughout this portfolio. The
                enterprise platform is team-built; my contribution is focused on the frontend.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <dl className="mt-14 grid gap-px border border-line/12 bg-line/10 sm:grid-cols-2 lg:grid-cols-4">
            {personalInfo.stats.map((stat) => (
              <div key={stat.id} className="bg-background p-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-3xl font-medium tracking-[-0.04em] text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-2 block text-[11.5px] font-medium text-secondary">{stat.label}</span>
                  <span className="mt-0.5 block text-[10px] leading-snug text-subtle">{stat.caption}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}
