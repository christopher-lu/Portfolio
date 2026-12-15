import EngineeringStorySection from "./EngineeringStorySection";

import type { EngineeringStory as EngineeringStoryType } from "@/types/engineering-story";

interface EngineeringStoryProps {
  story: EngineeringStoryType;
}

export default function EngineeringStory({ story }: EngineeringStoryProps) {
  if (!story.sections.length) return null;

  return (
    <section aria-labelledby="engineering-story-heading" className="space-y-10">
      <header className="space-y-4">
        <h2
          id="engineering-story-heading"
          className="text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Engineering decisions
        </h2>

        {story.summary && (
          <p className="max-w-3xl leading-8 text-[var(--muted-foreground)]">
            {story.summary}
          </p>
        )}
      </header>

      <div>
        {story.sections.map((section) => (
          <EngineeringStorySection key={section.id} section={section} />
        ))}
      </div>
    </section>
  );
}
