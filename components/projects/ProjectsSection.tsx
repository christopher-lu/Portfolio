import ProjectGrid from "@/components/projects/ProjectGrid";
import Section from "@/components/ui/Section";

export default function ProjectsSection() {
  return (
    <Section
      id="projects"
      as="h1"
      title="Projects"
      description="Explore the projects I've built and the engineering decisions behind them."
    >
      <ProjectGrid />
    </Section>
  );
}
