import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'wide' | 'reading';
}

export function Container({ children, className, size = 'wide' }: ContainerProps) {
  return (
    <div className={cn(size === 'reading' ? 'container-reading' : 'container-wide', className)}>
      {children}
    </div>
  );
}
