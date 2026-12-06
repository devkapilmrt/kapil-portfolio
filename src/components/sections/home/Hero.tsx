import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Globe, Linkedin, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '@/config/personal.config';
import { homeContent } from '@/config/content.config';
import { routePaths } from '@/config/routes.config';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { EASE, maskedLine, staggerContainer } from '@/animations/variants';
import { cn, scrollToSection } from '@/lib/utils';

const socialIcons = {
  github: <Github size={14} />,
  linkedin: <Linkedin size={14} />,
  portfolio: <Globe size={14} />,
} as const;

export function Hero() {
  const reduce = useReducedMotion();
  const { hero } = homeContent;

  return (
    <section
      aria-label="Introduction"
      className="relative overflow-hidden pb-14 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {hero.eyebrow}
                </span>
                <span className="hidden h-3 w-px bg-line/20 sm:block" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                  {hero.status}
                </span>
              </div>
            </Reveal>

            <motion.h1
              className="mt-8"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <span className="sr-only">Clear interfaces for complex workflows.</span>
              <span aria-hidden="true" className="block">
                {hero.headline.map((line, lineIndex) => (
                  <span key={lineIndex} className="block overflow-hidden pb-[0.08em]">
                    <motion.span
                      variants={reduce ? undefined : maskedLine}
                      className="block font-display text-[clamp(2.7rem,7.4vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.055em] text-foreground"
                    >
                      {line.map((word, wordIndex) => (
                        <span key={`${word.text}-${wordIndex}`}>
                          <span className={cn(word.accent && 'text-accent')}>{word.text}</span>
                          {wordIndex < line.length - 1 ? ' ' : ''}
                        </span>
                      ))}
                    </motion.span>
                  </span>
                ))}
              </span>
            </motion.h1>

            <Reveal delay={0.24}>
              <p className="mt-7 max-w-[52ch] text-[15px] leading-relaxed text-secondary sm:text-base">
                {hero.intro}
              </p>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  to={hero.primaryCta.to}
                  size="md"
                  icon={<ArrowUpRight size={15} />}
                >
                  {hero.primaryCta.label}
                </Button>
                <Button
                  to={hero.secondaryCta.to}
                  variant="secondary"
                  size="md"
                >
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-col gap-4 border-t border-line/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  {personalInfo.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="grid h-8 w-8 place-items-center rounded-full border border-line/12 text-muted transition-colors duration-300 hover:border-line/25 hover:text-foreground"
                    >
                      {socialIcons[social.id]}
                    </a>
                  ))}
                  <span className="ml-1 h-3 w-px bg-line/15" aria-hidden="true" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                    {personalInfo.primaryStack.join(' · ')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="group inline-flex items-center gap-2 self-start text-[11px] font-medium text-muted transition-colors duration-300 hover:text-foreground sm:self-auto"
                >
                  {hero.scrollHint}
                  <ArrowDown
                    size={12}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </button>
              </div>
            </Reveal>
          </div>

          <motion.aside
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
            aria-label="Current focus"
            className="relative lg:mt-2"
          >
            <div className="relative border border-line/12 bg-surface/45 p-6 sm:p-8">
              <span
                className="pointer-events-none absolute -right-px -top-px h-10 w-10 border-l border-b border-accent/40"
                aria-hidden="true"
              />

              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                  {hero.panel.label}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                  {hero.panel.meta}
                </span>
              </div>

              <h2 className="mt-7 max-w-[14ch] font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.02] tracking-[-0.04em] text-foreground">
                {hero.panel.title}
              </h2>

              <p className="mt-4 text-[13px] leading-relaxed text-muted">
                {hero.panel.description}
              </p>

              <dl className="mt-7 border-t border-line/10">
                {hero.panel.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-6 border-b border-line/10 py-3"
                  >
                    <dt className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
                      {row.label}
                    </dt>
                    <dd className="text-right text-[11.5px] leading-snug text-secondary">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex items-start gap-2 text-[9.5px] leading-relaxed text-subtle">
                <Lock size={10} className="mt-px shrink-0" />
                {hero.panel.note}
              </p>

              <Link
                to={routePaths.experience}
                className="group mt-6 inline-flex items-center gap-2 text-[11.5px] font-medium text-foreground transition-colors hover:text-accent"
              >
                Inside the work
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="mt-3 flex items-center justify-between px-0.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-subtle">
              <span>Frontend contribution</span>
              <span>Team-built product</span>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
