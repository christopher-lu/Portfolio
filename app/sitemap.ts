import type { MetadataRoute } from "next";

import { siteConfig } from "@/data/siteConfig";
import {
  getProjectIdsWithHistory,
  getProjectVersions,
} from "@/lib/project-versions";
import { getProjectIds } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(
    siteConfig.navigation.map(({ path }) => path || "/"),
  );

  // Editorial pages are linked in the site but not listed in siteConfig.navigation.
  paths.add("/writing");
  paths.add("/education");

  for (const id of getProjectIds()) {
    paths.add(`/projects/${encodeURIComponent(id)}`);
  }

  for (const id of getProjectIdsWithHistory()) {
    const base = `/projects/${encodeURIComponent(id)}/versions`;
    paths.add(base);
    for (const version of getProjectVersions(id)) {
      paths.add(`${base}/${encodeURIComponent(version.id)}`);
    }
  }

  // Do not invent lastModified: it must reflect a verified significant content edit.
  return [...paths].map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
  }));
}
