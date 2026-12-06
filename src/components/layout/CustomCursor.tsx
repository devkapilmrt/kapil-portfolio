import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { isTouchDevice } from '@/lib/utils';

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.3 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.3 });

  useEffect(() => {
    if (isTouchDevice() || reduce) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], [data-cursor="hover"], input, textarea, select');
      const labeled = target?.closest<HTMLElement>('[data-cursor-label]');
      setHovering(Boolean(interactive));
      setLabel(labeled?.dataset.cursorLabel ?? '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const ringSize = label ? 72 : hovering ? 50 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] hidden [@media(pointer:fine)]:block">
      <motion.div className="absolute left-0 top-0" style={{ x, y }} animate={{ opacity: visible ? 1 : 0 }}>
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
      </motion.div>

      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }} animate={{ opacity: visible ? 1 : 0 }}>
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            scale: pressed ? 0.82 : 1,
            backgroundColor: label ? 'rgba(10,10,20,0.78)' : 'rgba(139,92,246,0.055)',
            borderColor: label ? 'rgba(196,181,253,0.7)' : 'rgba(167,139,250,0.45)',
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border backdrop-blur-[2px]"
        >
          <div className="flex h-full w-full items-center justify-center">
            <motion.span
              animate={{ opacity: label ? 1 : 0 }}
              className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-violet-100"
            >
              {label}
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
