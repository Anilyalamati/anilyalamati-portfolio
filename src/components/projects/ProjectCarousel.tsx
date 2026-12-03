import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, WheelEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from '../../types';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../lib/cn';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

const AUTO_SPEED_DEG_PER_SEC = 5.5;
const DRAG_THRESHOLD_PX = 6;
const WHEEL_COOLDOWN_MS = 340;

function normalizeAngle180(deg: number): number {
  return ((((deg % 360) + 540) % 360) - 180);
}

function shortestDelta(fromDeg: number, toDeg: number): number {
  return normalizeAngle180(toDeg - fromDeg);
}

function getCylinderRadius(width: number): number {
  if (width < 640) return 265;
  if (width < 1024) return 385;
  return 515;
}

interface ProjectCarouselProps {
  projects: Project[];
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const count = projects.length;
  const stepDeg = count > 0 ? 360 / count : 72;

  const reduceMotion = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const physicsRef = useRef({
    currentAngle: 0,
    targetAngle: 0,
    radius: 440,
    hovered: false,
    focused: false,
    dragging: false,
    modalOpen: false,
    snapCooldown: 0,
    activeIdx: 0,
    dragStartX: 0,
    dragLastX: 0,
    dragLastTime: 0,
    dragVelocity: 0,
    dragMoved: false,
    wheelLockUntil: 0,
  });

  const applyCardTransforms = useCallback(() => {
    const { currentAngle, radius } = physicsRef.current;
    let closestIdx = 0;
    let bestCos = -Infinity;

    for (let i = 0; i < count; i++) {
      const el = cardSlotRefs.current[i];
      if (!el) continue;

      const relDeg = normalizeAngle180(i * stepDeg + currentAngle);
      const rad = (relDeg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);

      if (cos > bestCos) {
        bestCos = cos;
        closestIdx = i;
      }

      const x = radius * sin;
      const z = radius * (cos - 1);
      const yawDeg = sin * 56;
      const scale = 0.8 + 0.2 * Math.max(0, cos);
      const opacity =
        cos > -0.25
          ? 0.08 + 0.92 * Math.pow(Math.max(0, (cos + 0.25) / 1.25), 1.2)
          : 0.05;

      el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${z.toFixed(2)}px) rotateY(${yawDeg.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(((cos + 1) / 2) * 100));
      el.style.pointerEvents = cos > 0.15 ? 'auto' : 'none';
    }

    if (closestIdx !== physicsRef.current.activeIdx) {
      physicsRef.current.activeIdx = closestIdx;
      setActiveIndex(closestIdx);
    }
  }, [count, stepDeg]);

  // Sync modal state into physics ref so auto-rotation pauses cleanly while open.
  useEffect(() => {
    physicsRef.current.modalOpen = modalProject !== null;
  }, [modalProject]);

