"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { KeyboardEvent, TouchEvent } from "react";
import type { ProjectScreenshot } from "@/types/project";

interface ProjectMediaGalleryProps {
  title: string;
  screenshots: ProjectScreenshot[];
}

export default function ProjectMediaGallery({
  title,
  screenshots,
}: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  if (screenshots.length === 0) return null;

  const index = Math.min(activeIndex, screenshots.length - 1);
  const active = screenshots[index];
  const hasMultipleScreenshots = screenshots.length > 1;

  function previous() {
    setActiveIndex(
      (current) => (current - 1 + screenshots.length) % screenshots.length,
    );
  }

  function next() {
    setActiveIndex((current) => (current + 1) % screenshots.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!hasMultipleScreenshots) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    if (!hasMultipleScreenshots) return;
    const touch = event.touches[0];
    if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    if (dx < 0) next();
    else previous();
  }

  return (
    <section
      aria-label={`${title} screenshot gallery`}
      aria-roledescription="carousel"
      className="space-y-5"
      onKeyDown={handleKeyDown}
      tabIndex={hasMultipleScreenshots ? 0 : undefined}
    >
      <figure
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="touch-pan-y overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-6 sm:px-8 sm:py-10"
      >
        <div className="flex min-h-[220px] items-center justify-center sm:min-h-[360px]">
          <div
            className={
              active.platform === "mobile"
                ? "relative h-[420px] w-[200px] sm:h-[540px] sm:w-[258px]"
                : "relative aspect-video w-full max-w-[1024px]"
            }
          >
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes={
                active.platform === "mobile"
                  ? "(max-width: 640px) 200px, 258px"
                  : "(max-width: 768px) 92vw, (max-width: 1280px) 85vw, 1024px"
              }
              className="rounded-lg object-contain"
              priority={index === 0}
            />
          </div>
        </div>
        {active.caption && (
          <figcaption className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-[var(--muted-foreground)]">
            {active.caption}
          </figcaption>
        )}
      </figure>

      {hasMultipleScreenshots && (
        <>
          <div className="flex items-center justify-between gap-4">
            <p
              className="text-sm font-medium text-[var(--muted-foreground)]"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(screenshots.length).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous screenshot"
                onClick={previous}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next screenshot"
                onClick={next}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div
            aria-label="Choose a screenshot"
            className="mx-auto flex w-full max-w-md items-center justify-center gap-1"
          >
            {screenshots.map((screenshot, screenshotIndex) => (
              <button
                key={screenshot.src}
                type="button"
                onClick={() => setActiveIndex(screenshotIndex)}
                aria-label={`Show screenshot ${screenshotIndex + 1}: ${screenshot.alt}`}
                aria-current={screenshotIndex === index ? "true" : undefined}
                className="group inline-flex h-11 min-w-0 flex-1 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span
                  className={`h-1 w-full max-w-12 rounded-full transition-colors ${
                    screenshotIndex === index
                      ? "bg-[var(--accent)]"
                      : "bg-[var(--border)] group-hover:bg-[var(--muted-foreground)]"
                  }`}
                />
              </button>
            ))}
          </div>
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
          >
            Screenshot {index + 1} of {screenshots.length}: {active.alt}
          </p>
        </>
      )}
    </section>
  );
}
