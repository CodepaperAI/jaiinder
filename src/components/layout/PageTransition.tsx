'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { easeOut } from '@/lib/utils';

/**
 * Per-route fade + slight slide. Keyed on pathname so each navigation
 * re-runs the enter animation. Kept subtle to avoid CLS / jank.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.main
      key={pathname}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: easeOut }}
      className="min-h-screen"
    >
      {children}
    </motion.main>
  );
}