  // Track responsive cylinder radius via ResizeObserver.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateRadius = () => {
      physicsRef.current.radius = getCylinderRadius(stage.clientWidth);
      applyCardTransforms();
    };

    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    observer.observe(stage);

    return () => observer.disconnect();
  }, [applyCardTransforms]);

  // Continuous 60fps animation + smooth spring damping loop.
  useEffect(() => {
    if (count === 0) return;

    if (reduceMotion) {
      physicsRef.current.currentAngle = physicsRef.current.targetAngle;
      applyCardTransforms();
      return;
    }

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const p = physicsRef.current;

      if (p.snapCooldown > 0) {
        p.snapCooldown = Math.max(0, p.snapCooldown - dt);
      }

      const canAutoRotate =
        !p.dragging && !p.hovered && !p.focused && !p.modalOpen && p.snapCooldown <= 0;

      if (canAutoRotate) {
        p.targetAngle -= AUTO_SPEED_DEG_PER_SEC * dt;
      }

      const follow = p.dragging ? 0.45 : 1 - Math.exp(-dt * 8.5);
      p.currentAngle += (p.targetAngle - p.currentAngle) * follow;

      if (!p.dragging && Math.abs(p.targetAngle - p.currentAngle) < 0.01) {
        p.currentAngle = p.targetAngle;
      }

      applyCardTransforms();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [applyCardTransforms, count, reduceMotion]);

  const goToIndex = useCallback(
    (index: number) => {
      if (count === 0) return;
      const wrapped = ((index % count) + count) % count;
      const p = physicsRef.current;
      const delta = shortestDelta(p.currentAngle, -wrapped * stepDeg);
      p.targetAngle = p.currentAngle + delta;
      p.snapCooldown = 2.8;

      if (reduceMotion) {
        p.currentAngle = p.targetAngle;
        applyCardTransforms();
      }
    },
    [applyCardTransforms, count, reduceMotion, stepDeg],
  );

  const stepBy = useCallback(
    (direction: -1 | 1) => {
      const p = physicsRef.current;
      const nearestSlot = Math.round(-p.targetAngle / stepDeg);
      const nextSlot = nearestSlot + direction;
      p.targetAngle = -nextSlot * stepDeg;
      p.snapCooldown = 2.8;

      if (reduceMotion) {
        p.currentAngle = p.targetAngle;
        applyCardTransforms();
      }
    },
    [applyCardTransforms, reduceMotion, stepDeg],
  );

  const handleInspect = useCallback((project: Project, triggerEl: HTMLElement | null) => {
    modalTriggerRef.current = triggerEl;
    setModalProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalProject(null);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    const target = event.target as Element | null;
    if (target?.closest('a, button')) return;

    const p = physicsRef.current;
    p.dragging = true;
    p.dragMoved = false;
    p.dragStartX = event.clientX;
    p.dragLastX = event.clientX;
    p.dragLastTime = performance.now();
    p.dragVelocity = 0;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;

    const dxFromStart = event.clientX - p.dragStartX;
    if (Math.abs(dxFromStart) > DRAG_THRESHOLD_PX) {
      p.dragMoved = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - p.dragLastTime);
    const dx = event.clientX - p.dragLastX;
    const sensitivity = p.radius < 280 ? 0.36 : 0.24;

    p.targetAngle += dx * sensitivity;
    p.dragVelocity = (dx / dt) * 16;
    p.dragLastX = event.clientX;
    p.dragLastTime = now;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;
    p.dragging = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (p.dragMoved) {
      const projected = p.targetAngle + p.dragVelocity * 1.1;
      const snappedSlot = Math.round(projected / stepDeg);
      p.targetAngle = snappedSlot * stepDeg;
      p.snapCooldown = 2.8;

      if (reduceMotion) {
        p.currentAngle = p.targetAngle;
        applyCardTransforms();
      }
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const horizontalIntent =
      Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
    if (!horizontalIntent) return;

    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 12) return;

    const now = performance.now();
    const p = physicsRef.current;
    if (now < p.wheelLockUntil) return;
    p.wheelLockUntil = now + WHEEL_COOLDOWN_MS;

    stepBy(delta > 0 ? 1 : -1);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepBy(1);
    }
  };

  const handleMouseEnter = () => {
    const p = physicsRef.current;
    p.hovered = true;
    // Gently center the closest card while hovering so reading/clicking is steady.
    const snapped = Math.round(p.targetAngle / stepDeg) * stepDeg;
    p.targetAngle = snapped;
  };

  const handleMouseLeave = () => {
    physicsRef.current.hovered = false;
  };

  const handleFocusCapture = () => {
    const p = physicsRef.current;
    p.focused = true;
    p.targetAngle = Math.round(p.targetAngle / stepDeg) * stepDeg;
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      physicsRef.current.focused = false;
    }
  };

  const activeProject = projects[activeIndex];

  return (
    <div
      className="reveal-up relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects 3D carousel"
      onKeyDown={handleKeyDown}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
    >
      {/* 3D Cylindrical Stage */}
      <div
        ref={stageRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onWheel={handleWheel}
        style={{ perspective: '1350px', touchAction: 'pan-y' }}
        className="relative mx-auto h-[490px] w-full select-none sm:h-[520px]"
      >
        <div
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-full w-full"
        >
          {projects.map((project, index) => {
            const isCenter = index === activeIndex;
            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardSlotRefs.current[index] = el;
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className="absolute top-1/2 left-1/2 h-[456px] w-[280px] sm:h-[480px] sm:w-[336px] lg:w-[376px]"
              >
                <ProjectCard
                  project={project}
                  isCenter={isCenter}
                  onSelect={() => goToIndex(index)}
                  onInspect={handleInspect}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls & Indicator Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 sm:mt-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-ivory/[0.03] text-ivory/80 transition-colors hover:border-ivory/50 hover:bg-ivory/10 hover:text-ivory"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 bg-ivory/[0.03] text-ivory/80 transition-colors hover:border-ivory/50 hover:bg-ivory/10 hover:text-ivory"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <span className="ml-1 font-mono text-xs tracking-[0.16em] text-ivory-faint">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a project">
          {projects.map((project, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show ${project.title}`}
                onClick={() => goToIndex(index)}
                className={cn(
                  'h-2 rounded-full transition-all duration-300',
                  isSelected
                    ? 'w-8 bg-ivory'
                    : 'w-2 bg-ivory/25 hover:bg-ivory/50',
                )}
              />
            );
          })}
        </div>

        <p className="hidden font-mono text-[11px] text-ivory-faint lg:block" aria-live="polite">
          {activeProject?.title} &mdash; drag, click side cards, or use arrows
        </p>
      </div>

      <ProjectModal
        project={modalProject}
        onClose={handleCloseModal}
        returnFocusRef={modalTriggerRef}
      />
    </div>
  );
}
