# christopherlu.dev

My personal software engineering portfolio, built with Next.js, React, TypeScript, and Tailwind CSS. It brings together project case studies, engineering decisions, technical writing, professional experience, and downloadable résumé resources.

**[Visit christopherlu.dev](https://christopherlu.dev/)**

## December 2026 redesign

The redesigned portfolio makes it easier to explore both the finished products and the engineering work behind them. It uses a shared design system and typed project content rather than hard-coded, page-specific layouts.

- Refined responsive layouts, typography, navigation, and light and dark themes.
- Added richer project showcases with descriptive, keyboard-accessible screenshot carousels, full-size image viewing, and dedicated video players.
- Added a reusable version-history system that preserves earlier project pages, screenshots, recordings, and engineering decisions independently of the current case studies.
- Reorganized skills, writing, speaking, experience, and contact information for easier discovery.
- Improved page-specific metadata, canonical URLs, sitemap coverage, social-sharing previews, and favicon branding.
- Reviewed accessibility, reduced-motion behavior, color contrast, responsive rendering, and dependency security.

The walkthrough media is presented in its original proportions: landscape for the website, portrait for the mobile application. Historical media remains distinct from the refreshed project showcases.

## Featured work

### Did I Do That (DIDT)

A cross-platform habit tracker built with React Native, Expo, Next.js, NestJS, Prisma, and PostgreSQL. The case study covers daily check-ins, reversible check-off and quantitative tracking, scheduling, historical analytics, habit recovery, reminders, and account-saved regional date formatting.

The project uses a shared API for its mobile and web clients. DIDT remains under development; the portfolio's simulator showcases use fictional demonstration data rather than production accounts.

### Developer Portfolio

A data-driven website with responsive case studies, a shared component system, accessible project media, and independently preserved release history. The current redesign and the archived August 2026 portfolio document how the application has evolved.

### KlusterBud

An open-source Kubernetes observability platform using React, Node.js, Express, Prometheus, Grafana, Docker, and Kubernetes. It combines replica-set monitoring, PromQL-based metrics, and workload visualization in a developer-focused interface.

[Explore KlusterBud on GitHub](https://github.com/oslabs-beta/KlusterBud)

## Tech stack

- **Application:** Next.js 16, React 19, TypeScript, Tailwind CSS 4
- **UI and motion:** Lucide React, React Icons, Framer Motion, next-themes
- **Tooling:** ESLint, npm, Git, GitHub
- **Hosting and analytics:** Vercel, Vercel Analytics

## Architecture

The application uses the Next.js App Router, reusable React components, centralized typed content, and shared styling conventions. Project details, architecture diagrams, engineering stories, and historical releases are defined separately from their presentation.

```text
app/          Application routes, metadata, sitemap and route layouts
components/   Reusable UI, layouts, galleries and case-study sections
data/         Projects, skills, writing, architecture and release history
hooks/        Shared React hooks
lib/          Shared application utilities
providers/    Application-level context and theme integration
public/       Images, videos, icons and downloadable résumé
types/        Shared TypeScript interfaces
docs/         Development and release-review documentation
```

The [project registry](https://github.com/christopher-lu/Portfolio/blob/29155a58235967322151e31d319a738b60e5240c/data/projects.ts) contains the current case studies, while [version history](https://github.com/christopher-lu/Portfolio/blob/29155a58235967322151e31d319a738b60e5240c/data/project-versions.ts) references independent historical snapshots.

## Quality and validation

During the redesign review, mobile Lighthouse lab measurements across five reviewed pages ranged from **94–100 for Performance** and achieved **100 for SEO**. These results are from a local production build, not live field measurements.

The release workflow also checks formatting, TypeScript, ESLint, production builds, dependency audits, route responses, accessibility, and media playback on desktop and mobile. See the [Portfolio review notes](https://github.com/christopher-lu/Portfolio/blob/29155a58235967322151e31d319a738b60e5240c/docs/portfolio-review.md) for the detailed acceptance record.

## Local development

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/christopher-lu/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run the standard source and production checks:

```bash
npx --no-install tsc --noEmit
npm run lint
npm run build
npm run start
```

The site is hosted on Vercel. Preview and production release verification are separate from local build acceptance.

## About me

I'm a software engineer building web and mobile applications, backend APIs, and developer tools. My work spans everyday products and Kubernetes observability, with an emphasis on clear interfaces and dependable systems.

- [Portfolio](https://christopherlu.dev/)
- [GitHub](https://github.com/christopher-lu)
- [LinkedIn](https://www.linkedin.com/in/christopher-lu19/)
- [Email](mailto:lu.christopher.m@gmail.com)

## Usage

This project is available for learning and inspiration. Please do not copy the design or content directly without permission.
