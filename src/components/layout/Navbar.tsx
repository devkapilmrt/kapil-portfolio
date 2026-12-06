import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown, Github, Linkedin, Menu, Search, X, Globe } from 'lucide-react';
import { navSections, personalInfo } from '@/config';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { cn, scrollToSection } from '@/lib/utils';

const sectionIds = navSections.map((section) => section.id);

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const active = useScrollSpy(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-4 sm:top-4">
        <motion.nav
          initial={{ y: -26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className={cn(
            'w-full max-w-[1120px] rounded-2xl px-3 transition-all duration-500 sm:px-4',
            scrolled ? 'glass-strong shadow-2xl shadow-overlay/20' : 'glass',
          )}
          aria-label="Primary navigation"
        >
          <div className="flex h-14 items-center justify-between gap-2">
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('home');
              }}
              className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none"
              aria-label={`${personalInfo.name} — back to top`}
            >
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl border border-foreground/10 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-cyan-400/10 font-display text-[13px] font-bold tracking-tight text-foreground transition-transform duration-500 group-hover:rotate-6">
                {personalInfo.initials}
                <span className="absolute bottom-1.5 right-1.5 h-1 w-1 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" />
              </span>
              <span className="hidden flex-col leading-none sm:flex">
                <span className="font-display text-[13px] font-semibold text-foreground">{personalInfo.name}</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                  {personalInfo.title}
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Sections">
              {navSections.map((section) => {
                const isActive = active === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(section.id);
                    }}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-300',
                      isActive ? 'text-foreground' : 'text-secondary hover:text-foreground',
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full border border-foreground/10 bg-foreground/[0.06]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="relative">{section.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-line"
                        className="absolute inset-x-4 -bottom-[1px] h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <ThemeToggle />

              <button
                type="button"
                onClick={onOpenPalette}
                className="group flex h-9 items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.035] px-2.5 text-secondary transition-colors hover:border-foreground/20 hover:text-foreground sm:px-3"
                aria-label="Open command menu"
                title="Command menu"
              >
                <Search size={14} />
                <kbd className="hidden font-mono text-[9px] uppercase tracking-[0.1em] text-muted md:inline">
                  âŒ˜K
                </kbd>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="group hidden h-9 items-center gap-2 rounded-full border border-foreground/12 bg-foreground/[0.05] px-3.5 text-[12px] font-medium text-foreground transition-all hover:border-violet-300/30 hover:bg-violet-400/10 hover:text-foreground sm:flex"
                aria-label="Download resume PDF"
              >
                <FileDown size={14} className="transition-transform group-hover:-translate-y-0.5" />
                Resume
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="grid h-9 w-9 place-items-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-secondary transition-colors hover:text-foreground lg:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-background/80 backdrop-blur-2xl"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full flex-col px-6 pb-8 pt-5"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-foreground/10 bg-foreground/[0.05] font-display text-[13px] font-bold text-foreground">
                    {personalInfo.initials}
                  </span>
                  <span className="font-display text-sm font-semibold text-foreground">{personalInfo.name}</span>
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-secondary"
                    aria-label="Close menu"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              <nav className="mt-12 flex flex-col" aria-label="Mobile sections">
                {navSections.map((section, index) => (
                  <motion.a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      setMenuOpen(false);
                      window.setTimeout(() => scrollToSection(section.id), 220);
                    }}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      'group flex items-center justify-between border-b border-foreground/[0.07] py-5',
                      active === section.id ? 'text-foreground' : 'text-secondary',
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-accent-strong/70">0{index + 1}</span>
                      <span className="font-display text-3xl font-medium tracking-tight">{section.label}</span>
                    </span>
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full transition-colors',
                        active === section.id ? 'bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.9)]' : 'bg-foreground/10',
                      )}
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto space-y-6 pt-10">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-sm font-medium text-on-image shadow-glow"
                >
                  <FileDown size={16} /> Download resume
                </a>

                <div className="flex items-center justify-center gap-3">
                  <SocialButton href={personalInfo.socials[0].url} label="GitHub">
                    <Github size={16} />
                  </SocialButton>
                  <SocialButton href={personalInfo.socials[1].url} label="LinkedIn">
                    <Linkedin size={16} />
                  </SocialButton>
                  <SocialButton href={personalInfo.socials[2].url} label="Portfolio">
                    <Globe size={16} />
                  </SocialButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SocialButton({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-secondary transition-colors hover:border-violet-300/30 hover:text-foreground"
    >
      {children}
    </a>
  );
}
