import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view. Uses scroll position rather than
 * IntersectionObserver so tall/short sections behave consistently.
 */
export function useScrollSpy(ids: readonly string[], offset = 0.32): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const marker = window.scrollY + window.innerHeight * offset;
      let current = ids[0] ?? '';

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = id;
      }

      const bottomReached =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (bottomReached) current = ids[ids.length - 1] ?? current;

      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, offset]);

  return active;
}
