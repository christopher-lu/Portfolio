import type { ArchitectureDiagram } from "@/types/architecture";
import type { Project } from "@/types/project";
import type { EngineeringStory } from "@/types/engineering-story";
import type { TechnologyName } from "@/lib/technologies";
import type { ProjectMilestone, ProjectScreenshot } from "@/types/project";

/** A historical snapshot, never an alias for the current Project record. */
export interface ProjectVersion {
  /** Optional fully frozen original project record, including all media/copy. */
  readonly snapshot?: Project;
  /** Canonical YYYY-MM URL segment; must match the release month. */
  readonly id: string;
  /** Human-readable, verified name; do not invent a version number. */
  readonly label: string;
  /** Explicit newest-first order (larger number means more recent). */
  readonly sequence: number;
  /** Optional legacy verified YYYY-MM-DD date, displayed as Month Year only. */
  readonly releaseDate?: string;
  /** Calendar month for this historical version, in YYYY-MM format. */
  readonly releaseMonth?: string;
  readonly summary: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly technologies?: readonly TechnologyName[];
  readonly milestones?: readonly ProjectMilestone[];
  readonly architecture?: ArchitectureDiagram;
  readonly engineeringStory?: EngineeringStory;
  readonly media?: {
    readonly screenshots?: readonly ProjectScreenshot[];
    readonly demoVideo?: string;
    readonly poster?: string;
    readonly demoVideoLayout?: "portrait" | "landscape";
    readonly demoVideoDescription?: string;
    readonly showcaseDisclosure?: string;
  };
}
