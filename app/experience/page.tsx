import { pageSeoMetadata } from "@/lib/seo-metadata";
import ExperienceSection from "@/components/experience/ExperienceSection";

export const metadata = pageSeoMetadata({
  path: "/experience",
  title: "Experience",
  description:
    "Explore Christopher Lu’s software engineering experience, developer tooling, professional projects, and technical work.",
});

export default function ExperiencePage() {
  return <ExperienceSection />;
}
