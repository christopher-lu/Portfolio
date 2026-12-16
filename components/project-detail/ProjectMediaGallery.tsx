"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import type { KeyboardEvent, TouchEvent } from "react";
import type { ProjectScreenshot } from "@/types/project";

interface ProjectMediaGalleryProps {
  title: string;
  screenshots: ProjectScreenshot[];
}

/** Shared, accessible carousel and full-page screenshot viewer. */
export default function ProjectMediaGallery({
  title,
  screenshots,
}: ProjectMediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fitImage, setFitImage] = useState(false);
  const galleryId = useId();
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const returnFocusTo = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const fullscreenScrollRef = useRef<HTMLDivElement | null>(null);

  const count = screenshots.length;
  const index = Math.min(activeIndex, Math.max(count - 1, 0));
  const active = screenshots[index];
  const hasMultipleScreenshots = count > 1;

  useEffect(() => {
    if (!isFullscreen) return;

    const previousOverflow = document.body.style.overflow;
    const focusTarget = returnFocusTo.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      focusTarget?.focus();
    };
  }, [isFullscreen]);

  useEffect(() => {
    if (isFullscreen) {
      fullscreenScrollRef.current?.scrollTo({ top: 0, left: 0 });
    }
  }, [index, isFullscreen]);

  if (!active) return null;

  function previous() {
    setActiveIndex((current) => (current - 1 + count) % count);
  }

  function next() {
    setActiveIndex((current) => (current + 1) % count);
  }

  function openFullscreen() {
    returnFocusTo.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setFitImage(false);
    setIsFullscreen(true);
  }

  function closeFullscreen() {
    setIsFullscreen(false);
  }

  function handleGalleryKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (isFullscreen || !hasMultipleScreenshots) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  }

  function handleLightboxKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    event.stopPropagation();

    if (event.key === "Escape") {
      event.preventDefault();
      closeFullscreen();
      return;
    }
    if (event.key === "ArrowLeft" && hasMultipleScreenshots) {
      event.preventDefault();
      previous();
      return;
    }
    if (event.key === "ArrowRight" && hasMultipleScreenshots) {
      event.preventDefault();
      next();
      return;
    }
    if (event.key !== "Tab") return;

    // A dialog must keep keyboard focus inside while it is open.
    const focusable = lightboxRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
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

  const slideSummary = `Screenshot ${index + 1} of ${count}: ${active.alt}`;

  return (
    <section
      aria-label={`${title} screenshot gallery`}
      aria-roledescription="carousel"
      className="space-y-5"
      onKeyDown={handleGalleryKeyDown}
      tabIndex={hasMultipleScreenshots ? 0 : undefined}
    >
      <figure
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="touch-pan-y overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-6 sm:px-8 sm:py-10"
      >
        <div className="relative flex min-h-[220px] items-center justify-center sm:min-h-[360px]">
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
              className={
                active.previewFit === "cover-top"
                  ? "rounded-lg object-cover object-top"
                  : "rounded-lg object-contain"
              }
              priority={index === 0}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </div>
        </div>
        {active.caption && (
          <figcaption className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-[var(--muted-foreground)]">
            {active.caption}
          </figcaption>
        )}
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            aria-label={`View full screenshot: ${active.alt}`}
            onClick={openFullscreen}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--background)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Maximize2 aria-hidden="true" className="h-4 w-4" />
            View full screenshot
          </button>
        </div>
      </figure>

      {hasMultipleScreenshots && (
        <>
          <div className="flex items-center justify-between gap-4">
            <p
              className="text-sm font-medium text-[var(--muted-foreground)]"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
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
            className="flex w-full items-center gap-2 overflow-x-auto pb-1"
          >
            {screenshots.map((screenshot, screenshotIndex) => (
              <button
                key={screenshot.src}
                type="button"
                onClick={() => setActiveIndex(screenshotIndex)}
                aria-label={`Show screenshot ${screenshotIndex + 1}: ${screenshot.alt}`}
                aria-current={screenshotIndex === index ? "true" : undefined}
                className={`group flex min-h-11 min-w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-md px-2 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  screenshotIndex === index
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                <span className="max-w-40 truncate">
                  {screenshot.label ?? `Image ${screenshotIndex + 1}`}
                </span>
                <span
                  className={`h-1 w-full max-w-28 rounded-full transition-colors ${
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
            {slideSummary}
          </p>
        </>
      )}

      {isFullscreen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${galleryId}-fullscreen-title`}
            aria-describedby={`${galleryId}-fullscreen-help`}
            onKeyDown={handleLightboxKeyDown}
            className="fixed inset-0 z-[200] flex flex-col bg-black/95 p-3 text-white sm:p-5"
          >
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-3">
              <div className="min-w-0">
                <h2
                  id={`${galleryId}-fullscreen-title`}
                  className="truncate text-sm font-semibold sm:text-base"
                >
                  {title} · Screenshot {index + 1} of {count}
                </h2>
                <p
                  id={`${galleryId}-fullscreen-help`}
                  className="text-xs text-white/70"
                >
                  Esc closes · Arrow keys change screenshots · Scroll to explore
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={
                    fitImage
                      ? "View screenshot at full width"
                      : "Fit entire screenshot on screen"
                  }
                  onClick={() => setFitImage((fit) => !fit)}
                  className="min-h-11 rounded-lg border border-white/30 px-3 text-xs font-medium hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {fitImage ? "Full width" : "Fit image"}
                </button>
                {hasMultipleScreenshots && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous screenshot in fullscreen"
                      onClick={previous}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next screenshot in fullscreen"
                      onClick={next}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <ChevronRight aria-hidden="true" className="h-5 w-5" />
                    </button>
                  </>
                )}
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close fullscreen screenshot"
                  onClick={closeFullscreen}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div
              ref={fullscreenScrollRef}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`min-h-0 flex-1 overscroll-contain ${
                fitImage
                  ? "flex items-center justify-center overflow-hidden"
                  : "overflow-auto"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- Full-page captures require intrinsic dimensions and scrollable native-resolution viewing. */}
              <img
                key={active.src}
                src={active.src}
                alt={active.alt}
                className={
                  fitImage
                    ? "mx-auto block max-h-full max-w-full object-contain"
                    : "mx-auto block h-auto max-w-full rounded-md py-3"
                }
              />
            </div>
            <div className="shrink-0 border-t border-white/20 pt-3 text-center">
              <p className="text-sm leading-6 text-white/85">
                {active.caption ?? active.alt}
              </p>
              {hasMultipleScreenshots && (
                <p role="status" aria-live="polite" className="sr-only">
                  {slideSummary}
                </p>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
