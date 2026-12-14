import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { getTechnology, type TechnologyName } from "@/lib/technologies";

interface TechBadgeProps {
  name: TechnologyName;
  className?: string;
  clickable?: boolean;
  appearance?: "badge" | "capsule";
}

export default function TechBadge({
  name,
  className,
  clickable = false,
  appearance = "badge",
}: TechBadgeProps) {
  const technology = getTechnology(name);
  const Icon = technology.icon;

  const label = (
    <>
      {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />}
      <span>{technology.label}</span>
    </>
  );

  if (appearance === "capsule") {
    const interactive = clickable && Boolean(technology.href);

    const capsule = (
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-[var(--tech-chip-border)] bg-[var(--tech-chip-bg)] px-3.5 py-2 text-sm font-medium text-[var(--foreground)] transition-colors",
          interactive &&
            "group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] group-focus-visible:border-[var(--accent)]",
          className,
        )}
      >
        {label}
      </span>
    );

    if (clickable && technology.href) {
      return (
        <a
          href={technology.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${technology.label} website (opens in a new tab)`}
          className="group inline-flex min-h-11 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          {capsule}
        </a>
      );
    }

    return capsule;
  }

  const content = (
    <Badge
      variant="secondary"
      className={cn(
        "gap-2 transition-colors duration-200",
        clickable &&
          technology.href &&
          "cursor-pointer hover:border-blue-500 hover:text-blue-500",
        className,
      )}
    >
      {label}
    </Badge>
  );

  if (clickable && technology.href) {
    return (
      <a
        href={technology.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${technology.label} documentation in a new tab`}
        className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
      >
        {content}
      </a>
    );
  }

  return content;
}
