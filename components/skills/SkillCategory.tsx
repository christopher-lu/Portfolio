import SkillCard from "./SkillCard";

import {
  getTechnologiesByCategory,
  technologyCategoryMetadata,
} from "@/lib/technologies";
import type { Technology } from "@/types/technology";

interface SkillCategoryProps {
  category: Technology["category"];
}

export default function SkillCategory({ category }: SkillCategoryProps) {
  const metadata = technologyCategoryMetadata[category];
  const technologies = getTechnologiesByCategory(category);
  const Icon = metadata.icon;

  return (
    <section
      id={`skills-${category}`}
      tabIndex={-1}
      aria-labelledby={`${category}-heading`}
      className="scroll-mt-28 border-b border-[var(--border)] pb-12 focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] last:border-b-0"
    >
      <header className="mb-6">
        <div className="flex items-center gap-3">
          <Icon
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-[var(--accent)]"
          />
          <h2
            id={`${category}-heading`}
            className="text-2xl font-semibold tracking-tight"
          >
            {metadata.title}
          </h2>
        </div>

        <p className="mt-3 max-w-2xl leading-7 text-[var(--muted-foreground)]">
          {metadata.description}
        </p>
      </header>

      <ul className="flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <li key={technology} className="flex items-center">
            <SkillCard technology={technology} />
          </li>
        ))}
      </ul>
    </section>
  );
}
