import ProjectMilestones from "@/components/project-detail/ProjectMilestones";
import HighlightsList from "@/components/ui/HighlightsList";
import TechStack from "@/components/ui/TechStack";

import type { Project } from "@/types/project";

interface ProjectOverviewProps {
  project: Project;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <div className="space-y-16 lg:space-y-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <section aria-labelledby="project-overview-heading">
          <h2
            id="project-overview-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Overview
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-[var(--muted-foreground)]">
            {project.description}
          </p>
        </section>

        {project.impact && (
          <aside className="border-l border-[var(--border)] pl-6">
            <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
              Project focus
            </h2>

            <p className="mt-4 leading-8 text-[var(--muted-foreground)]">
              {project.impact}
            </p>
          </aside>
        )}
      </div>

      {project.milestones && project.milestones.length > 0 && (
        <ProjectMilestones milestones={project.milestones} />
      )}

      {project.highlights.length > 0 && (
        <section aria-labelledby="project-highlights-heading">
          <h2
            id="project-highlights-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            What I built
          </h2>

          <div className="mt-6 max-w-3xl leading-8">
            <HighlightsList items={project.highlights} />
          </div>
        </section>
      )}

      {project.technologies.length > 0 && (
        <section aria-labelledby="project-technologies-heading">
          <h2
            id="project-technologies-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Technologies
          </h2>

          <TechStack
            technologies={project.technologies}
            appearance="capsule"
            className="mt-6"
          />
        </section>
      )}
    </div>
  );
}
