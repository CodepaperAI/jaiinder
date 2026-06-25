import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'accent' | 'outline' | 'link';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
}

interface LinkProps extends BaseProps {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}
interface NativeProps extends BaseProps {
  href?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}
type ButtonProps = LinkProps | NativeProps;

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[0.85rem]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-7 text-[0.95rem]',
};

const variants: Record<Variant, string> = {
  // Solid charcoal, white text — the workhorse primary.
  primary: 'rounded bg-ink text-bone hover:bg-ink/90',
  // Solid teal accent — used sparingly.
  accent: 'rounded bg-accent text-white hover:bg-accent/90',
  // Quiet outline on hairline.
  outline: 'rounded border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.03]',
  // Text link with animated underline (size paddings ignored).
  link: 'text-accent',
};

/**
 * Editorial button: clean, rectangular (4px radius), no glow or pill shapes.
 * `link` variant renders an inline text link with an underline-grow + arrow nudge.
 */
export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className, arrow } = props;

  const isLinkStyle = variant === 'link';
  const classes = isLinkStyle
    ? cn('link-underline group text-sm font-medium', className)
    : cn(
        'group inline-flex select-none items-center justify-center gap-2 font-medium tracking-tight',
        'transition-colors duration-300 ease-editorial',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bone',
        sizes[size],
        variants[variant],
        className,
      );

  const inner = (
    <>
      <span className={isLinkStyle ? '' : 'inline-flex items-center gap-2'}>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );

  if ('href' in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {inner}
      </Link>
    );
  }

  const native = props as NativeProps;
  return (
    <button
      type={native.type ?? 'button'}
      onClick={native.onClick}
      disabled={native.disabled}
      className={cn(classes, native.disabled && 'cursor-not-allowed opacity-50')}
    >
      {inner}
    </button>
  );
}
