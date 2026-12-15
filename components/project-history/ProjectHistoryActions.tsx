import Link from "next/link";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

import type { ProjectResource } from "@/types/project";

interface ProjectHistoryActionsProps {
  resources?: readonly ProjectResource[];
  resourceNotice?: string;
}

/** Historical resource content, presented using today's visual language. */
export default function ProjectHistoryActions({
  resources = [],
  resourceNotice,
}: ProjectHistoryActionsProps) {
  const demo = resources.find(
    (resource) => resource.type === "demo" && resource.public,
  );
  const others = resources.filter((resource) => resource !== demo);

  if (!demo && others.length === 0 && !resourceNotice) return null;

  return (
    <nav aria-label="Historical project resources" className="space-y-4 pt-2">
      {demo && (
        <Link
          href={demo.href}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          Watch archived demo
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      )}
      {others.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[var(--muted-foreground)]">
          {others.map((resource) =>
            resource.public ? (
              <a
                key={`${resource.type}-${resource.label}`}
                href={resource.href}
                target={
                  /^https?:\/\//.test(resource.href) ? "_blank" : undefined
                }
                rel={
                  /^https?:\/\//.test(resource.href)
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex min-h-11 items-center text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {resource.label}
              </a>
            ) : (
              <span
                key={`${resource.type}-${resource.label}`}
                className="inline-flex min-h-11 items-center gap-1.5"
                title="Private source repository"
              >
                <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />
                {resource.label} · Private
              </span>
            ),
          )}
        </div>
      )}
      {resourceNotice && (
        <p className="max-w-3xl text-sm leading-6 text-[var(--muted-foreground)]">
          {resourceNotice}
        </p>
      )}
    </nav>
  );
}
