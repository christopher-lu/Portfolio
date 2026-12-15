import { ArchitectureDiagram } from "@/components/architecture";
import EngineeringStory from "@/components/engineering-story/EngineeringStory";
import ProjectDemoVideo from "@/components/project-detail/ProjectDemoVideo";
import ProjectMediaGallery from "@/components/project-detail/ProjectMediaGallery";
import ProjectMilestones from "@/components/project-detail/ProjectMilestones";
import ProjectOverview from "@/components/project-detail/ProjectOverview";
import ProjectHistoryActions from "@/components/project-history/ProjectHistoryActions";
import { formatProjectVersionDate } from "@/lib/project-version-dates";
import TechStack from "@/components/ui/TechStack";

import type { ProjectVersion } from "@/types/project-version";

interface ProjectHistoryDetailProps {
  projectTitle: string;
  version: ProjectVersion;
}

/** Snapshot content only: do not inherit changing current-project copy. */
export default function ProjectHistoryDetail({
  projectTitle,
  version,
}: ProjectHistoryDetailProps) {
  // Full historical project snapshots reuse the same case-study sections.
  // Unlike a live project, all content is provided by the archived record.
  if (version.snapshot) {
    const project = version.snapshot;
    const screenshots = project.media?.screenshots ?? [];
    const resources = project.resources?.map((resource) =>
      resource.type === "demo" &&
      resource.public &&
      resource.href.endsWith("#project-demo")
        ? { ...resource, href: "#project-demo" }
        : resource,
    );

    return (
      <article className="space-y-16 sm:space-y-20">
        {screenshots.length > 0 && (
          <section aria-label={`${version.label} images`} className="space-y-3">
            <ProjectMediaGallery
              title={version.label}
              screenshots={screenshots}
            />
            {project.media?.showcaseDisclosure && (
              <p className="text-center text-sm leading-6 text-[var(--muted-foreground)]">
                {project.media.showcaseDisclosure}
              </p>
            )}
          </section>
        )}

        <header className="space-y-4">
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            {projectTitle} · Previous version
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {version.label}
          </h1>
          <p className="text-lg text-[var(--accent)]">{project.tagline}</p>
          <p className="text-sm text-[var(--muted-foreground)]">
            <span className="font-medium">Release: </span>
            {version.releaseMonth ? (
              <time dateTime={version.releaseMonth}>
                {formatProjectVersionDate(version.releaseMonth)}
              </time>
            ) : version.releaseDate ? (
              <time dateTime={version.releaseDate}>
                {formatProjectVersionDate(version.releaseDate)}
              </time>
            ) : (
              "Release month not recorded"
            )}
          </p>
          <ProjectHistoryActions
            resources={resources}
            resourceNotice={project.resourceNotice}
          />
        </header>

        <ProjectOverview project={project} />

        <ProjectDemoVideo
          src={project.media?.demoVideo}
          poster={project.media?.poster}
          heading={project.media?.demoVideoHeading}
          description={project.media?.demoVideoDescription}
          layout={project.media?.demoVideoLayout}
        />

        {project.architecture && (
          <ArchitectureDiagram diagram={project.architecture} />
        )}
        {project.engineeringStory && (
          <EngineeringStory story={project.engineeringStory} />
        )}
      </article>
    );
  }

  const screenshots = version.media?.screenshots ?? [];

  return (
    <article className="space-y-20">
      <header className="space-y-4">
        <p className="text-sm font-medium text-[var(--muted-foreground)]">
          {projectTitle} · Historical version
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {version.label}
        </h1>
        <p className="text-sm text-[var(--muted-foreground)]">
          <span className="font-medium">Release: </span>
          {version.releaseMonth ? (
            <time dateTime={version.releaseMonth}>
              {formatProjectVersionDate(version.releaseMonth)}
            </time>
          ) : version.releaseDate ? (
            <time dateTime={version.releaseDate}>
              {formatProjectVersionDate(version.releaseDate)}
            </time>
          ) : (
            "Release month not recorded"
          )}
        </p>
        <p className="max-w-3xl text-lg leading-8">{version.summary}</p>
      </header>

      {screenshots.length > 0 && (
        <section aria-label={`${version.label} images`} className="space-y-4">
          <ProjectMediaGallery
            title={version.label}
            screenshots={[...screenshots]}
          />
          {version.media?.showcaseDisclosure && (
            <p className="text-center text-sm leading-6 text-[var(--muted-foreground)]">
              {version.media.showcaseDisclosure}
            </p>
          )}
        </section>
      )}

      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-semibold tracking-tight">At this stage</h2>
        <p className="leading-8 text-[var(--muted-foreground)]">
          {version.description}
        </p>
      </section>

      {version.milestones && version.milestones.length > 0 && (
        <ProjectMilestones milestones={[...version.milestones]} />
      )}

      {version.highlights.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold tracking-tight">
            What this version included
          </h2>
          <ul className="max-w-3xl list-disc space-y-3 pl-6 leading-7 marker:text-[var(--accent)]">
            {version.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}

      {version.technologies && version.technologies.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">
            Technologies
          </h2>
          <TechStack technologies={[...version.technologies]} />
        </section>
      )}

      <ProjectDemoVideo
        src={version.media?.demoVideo}
        poster={version.media?.poster}
        heading={`${version.label} walkthrough`}
        description={version.media?.demoVideoDescription}
        layout={version.media?.demoVideoLayout}
      />

      {version.architecture && (
        <ArchitectureDiagram diagram={version.architecture} />
      )}

      {version.engineeringStory && (
        <EngineeringStory story={version.engineeringStory} />
      )}
    </article>
  );
}
