import { pageSeoMetadata } from "@/lib/seo-metadata";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/layouts/Container";
import ProjectHistoryDetail from "@/components/project-history/ProjectHistoryDetail";
import ProjectHistoryTimeline from "@/components/project-history/ProjectHistoryTimeline";
import { getProjectById } from "@/lib/projects";
import {
  getProjectVersion,
  getProjectVersionParams,
  getProjectVersions,
} from "@/lib/project-versions";

interface VersionDetailPageProps {
  params: Promise<{ id: string; version: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjectVersionParams();
}

export async function generateMetadata({
  params,
}: VersionDetailPageProps): Promise<Metadata> {
  const { id, version } = await params;
  const project = getProjectById(id);
  const snapshot = getProjectVersion(id, version);
  if (!project || !snapshot) {
    return {
      title: "Project version not found",
      robots: { index: false, follow: false },
    };
  }
  return pageSeoMetadata({
    path: `/projects/${encodeURIComponent(id)}/versions/${encodeURIComponent(version)}`,
    title: `${snapshot.label} — ${project.title} Development History`,
    description: snapshot.summary,
  });
}

export default async function VersionDetailPage({
  params,
}: VersionDetailPageProps) {
  const { id, version: versionId } = await params;
  const project = getProjectById(id);
  const version = getProjectVersion(id, versionId);
  if (!project || !version) notFound();

  return (
    <Container className="space-y-12 py-20">
      <nav
        aria-label="Project history navigation"
        className="flex flex-wrap gap-6 text-sm font-medium text-[var(--accent)]"
      >
        <Link
          href={`/projects/${encodeURIComponent(id)}/versions`}
          className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          All previous versions
        </Link>
        <Link
          href={`/projects/${encodeURIComponent(id)}`}
          className="inline-flex min-h-11 items-center hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          Current project
        </Link>
      </nav>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
        <ProjectHistoryDetail projectTitle={project.title} version={version} />
        <ProjectHistoryTimeline
          projectId={id}
          versions={getProjectVersions(id)}
          activeVersionId={version.id}
        />
      </div>
    </Container>
  );
}
