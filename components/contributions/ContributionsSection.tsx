import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/layouts/Container";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { contributions } from "@/data/contributions";
import { formatMonthYear } from "@/lib/formatters";

const typeNames = {
  article: "Article",
  talk: "Talk",
  panel: "Panel discussion",
} as const;

export default function ContributionsSection() {
  const entries = contributions
    .filter((contribution) => contribution.featured)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section
      className="min-h-[65vh] pb-24 pt-14 sm:pb-28 sm:pt-20"
      aria-labelledby="writing-heading"
    >
      <Container>
        <header className="hero-enter max-w-3xl">
          <h1
            id="writing-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            Writing &amp; Speaking
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">
            Technical writing and conversations about building software,
            designing APIs, and understanding the systems behind developer
            tools.
          </p>
        </header>

        <div className="mt-14 border-t border-[var(--border)] sm:mt-16">
          {entries.length === 0 ? (
            <p className="py-10 text-[var(--muted-foreground)]">
              No writing or speaking entries are available yet.
            </p>
          ) : (
            entries.map((entry) => {
              const hasPublicLink = /^https?:\/\//.test(entry.href);
              return (
                <RevealOnScroll key={entry.id}>
                  <article className="grid gap-4 border-b border-[var(--border)] py-9 sm:gap-8 sm:py-11 md:grid-cols-[11rem_minmax(0,1fr)]">
                    <div className="text-sm leading-6 text-[var(--muted-foreground)]">
                      <p>{formatMonthYear(entry.date)}</p>
                      <p className="mt-1 font-medium text-[var(--foreground)]">
                        {typeNames[entry.type]}
                      </p>
                    </div>

                    <div className="max-w-2xl">
                      <h2 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                        {hasPublicLink ? (
                          <Link
                            href={entry.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-baseline gap-2 rounded-sm text-[var(--foreground)] underline-offset-4 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                          >
                            {entry.title}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 self-center"
                            />
                          </Link>
                        ) : (
                          entry.title
                        )}
                      </h2>

                      <p className="mt-3 text-sm font-medium text-[var(--muted-foreground)]">
                        {entry.organization}
                      </p>
                      <p className="mt-4 leading-7 text-[var(--muted-foreground)]">
                        {entry.description}
                      </p>
                      {entry.tags.length > 0 && (
                        <p className="mt-5 text-sm leading-7 text-[var(--muted-foreground)]">
                          {entry.tags.join(" · ")}
                        </p>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })
          )}
        </div>
      </Container>
    </section>
  );
}
