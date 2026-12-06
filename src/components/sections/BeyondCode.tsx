import type { ReactNode } from 'react';
import {
  Bug,
  Check,
  Code2,
  GitBranch,
  Layers3,
  ScanSearch,
  Sparkles,
  Users,
  Webhook,
  Workflow,
  Zap,
} from 'lucide-react';
import { strengths, type Strength } from '@/config';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { cn } from '@/lib/utils';

const iconMap: Record<string, ReactNode> = {
  layers: <Layers3 size={19} />,
  bug: <Bug size={19} />,
  webhook: <Webhook size={19} />,
  users: <Users size={19} />,
  workflow: <Workflow size={19} />,
};

const layoutMap: Record<string, string> = {
  'component-architecture': 'md:col-span-2 lg:col-span-2 lg:row-span-2',
  debugging: 'lg:col-span-2',
  'api-integration': 'lg:col-span-2',
  collaboration: 'lg:col-span-2',
  'business-ui': 'lg:col-span-2',
};

export function BeyondCode() {
  return (
    <section aria-label="Professional strengths" className="section-shell">
      <div className="container-wide">
        <SectionHeading
          eyebrow="06 · Beyond code"
          title={
            <>
              Beyond writing <span className="text-gradient">code</span>.
            </>
          }
          description="The parts of the job that don't show up in a commit — component thinking, debugging, API collaboration and clear interfaces."
        />

        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-6">
          {strengths.map((strength, index) => (
            <Reveal key={strength.id} delay={index * 0.05} className={cn(layoutMap[strength.id])}>
              <StrengthCard strength={strength} featured={strength.id === 'component-architecture'} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] px-5 py-4 sm:flex-row sm:items-center">
            <p className="max-w-2xl font-display text-sm italic leading-relaxed text-secondary">
              Reusable components, reliable data flow and clear interfaces — the three things I focus on in every
              feature.
            </p>
            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
              <Zap size={11} className="text-accent/70" />
              How I work
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StrengthCard({ strength, featured }: { strength: Strength; featured: boolean }) {
  return (
    <TiltCard wrapperClassName="h-full" className="h-full" maxTilt={featured ? 4 : 7}>
      <article
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-foreground/[0.08] bg-foreground/[0.025] p-5 transition-colors duration-500 hover:border-foreground/[0.16] hover:bg-foreground/[0.035] sm:p-6',
          featured && 'min-h-[320px]',
        )}
      >
        <div
          className={cn(
            'pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-60 transition-opacity duration-500 group-hover:opacity-100',
            strength.accent,
          )}
        />
        <div
          className={cn(
            'pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-to-br opacity-[0.07] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.16]',
            strength.accent,
          )}
        />

        <div className="relative flex items-start justify-between gap-3">
          <span
            className={cn(
              'grid h-10 w-10 place-items-center rounded-xl border border-on-image/10 bg-gradient-to-br text-on-image shadow-inner',
              strength.accent,
            )}
          >
            {iconMap[strength.icon] ?? <Sparkles size={18} />}
          </span>
          <span className="rounded-full border border-foreground/[0.08] bg-foreground/[0.03] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
            {strength.tag}
          </span>
        </div>

        <div className={cn('relative flex flex-1 items-center justify-center', featured ? 'py-8' : 'py-5')}>
          {strength.id === 'component-architecture' ? <ComponentVisual /> : null}
          {strength.id === 'debugging' ? <ProblemSolvingVisual /> : null}
          {strength.id === 'api-integration' ? <ApiVisual /> : null}
          {strength.id === 'collaboration' ? <CollaborationVisual /> : null}
          {strength.id === 'business-ui' ? <TranslationVisual /> : null}
        </div>

        <div className="relative mt-2">
          <h3 className={cn('font-display font-semibold tracking-tight text-foreground', featured ? 'text-xl' : 'text-base')}>
            {strength.title}
          </h3>
          <p className={cn('mt-2 leading-relaxed text-muted', featured ? 'text-[12.5px]' : 'text-[11.5px]')}>
            {strength.description}
          </p>
        </div>
      </article>
    </TiltCard>
  );
}

function ComponentVisual() {
  return (
    <div className="relative flex h-40 w-full items-center justify-center">
      <div className="absolute h-40 w-40 rounded-full border border-violet-300/[0.12]" />
      <div className="absolute h-32 w-32 rounded-full border border-dashed border-violet-300/20 animate-spin-slow" />
      <div className="absolute h-24 w-24 rounded-full border border-cyan-300/15 animate-spin-reverse" />
      <div className="absolute h-40 w-40 animate-pulse-glow rounded-full bg-violet-500/10 blur-xl" />

      <div className="relative h-24 w-28">
        <span className="absolute left-0 top-4 h-14 w-24 rounded-xl border border-foreground/10 bg-foreground/[0.04]" />
        <span className="absolute left-2 top-2 h-14 w-24 rounded-xl border border-foreground/10 bg-foreground/[0.06]" />
        <span className="absolute left-4 top-0 grid h-14 w-24 place-items-center rounded-xl border border-violet-300/25 bg-gradient-to-br from-violet-500/30 to-cyan-400/10 text-violet-100 shadow-[0_0_30px_-10px_rgba(139,92,246,0.8)]">
          <Layers3 size={22} />
        </span>
      </div>

      <div className="absolute bottom-0 flex items-center gap-1.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.03] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
        <Check size={9} className="text-positive" /> Reusable by design
      </div>
    </div>
  );
}

function ProblemSolvingVisual() {
  return (
    <div className="relative h-20 w-full overflow-hidden rounded-xl border border-foreground/[0.07] bg-black/20">
      <div className="absolute inset-0 grid-bg-fine opacity-30" />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative grid h-10 w-10 place-items-center rounded-full border border-cyan-300/20 bg-cyan-400/5 text-aqua">
          <ScanSearch size={17} className="transition-transform duration-500 group-hover:scale-110" />
          <span className="absolute inset-0 animate-ping rounded-full border border-cyan-300/20" />
        </div>
      </div>
      <span className="absolute left-3 top-2 font-mono text-[7px] uppercase tracking-[0.16em] text-subtle">trace</span>
      <span className="absolute bottom-2 right-3 font-mono text-[7px] uppercase tracking-[0.16em] text-subtle">fix</span>
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-xl border border-foreground/[0.07] bg-black/20 px-4">
      <div className="absolute inset-0 grid-bg-fine opacity-25" />
      <div className="relative flex w-full items-center justify-between gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-cyan-300/20 bg-cyan-400/10 font-mono text-[8px] font-medium text-aqua">
          UI
        </span>
        <span className="relative flex-1">
          <span className="block h-px w-full bg-gradient-to-r from-cyan-300/40 via-violet-300/40 to-emerald-300/40" />
          <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-violet-300/25 bg-violet-400/10 text-accent-soft">
          <Webhook size={15} />
        </span>
        <span className="relative flex-1">
          <span className="block h-px w-full bg-gradient-to-r from-violet-300/40 via-emerald-300/40 to-emerald-300/20" />
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-emerald-300/20 bg-emerald-400/10 font-mono text-[8px] font-medium text-positive">
          DB
        </span>
      </div>
      <span className="absolute bottom-1.5 left-3 font-mono text-[7px] uppercase tracking-[0.14em] text-subtle">
        request
      </span>
      <span className="absolute bottom-1.5 right-3 font-mono text-[7px] uppercase tracking-[0.14em] text-subtle">
        response
      </span>
    </div>
  );
}

function CollaborationVisual() {
  const people = [
    { initials: 'BE', className: 'bg-cyan-400/15 text-aqua' },
    { initials: 'UI', className: 'bg-violet-400/15 text-accent-soft' },
    { initials: 'QA', className: 'bg-amber-400/15 text-warning' },
    { initials: 'KK', className: 'bg-emerald-400/15 text-positive' },
  ];

  return (
    <div className="relative flex h-20 w-full items-center justify-center">
      <div className="absolute h-px w-3/4 bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      <div className="absolute h-12 w-3/4 rounded-full border border-dashed border-foreground/[0.08]" />
      <div className="relative flex items-center gap-3">
        {people.map((person, index) => (
          <div key={person.initials} className="relative">
            <span
              className={cn(
                'grid h-9 w-9 place-items-center rounded-full border border-foreground/10 font-mono text-[8px] font-medium transition-transform duration-300 group-hover:-translate-y-0.5',
                person.className,
              )}
              style={{ transitionDelay: `${index * 35}ms` }}
            >
              {person.initials}
            </span>
            {index < people.length - 1 ? (
              <GitBranch size={9} className="absolute -right-2.5 top-1/2 -translate-y-1/2 text-foreground/15" />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function TranslationVisual() {
  return (
    <div className="relative flex h-20 w-full items-center gap-2">
      <div className="w-[46%] -rotate-2 rounded-lg border border-foreground/[0.07] bg-foreground/[0.025] p-2 transition-transform duration-500 group-hover:-rotate-6">
        <div className="flex items-center gap-1.5">
          <Workflow size={9} className="text-accent/70" />
          <span className="h-1 w-10 rounded-full bg-foreground/15" />
        </div>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1 w-full rounded-full bg-foreground/[0.07]" />
          <span className="block h-1 w-3/4 rounded-full bg-foreground/[0.07]" />
          <span className="block h-1 w-4/5 rounded-full bg-foreground/[0.07]" />
        </div>
      </div>

      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-foreground/10 bg-surface text-accent">
        <Code2 size={10} />
      </span>

      <div className="w-[46%] rotate-2 rounded-lg border border-cyan-300/15 bg-cyan-400/[0.06] p-2 transition-transform duration-500 group-hover:rotate-6">
        <div className="flex items-center gap-1.5">
          <Layers3 size={9} className="text-aqua/80" />
          <span className="h-1 w-8 rounded-full bg-cyan-200/25" />
        </div>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1 w-4/5 rounded-full bg-cyan-200/15" />
          <span className="block h-1 w-2/3 rounded-full bg-cyan-200/10" />
          <span className="block h-1 w-3/4 rounded-full bg-cyan-200/10" />
        </div>
      </div>
    </div>
  );
}
