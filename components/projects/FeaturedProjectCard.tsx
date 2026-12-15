import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import ProjectImage from "@/components/projects/ProjectImage";
import StatusBadge from "@/components/ui/StatusBadge";
import { projectStatusConfig } from "@/lib/status";
import type { Project } from "@/types/project";

interface FeaturedProjectCardProps {
  project: Project;
}

export default function FeaturedProjectCard({
  project,
}: FeaturedProjectCardProps) {
  const bannerCover =
    project.media?.coverLayout === "banner" ? project.media.cover : undefined;

  return (
    <article className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition-colors hover:border-[var(--accent)] motion-reduce:transition-none">
      <Link
        href={`/projects/${project.id}`}
        aria-label={`Explore ${project.title} case study`}
        className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--accent)]"
      >
        <div className="grid lg:grid-cols-[1.12fr_1fr]">
          <div className="flex items-center justify-center bg-[color-mix(in_srgb,var(--card)_94%,var(--foreground)_6%)] p-4 sm:p-6">
            {bannerCover ? (
              <Image
                src={bannerCover}
                alt={`${project.title} project showcase`}
                width={1672}
                height={941}
                priority
                sizes="(max-width: 1023px) 100vw, 52vw"
                className="block h-auto w-full rounded-md object-contain"
              />
            ) : (
              <ProjectImage
                image={project.media?.cover ?? project.image}
                video={project.media?.video ?? project.video}
                title={project.title}
                variant="featured"
                placeholderTitle={project.media?.placeholderTitle}
                placeholderDescription={project.media?.placeholderDescription}
              />
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Featured case study
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {project.title}
              </h3>
              <StatusBadge
                status={project.status}
                config={projectStatusConfig}
              />
            </div>

            {project.tagline && (
              <p className="mt-3 font-medium text-[var(--accent)]">
                {project.tagline}
              </p>
            )}

            <p className="mt-5 leading-7 text-[var(--muted-foreground)]">
              {project.impact ?? project.description}
            </p>

            <span className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-semibold text-[var(--accent)] underline-offset-4 group-hover:underline">
              Explore case study
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
