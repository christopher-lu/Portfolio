import ProjectMediaGallery from "@/components/project-detail/ProjectMediaGallery";
import ProjectImage from "@/components/projects/ProjectImage";
import ProjectLinks from "@/components/projects/project-card/ProjectLinks";
import StatusBadge from "@/components/ui/StatusBadge";

import { projectStatusConfig } from "@/lib/status";

import type { Project } from "@/types/project";

interface ProjectHeaderProps {
  project: Project;
}

export default function ProjectHeader({ project }: ProjectHeaderProps) {
  const screenshots = project.media?.screenshots ?? [];

  return (
    <header className="space-y-10">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            {project.category}
          </p>

          <StatusBadge status={project.status} config={projectStatusConfig} />
        </div>

        <div className="max-w-4xl space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="text-lg leading-8 text-[var(--accent)] sm:text-xl">
            {project.tagline}
          </p>
        </div>

        <ProjectLinks
          resources={project.resources}
          resourceNotice={project.resourceNotice}
          appearance="editorial"
        />
      </div>

      <div className="space-y-4">
        {screenshots.length > 0 ? (
          <ProjectMediaGallery
            title={project.title}
            screenshots={screenshots}
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
            <ProjectImage
              image={project.media?.cover ?? project.image}
              video={project.media?.video ?? project.video}
              title={project.title}
              variant="featured"
              placeholderTitle={project.media?.placeholderTitle}
              placeholderDescription={project.media?.placeholderDescription}
            />
          </div>
        )}

        {project.media?.showcaseDisclosure && (
          <p className="mx-auto max-w-3xl text-center text-sm leading-6 text-[var(--muted-foreground)]">
            {project.media.showcaseDisclosure}
          </p>
        )}
      </div>
    </header>
  );
}
