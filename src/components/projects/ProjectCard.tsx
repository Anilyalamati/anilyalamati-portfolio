import { useRef } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import type { Project } from '../../types';
import { cn } from '../../lib/cn';
import { GithubIcon } from '../ui/BrandIcons';
import { StarBorder } from '../ui/StarBorder';
import { ProjectPreview } from './ProjectPreview';

const statusStyles: Record<Project['status'], string> = {
  live: 'border-ivory/40 text-ivory',
  academic: 'border-ivory/25 text-ivory-dim',
  pending: 'border-dashed border-ivory/25 text-ivory-faint',
};

interface ProjectCardProps {
  project: Project;
  isCenter: boolean;
  onSelect: () => void;
  onInspect: (project: Project, triggerEl: HTMLElement | null) => void;
}

export function ProjectCard({ project, isCenter, onSelect, onInspect }: ProjectCardProps) {
  const inspectButtonRef = useRef<HTMLButtonElement>(null);
  const visibleTech = project.tech.slice(0, 4);
  const extraTechCount = project.tech.length - visibleTech.length;

  return (
    <article
      aria-labelledby={`project-${project.id}-title`}
      onClick={() => {
        if (!isCenter) onSelect();
      }}
      className={cn(
        'group relative flex h-full w-full flex-col rounded-2xl border p-4 backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-500 sm:p-5',
        isCenter
          ? 'border-ivory/35 bg-gradient-to-b from-indigo-900/95 via-indigo-950/92 to-indigo-950/98 shadow-[0_28px_72px_-16px_rgba(6,8,22,0.88),0_0_32px_-8px_rgba(232,201,135,0.16),inset_0_1px_0_0_rgba(238,235,218,0.16)]'
          : 'cursor-pointer border-ivory/14 bg-gradient-to-b from-indigo-900/80 to-indigo-950/90 shadow-[0_18px_48px_-18px_rgba(6,8,22,0.75)] hover:border-ivory/30',
      )}
    >
      {isCenter && <StarBorder />}

      <ProjectPreview seed={project.previewSeed} image={project.image} title={project.title} />

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase',
              project.statusLabel === 'Hackathon Prototype'
                ? 'border-[#E8D2B5]/45 bg-[#590907]/40 text-ivory'
                : statusStyles[project.status],
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {project.statusLabel}
          </span>
        </div>

        <h3
          id={`project-${project.id}-title`}
          className="mt-3 font-display text-xl leading-snug text-ivory sm:text-2xl"
        >
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs text-ivory-faint">{project.tagline}</p>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ivory-dim">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies and topics">
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-ivory/12 bg-ivory/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-ivory/75"
            >
              {tech}
            </li>
          ))}
          {extraTechCount > 0 && (
            <li className="rounded-full border border-ivory/10 px-2 py-0.5 font-mono text-[10px] text-ivory-faint">
              +{extraTechCount}
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-ivory/10 pt-4">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              tabIndex={isCenter ? 0 : -1}
              onClick={(event) => {
                if (!isCenter) {
                  event.preventDefault();
                  onSelect();
                }
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-medium text-indigo-950 transition-colors hover:bg-ivory-dim"
            >
              Live Demo
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <button
              ref={inspectButtonRef}
              type="button"
              tabIndex={isCenter ? 0 : -1}
              onClick={(event) => {
                event.stopPropagation();
                if (!isCenter) {
                  onSelect();
                } else {
                  onInspect(project, inspectButtonRef.current);
                }
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-medium text-indigo-950 transition-colors hover:bg-ivory-dim"
            >
              <Eye size={14} aria-hidden="true" />
              View Project
            </button>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              tabIndex={isCenter ? 0 : -1}
              aria-label={`GitHub repository for ${project.title}`}
              onClick={(event) => {
                if (!isCenter) {
                  event.preventDefault();
                  onSelect();
                }
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ivory/25 px-3.5 py-2 text-xs font-medium text-ivory transition-colors hover:border-ivory"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
