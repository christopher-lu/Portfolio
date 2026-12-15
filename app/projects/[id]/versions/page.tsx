import { pageSeoMetadata } from "@/lib/seo-metadata";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/layouts/Container";
import ProjectHistoryIndex from "@/components/project-history/ProjectHistoryIndex";
import ProjectHistoryTimeline from "@/components/project-history/ProjectHistoryTimeline";
import { getProjectById } from "@/lib/projects";
import {
  getProjectIdsWithHistory,
  getProjectVersions,
} from "@/lib/project-versions";

interface HistoryIndexPageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectIdsWithHistory().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: HistoryIndexPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  const versions = getProjectVersions(id);
  if (!project || versions.length === 0) {
    return {
      title: "Project history not found",
      robots: { index: false, follow: false },
    };
  }
  return pageSeoMetadata({
    path: `/projects/${encodeURIComponent(id)}/versions`,
    title: `${project.title} — Development History`,
    description: `Explore the documented development history, earlier versions and engineering decisions behind ${project.title}.`,
  });
}

export default async function HistoryIndexPage({
  params,
}: HistoryIndexPageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  const versions = getProjectVersions(id);
  if (!project || versions.length === 0) notFound();

  return (
    <Container className="space-y-12 py-20">
      <Link
        href={`/projects/${encodeURIComponent(id)}`}
        className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      >
        Back to current project
      </Link>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <ProjectHistoryIndex
          projectId={id}
          projectTitle={project.title}
          versions={versions}
        />
        <ProjectHistoryTimeline projectId={id} versions={versions} />
      </div>
    </Container>
  );
}
