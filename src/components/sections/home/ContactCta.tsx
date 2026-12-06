import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { personalInfo } from '@/config/personal.config';
import { homeContent } from '@/config/content.config';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function ContactCta() {
  const contact = homeContent.contact;

  return (
    <Section id="contact" label="Contact" className="border-t border-line/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index={contact.index} label={contact.label} />
            </Reveal>

            <Reveal delay={0.06}>
              <h2 className="mt-6 max-w-[15ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.05em] text-foreground">
                {contact.title}
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-5 max-w-[48ch] text-[14px] leading-relaxed text-muted sm:text-[15px]">
                {contact.description}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8">
                <Button to={contact.cta.to} size="md" icon={<ArrowUpRight size={15} />}>
                  {contact.cta.label}
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <dl className="border-t border-line/15">
              <div className="border-b border-line/10 py-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group inline-flex items-center gap-2 break-all font-display text-[clamp(1rem,2vw,1.35rem)] font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
                  >
                    <Mail size={15} className="shrink-0 text-accent" />
                    {personalInfo.email}
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </dd>
              </div>

              <div className="border-b border-line/10 py-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Phone</dt>
                <dd className="mt-2">
                  <a
                    href={personalInfo.phoneHref}
                    className="group inline-flex items-center gap-2 font-display text-[clamp(1rem,2vw,1.35rem)] font-medium tracking-[-0.02em] text-foreground transition-colors hover:text-accent"
                  >
                    <Phone size={15} className="shrink-0 text-accent" />
                    {personalInfo.phone}
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </a>
                </dd>
              </div>

              <div className="border-b border-line/10 py-4">
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">Based in</dt>
                <dd className="mt-2 flex items-center gap-2 text-[13px] text-secondary">
                  <MapPin size={14} className="text-accent" />
                  {personalInfo.location} · IST
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
