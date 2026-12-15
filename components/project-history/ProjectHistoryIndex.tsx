import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { ProjectVersion } from "@/types/project-version";
import { formatProjectVersionDate } from "@/lib/project-version-dates";

interface ProjectHistoryIndexProps {
  projectId: string;
  projectTitle: string;
  versions: readonly ProjectVersion[];
}

/** Editorial list rather than a second carousel competing with the current demo. */
export default function ProjectHistoryIndex({
  projectId,
  projectTitle,
  versions,
}: ProjectHistoryIndexProps) {
  return (
    <section className="space-y-10" aria-labelledby="history-heading">
      <header className="space-y-4">
        <h1 id="history-heading" className="text-4xl font-bold tracking-tight">
          {projectTitle} — Development history
        </h1>
        <p className="max-w-3xl leading-7 text-[var(--muted-foreground)]">
          Earlier versions, preserved as they were demonstrated at the time. The
          latest version remains on the main project page.
        </p>
      </header>

      <ol className="border-t border-[var(--border)]">
        {versions.map((version) => (
          <li key={version.id} className="border-b border-[var(--border)] py-8">
            <article className="grid gap-3 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
              <div className="text-sm text-[var(--muted-foreground)]">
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
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold tracking-tight">
                  <Link
                    className="inline-flex items-center gap-2 hover:text-[var(--accent)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                    href={`/projects/${encodeURIComponent(projectId)}/versions/${encodeURIComponent(version.id)}`}
                  >
                    {version.label}
                    <ArrowRight aria-hidden="true" className="h-5 w-5" />
                  </Link>
                </h2>
                <p className="max-w-3xl leading-7 text-[var(--muted-foreground)]">
                  {version.summary}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
