import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { LockClosedIcon } from "@heroicons/react/24/solid";

import Button from "@/components/ui/Button";

import type { ProjectResource } from "@/types/project";

interface ProjectLinksProps {
  resources?: ProjectResource[];
  resourceNotice?: string;
  className?: string;
  appearance?: "buttons" | "editorial";
}

export default function ProjectLinks({
  resources = [],
  resourceNotice,
  className,
  appearance = "buttons",
}: ProjectLinksProps) {
  if (resources.length === 0) return null;

  const publicResources = resources.filter((resource) => resource.public);
  const privateResources = resources.filter((resource) => !resource.public);

  if (appearance === "editorial") {
    return (
      <nav
        aria-label="Project resources"
        className={clsx("space-y-3", className)}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {publicResources.map((resource) => {
            const external = /^https?:\/\//.test(resource.href);
            const isDemo = resource.type === "demo";
            const Icon = isDemo
              ? ArrowRight
              : external
                ? ArrowUpRight
                : ArrowRight;

            return (
              <Link
                key={`${resource.type}-${resource.label}`}
                href={resource.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={clsx(
                  "inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]",
                  isDemo
                    ? "bg-[var(--accent)] px-5 text-[var(--accent-foreground)] hover:opacity-90"
                    : "text-[var(--accent)] hover:underline hover:underline-offset-4",
                )}
              >
                {resource.label}
                <Icon aria-hidden="true" className="h-4 w-4" />
              </Link>
            );
          })}
        </div>

        {privateResources.length > 0 && (
          <div className="flex items-start gap-2 text-sm leading-6 text-[var(--muted-foreground)]">
            <LockKeyhole aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
            <p>
              {resourceNotice ??
                "Private resources are not publicly available."}{" "}
              <span className="font-medium">
                {privateResources.map((resource) => resource.label).join(" · ")}
              </span>
            </p>
          </div>
        )}
      </nav>
    );
  }

  const hasPrivateResources = privateResources.length > 0;

  return (
    <div className="space-y-4">
      <div className={clsx("flex flex-wrap gap-3 pt-2", className)}>
        {resources.map((resource) => (
          <Button
            key={`${resource.type}-${resource.label}`}
            href={resource.public ? resource.href : undefined}
            disabled={!resource.public}
            external={resource.public && /^https?:\/\//.test(resource.href)}
            variant={resource.type === "github" ? "github" : "primary"}
          >
            {!resource.public && (
              <LockClosedIcon aria-hidden="true" className="h-4 w-4" />
            )}
            {resource.label}
          </Button>
        ))}
      </div>
      {hasPrivateResources && resourceNotice && (
        <p className="max-w-2xl text-sm italic leading-6 text-[var(--muted-foreground)]">
          {resourceNotice}
        </p>
      )}
    </div>
  );
}
