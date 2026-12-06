import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: ReactNode;
  to?: string;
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
    'border border-accent bg-accent text-accent-contrast shadow-soft hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-glow',
  secondary:
    'border border-line/15 bg-foreground/[0.02] text-foreground hover:-translate-y-0.5 hover:border-accent/30 hover:bg-foreground/[0.05] hover:shadow-lift',
  ghost: 'text-secondary hover:text-foreground',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[12px]',
  md: 'h-11 px-5 text-[13px]',
  lg: 'h-12 px-6 text-sm',
};

export function Button({
  children,
  to,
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
    'group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {icon && iconPosition === 'left' ? (
        <span className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? (
        <span className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={classes}
        data-cursor="hover"
        aria-label={ariaLabel}
        title={title}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    const resolvedTarget = target ?? (isExternal ? '_blank' : undefined);

    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        data-cursor="hover"
        download={download}
        target={resolvedTarget}
        rel={rel ?? (resolvedTarget === '_blank' ? 'noopener noreferrer' : undefined)}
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
