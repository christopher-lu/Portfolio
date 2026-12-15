import Link from "next/link";

import { formatProjectVersionDate } from "@/lib/project-version-dates";
import type { ProjectVersion } from "@/types/project-version";

interface ProjectHistoryTimelineProps {
  projectId: string;
  versions: readonly ProjectVersion[];
  activeVersionId?: string;
}

/** Reusable right-rail chronology: current case study, then older snapshots. */
export default function ProjectHistoryTimeline({
  projectId,
  versions,
  activeVersionId,
}: ProjectHistoryTimelineProps) {
  const base = `/projects/${encodeURIComponent(projectId)}`;

  return (
    <aside
      className="lg:sticky lg:top-28"
      aria-label="Project release timeline"
    >
      <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
        Project timeline
      </h2>
      <ol className="mt-6 border-l border-[var(--border)] pl-5">
        <li className="relative pb-9">
          <span
            aria-hidden="true"
            className="absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)]"
          />
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted-foreground)]">
            Current
          </p>
          <Link
            href={base}
            className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Latest case study
          </Link>
        </li>
        {versions.map((version, index) => (
          <li
            key={version.id}
            className={`relative ${index === versions.length - 1 ? "" : "pb-9"}`}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[26px] top-1.5 h-2.5 w-2.5 rounded-full ${
                version.id === activeVersionId
                  ? "bg-[var(--accent)]"
                  : "border border-[var(--border)] bg-[var(--background)]"
              }`}
            />
            <p className="text-xs text-[var(--muted-foreground)]">
              {version.releaseMonth
                ? formatProjectVersionDate(version.releaseMonth)
                : version.releaseDate
                  ? formatProjectVersionDate(version.releaseDate)
                  : "Release month not recorded"}
            </p>
            <Link
              href={`${base}/versions/${encodeURIComponent(version.id)}`}
              aria-current={version.id === activeVersionId ? "page" : undefined}
              className={`mt-1 inline-flex min-h-11 items-center text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                version.id === activeVersionId
                  ? "text-[var(--accent)]"
                  : "hover:text-[var(--accent)]"
              }`}
            >
              {version.label}
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}
