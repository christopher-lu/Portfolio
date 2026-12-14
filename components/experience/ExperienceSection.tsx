import type { ComponentPropsWithoutRef } from "react";

import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import Container from "@/components/layouts/Container";
import { experiences } from "@/data/experience";

type HeadingTag = "h1" | "h2";

interface ExperienceSectionProps {
  headingAs?: HeadingTag;
  headingProps?: ComponentPropsWithoutRef<HeadingTag>;
}

export default function ExperienceSection({
  headingAs = "h1",
  headingProps,
}: ExperienceSectionProps) {
  const Heading = headingAs;

  const chronological = [...experiences].sort((a, b) => {
    if (a.current !== b.current) {
      return a.current ? -1 : 1;
    }

    return Number(b.startDate) - Number(a.startDate);
  });

  return (
    <Container>
      <section aria-labelledby="experience-heading" className="py-12 md:py-16">
        <header className="mb-12 max-w-3xl">
          <Heading
            id="experience-heading"
            className="text-4xl font-bold tracking-tight"
            {...headingProps}
          >
            Experience
          </Heading>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted-foreground)]">
            My work across software engineering, developer tools, and technical
            support.
          </p>
        </header>

        <ExperienceTimeline experiences={chronological} />
      </section>
    </Container>
  );
}
