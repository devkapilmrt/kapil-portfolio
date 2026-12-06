import { cn } from '@/lib/utils';

interface SectionLabelProps {
  index?: string;
  label: string;
  className?: string;
}

/** Compact indexed label used above a heading or in a sidebar. */
export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {index ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
          {index}
        </span>
      ) : null}
      <span className="h-px w-8 bg-line/20" aria-hidden="true" />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
        {label}
      </span>
    </div>
  );
}
