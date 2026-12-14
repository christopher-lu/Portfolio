"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getTechnology } from "@/lib/technologies";
import type { Experience } from "@/types/experience";

interface ExperienceTimelineProps {
  experiences: Experience[];
}

const entryId = (id: string) => `experience-${id}`;

export default function ExperienceTimeline({
  experiences,
}: ExperienceTimelineProps) {
  const [activeId, setActiveId] = useState(experiences[0]?.id ?? "");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const items = experiences.flatMap(({ id }) => {
      const element = document.getElementById(entryId(id));
      return element ? [{ id, element }] : [];
    });

    if (items.length === 0) return;

    function updateActive() {
      const marker = window.innerHeight * 0.35;

      const containing = items.find(({ element }) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= marker && rect.bottom >= marker;
      });

      if (containing) {
        setActiveId(containing.id);
        return;
      }

      const nearest = [...items].sort(
        (a, b) =>
          Math.abs(a.element.getBoundingClientRect().top - marker) -
          Math.abs(b.element.getBoundingClientRect().top - marker),
      )[0];

      if (nearest) setActiveId(nearest.id);
    }

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: "-15% 0px -55% 0px",
      threshold: 0,
    });

    items.forEach(({ element }) => observer.observe(element));
    window.addEventListener("resize", updateActive);
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateActive);
    };
  }, [experiences]);

  if (experiences.length === 0) {
    return (
      <p className="text-[var(--muted-foreground)]">
        No experience entries are available.
      </p>
    );
  }

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-12">
      <div className="space-y-14 lg:space-y-20">
        {experiences.map((experience) => (
          <article
            key={experience.id}
            id={entryId(experience.id)}
            aria-labelledby={`${experience.id}-role`}
            className="relative scroll-mt-28 border-l border-b border-[var(--border)] pb-12 pl-7 last:border-b-0 lg:border-l-0 lg:pl-0"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-[var(--accent)] lg:hidden"
            />

            <p className="mb-3 text-sm tabular-nums text-[var(--muted-foreground)] lg:sr-only">
              {experience.startDate}–{experience.endDate}
            </p>

            <header className="space-y-3">
              <h2
                id={`${experience.id}-role`}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {experience.role}
              </h2>

              {experience.companyUrl ? (
                <Link
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${experience.company} website (opens in a new tab)`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm text-lg font-semibold text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {experience.company}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              ) : (
                <p className="text-lg font-semibold">{experience.company}</p>
              )}

              <p className="text-sm text-[var(--muted-foreground)]">
                {experience.employmentType && (
                  <>
                    {experience.employmentType}
                    <span aria-hidden="true"> · </span>
                  </>
                )}
                {experience.location}
              </p>
            </header>

            <p className="mt-6 max-w-3xl leading-8 text-[var(--muted-foreground)]">
              {experience.description}
            </p>

            {experience.achievements.length > 0 && (
              <section
                aria-label={`${experience.company} achievements`}
                className="mt-7"
              >
                <ul className="max-w-3xl space-y-4">
                  {experience.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-3 leading-7"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {experience.technologies.length > 0 && (
              <div className="mt-8 max-w-3xl">
                <h3 className="text-sm font-semibold">Technologies</h3>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {experience.technologies.map((name) => {
                    const technology = getTechnology(name);
                    const Icon = technology.icon;

                    return (
                      <li
                        key={name}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--tech-chip-border)] bg-[var(--tech-chip-bg)] px-3.5 py-1.5 text-sm font-medium text-[var(--muted-foreground)]"
                      >
                        {Icon && (
                          <Icon
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                          />
                        )}
                        <span>{technology.label}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>

      <nav aria-label="Experience timeline" className="hidden lg:block">
        <ol className="sticky top-28 border-l border-[var(--border)]">
          {experiences.map((experience) => {
            const active = activeId === experience.id;

            return (
              <li key={experience.id}>
                <a
                  href={`#${entryId(experience.id)}`}
                  onClick={() => setActiveId(experience.id)}
                  aria-current={active ? "location" : undefined}
                  className={`relative block min-h-11 rounded-r-md py-3 pl-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    active
                      ? "text-[var(--foreground)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-5 h-[9px] w-[9px] rounded-full border-2 ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--background)]"
                    }`}
                  />

                  <span className="block text-sm tabular-nums">
                    {experience.startDate}–{experience.endDate}
                  </span>

                  <span
                    className={`mt-1 block text-sm ${
                      active ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {experience.company}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
