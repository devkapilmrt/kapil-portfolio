import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Boxes,
  Check,
  Code2,
  Database,
  LayoutDashboard,
  Lock,
  Network,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';
import { fadeUp, staggerContainer } from '@/animations/variants';

interface ResponsibilityGroup {
  id: string;
  title: string;
  caption: string;
  icon: ReactNode;
  accent: string;
  items: string[];
}

const groups: ResponsibilityGroup[] = [
  {
    id: 'build',
    title: 'Build the interface',
    caption: 'React at product scale',
    icon: <Code2 size={16} />,
    accent: 'from-violet-500 to-fuchsia-500',
    items: [
      'Responsive UI screens',
      'Reusable component architecture',
      'Forms and client-side validations',
      'Data tables, filters, modals and dynamic dropdowns',
    ],
  },
  {
    id: 'connect',
    title: 'Connect the data',
    caption: 'APIs and async state',
    icon: <Network size={16} />,
    accent: 'from-cyan-400 to-blue-500',
    items: [
      'REST API integration',
      'Axios for API requests',
      'Redux for client state',
      'React Query for server state',
    ],
  },
  {
    id: 'harden',
    title: 'Keep quality high',
    caption: 'Details that hold up',
    icon: <ShieldCheck size={16} />,
    accent: 'from-amber-400 to-orange-500',
    items: [
      'Systematic debugging',
      'Frontend issue resolution',
      'API requirement collaboration',
      'Reliable data synchronization',
    ],
  },
  {
    id: 'collaborate',
    title: 'Work with people',
    caption: 'Product over pixels',
    icon: <UsersRound size={16} />,
    accent: 'from-emerald-400 to-teal-500',
    items: [
      'Translate business workflows into UI',
      'Collaborate with backend developers',
      'Support operational workflows',
      'Contribute to team-built products',
    ],
  },
];

const layers = [
  { id: 'experience', label: 'Experience', detail: 'Module shells · dashboards · forms', icon: LayoutDashboard },
  { id: 'components', label: 'Components', detail: 'Tables · inputs · modals · dropdowns', icon: Boxes },
  { id: 'state', label: 'State', detail: 'Redux · React Query · local state', icon: Database },
  { id: 'data', label: 'Data', detail: 'REST APIs · Axios', icon: Network },
];

export function RoleBehindInterface() {
  return (
    <section id="role" aria-label="What I do behind the interface" className="section-shell pt-6 sm:pt-8 lg:pt-10">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Inside the role"
          title={
            <>
              What I do <span className="text-gradient">behind the interface</span>.
            </>
          }
          description="TSM is a large, team-built product. My contribution is focused on the frontend — turning business requirements into interfaces that are clear, reusable and reliable."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          {/* Architecture illustration */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-foreground/[0.08] bg-foreground/[0.025] p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />

              <div className="relative flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    Frontend architecture
                  </p>
                  <p className="mt-1.5 font-display text-sm font-semibold text-foreground">How the interface is put together</p>
                </div>
                <span className="shrink-0 rounded-full border border-foreground/10 bg-foreground/[0.03] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                  Illustrative
                </span>
              </div>

              <div className="relative mt-5">
                <div
                  className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-violet-400/40 via-cyan-300/25 to-transparent"
                  aria-hidden="true"
                />

                <div className="space-y-2.5">
                  {layers.map((layer, index) => {
                    const Icon = layer.icon;
                    return (
                      <motion.div
                        key={layer.id}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                        className="relative flex items-center gap-3 rounded-xl border border-foreground/[0.07] bg-black/20 p-2.5 pl-3"
                      >
                        <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-foreground/10 bg-surface text-accent">
                          <Icon size={14} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[12px] font-medium text-foreground">{layer.label}</span>
                          <span className="mt-0.5 block truncate font-mono text-[9px] text-subtle">
                            {layer.detail}
                          </span>
                        </span>
                        <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-700">
                          0{index + 1}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="relative mt-5 overflow-hidden rounded-xl border border-foreground/[0.07] bg-[#06060c] p-3.5">
                <div className="flex items-center justify-between gap-2 border-b border-foreground/[0.06] pb-2">
                  <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                    feature pattern · simplified
                  </span>
                  <span className="flex gap-1">
                    <span className="h-1 w-1 rounded-full bg-rose-400/60" />
                    <span className="h-1 w-1 rounded-full bg-amber-300/60" />
                    <span className="h-1 w-1 rounded-full bg-emerald-400/60" />
                  </span>
                </div>
                <pre className="mt-2.5 overflow-x-auto font-mono text-[9.5px] leading-[1.9] text-muted">
                  <code>
                    <span className="text-subtle">// one module, many shared pieces</span>
                    {'\n'}
                    <span className="text-fuchsia-300">const</span> {'{ data, isLoading } = '}
                    <span className="text-aqua">useQuery</span>({'{'}
                    {'\n  '}queryKey: [<span className="text-positive">'module'</span>,{' '}
                    <span className="text-positive">'students'</span>],{'\n  '}queryFn:{' '}
                    <span className="text-accent">fetchModuleData</span>,{'\n'}
                    {'}'});
                  </code>
                </pre>
              </div>

              <p className="relative mt-3 flex items-start gap-1.5 text-[9.5px] leading-relaxed text-subtle">
                <Lock size={10} className="mt-px shrink-0" />
                Simplified illustration of a common pattern. It does not represent proprietary source code.
              </p>
            </div>
          </Reveal>

          {/* Responsibilities */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {groups.map((group) => (
              <motion.article
                key={group.id}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.025] p-4 transition-colors duration-500 hover:border-foreground/[0.15] hover:bg-foreground/[0.04]"
              >
                <div
                  className={cn(
                    'pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20',
                    group.accent,
                  )}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      'grid h-9 w-9 place-items-center rounded-xl border border-on-image/10 bg-gradient-to-br text-on-image',
                      group.accent,
                    )}
                  >
                    {group.icon}
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-subtle">{group.caption}</span>
                </div>

                <h3 className="relative mt-3.5 font-display text-[13.5px] font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>

                <ul className="relative mt-2.5 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-1.5 text-[10.5px] leading-snug text-muted">
                      <Check size={10} className="mt-0.5 shrink-0 text-accent-strong/70" strokeWidth={2.6} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-violet-300/10 bg-violet-400/[0.035] px-4 py-3">
            <Lock size={13} className="mt-px shrink-0 text-accent/80" />
            <p className="text-[10.5px] leading-relaxed text-muted">
              TSM is developed by a team. I contribute to the frontend of the product — I do not claim independent
              ownership of the entire platform, its backend or every module.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
