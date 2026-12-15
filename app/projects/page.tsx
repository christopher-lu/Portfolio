import { pageSeoMetadata } from "@/lib/seo-metadata";

import ProjectsSection from "@/components/projects/ProjectsSection";

export const metadata = pageSeoMetadata({
  path: "/projects",
  title: "Projects",
  description:
    "Explore software engineering projects built with React, Next.js, Kubernetes, Docker, TypeScript, Node.js, and cloud technologies.",
});

export default function ProjectsPage() {
  return <ProjectsSection />;
}
