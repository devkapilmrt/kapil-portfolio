import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  innerClassName?: string;
  maxTilt?: number;
}

/** A very small 3D tilt for editorial images; disabled for touch and reduced motion. */
export function TiltCard({
  children,
  className,
  wrapperClassName,
  innerClassName,
  maxTilt = 4,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 180, damping: 18, mass: 0.35 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18, mass: 0.35 });

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse' || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      className={cn('[perspective:1100px]', wrapperClassName)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <motion.div
        ref={ref}
        className={cn('will-change-transform', className)}
        style={{ rotateX: springX, rotateY: springY, transformPerspective: 1100 }}
      >
        <div className={cn('h-full', innerClassName)}>{children}</div>
      </motion.div>
    </div>
  );
}
