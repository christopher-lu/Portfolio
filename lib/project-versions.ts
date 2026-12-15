import { projectVersions } from "@/data/project-versions";
import { getProjectById } from "@/lib/projects";
import type { ProjectVersion } from "@/types/project-version";

/** Return historical records newest-first without mutating canonical data. */
/** YYYY-MM URLs are unique within each project's historical releases. */
export function getProjectVersions(projectId: string): ProjectVersion[] {
  if (!getProjectById(projectId)) return [];

  const versions = [...(projectVersions[projectId] ?? [])].sort(
    (a, b) => b.sequence - a.sequence,
  );
  const releaseMonths = new Set<string>();

  for (const version of versions) {
    const month = version.releaseMonth ?? version.releaseDate?.slice(0, 7);
    if (
      !month ||
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(month) ||
      version.id !== month
    ) {
      throw new Error(
        `Historical release ${projectId}/${version.id} must use its YYYY-MM release month as its ID`,
      );
    }
    if (version.releaseDate && !version.releaseDate.startsWith(`${month}-`)) {
      throw new Error(
        `Release date and month disagree: ${projectId}/${version.id}`,
      );
    }
    if (releaseMonths.has(month)) {
      throw new Error(
        `Duplicate historical release month: ${projectId}/${month}`,
      );
    }
    releaseMonths.add(month);
  }

  return versions;
}

export function getProjectVersion(
  projectId: string,
  versionId: string,
): ProjectVersion | undefined {
  return getProjectVersions(projectId).find(
    (version) => version.id === versionId,
  );
}

export function getProjectIdsWithHistory(): string[] {
  return Object.keys(projectVersions).filter(
    (projectId) =>
      getProjectById(projectId) && getProjectVersions(projectId).length > 0,
  );
}

export function getProjectVersionParams(): Array<{
  id: string;
  version: string;
}> {
  return getProjectIdsWithHistory().flatMap((id) =>
    getProjectVersions(id).map(({ id: version }) => ({ id, version })),
  );
}
