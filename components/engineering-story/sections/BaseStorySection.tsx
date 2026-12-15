import type { EngineeringStorySection } from "@/types/engineering-story";

interface BaseStorySectionProps {
  section: EngineeringStorySection;
  headingLevel?: "h3" | "h4";
}

export default function BaseStorySection({
  section,
  headingLevel = "h3",
}: BaseStorySectionProps) {
  const Heading = headingLevel;

  return (
    <section className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
      <Heading className="text-lg font-semibold tracking-tight">
        {section.title}
      </Heading>

      <p className="max-w-3xl leading-8 text-[var(--muted-foreground)]">
        {section.body}
      </p>
    </section>
  );
}
