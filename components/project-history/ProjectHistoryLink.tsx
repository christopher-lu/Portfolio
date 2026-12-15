import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getProjectVersions } from "@/lib/project-versions";

interface ProjectHistoryLinkProps {
  projectId: string;
}

/** Optional affordance. Nothing is rendered before real snapshots exist. */
export default function ProjectHistoryLink({
  projectId,
}: ProjectHistoryLinkProps) {
  if (getProjectVersions(projectId).length === 0) return null;

  return (
    <Link
      href={`/projects/${encodeURIComponent(projectId)}/versions`}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
    >
      Explore project evolution
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}
