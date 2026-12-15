import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/layouts/Container";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="home-hero-atmosphere pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
      <Container>
        <div className="max-w-3xl">
          <p className="hero-enter text-sm font-semibold tracking-wide text-[var(--accent)]">
            Hello, I&apos;m
          </p>

          <h1 className="hero-enter hero-enter-delay-1 mt-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Christopher Lu
          </h1>

          <p className="hero-enter hero-enter-delay-2 mt-5 text-xl font-semibold sm:text-2xl">
            Full Stack Software Engineer
          </p>

          <div className="hero-enter hero-enter-delay-3 mt-7 max-w-2xl space-y-4 text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
            <p>
              I build web and mobile applications, backend APIs, and developer
              tools. My work spans everyday products and Kubernetes
              observability, with an emphasis on clear interfaces and dependable
              systems.
            </p>
            <p>
              I&apos;m currently building Did I Do That (DIDT), a habit tracker
              across React Native, Next.js, and NestJS.
            </p>
          </div>

          <div className="hero-enter hero-enter-delay-4 mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="/projects">View Projects</Button>

            <Link
              href="/resume/Christopher_Lu_Resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              View Resume
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
