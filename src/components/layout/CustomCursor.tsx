import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { isTouchDevice } from '@/lib/utils';

const INTERACTIVE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  '[role="button"]',
  '[data-cursor="hover"]',
  'summary',
  'label',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const TEXT_FIELD_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [contenteditable=""]';

function getPointerState(target: EventTarget | null) {
  if (!(target instanceof Element)) {
    return { hovering: false, label: '', native: false };
  }

  if (target.closest(TEXT_FIELD_SELECTOR)) {
    return { hovering: false, label: '', native: true };
  }

  const labeled = target.closest<HTMLElement>('[data-cursor-label]');
  const interactive = target.closest(INTERACTIVE_SELECTOR);

  return {
    hovering: Boolean(interactive || labeled),
    label: labeled?.dataset.cursorLabel?.trim() ?? '',
    native: false,
  };
}

export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [native, setNative] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const stateRef = useRef({ hovering: false, label: '', native: false });

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.28 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.28 });

  useEffect(() => {
    if (isTouchDevice() || reduce) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const next = getPointerState(event.target);
      const previous = stateRef.current;

      if (next.hovering !== previous.hovering) {
        previous.hovering = next.hovering;
        setHovering(next.hovering);
      }

      if (next.label !== previous.label) {
        previous.label = next.label;
        setLabel(next.label);
      }

      if (next.native !== previous.native) {
        previous.native = next.native;
        setNative(next.native);
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('blur', onLeave);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('blur', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const ringSize = label ? 72 : hovering ? 44 : 30;
  const cursorVisible = visible && !native;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[300] hidden [@media(pointer:fine)]:block"
    >
      <motion.div
        className="absolute left-0 top-0"
        style={{ x, y }}
        animate={{ opacity: cursorVisible ? 1 : 0 }}
        transition={{ duration: 0.16 }}
      >
        <div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ backgroundColor: 'var(--cursor-dot)' }}
        />
      </motion.div>

      <motion.div
        className="absolute left-0 top-0"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: cursorVisible ? 1 : 0 }}
        transition={{ duration: 0.16 }}
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            scale: pressed ? 0.86 : 1,
          }}
          transition={{ type: 'spring', stiffness: 460, damping: 32 }}
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px] transition-colors duration-200"
          style={{
            backgroundColor: label ? 'var(--cursor-label-bg)' : 'var(--cursor-ring-bg)',
            borderColor: label ? 'var(--cursor-label-border)' : 'var(--cursor-ring-border)',
          }}
        >
          <motion.span
            animate={{ opacity: label ? 1 : 0 }}
            className="px-2 text-center font-mono text-[9px] font-medium uppercase tracking-[0.14em]"
            style={{ color: 'var(--cursor-label-text)' }}
          >
            {label}
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  );
}
