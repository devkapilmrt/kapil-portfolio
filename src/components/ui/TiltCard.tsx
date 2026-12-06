import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
  innerClassName?: string;
  maxTilt?: number;
  spotlight?: boolean;
}

/**
 * A subtle 3D tilt with a cursor-following spotlight. Only active for mouse
 * users; resets cleanly when the pointer leaves.
 */
export function TiltCard({
  children,
  className,
  wrapperClassName,
  innerClassName,
  maxTilt = 7,
  spotlight = true,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 170, damping: 16, mass: 0.35 });
  const springY = useSpring(rotateY, { stiffness: 170, damping: 16, mass: 0.35 });

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType !== 'mouse' || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    ref.current.style.setProperty('--spot-x', `${px * 100}%`);
    ref.current.style.setProperty('--spot-y', `${py * 100}%`);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className={cn('perspective-1000', wrapperClassName)} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <motion.div
        ref={ref}
        className={cn('preserve-3d will-change-transform', spotlight && 'spotlight-card', className)}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformPerspective: 1100,
        }}
      >
        <div className={cn('relative z-10 h-full', innerClassName)}>{children}</div>
      </motion.div>
    </div>
  );
}
