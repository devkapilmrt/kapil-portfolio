import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLocation, useOutlet } from 'react-router-dom';
import { APP } from '@/constants/app.constants';
import { primaryNavigation, routeMeta, routePaths } from '@/config';
import { pageTransition } from '@/animations/variants';
import { prefersReducedMotion } from '@/lib/utils';
import { Background } from '@/components/layout/Background';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Loader } from '@/components/layout/Loader';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/layout/CommandPalette';

function shouldShowIntro(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    return sessionStorage.getItem(APP.introStorageKey) !== '1';
  } catch {
    return true;
  }
}

export function RootLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const reduce = useReducedMotion();
  const [loading, setLoading] = useState(
    () => shouldShowIntro() && window.location.pathname === routePaths.home,
  );
  const [paletteOpen, setPaletteOpen] = useState(false);

  const finishLoading = useCallback(() => {
    setLoading(false);

    try {
      sessionStorage.setItem(APP.introStorageKey, '1');
    } catch {
      // Session storage can be unavailable in strict privacy mode.
    }
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === APP.commandPaletteShortcut) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[250] rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-contrast focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Background />
      <ScrollProgress />
      <CustomCursor />
      <ScrollManager />
      <RouteFocus />
      <RouteAnnouncer />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenPalette={openPalette} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={location.pathname}
            id="main"
            tabIndex={-1}
            className="flex-1 outline-none"
            initial={reduce ? { opacity: 1 } : pageTransition.initial}
            animate={reduce ? { opacity: 1 } : pageTransition.animate}
            exit={reduce ? { opacity: 1 } : pageTransition.exit}
            transition={reduce ? { duration: 0.01 } : pageTransition.transition}
          >
            <Suspense fallback={<PageFallback />}>{outlet}</Suspense>
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>

      <CommandPalette open={paletteOpen} onClose={closePalette} />

      <AnimatePresence>{loading ? <Loader onComplete={finishLoading} /> : null}</AnimatePresence>
    </>
  );
}

/** Scrolls to the top on navigation, or to the requested hash once the page exists. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const attempt = () => {
      if (cancelled) return;

      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
        return;
      }

      attempts += 1;

      if (attempts < APP.sectionScrollRetries) {
        timer = window.setTimeout(attempt, APP.sectionScrollRetryMs);
      }
    };

    timer = window.setTimeout(attempt, APP.sectionScrollRetryMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [hash, pathname]);

  return null;
}

/** Moves focus to the main landmark after client-side navigation, without stealing it on load. */
function RouteFocus() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const timer = window.setTimeout(() => {
      document.getElementById('main')?.focus({ preventScroll: true });
    }, 360);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

function RouteAnnouncer() {
  const { pathname } = useLocation();
  const [message, setMessage] = useState('');
  const route = primaryNavigation.find((item) => item.path === pathname);
  const label = route?.label ?? (pathname === routeMeta.home.path ? 'Home' : 'Page not found');

  useEffect(() => {
    const timer = window.setTimeout(() => setMessage(`${label} page`), 180);
    return () => window.clearTimeout(timer);
  }, [label, pathname]);

  return (
    <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}

function PageFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-label="Loading page">
      <div className="h-px w-24 overflow-hidden bg-line/10">
        <div className="h-full w-1/3 animate-pulse bg-accent" />
      </div>
    </div>
  );
}
