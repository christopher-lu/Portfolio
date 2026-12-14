"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, TouchEvent } from "react";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import type { Project } from "@/types/project";

interface ProjectShowcaseCarouselProps {
  projects: Project[];
  initialIndex?: number;
}

type SlidePosition = "active" | "previous" | "next" | "hidden";

function getSlidePosition(
  index: number,
  activeIndex: number,
  count: number,
): SlidePosition {
  const distance = (index - activeIndex + count) % count;

  if (distance === 0) return "active";
  if (distance === 1) return "next";
  if (distance === count - 1) return "previous";

  return "hidden";
}

function ProjectArtwork({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  const cover = project.media?.cover ?? project.image;

  return (
    <span className="relative block h-full w-full bg-[var(--surface)]">
      {cover ? (
        <Image
          src={cover}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, 72vw"
          className="object-contain"
        />
      ) : (
        <span className="flex h-full items-center justify-center px-6 text-center text-lg font-semibold">
          {project.title}
        </span>
      )}
    </span>
  );
}

export default function ProjectShowcaseCarousel({
  projects,
  initialIndex = 0,
}: ProjectShowcaseCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const prefersReducedMotion = useReducedMotion();

  const touchOrigin = useRef<{ x: number; y: number } | null>(null);
  const suppressSwipeClick = useRef(false);

  if (projects.length === 0) return null;

  const index = Math.min(Math.max(activeIndex, 0), projects.length - 1);

  const activeProject = projects[index];
  const hasMultiple = projects.length > 1;

  const previousIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;

  const previousProject = projects[previousIndex];
  const nextProject = projects[nextIndex];

  const demo = activeProject.resources?.find(
    (resource) => resource.public && resource.type === "demo",
  );

  function move(direction: -1 | 1) {
    setActiveIndex(
      (current) => (current + direction + projects.length) % projects.length,
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!hasMultiple) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    suppressSwipeClick.current = false;

    const touch = event.touches[0];

    touchOrigin.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const origin = touchOrigin.current;
    touchOrigin.current = null;

    if (!origin || !hasMultiple) return;

    const touch = event.changedTouches[0];

    if (!touch) return;

    const deltaX = touch.clientX - origin.x;
    const deltaY = touch.clientY - origin.y;

    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) {
      return;
    }

    suppressSwipeClick.current = true;
    move(deltaX < 0 ? 1 : -1);
  }

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!suppressSwipeClick.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressSwipeClick.current = false;
  }

  return (
    <section
      aria-label="Project showcase"
      aria-roledescription="carousel"
      aria-describedby="project-carousel-instructions"
      role="region"
      tabIndex={hasMultiple ? 0 : undefined}
      onKeyDown={handleKeyDown}
      className="space-y-8 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      <p id="project-carousel-instructions" className="sr-only">
        Browse projects using the previous and next buttons, or the left and
        right arrow keys. On touch devices, swipe horizontally. The carousel
        does not advance automatically.
      </p>

      <div
        className="relative h-[240px] touch-pan-y overflow-hidden sm:h-[330px] md:h-[340px] lg:h-[440px]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClickCapture={handleClickCapture}
      >
        {projects.map((project, projectIndex) => {
          const position = getSlidePosition(
            projectIndex,
            index,
            projects.length,
          );

          const isActive = position === "active";
          const isHidden = position === "hidden";

          const offset =
            position === "previous"
              ? "-116%"
              : position === "next"
                ? "16%"
                : "-50%";

          const slideClassName =
            "block h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

          return (
            <motion.div
              key={project.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${projectIndex + 1} of ${projects.length}: ${project.title}`}
              aria-hidden={isHidden}
              inert={isHidden}
              initial={false}
              animate={{
                x: offset,
                scale: isActive ? 1 : 0.83,
                opacity: isHidden ? 0 : isActive ? 1 : 0.68,
              }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.42,
                ease: "easeInOut",
              }}
              style={{
                zIndex: isActive ? 2 : 1,
                pointerEvents: isHidden ? "none" : "auto",
              }}
              className={`absolute inset-y-0 left-1/2 w-full md:w-[72%] ${
                isActive ? "block" : "hidden md:block"
              }`}
            >
              {isActive ? (
                <Link
                  href={`/projects/${project.id}`}
                  aria-label={`View case study for ${project.title}`}
                  className={slideClassName}
                >
                  <ProjectArtwork
                    project={project}
                    priority={projectIndex === initialIndex}
                  />
                </Link>
              ) : (
                <button
                  type="button"
                  tabIndex={isHidden ? -1 : 0}
                  onClick={() => setActiveIndex(projectIndex)}
                  aria-label={`Select ${project.title}`}
                  className={slideClassName}
                >
                  <ProjectArtwork project={project} priority={false} />
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      <motion.div
        key={activeProject.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
        className="mx-auto max-w-3xl space-y-4 text-center"
      >
        <p className="text-sm font-medium text-[var(--muted-foreground)]">
          {activeProject.category} · {activeProject.status}
        </p>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {activeProject.title}
        </h2>

        <p className="text-lg text-[var(--accent)]">{activeProject.tagline}</p>

        <p className="mx-auto max-w-2xl leading-7 text-[var(--muted-foreground)]">
          {activeProject.impact ?? activeProject.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-3">
          <Link
            href={`/projects/${activeProject.id}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            View Case Study
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

          {demo && (
            <Link
              href={demo.href}
              className="inline-flex min-h-11 items-center rounded-sm font-medium text-[var(--foreground)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {demo.label}
            </Link>
          )}
        </div>
      </motion.div>

      {hasMultiple && (
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={`Previous project: ${previousProject.title}`}
            className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-lg px-2 text-sm font-medium hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            <span className="hidden sm:inline">{previousProject.title}</span>
          </button>

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="shrink-0 text-sm tabular-nums text-[var(--muted-foreground)]"
          >
            {index + 1} / {projects.length}
            <span className="sr-only">: {activeProject.title}</span>
          </p>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label={`Next project: ${nextProject.title}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-end gap-2 rounded-lg px-2 text-sm font-medium hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <span className="hidden sm:inline">{nextProject.title}</span>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
