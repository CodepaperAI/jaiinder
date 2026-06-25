import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Subtle border emphasis on hover. */
  interactive?: boolean;
  /** Sit on the greige surface instead of bone. */
  greige?: boolean;
}

/**
 * Plain editorial surface: hairline border on bone (or greige), 4px radius.
 * No gradients, glow, or shadows — structure and whitespace do the work.
 */
export function Card({ children, className, interactive = false, greige = false }: CardProps) {
  return (
    <div
      className={cn(
        'rounded border border-hairline p-6 sm:p-8',
        greige ? 'bg-greige' : 'bg-bone',
        interactive && 'transition-colors duration-300 hover:border-ink/20',
        className,
      )}
    >
      {children}
    </div>
  );
}
