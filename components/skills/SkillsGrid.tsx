"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { ChevronDown } from "lucide-react";

import SkillCategory from "./SkillCategory";

import {
  getOrderedTechnologyCategories,
  technologyCategoryMetadata,
} from "@/lib/technologies";
import type { Technology } from "@/types/technology";

type Category = Technology["category"];

const categoryId = (category: Category) => `skills-${category}`;

export default function SkillsGrid() {
  const categories = useMemo(() => getOrderedTechnologyCategories(), []);

  const [activeCategory, setActiveCategory] = useState<Category>(
    categories[0] ?? "frontend",
  );

  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (categories.length === 0) return;

    let frame = 0;

    function updateActive() {
      const marker = Math.min(window.innerHeight * 0.38, 320);
      let current: Category = categories[0];

      for (const category of categories) {
        const element = document.getElementById(categoryId(category));

        if (element && element.getBoundingClientRect().top <= marker) {
          current = category;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        current = categories[categories.length - 1];
      }

      setActiveCategory(current);
    }

    function scheduleUpdate() {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActive();
      });
    }

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [categories]);

  function selectCategory(category: Category) {
    const target = document.getElementById(categoryId(category));

    if (!target) return;

    setActiveCategory(category);
    target.focus({ preventScroll: true });

    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  if (categories.length === 0) {
    return (
      <p className="text-[var(--muted-foreground)]">
        No technologies are available to display.
      </p>
    );
  }

  return (
    <div className="lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Skill categories" className="hidden lg:block">
        <ol className="sticky top-28 border-l border-[var(--border)]">
          {categories.map((category) => {
            const active = category === activeCategory;

            return (
              <li key={category}>
                <a
                  href={`#${categoryId(category)}`}
                  aria-current={active ? "location" : undefined}
                  onClick={() => setActiveCategory(category)}
                  className={`relative flex min-h-11 items-center rounded-r-md py-2 pl-5 text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    active
                      ? "font-semibold text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[2px] top-3 bottom-3 w-[3px] rounded-full ${
                      active ? "bg-[var(--accent)]" : "bg-transparent"
                    }`}
                  />
                  {technologyCategoryMetadata[category].title}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="min-w-0">
        <details
          ref={menuRef}
          className="group mb-10 rounded-2xl border border-[var(--border)] bg-[var(--card)] lg:hidden"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 flex-col gap-1">
              <span className="text-xs text-[var(--muted-foreground)]">
                Browse skills
              </span>
              <span className="text-sm font-semibold">
                {technologyCategoryMetadata[activeCategory].title}
              </span>
            </span>

            <ChevronDown
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[var(--muted-foreground)] transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>

          <nav
            aria-label="Jump to a skill category"
            className="border-t border-[var(--border)] p-2"
          >
            <ul className="grid grid-cols-2 gap-1">
              {categories.map((category) => {
                const active = category === activeCategory;

                return (
                  <li key={category}>
                    <a
                      href={`#${categoryId(category)}`}
                      aria-current={active ? "location" : undefined}
                      onClick={() => selectCategory(category)}
                      className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        active
                          ? "bg-[var(--tech-chip-bg)] font-semibold text-[var(--foreground)]"
                          : "text-[var(--muted-foreground)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {technologyCategoryMetadata[category].title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </details>

        <div className="space-y-12 lg:space-y-16">
          {categories.map((category) => (
            <SkillCategory key={category} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
