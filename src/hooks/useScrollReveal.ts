import { useMemo } from 'react';

export function useScrollReveal(delay: number = 0) {
  return useMemo(
    () => ({
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 0.45, ease: 'easeOut' as const, delay },
    }),
    [delay]
  );
}
