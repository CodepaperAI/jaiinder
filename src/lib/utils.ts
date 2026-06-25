/** Tiny className combiner (no extra deps). Filters falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Standard easing + durations so motion timing stays consistent site-wide. */
export const easeOut = [0.22, 1, 0.36, 1] as const;
export const spring = { type: 'spring', stiffness: 320, damping: 30, mass: 0.8 } as const;
