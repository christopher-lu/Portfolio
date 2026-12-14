import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Section from "@/components/ui/Section";
import { personal } from "@/data/personal";

const otherLinks = [
  {
    label: "LinkedIn",
    description: "Professional profile",
    href: personal.social.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    description: "Code and open-source work",
    href: personal.social.github,
    external: true,
  },
  {
    label: "Resume",
    description: "Experience and background",
    href: personal.resume,
    external: false,
  },
];

export default function ContactSection() {
  return (
    <Section id="contact" as="h1" title="Contact">
      <div className="max-w-4xl">
        <p className="max-w-2xl text-lg leading-8 text-[var(--muted-foreground)]">
          I&apos;m open to software engineering opportunities and conversations
          about projects. Email is the best way to reach me.
        </p>

        <a
          href={`mailto:${personal.social.email}`}
          className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-sm text-base font-semibold text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <span>{personal.social.email}</span>
          <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
        </a>

        <nav
          aria-label="Additional contact and professional links"
          className="mt-12 border-t border-[var(--border)] pt-9"
        >
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-3">
            {otherLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  aria-label={
                    item.external
                      ? `${item.label} (opens in a new tab)`
                      : item.label
                  }
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm text-lg font-semibold text-[var(--foreground)] sm:text-xl underline-offset-4 hover:text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {item.label}
                  {item.external ? (
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  )}
                </Link>

                <p className="mt-0.5 text-sm leading-6 text-[var(--muted-foreground)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
}
