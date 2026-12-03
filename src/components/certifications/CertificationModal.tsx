import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import type { Certification } from '../../types';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface CertificationModalProps {
  certification: Certification | null;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Full-resolution certificate preview modal rendered via portal with
 * scroll locking, Escape-to-close, and focus restoration.
 */
export function CertificationModal({
  certification,
  onClose,
  returnFocusRef,
}: CertificationModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const isOpen = certification !== null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    const returnFocusTarget = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusTarget?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {certification && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          onClick={onClose}
          className="no-scroll-lock fixed inset-0 z-[80] flex items-center justify-center bg-indigo-950/88 p-4 backdrop-blur-md sm:p-6 lg:p-10"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-ivory/20 bg-indigo-950/95 shadow-[0_32px_80px_-16px_rgba(8,10,24,0.85),inset_0_1px_0_0_rgba(238,235,218,0.14)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-ivory/10 px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-ivory/20 bg-ivory/[0.05] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ivory/80 uppercase">
                  <Award size={11} aria-hidden="true" />
                  <span>{certification.category}</span>
                </div>
                <h3
                  id="cert-modal-title"
                  className="mt-2 font-display text-lg text-ivory sm:text-2xl"
                >
                  {certification.title}
                </h3>
                <p className="mt-0.5 text-xs text-ivory-dim sm:text-sm">
                  {certification.issuer}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/20 bg-ivory/[0.04] text-ivory/80 transition-colors hover:border-ivory/50 hover:bg-ivory/10 hover:text-ivory"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Certificate Image Stage */}
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-indigo-950 p-3 sm:p-6">
              <img
                src={certification.image}
                alt={certification.imageAlt}
                className="max-h-[64vh] w-auto max-w-full rounded-lg border border-ivory/10 object-contain shadow-2xl"
              />
            </div>

            {/* Verified Details Footer */}
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ivory/10 bg-ivory/[0.02] px-5 py-3.5 sm:px-7 sm:py-4">
              <dl className="flex flex-wrap gap-x-6 gap-y-2">
                {certification.details.map((detail) => (
                  <div key={detail.label} className="flex items-baseline gap-2 text-xs sm:text-sm">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-ivory-faint uppercase">
                      {detail.label}:
                    </dt>
                    <dd className="text-ivory/90">{detail.value}</dd>
                  </div>
                ))}
              </dl>

              <span className="hidden font-mono text-[11px] text-ivory-faint sm:inline">
                Press Esc to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
