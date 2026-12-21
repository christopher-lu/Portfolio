import type { Project } from "@/types/project";

import {
  didtArchitecture,
  klusterbudArchitecture,
  portfolioArchitecture,
} from "./architecture";

import {
  didtStory,
  klusterbudStory,
  portfolioStory,
} from "./engineering-stories";

export const projects: Project[] = [
  {
    id: "didt",

    title: "Did I Do That (DIDT)",

    tagline: "Small habits. Daily wins. Lasting growth.",

    description:
      "DIDT is a cross-platform habit tracker designed to make daily check-ins quick and history dependable. Its React Native and Expo mobile app and Next.js web client share a NestJS API backed by Prisma and PostgreSQL. Flexible schedules, check-off and quantitative tracking, reversible corrections, analytics, reminders, and recoverable habits are complemented by account-saved regional date preferences selected during initial setup or updated in Settings.",

    impact:
      "Built an action-first native workflow and a shared backend-owned tracking model so mobile and web agree on eligibility, corrections, and historical outcomes. Regional date customization changes presentation rather than canonical calendar dates; foldable compatibility, hosted security, and final release verification remain in progress.",

    category: "Full Stack",

    status: "In Progress",

    featured: true,

    featuredPriority: 1,

    displayOrder: 1,

    media: {
      cover: "/images/projects/didt/showcase-v3-today-overview.webp",
      coverLayout: "banner",
      showcaseDisclosure:
        "The images above are composed product showcases. The working app demo below shows actual interactions captured in the iOS Simulator.",
      demoVideo: "/videos/projects/didt-walkthrough.mp4",
      poster: "/images/projects/didt/didt-walkthrough-poster.jpg",
      demoVideoHeading: "Working App Demo",
      demoVideoLayout: "portrait",
      demoVideoDescription:
        "Recorded directly from DIDT running in the iOS Simulator. The walkthrough shows category and habit creation, custom increments and units, progress corrections and undo, calendar history, deletion and restoration, and theme switching.",
      // Seven coordinated 1672×941 showcase images; use the same first image for the featured cover.
      screenshots: [
        {
          src: "/images/projects/didt/showcase-v3-today-overview.webp",
          alt: "DIDT Today dashboard showing scheduled habits and daily progress",
          platform: "showcase",
          caption:
            "Daily Progress: Check scheduled habits and see progress at a glance.",
        },
        {
          src: "/images/projects/didt/showcase-v3-flexible-tracking.webp",
          alt: "DIDT tracking options for check-off and quantity-based habits",
          platform: "showcase",
          caption:
            "Flexible Tracking: Check habits off or record quantities, customize units and tap increments, and keep priorities in view.",
        },
        {
          src: "/images/projects/didt/showcase-v3-history-calendar.webp",
          alt: "DIDT history calendar with completed habits and a progress summary",
          platform: "showcase",
          caption:
            "History & Insights: Explore past check-ins and patterns over time.",
        },
        {
          src: "/images/projects/didt/showcase-v3-create-habit.webp",
          alt: "DIDT habit creation screen with category, priority, and scheduling options",
          platform: "showcase",
          caption:
            "Create a Habit: Set up a routine with the schedule and tracking options that fit your goal.",
        },
        {
          src: "/images/projects/didt/showcase-v3-sign-in.webp",
          alt: "DIDT sign-in screen",
          platform: "showcase",
          caption:
            "Sign In: Return to your routines with a straightforward sign-in experience.",
        },
        {
          src: "/images/projects/didt/showcase-v3-create-account.webp",
          alt: "DIDT account registration screen",
          platform: "showcase",
          caption:
            "Create Account: Set up an account to begin tracking your habits.",
        },
        {
          src: "/images/projects/didt/showcase-v3-appearance.webp",
          alt: "DIDT appearance settings showing available themes",
          platform: "showcase",
          caption: "Appearance: Choose a theme that suits your preferences.",
        },
      ],
    },

    milestones: [
      {
        platform: "Mobile",
        status: "Regional preferences validated; foldable QA ongoing",
        description:
          "React Native and Expo app with refreshed Today, Habits, History, and Settings experiences, quick tracking, reminders, and lifecycle recovery. Users can choose locale, date order, and separator during initial account setup and change them later in Settings. Regional formatting and native History date selection passed isolated API and iOS/Android functional acceptance; foldable and final security/release verification remain open.",
      },
      {
        platform: "Backend",
        status: "Shared API validated locally; hosted security pending",
        description:
          "NestJS, Prisma, and PostgreSQL own authentication, regional account preferences, schedule eligibility, tracking snapshots, lifecycle recovery, history, and reminders. Restricted-role PostgreSQL isolation and concurrency tests have passed locally. Final security review, hosted role and migration verification, cross-client acceptance, and authorized Railway deployment remain pending.",
      },
      {
        platform: "Web",
        status: "Functional client; security QA complete, integration ongoing",
        description:
          "Next.js and React client for Today, Habits, Categories, History analytics, and account settings. Its source-level security and dependency review passed, while final shared account-contract integration, accessibility, and hosted release acceptance are ongoing. Native regional preferences do not imply completed Web preference parity.",
      },
    ],

    technologies: [
      "Next.js",
      "Turbopack",
      "React",
      "TanStack Query",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "React Native",
      "Expo",
      "Metro",
      "Xcode",
      "Android Studio",
      "Docker",
      "Railway",
      "JWT",
      "REST APIs",
    ],

    highlights: [
      "Refined the native Today, Habits, History, and Settings experiences for fast check-ins, accessible controls, and opt-in local reminders",
      "Implemented reversible check-off and quantity tracking with custom increments, corrections, and progress beyond a target",
      "Preserved accurate history through schedule changes, timezone-aware dates, and occurrence configuration snapshots",
      "Built History Overview, Explore, and Calendar with flexible time periods, progress trends, and native custom-range date selection",
      "Added account-saved regional date formatting: choose locale, numeric order, and separator at initial setup and edit them in Settings without changing canonical tracking dates",
      "Supported favorites, pins, archive, guarded deletion, undo, and a 30-day recovery window",
      "Kept mobile and Next.js clients aligned on one NestJS, Prisma, and PostgreSQL API; foldable and hosted security acceptance remain in progress",
    ],

    metrics: [],

    architecture: didtArchitecture,

    engineeringStory: didtStory,

    resourceNotice:
      "DIDT's source repositories are private while the project is in development.",

    resources: [
      {
        type: "demo",
        label: "Demo",
        href: "/projects/didt#project-demo",
        public: true,
      },
      {
        type: "github",
        label: "Backend API",
        href: "https://github.com/christopher-lu/didt-backend",
        public: false,
      },
      {
        type: "github",
        label: "Web App",
        href: "https://github.com/christopher-lu/didt-web",
        public: false,
      },
      {
        type: "github",
        label: "Mobile App",
        href: "https://github.com/christopher-lu/didt-mobile",
        public: false,
      },
    ],
  },

  {
    id: "klusterbud",

    title: "KlusterBud",

    tagline: "Kubernetes monitoring platform",

    description:
      "A full-stack Kubernetes observability platform enabling developers to monitor replica set health, detect anomalies, and visualize Prometheus metrics through an intuitive dashboard.",

    impact:
      "Improved Kubernetes debugging by surfacing replica set health, Prometheus metrics, and anomaly detection in one developer-focused interface.",

    category: "Full Stack",

    status: "Completed",

    featured: true,

    featuredPriority: 2,

    displayOrder: 2,

    image: "/images/projects/klusterbuddash.webp",

    video: "/videos/projects/klusterbuddemo.mp4",

    media: {
      cover: "/images/projects/klusterbuddash.webp",
      video: "/videos/projects/klusterbuddemo.mp4",
      demoVideo: "/videos/projects/klusterbuddemo.mp4",
      demoVideoHeading: "Working App Demo",
      demoVideoLayout: "landscape",
      demoVideoDescription:
        "A recorded walkthrough of the KlusterBud interface and its Kubernetes monitoring workflow.",
      poster: "/images/projects/klusterbuddash.webp",
    },

    technologies: [
      "React",
      "Node.js",
      "Express",
      "Docker",
      "Kubernetes",
      "Helm",
      "Prometheus",
      "Grafana",
      "AWS",
    ],

    highlights: [
      "Custom PromQL queries against live Prometheus instances",
      "Visualization of replica set anomalies",
      "Continuous monitoring of Kubernetes workloads",
    ],

    metrics: [],

    architecture: klusterbudArchitecture,

    engineeringStory: klusterbudStory,

    resourceNotice: undefined,

    resources: [
      {
        type: "github",
        label: "Repository",
        href: "https://github.com/oslabs-beta/KlusterBud",
        public: true,
      },
      {
        type: "demo",
        label: "Demo",
        href: "/projects/klusterbud#project-demo",
        public: true,
      },
    ],
  },

  {
    id: "portfolio",

    title: "Developer Portfolio",

    tagline: "Software projects, experience, and the work behind them",

    description:
      "A responsive Next.js and TypeScript portfolio showcasing software engineering projects, hands-on demos, technical case studies, experience, skills, and writing. A focused editorial design makes projects easy to explore through a centered showcase, a career timeline, and direct skills navigation.",

    impact:
      "Built a maintainable, data-driven presentation with accessible navigation, light and dark themes, responsive layouts, searchable metadata, and straightforward ways to explore work and get in touch.",

    category: "Frontend",

    status: "Completed",

    featured: false,

    displayOrder: 3,

    image: "/images/projects/portfolio-current-home-cover.png",

    media: {
      cover: "/images/projects/portfolio-current-home-cover.png",
      screenshots: [
        {
          src: "/images/projects/portfolio-current-home-full.png",
          alt: "Redesigned Developer Portfolio homepage captured from the local production build",
          platform: "web",
          label: "Redesigned homepage",
          previewFit: "cover-top",
          caption:
            "Full-page view of the current Portfolio redesign, captured locally before deployment.",
        },
      ],
    },

    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],

    highlights: [
      "Built reusable, typed React components with project content separated from presentation",
      "Designed responsive layouts for mobile and desktop with light and dark themes",
      "Created project showcases and case studies featuring screenshots, recorded demos, and engineering decisions",
      "Added a career timeline and skills directory with direct navigation and linked technology references",
      "Supported keyboard navigation, visible focus, and reduced-motion preferences in interactive sections",
      "Configured Next.js App Router metadata, social previews, and sitemap routes for discoverability",
    ],

    metrics: [],

    architecture: portfolioArchitecture,

    engineeringStory: portfolioStory,

    resourceNotice: undefined,

    resources: [
      {
        type: "github",
        label: "Repository",
        href: "https://github.com/christopher-lu/Portfolio",
        public: true,
      },
    ],
  },
];
