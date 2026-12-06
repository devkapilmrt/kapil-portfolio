import { EASE } from "@/animations/variants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { personalInfo, primaryNavigation, routePaths } from "@/config";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn, scrollToTop } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileDown,
  Github,
  Globe,
  Linkedin,
  Menu,
  Search,
  X,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

interface NavbarProps {
  onOpenPalette: () => void;
}

export function Navbar({ onOpenPalette }: NavbarProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useFocusTrap(menuRef, menuOpen, closeMenu);
  useLockBodyScroll(menuOpen);

  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <motion.nav
          initial={{ y: -18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.05 }}
          aria-label="Primary navigation"
          className={cn(
            "mx-auto w-full max-w-nav rounded-full border px-2.5 transition-all duration-500 sm:px-3",
            scrolled
              ? "border-line/12 bg-background/78 shadow-soft backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <div className="flex h-14 items-center justify-between gap-2">
            <Link
              to={routePaths.home}
              onClick={() => {
                if (location.pathname === routePaths.home) scrollToTop();
              }}
              className="group flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none"
              aria-label={`${personalInfo.name} — home`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/12 bg-foreground/[0.035] font-display text-[12px] font-medium tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:border-accent/40">
                {personalInfo.initials}
              </span>
              <span className="hidden min-w-0 flex-col leading-none sm:flex">
                <span className="truncate font-display text-[13px] font-medium text-foreground">
                  {personalInfo.name}
                </span>
                <span className="mt-1 truncate font-mono text-[8px] uppercase tracking-[0.16em] text-subtle">
                  {personalInfo.title}
                </span>
              </span>
            </Link>

            <nav
              className="hidden items-center gap-0.5 lg:flex"
              aria-label="Pages"
            >
              {primaryNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === routePaths.home}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-300",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 rounded-full border border-line/10 bg-foreground/[0.05]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 34,
                          }}
                        />
                      ) : null}
                      <span className="relative flex items-center gap-1.5">
                        {isActive ? (
                          <span className="h-1 w-1 rounded-full bg-accent" />
                        ) : null}
                        {item.label}
                      </span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <ThemeToggle />

              <button
                type="button"
                onClick={onOpenPalette}
                className="group flex h-10 items-center gap-2 rounded-full border border-line/12 px-2.5 text-muted transition-colors duration-300 hover:border-line/25 hover:text-foreground sm:px-3"
                aria-label="Open command menu"
                title="Command menu"
              >
                <Search size={14} />
                <kbd className="hidden font-mono text-[8.5px] uppercase tracking-[0.12em] text-subtle md:inline">
                  Ctrl K
                </kbd>
              </button>

              <a
                href={personalInfo.resumeUrl}
                download
                className="hidden h-10 items-center gap-2 rounded-full border border-line/12 px-3.5 text-[12px] font-medium text-foreground transition-colors duration-300 hover:border-line/25 hover:bg-foreground/[0.04] md:flex"
                aria-label="Download resume PDF"
              >
                <FileDown
                  size={13}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
                Resume
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line/12 text-muted transition-colors duration-300 hover:border-line/25 hover:text-foreground lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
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
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-overlay/55 backdrop-blur-md"
              onClick={closeMenu}
            />

            <motion.div
              ref={menuRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              tabIndex={-1}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-y-0 right-0 flex h-full w-full max-w-md flex-col border-l border-line/10 bg-background px-6 pb-7 pt-5 sm:px-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line/12 font-display text-[12px] text-foreground">
                    {personalInfo.initials}
                  </span>
                  <span className="font-display text-sm font-medium text-foreground">
                    {personalInfo.name}
                  </span>
                </span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line/12 text-muted transition-colors hover:text-foreground"
                    aria-label="Close menu"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <nav className="mt-10 flex flex-col" aria-label="Mobile pages">
                {primaryNavigation.map((item, index) => {
                  const active = location.pathname === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.06 + index * 0.04,
                        duration: 0.35,
                        ease: EASE,
                      }}
                    >
                      <Link
                        to={item.path}
                        onClick={closeMenu}
                        className={cn(
                          "flex items-baseline justify-between border-b border-line/10 py-4 transition-colors",
                          active
                            ? "text-foreground"
                            : "text-muted hover:text-foreground",
                        )}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                            {item.index}
                          </span>
                          <span className="font-display text-[clamp(1.7rem,7vw,2.4rem)] font-medium tracking-[-0.03em]">
                            {item.label}
                          </span>
                        </span>
                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        ) : null}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-6 pt-10">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[13px] font-medium text-accent-contrast transition-colors hover:bg-accent-strong"
                >
                  <FileDown size={15} /> Download resume
                </a>

                <div className="flex items-center justify-center gap-2.5">
                  {personalInfo.socials.map((social) => (
                    <SocialButton
                      key={social.id}
                      href={social.url}
                      label={social.label}
                    >
                      {social.id === "github" ? (
                        <Github size={15} />
                      ) : social.id === "linkedin" ? (
                        <Linkedin size={15} />
                      ) : (
                        <Globe size={15} />
                      )}
                    </SocialButton>
                  ))}
                </div>

                <p className="text-center font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
                  {personalInfo.location}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full border border-line/12 text-muted transition-colors hover:border-line/25 hover:text-foreground"
    >
      {children}
    </a>
  );
}
