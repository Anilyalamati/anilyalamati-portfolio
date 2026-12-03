import type { CSSProperties } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';

interface StarBorderProps {
  /** Duration of one full orbit around the border. */
  duration?: string;
  /** Optional negative animation delay to stagger adjacent cards. */
  delay?: string;
  className?: string;
}

/**
 * Lightweight, pointer-transparent StarBorder overlay inspired by React Bits.
 * Renders a champagne-gold star particle with a soft cream trail orbiting
 * continuously along the parent element's rounded border.
 */
export function StarBorder({
  duration = '7.5s',
  delay = '0s',
  className,
}: StarBorderProps) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) return null;

  const style = {
    '--star-duration': duration,
    '--star-delay': delay,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute -inset-px rounded-[inherit]', className)}
    >
      <div
        style={style}
        className="star-border-glow absolute -inset-px opacity-40 transition-opacity duration-500 ease-out group-hover:opacity-85"
      />
      <div
        style={style}
        className="star-border-ring absolute inset-0 opacity-65 transition-opacity duration-500 ease-out group-hover:opacity-100"
      />
    </div>
  );
}
