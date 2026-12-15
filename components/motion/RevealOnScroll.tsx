"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
}

/** Content is visible by default; animation is an optional, progressive enhancement. */
export default function RevealOnScroll({
  children,
  className,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Never hide material already in the viewport, including restored scroll positions.
    if (element.getBoundingClientRect().top <= window.innerHeight - 24) {
      return;
    }

    element.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.reveal = "visible";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.08 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      element.dataset.reveal = "visible";
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("scroll-reveal", className)}
      onFocusCapture={() => {
        if (ref.current) ref.current.dataset.reveal = "visible";
      }}
    >
      {children}
    </div>
  );
}
