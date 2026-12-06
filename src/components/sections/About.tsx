import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Boxes,
  BriefcaseBusiness,
  Building2,
  Check,
  Code2,
  Sparkles,
} from 'lucide-react';
import { personalInfo, type Stat } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { Counter } from '@/components/ui/Counter';
import { Badge } from '@/components/ui/Badge';
import { scrollToSection } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/animations/variants';

const statIcons: Record<string, ReactNode> = {
  experience: <BriefcaseBusiness size={15} />,
  modules: <Boxes size={15} />,
  clients: <Building2 size={15} />,
  personal: <Code2 size={15} />,
};

export function About() {
  const experienceStat = personalInfo.stats.find((stat) => stat.id === 'experience');
  const experienceDisplay = experienceStat
    ? `${experienceStat.value ?? ''}${experienceStat.suffix ?? ''} ${
        experienceStat.value === 1 ? 'year' : 'years'
      }`
    : '';

  return (
    <section id="about" aria-label={`About ${personalInfo.name}`} className="section-shell">
      <div className="container-wide">
        <SectionHeading
          eyebrow="01 · About"
          title={
            <>
              A little <span className="text-gradient">about me</span>.
            </>
          }
          description="The short version: I care about the details that make an interface feel effortless — and I keep learning until it does."
        />

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Portrait */}
          <Reveal className="lg:sticky lg:top-28">
            <div className="relative mx-auto w-full max-w-[390px]">
              <div
                className="absolute -inset-6 rounded-[2.4rem] bg-gradient-to-br from-violet-500/20 via-fuchsia-500/5 to-cyan-400/15 blur-2xl"
                aria-hidden="true"
              />

              <div
                className="absolute -right-3 -top-3 h-24 w-24 rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02]"
                aria-hidden="true"
              />

              <TiltCard
                className="relative rounded-[2rem] bg-gradient-to-br from-violet-400/60 via-fuchsia-400/20 to-cyan-300/50 p-[1px] shadow-[0_40px_100px_-40px_rgba(0,0,0,1)]"
                maxTilt={6}
              >
                <div className="group relative overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent" />

                  <img
                    src={personalInfo.profileImage}
                    alt={`Portrait of ${personalInfo.name}`}
                    width={900}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover object-top saturate-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />

                  <div className="absolute inset-x-4 bottom-4">
                    <div className="glass rounded-2xl px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-sm font-semibold text-foreground">{personalInfo.name}</p>
                          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-secondary">
                            {personalInfo.title}
                          </p>
                        </div>
                        <span className="flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 text-[9px] font-medium text-positive">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <div
                className="absolute -left-4 top-10 animate-float-soft sm:-left-7"
                style={{ animationDelay: '-2s' }}
              >
                <div className="glass flex items-center gap-2.5 rounded-xl px-3 py-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500/25 to-fuchsia-500/10 text-accent-soft">
                    <Code2 size={15} />
                  </span>
                  <div>
                    <p className="font-display text-xs font-semibold text-foreground">{experienceDisplay}</p>
                    <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">Professional</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -right-4 bottom-32 animate-float sm:-right-6"
                style={{ animationDelay: '-4s' }}
              >
                <div className="glass flex items-center gap-2 rounded-xl px-3 py-2">
                  <Sparkles size={12} className="text-aqua" />
                  <span className="font-mono text-[9px] text-secondary">React + TypeScript</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story */}
          <div>
            <Reveal>
              <Badge dot className="border-violet-300/15 bg-violet-400/[0.06] text-accent-soft/90">
                Building at {personalInfo.currentCompany}
              </Badge>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-6 text-lg leading-relaxed text-foreground sm:text-[1.2rem] sm:leading-relaxed">
                {personalInfo.summary.lead}
              </p>
            </Reveal>

            <div className="mt-5 space-y-4">
              {personalInfo.summary.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.1 + index * 0.05}>
                  <p className="text-[14px] leading-relaxed text-secondary sm:text-[15px]">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-7 grid gap-2.5 sm:grid-cols-2"
            >
              {personalInfo.highlights.map((highlight) => (
                <motion.li
                  key={highlight}
                  variants={fadeUp}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-secondary"
                >
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-violet-300/20 bg-violet-400/10 text-accent-soft">
                    <Check size={9} strokeWidth={3} />
                  </span>
                  {highlight}
                </motion.li>
              ))}
            </motion.ul>

            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-3">
                {personalInfo.stats.map((stat) => (
                  <StatCard key={stat.id} stat={stat} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-4 flex items-start gap-1.5 text-[10px] leading-relaxed text-subtle">
                <BadgeCheck size={12} className="mt-px shrink-0 text-subtle" />
                Enterprise experience and personal projects are kept separate throughout this portfolio.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <button
                type="button"
                onClick={() => scrollToSection('experience')}
                className="group mt-7 inline-flex items-center gap-2 text-[12px] font-medium text-accent transition-colors hover:text-foreground"
              >
                See where I&apos;ve worked
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.025] p-4 transition-all duration-500 hover:border-violet-300/20 hover:bg-foreground/[0.045] sm:p-5">
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-0" />
      <div className="relative">
        <span className="mb-3 inline-grid h-8 w-8 place-items-center rounded-lg border border-foreground/10 bg-foreground/[0.03] text-accent">
          {statIcons[stat.id] ?? <Sparkles size={15} />}
        </span>
        <p className="font-display text-3xl font-semibold tracking-tight text-foreground">
          {stat.value === null ? (
            <span className="text-gradient">{stat.display}</span>
          ) : (
            <Counter value={stat.value} suffix={stat.suffix} />
          )}
        </p>
        <p className="mt-1 text-[12px] font-medium text-secondary">{stat.label}</p>
        <p className="mt-0.5 text-[10px] leading-snug text-subtle">{stat.caption}</p>
      </div>
    </div>
  );
}
