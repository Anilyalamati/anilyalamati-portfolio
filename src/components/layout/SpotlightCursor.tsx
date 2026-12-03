import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const SMOOTHING = 0.12;

/**
 * Full-viewport, pointer-transparent spotlight overlay that gently dims
 * surroundings outside a 150px radius (with a 100px feathered edge and
 * 24px warm champagne-gold outer glow) so real typography and content
 * stand out cleanly under the cursor.
 *
 * Automatically disabled on touch devices and under prefers-reduced-motion.
 */
export function SpotlightCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const reduceMotion = usePrefersReducedMotion();
  const enabled = isFinePointer && !reduceMotion;

  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;
    let revealed = false;
    let active = false;
    let raf = 0;

    const writePosition = (x: number, y: number) => {
      container.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      container.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    };

    const setVisible = (visible: boolean) => {
      active = visible;
      container.style.opacity = visible ? '1' : '0';
    };

    const tick = () => {
      raf = 0;

      currentX += (targetX - currentX) * SMOOTHING;
      currentY += (targetY - currentY) * SMOOTHING;

      const settled =
        Math.abs(targetX - currentX) < 0.15 && Math.abs(targetY - currentY) < 0.15;

      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }

      writePosition(currentX, currentY);

      if (!settled && active) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!revealed) {
        revealed = true;
        currentX = targetX;
        currentY = targetY;
        writePosition(currentX, currentY);
      }

      if (!active) {
        setVisible(true);
      }

      wake();
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) {
        setVisible(false);
      }
    };

    const onWindowBlur = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onWindowBlur);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onWindowBlur);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        opacity: 0,
        transition: 'opacity 300ms ease-out',
      }}
      className="pointer-events-none fixed inset-0 z-[60]"
    >
      {/* Subtle outside dimming veil with feathered 150px-to-250px reveal window */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(17, 19, 38, 0) 0px, rgba(17, 19, 38, 0) 150px, rgba(17, 19, 38, 0.16) 205px, rgba(17, 19, 38, 0.30) 250px)',
        }}
      />

      {/* Warm cream (#EEEBDA) & champagne-gold (#E8D2B5) illumination + 24px outer glow */}
      <div
        className="absolute inset-0"
        style={{
          mixBlendMode: 'screen',
          background:
            'radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(238, 235, 218, 0.12) 0px, rgba(232, 210, 181, 0.09) 95px, rgba(232, 210, 181, 0.048) 150px, rgba(232, 210, 181, 0.016) 250px, rgba(232, 210, 181, 0.005) 274px, rgba(232, 210, 181, 0) 292px)',
        }}
      />
    </div>
  );
}
