"use client";

import ProjectShowcaseCarousel from "@/components/projects/ProjectShowcaseCarousel";
import { projects } from "@/data/projects";

export default function ProjectGrid() {
  const sortedProjects = [...projects].sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );

  const featuredIndex = sortedProjects.findIndex((project) => project.featured);

  if (sortedProjects.length === 0) {
    return (
      <p className="text-[var(--muted-foreground)]">
        No projects are available to display.
      </p>
    );
  }

  return (
    <ProjectShowcaseCarousel
      projects={sortedProjects}
      initialIndex={Math.max(0, featuredIndex)}
    />
  );
}
