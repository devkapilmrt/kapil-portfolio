import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Background } from '@/components/layout/Background';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Loader } from '@/components/layout/Loader';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Enterprise } from '@/components/sections/Enterprise';
import { RoleBehindInterface } from '@/components/sections/RoleBehindInterface';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { BeyondCode } from '@/components/sections/BeyondCode';
import { Contact } from '@/components/sections/Contact';
import { APP } from '@/constants/app.constants';

const INTRO_KEY = APP.introStorageKey;

function App() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      return sessionStorage.getItem(INTRO_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [paletteOpen, setPaletteOpen] = useState(false);

  const finishLoading = useCallback(() => {
    setLoading(false);
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Session storage can be unavailable in strict privacy mode.
    }
  }, []);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;

    const hash = window.location.hash.replace('#', '');
    if (!hash) return;

    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [loading]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[250] rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Background />
      <ScrollProgress />
      <CustomCursor />

      <AnimatePresence>{loading ? <Loader onComplete={finishLoading} /> : null}</AnimatePresence>

      {!loading ? (
        <div className="relative z-10">
          <Navbar onOpenPalette={openPalette} />
          <main id="main">
            <Hero />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Enterprise />
            <RoleBehindInterface />
            <SectionDivider />
            <Skills />
            <Experience />
            <SectionDivider />
            <Projects />
            <BeyondCode />
            <Contact />
          </main>
          <Footer />
        </div>
      ) : null}

      <CommandPalette open={paletteOpen} onClose={closePalette} />
    </>
  );
}

function SectionDivider() {
  return (
    <div aria-hidden="true" className="container-wide">
      <div className="divider-glow" />
    </div>
  );
}

export default App;
