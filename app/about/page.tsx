import { pageSeoMetadata } from "@/lib/seo-metadata";
import Link from "next/link";

import Section from "@/components/ui/Section";

export const metadata = pageSeoMetadata({
  path: "/about",
  title: "About",
  description:
    "Learn about Christopher Lu’s background in biology, full-stack software engineering, and current work across web, mobile, and APIs.",
});

export default function AboutPage() {
  return (
    <Section id="about" as="h1" title="About">
      <div className="max-w-4xl">
        <div className="max-w-3xl space-y-5">
          <p className="text-lg leading-8 text-[var(--muted-foreground)]">
            I&apos;m a full-stack software engineer who builds web and mobile
            applications, backend APIs, and developer tools. I&apos;ve worked on
            customer-facing products and Kubernetes monitoring, and I&apos;m
            currently developing a habit-tracking app with React Native.
          </p>

          <p className="text-lg leading-8 text-[var(--muted-foreground)]">
            I enjoy understanding how systems work and making them easier to use
            and maintain.
          </p>
        </div>

        <div className="mt-12 grid gap-10 border-t border-[var(--border)] pt-10 md:grid-cols-2 md:gap-12">
          <section aria-labelledby="about-background">
            <h2 id="about-background" className="mb-4 text-xl font-semibold">
              Background
            </h2>

            <p className="leading-7 text-[var(--muted-foreground)]">
              I studied Biology at Stony Brook University before moving into
              software engineering. I became interested in building tools that
              solve practical problems, and I&apos;ve since worked across web
              development, backend systems, and developer tooling.
            </p>
          </section>

          <section aria-labelledby="about-current-work">
            <h2 id="about-current-work" className="mb-4 text-xl font-semibold">
              What I&apos;m Working On
            </h2>

            <p className="leading-7 text-[var(--muted-foreground)]">
              Lately, I&apos;ve been working with React Native, Next.js, and
              NestJS, while exploring how AI tools can be useful in everyday
              development. I&apos;m continuing to learn, try new approaches, and
              improve the projects I&apos;m building.
            </p>
          </section>
        </div>

        <nav
          aria-label="About page next steps"
          className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2"
        >
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            View Projects
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-[var(--foreground)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Connect with Me
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </Section>
  );
}
