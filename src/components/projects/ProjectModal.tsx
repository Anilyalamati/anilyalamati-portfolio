import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { Project } from '../../types';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { GithubIcon } from '../ui/BrandIcons';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Accessible detail modal for projects without a live demo URL, displaying
 * full description, confirmed features, tech stack, and repository links.
 */
export function ProjectModal({ project, onClose, returnFocusRef }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const isOpen = project !== null;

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
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          onClick={onClose}
          className="no-scroll-lock fixed inset-0 z-[80] flex items-center justify-center bg-indigo-950/88 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-ivory/20 bg-indigo-950/95 shadow-[0_32px_80px_-16px_rgba(8,10,24,0.85),inset_0_1px_0_0_rgba(238,235,218,0.14)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-ivory/10 px-6 py-5">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ivory/80 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  {project.statusLabel}
                </span>
                <h3 id="project-modal-title" className="mt-2 font-display text-2xl text-ivory">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-ivory-faint">{project.tagline}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/20 bg-ivory/[0.04] text-ivory/80 transition-colors hover:border-ivory/50 hover:bg-ivory/10 hover:text-ivory"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <ProjectPreview seed={project.previewSeed} image={project.image} title={project.title} />

              <p className="mt-5 text-[15px] leading-relaxed text-ivory-dim">
                {project.description}
              </p>

              {project.caveat && (
                <p className="mt-4 rounded-xl border border-[#E8D2B5]/30 bg-[#590907]/30 px-4 py-3 text-xs leading-relaxed text-ivory">
                  {project.caveat}
                </p>
              )}

              {project.features.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ivory-dim">
                      <Check size={15} className="mt-0.5 shrink-0 text-ivory/50" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies and topics">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-ivory/12 bg-ivory/[0.03] px-3 py-1 font-mono text-[11px] text-ivory/75"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 bg-ivory/[0.02] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-medium text-indigo-950 transition-colors hover:bg-ivory-dim"
                  >
                    Live Demo
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ivory/25 px-4 py-2 text-xs font-medium text-ivory transition-colors hover:border-ivory"
                  >
                    <GithubIcon size={14} />
                    GitHub
                  </a>
                )}
                {!project.liveUrl && !project.repoUrl && (
                  <span className="inline-flex items-center rounded-full border border-dashed border-ivory/20 px-4 py-2 text-xs text-ivory-faint">
                    Repository &amp; live links coming soon
                  </span>
                )}
              </div>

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
