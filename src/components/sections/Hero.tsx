import { useEffect, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Github,
  Globe,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SiJavascript, SiNodedotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { personalInfo } from '@/config';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Magnetic } from '@/components/ui/Magnetic';
import { cn, scrollToSection } from '@/lib/utils';
import { fadeUp, staggerContainer, staggerFast } from '@/animations/variants';

const headlineLines = [
  [
    { text: 'Building', accent: false },
    { text: 'scalable', accent: true },
    { text: 'experiences.', accent: true },
  ],
  [
    { text: 'Solving', accent: false },
    { text: 'real-world', accent: true },
    { text: 'problems.', accent: true },
  ],
];

export function Hero() {
  const reduce = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.4 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.4 });

  const codeX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const codeY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const terminalX = useTransform(smoothX, [-0.5, 0.5], [11, -11]);
  const terminalY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const atomX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const atomY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-13, 13]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const typeX = useTransform(smoothX, [-0.5, 0.5], [9, -9]);
  const typeY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-42, 42]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-32, 32]);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % personalInfo.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const handleVisualMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetVisual = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-28 sm:pt-32 lg:pb-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="container-wide relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
          {/* --------------------------------------------------------- */}
          {/* Copy                                                      */}
          {/* --------------------------------------------------------- */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative z-10 max-w-2xl"
          >
            <motion.div variants={fadeUp}>
              <Badge dot className="border-emerald-300/15 bg-emerald-400/[0.06] text-positive/90">
                <Sparkles size={11} className="text-positive" />
                {personalInfo.availability}
              </Badge>
            </motion.div>

            <h1 className="mt-6">
              <motion.span
                variants={fadeUp}
                className="block font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-muted sm:text-xs"
              >
                Hi, I&apos;m <span className="text-foreground">{personalInfo.name}</span>.
              </motion.span>

              <span className="mt-4 block font-display text-[clamp(2.15rem,6.1vw,4.55rem)] font-semibold leading-[0.99] tracking-[-0.045em] text-foreground">
                <motion.span
                  variants={staggerFast}
                  initial="hidden"
                  animate="visible"
                  className="block"
                  aria-label="Building scalable experiences. Solving real-world problems."
                >
                  {headlineLines.map((line, lineIndex) => (
                    <span key={lineIndex} className="block">
                      {line.map((word) => (
                        <motion.span
                          key={word.text}
                          variants={fadeUp}
                          aria-hidden="true"
                          className={cn(
                            'mr-[0.2em] inline-block last:mr-0',
                            word.accent ? 'text-gradient' : 'text-foreground',
                          )}
                        >
                          {word.text}
                        </motion.span>
                      ))}
                    </span>
                  ))}
                </motion.span>
              </span>
            </h1>

            <motion.div variants={fadeUp} className="mt-6 flex h-6 items-center gap-3 overflow-hidden">
              <span className="h-px w-7 shrink-0 bg-gradient-to-r from-violet-400/80 to-transparent" />
              <div className="relative h-6 min-w-[240px] font-mono text-[12px] font-medium text-accent-soft sm:text-[13px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={personalInfo.roles[roleIndex]}
                    initial={reduce ? undefined : { y: 16, opacity: 0, filter: 'blur(5px)' }}
                    animate={reduce ? undefined : { y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={reduce ? undefined : { y: -16, opacity: 0, filter: 'blur(5px)' }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center"
                    aria-live="polite"
                  >
                    {personalInfo.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-lg text-[15px] leading-relaxed text-secondary sm:text-base"
            >
              {personalInfo.summary.lead}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button
                  href="#projects"
                  size="md"
                  icon={<ArrowDownRight size={15} />}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('projects');
                  }}
                >
                  Explore my work
                </Button>
              </Magnetic>

              <Magnetic strength={0.16}>
                <Button
                  href={personalInfo.resumeUrl}
                  download
                  variant="secondary"
                  size="md"
                  icon={<Download size={15} />}
                  iconPosition="left"
                  ariaLabel="Download resume PDF"
                >
                  Download resume
                </Button>
              </Magnetic>

              <Button
                href="#contact"
                variant="ghost"
                size="md"
                icon={<ArrowUpRight size={15} />}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection('contact');
                }}
              >
                Let&apos;s connect
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col gap-4 border-t border-foreground/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-2">
                {[
                  { href: personalInfo.socials[0].url, label: 'GitHub', icon: <Github size={15} /> },
                  { href: personalInfo.socials[1].url, label: 'LinkedIn', icon: <Linkedin size={15} /> },
                  { href: personalInfo.socials[2].url, label: 'Portfolio', icon: <Globe size={15} /> },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={social.label}
                    className="grid h-8 w-8 place-items-center rounded-full border border-foreground/10 bg-foreground/[0.03] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/30 hover:bg-violet-400/10 hover:text-foreground"
                  >
                    {social.icon}
                  </a>
                ))}
                <span className="ml-1 h-4 w-px bg-foreground/10" />
                <span className="flex items-center gap-1.5 text-[11px] text-muted">
                  <MapPin size={11} className="text-accent/70" />
                  {personalInfo.location}
                </span>
              </div>

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
                {personalInfo.primaryStack.join(' · ')}
              </span>
            </motion.div>
          </motion.div>

          {/* --------------------------------------------------------- */}
          {/* Interactive composition                                   */}
          {/* --------------------------------------------------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            onPointerMove={handleVisualMove}
            onPointerLeave={resetVisual}
            className="relative mx-auto w-full max-w-[460px] sm:max-w-[500px] lg:mx-0 lg:max-w-[540px]"
          >
            <div className="relative aspect-square w-full">
              <motion.div
                style={{ x: glowX, y: glowY }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64"
                aria-hidden="true"
              >
                <div className="-ml-32 -mt-32 h-64 w-64 rounded-full bg-violet-500/20 blur-[70px]" />
              </motion.div>

              {/* Orbit rings */}
              <div className="absolute inset-[6%] rounded-full border border-foreground/[0.055]" aria-hidden="true" />
              <div className="absolute inset-[14%] rounded-full border border-dashed border-foreground/[0.055]" aria-hidden="true" />
              <div className="absolute inset-[22%] rounded-full border border-foreground/[0.04]" aria-hidden="true" />

              {/* React atom */}
              <motion.div
                style={{ x: atomX, y: atomY }}
                className="absolute right-[2%] top-[2%] h-[30%] w-[30%] opacity-80"
                aria-hidden="true"
              >
                <ReactAtom />
              </motion.div>

              {/* Main code window */}
              <motion.div style={{ x: codeX, y: codeY }} className="absolute left-[2%] top-[9%] w-[79%]">
                <div className="animate-float-soft" style={{ animationDelay: '-1.5s' }}>
                  <div className="glass overflow-hidden rounded-2xl border-foreground/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]">
                    <div className="flex items-center justify-between border-b border-foreground/10 bg-foreground/[0.035] px-3 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      </div>
                      <div className="flex items-center gap-1 font-mono text-[8px] text-muted">
                        <span className="rounded bg-foreground/[0.07] px-2 py-0.5 text-secondary">Hero.tsx</span>
                        <span className="hidden px-2 py-0.5 sm:inline">About.tsx</span>
                      </div>
                      <span className="font-mono text-[8px] text-subtle">TSX</span>
                    </div>

                    <div className="space-y-[3px] bg-background/60 px-3 py-3 font-mono text-[9px] leading-[1.7] text-secondary sm:text-[10px]">
                      <p>
                        <span className="text-accent">const</span>{' '}
                        <span className="text-aqua">developer</span>{' '}
                        <span className="text-muted">=</span> <span className="text-secondary">{'{'}</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">name</span>
                        <span className="text-muted">:</span>{' '}
                        <span className="text-positive">'{personalInfo.name}'</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">role</span>
                        <span className="text-muted">:</span>{' '}
                        <span className="text-positive">'{personalInfo.title}'</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">stack</span>
                        <span className="text-muted">:</span> <span className="text-secondary">[</span>
                        {personalInfo.primaryStack.map((tech, index) => (
                          <span key={tech}>
                            <span className="text-positive">'{tech}'</span>
                            {index < personalInfo.primaryStack.length - 1 ? (
                              <span className="text-muted">, </span>
                            ) : null}
                          </span>
                        ))}
                        <span className="text-secondary">]</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">focus</span>
                        <span className="text-muted">:</span>{' '}
                        <span className="text-positive">'responsive enterprise UIs'</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">location</span>
                        <span className="text-muted">:</span>{' '}
                        <span className="text-positive">'{personalInfo.location}'</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p className="pl-3">
                        <span className="text-syntax-property">experience</span>
                        <span className="text-muted">:</span>{' '}
                        <span className="text-positive">'ERP & web applications'</span>
                        <span className="text-muted">,</span>
                      </p>
                      <p>
                        <span className="text-secondary">{'}'}</span>
                        <span className="text-muted">;</span>
                      </p>
                      <p className="pt-1 text-subtle">
                        <span className="text-muted">// </span>let&apos;s build something that matters
                        <span className="ml-0.5 inline-block h-3 w-1 animate-caret bg-violet-300 align-middle" />
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-foreground/[0.07] px-3 py-1.5 font-mono text-[7px] text-subtle">
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> TypeScript React
                      </span>
                      <span>Ln 10, Col 2</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Terminal */}
              <motion.div
                style={{ x: terminalX, y: terminalY }}
                className="absolute bottom-[3%] right-[1%] w-[68%] sm:bottom-[4%]"
              >
                <div className="animate-float" style={{ animationDelay: '-3s' }}>
                  <div className="glass overflow-hidden rounded-xl border-foreground/10 shadow-[0_30px_70px_-30px_rgba(0,0,0,1)]">
                    <div className="flex items-center gap-2 border-b border-foreground/10 bg-foreground/[0.035] px-3 py-2">
                      <Terminal size={10} className="text-accent" />
                      <span className="font-mono text-[8px] text-secondary">~/kapil-portfolio</span>
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="space-y-[3px] bg-background/70 px-3 py-2.5 font-mono text-[8px] leading-[1.8] sm:text-[9px]">
                      <p>
                        <span className="text-positive">âžœ</span>{' '}
                        <span className="text-aqua">~</span>{' '}
                        <span className="text-foreground">npm run dev</span>
                      </p>
                      <p className="text-muted">
                        VITE ready in <span className="text-secondary">312</span> ms
                      </p>
                      <p>
                        <span className="text-accent">âžœ</span>{' '}
                        <span className="text-muted">Local:</span>{' '}
                        <span className="text-secondary">localhost:5173</span>
                      </p>
                      <p>
                        <span className="text-positive">âœ“</span>{' '}
                        <span className="text-secondary">available for opportunities</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating tech badges */}
              <motion.div style={{ x: badgeX, y: badgeY }} className="absolute left-[-2%] top-[46%]">
                <TechBadge icon={<SiReact size={15} className="text-aqua" />} label="React" delay="-2s" />
              </motion.div>

              <motion.div style={{ x: typeX, y: typeY }} className="absolute right-[3%] top-[38%]">
                <TechBadge icon={<SiTypescript size={13} className="text-sky-400" />} label="TypeScript" delay="-4s" />
              </motion.div>

              <motion.div style={{ x: atomX, y: atomY }} className="absolute bottom-[25%] left-[-1%]">
                <TechBadge
                  icon={<SiJavascript size={13} className="rounded-[2px] bg-amber-300 text-slate-950" />}
                  label="JavaScript"
                  delay="-5.5s"
                />
              </motion.div>

              <motion.div
                style={{ x: terminalX, y: terminalY }}
                className="absolute bottom-[2%] left-[8%] hidden sm:block"
              >
                <TechBadge icon={<SiTailwindcss size={14} className="text-aqua-strong" />} label="Tailwind" delay="-1s" />
              </motion.div>

              <motion.div
                style={{ x: codeX, y: codeY }}
                className="absolute right-[-2%] top-[76%] hidden sm:block"
              >
                <TechBadge icon={<SiNodedotjs size={14} className="text-positive" />} label="Node" delay="-6.5s" />
              </motion.div>

              {/* Sparkles */}
              <span className="absolute left-[42%] top-[2%] h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]" />
              <span className="absolute right-[10%] bottom-[32%] h-1.5 w-1.5 rounded-full bg-violet-300/80 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
              <span className="absolute left-[6%] top-[22%] font-mono text-[10px] text-accent/50">&lt;/&gt;</span>
              <span className="absolute right-[7%] top-[20%] font-mono text-[9px] text-aqua/40">/* */</span>
            </div>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        onClick={(event) => {
          event.preventDefault();
          scrollToSection('about');
        }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="flex h-9 w-6 justify-center rounded-full border border-foreground/15 pt-1.5">
          <span className="h-1.5 w-1 animate-scroll-dot rounded-full bg-violet-300" />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">Scroll</span>
      </a>
    </section>
  );
}

