import type { Metadata } from "next";
import { pageSeoMetadata } from "@/lib/seo-metadata";
import { notFound } from "next/navigation";

import { ArchitectureDiagram } from "@/components/architecture";
import EngineeringStory from "@/components/engineering-story/EngineeringStory";
import Container from "@/components/layouts/Container";
import BackLink from "@/components/navigation/BackLink";
import ProjectHeader from "@/components/project-detail/ProjectHeader";
import ProjectHistoryLink from "@/components/project-history/ProjectHistoryLink";
import ProjectDemoVideo from "@/components/project-detail/ProjectDemoVideo";
import ProjectOverview from "@/components/project-detail/ProjectOverview";
import { RelatedProjects } from "@/components/related-projects";

import { getProjectById, getProjectIds } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) {
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  }
  return pageSeoMetadata({
    path: `/projects/${encodeURIComponent(id)}`,
    title: `${project.title} — Case Study`,
    description: project.description,
  });
}

export function generateStaticParams() {
  return getProjectIds().map((id) => ({
    id,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;

  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <Container className="space-y-16 py-10 sm:space-y-20 sm:py-14 lg:space-y-24">
      <BackLink href="/projects">Back to Projects</BackLink>

      <ProjectHeader project={project} />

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

      <ProjectHistoryLink projectId={project.id} />

      <RelatedProjects currentProjectId={project.id} />
    </Container>
  );
}
