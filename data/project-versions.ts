import type { ProjectVersion } from "@/types/project-version";
import { didtVersions } from "./project-versions/didt-original-alpha";
import { portfolioVersions } from "./project-versions/portfolio-v2-2026-08";

/**
 * Past versions only. Current releases continue to use data/projects.ts.
 *
 * Example once a prior version has been verified and archived:
 *   import { didtVersions } from "./project-versions/didt";
 *   export const projectVersions = { didt: didtVersions } satisfies ...;
 *
 * DIDT Alpha (2026-09) is archived from published main before
 * refreshing the current project. Future projects may register here.
 */
export const projectVersions: Readonly<
  Record<string, readonly ProjectVersion[]>
> = { didt: didtVersions, portfolio: portfolioVersions };
