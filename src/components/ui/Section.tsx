import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  id?: string;
  label: string;
  className?: string;
  tight?: boolean;
}

export function Section({ children, id, label, className, tight = false }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn(tight ? 'section-shell-tight' : 'section-shell', className)}
    >
      {children}
    </section>
  );
}
