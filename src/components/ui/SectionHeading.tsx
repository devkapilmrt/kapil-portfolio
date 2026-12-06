import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/ui/Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  titleClassName,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cn(centered && 'flex flex-col items-center text-center', className)}>
      <Reveal>
        <span className={cn('eyebrow', centered && 'justify-center')}>{eyebrow}</span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2 className={cn('section-title mt-5', titleClassName)}>{title}</h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.16}>
          <p className={cn('section-copy mt-5', centered && 'mx-auto')}>{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
