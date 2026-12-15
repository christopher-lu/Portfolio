import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Container from "@/components/layouts/Container";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import FeaturedProjectCard from "@/components/projects/FeaturedProjectCard";

import { projects } from "@/data/projects";

const MAX_FEATURED_PROJECTS = 1;

export default function FeaturedWork() {
  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort(
      (a, b) =>
        (a.featuredPriority ?? Number.MAX_SAFE_INTEGER) -
        (b.featuredPriority ?? Number.MAX_SAFE_INTEGER),
    )
    .slice(0, MAX_FEATURED_PROJECTS);

  if (featuredProjects.length === 0) return null;

  return (
    <section
      className="pb-24 pt-8 sm:pb-28 sm:pt-12"
      aria-labelledby="featured-work-heading"
    >
      <Container>
        <RevealOnScroll>
          <header className="mb-9 max-w-2xl sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Featured Work
            </p>
            <h2
              id="featured-work-heading"
              className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Selected Projects
            </h2>
            <p className="mt-4 leading-7 text-[var(--muted-foreground)]">
              A closer look at the products, systems, and engineering decisions
              behind my work.
            </p>
          </header>
        </RevealOnScroll>

        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <RevealOnScroll key={project.id}>
              <FeaturedProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mt-8 flex justify-end">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Explore all projects
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