function TechBadge({ icon, label, delay }: { icon: ReactNode; label: string; delay: string }) {
  return (
    <div className="animate-float-soft" style={{ animationDelay: delay }}>
      <div className="glass flex items-center gap-1.5 rounded-lg px-2.5 py-1.5">
        {icon}
        <span className="font-mono text-[8px] font-medium text-secondary">{label}</span>
      </div>
    </div>
  );
}

function ReactAtom() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 rounded-full bg-cyan-400/10 blur-2xl" />
      <div className="relative h-full w-full animate-spin-slow">
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" aria-hidden="true">
          <ellipse cx="100" cy="100" rx="82" ry="32" stroke="rgba(103,232,249,0.45)" strokeWidth="1.2" />
          <ellipse
            cx="100"
            cy="100"
            rx="82"
            ry="32"
            stroke="rgba(139,92,246,0.5)"
            strokeWidth="1.2"
            transform="rotate(60 100 100)"
          />
          <ellipse
            cx="100"
            cy="100"
            rx="82"
            ry="32"
            stroke="rgba(79,124,255,0.45)"
            strokeWidth="1.2"
            transform="rotate(120 100 100)"
          />
          <circle cx="100" cy="100" r="9" fill="rgba(103,232,249,0.85)" />
          <circle cx="100" cy="100" r="18" fill="rgba(103,232,249,0.12)" />
        </svg>
      </div>
    </div>
  );
}
