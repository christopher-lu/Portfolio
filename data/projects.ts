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
      "DIDT is a cross-platform habit tracker built around quick daily check-ins, flexible schedules, and reliable progress history. Its React Native and Expo client is being distributed to iOS testers through TestFlight with a refreshed native interface. The shared NestJS and PostgreSQL API also supports a functional Next.js web client that continues to evolve.",

    impact:
      "Combined a simple daily workflow with reliable tracking rules, so users can change goals, correct entries, and restore deleted habits without distorting their progress. A shared NestJS backend supports consistent behavior across the mobile app and the web experience in development.",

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
        status: "Refreshed iOS TestFlight build",
        description:
          "React Native and Expo app with the refreshed native experience, daily tracking, habit management, history and analytics, local reminders, and recoverable deletion. The latest build is available to invited TestFlight testers.",
      },
      {
        platform: "Backend",
        status: "Shared API functional",
        description:
          "NestJS REST API with Prisma and PostgreSQL owns authentication, scheduling, tracking, reminder projections, lifecycle recovery, and history for the mobile and web clients. Deployment and security readiness are tracked separately from feature completion.",
      },
      {
        platform: "Web",
        status: "Functional web client · in development",
        description:
          "Next.js and React client with Today, Habits, Categories, History, analytics, and settings, consuming the same authoritative backend contracts as mobile. Feature and accessibility refinements continue; public web release is not implied.",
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
      "Built the React Native and Expo app for daily habit check-ins, management, and reminders",
      "Implemented schedule-aware check-off and quantitative tracking with custom increments, corrections, and undo",
      "Preserved historical accuracy when schedules, targets, and tracking settings change",
      "Added calendar history, progress analytics, archiving, and 30-day recovery for deleted habits",
      "Developed a shared NestJS API with Prisma and PostgreSQL for mobile and web clients",
      "Extended the Next.js web client with Today, habits, categories, history, and analytics",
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

    image: "/images/projects/portfolio.webp",

    media: {
      cover: "/images/projects/portfolio.webp",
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
