import type { MouseEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  title?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'border border-on-image/15 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-on-image shadow-[0_10px_40px_-12px_rgba(139,92,246,0.8)] hover:brightness-110 hover:shadow-[0_14px_50px_-12px_rgba(139,92,246,0.95)]',
  secondary:
    'border border-foreground/12 bg-foreground/[0.045] text-foreground backdrop-blur-xl hover:border-foreground/20 hover:bg-foreground/[0.08]',
  ghost: 'text-secondary hover:text-foreground',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-[13px]',
  lg: 'h-12 px-6 text-sm',
};

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  iconPosition = 'right',
  download,
  target,
  rel,
  type = 'button',
  disabled,
  ariaLabel,
  title,
}: ButtonProps) {
  const classes = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-all duration-300 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'left' ? (
        <span className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>
      ) : null}
      <span className="relative">{children}</span>
      {icon && iconPosition === 'right' ? (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        data-cursor="hover"
        download={download}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noreferrer noopener' : undefined)}
        aria-label={ariaLabel}
        title={title}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      data-cursor="hover"
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
    >
      {content}
    </button>
  );
}
