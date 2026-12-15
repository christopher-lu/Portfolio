import type { ProjectMilestone } from "@/types/project";

interface ProjectMilestonesProps {
  milestones: ProjectMilestone[];
}

export default function ProjectMilestones({
  milestones,
}: ProjectMilestonesProps) {
  if (milestones.length === 0) return null;

  return (
    <section aria-labelledby="project-milestones-heading">
      <h2
        id="project-milestones-heading"
        className="text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Development milestones
      </h2>

      <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {milestones.map((milestone) => (
          <div
            key={milestone.platform}
            className="grid gap-3 py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8"
          >
            <h3 className="text-lg font-semibold">{milestone.platform}</h3>

            <div className="space-y-2">
              <p className="font-medium text-[var(--accent)]">
                {milestone.status}
              </p>

              <p className="max-w-3xl leading-7 text-[var(--muted-foreground)]">
                {milestone.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
