/**
 * Original published DIDT alpha case study, archived from origin/main:
 * e22a1d599663b6426946959c632a783a155d2a08
 * This is a content snapshot, NOT an import of today's project registry.
 * Never overwrite the original image/video URLs with refreshed media.
 * No inferred semantic version or release date has been assigned.
 */
import type { ArchitectureDiagram } from "@/types/architecture";
import type { EngineeringStory } from "@/types/engineering-story";
import type { Project } from "@/types/project";
import type { ProjectVersion } from "@/types/project-version";

const originalDidtArchitecture: ArchitectureDiagram = {
  title: "Cross-Platform System Architecture",

  // Each client connects directly to the same backend.
  parallelClients: [
    {
      id: "mobile",
      title: "Mobile Application — Alpha",
      details: ["React Native", "Expo", "TypeScript"],
    },
    {
      id: "web",
      title: "Web Application — In Development",
      details: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
  ],

  layers: [
    {
      id: "backend",
      title: "Shared Backend API",
      details: [
        "NestJS REST API",
        "JWT Authentication",
        "Authoritative Tracking & History",
      ],
    },
    {
      id: "database",
      title: "Persistence",
      details: ["PostgreSQL", "Prisma ORM"],
    },
  ],
};

const originalDidtStory: EngineeringStory = {
  featured: true,

  summary:
    "A look at the engineering decisions behind DIDT: keeping habit tracking consistent across mobile and web, making progress easy to correct, and preserving accurate history as habits and goals change.",

  sections: [
    {
      id: "problem",
      type: "problem",
      title: "The Problem",
      body: "Daily check-ins should take seconds, but recurring schedules, missed days, changing goals, and accidental taps can make progress hard to trust. DIDT keeps the routine simple: see what's scheduled, log progress, correct mistakes, and review results over time.",
    },
    {
      id: "architecture",
      type: "architecture",
      title: "Cross-Platform Architecture",
      body: "DIDT uses a React Native and Expo mobile client and a Next.js web client, both connected to a NestJS REST API backed by Prisma and PostgreSQL. The backend manages authentication, habit lifecycle, schedule eligibility, tracking occurrences, and history. Both clients rely on the API to determine which habits apply on a given date instead of duplicating those rules.",
    },
    {
      id: "decisions",
      type: "decision",
      title: "Backend-Owned Tracking",
      body: "Each tracking occurrence represents one habit on one eligible calendar date. Users can undo check-off completions or adjust quantity-based progress. The occurrence stores a snapshot of its tracking settings, so changing a target or unit later does not rewrite earlier results. A stored user timezone keeps daily tracking and historical queries consistent across clients.",
    },
    {
      id: "history",
      type: "tradeoff",
      title: "Preserving Historical Accuracy",
      body: "A habit's current settings cannot always explain whether it was eligible on an earlier date. DIDT distinguishes recorded occurrences, known non-occurrences, and dates with insufficient historical information. Unknown dates are not treated as misses, and days with no eligible habits do not affect completion rates. This keeps history accurate when schedules or habits change.",
    },
    {
      id: "recovery",
      type: "challenge",
      title: "Habit Management and Recovery",
      body: "DIDT keeps active, archived, and recently deleted habits separate, with a 30-day window to restore deleted records. Undo and correction flows reconcile with the server's current state, helping interrupted requests recover without inventing progress or counting a completion twice.",
    },
    {
      id: "results",
      type: "results",
      title: "Validation and Reuse",
      body: "Functional and integration tests have validated the mobile app's daily tracking, history, and recovery workflows. The shared NestJS API also supports ongoing Next.js integration, allowing both clients to use the same tracking rules. The web app remains in development; this case study does not claim public adoption or production-scale performance.",
    },
    {
      id: "lessons",
      type: "lesson",
      title: "Engineering Lessons",
      body: "Keeping domain rules in the backend allows a second client to use the same scheduling and progress logic rather than implementing another source of truth. Key lessons include handling calendar dates consistently, making corrections reversible, preserving history through configuration changes, and testing the boundaries between the API and each client.",
    },
  ],
};

const originalDidtProject: Project = {
  id: "didt",

  title: "Did I Do That (DIDT)",

  tagline: "Small habits. Daily wins. Lasting growth.",

  description:
    "DIDT is a cross-platform habit tracker designed to make daily check-ins quick and progress easy to understand. It supports check-off and quantity-based habits, flexible schedules, calendar history, and recoverable habit management. The React Native and Expo app uses a shared NestJS API backed by PostgreSQL, which the Next.js web client is also integrating.",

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
        label: "Today",
        caption:
          "Daily Progress: Check scheduled habits and see progress at a glance.",
      },
      {
        src: "/images/projects/didt/showcase-v3-flexible-tracking.webp",
        alt: "DIDT tracking options for check-off and quantity-based habits",
        platform: "showcase",
        label: "Tracking",
        caption:
          "Flexible Tracking: Check habits off or record quantities, customize units and tap increments, and keep priorities in view.",
      },
      {
        src: "/images/projects/didt/showcase-v3-history-calendar.webp",
        alt: "DIDT history calendar with completed habits and a progress summary",
        platform: "showcase",
        label: "Calendar",
        caption:
          "History & Insights: Explore past check-ins and patterns over time.",
      },
      {
        src: "/images/projects/didt/showcase-v3-create-habit.webp",
        alt: "DIDT Create Habit screen with category, priority, and scheduling options",
        platform: "showcase",
        label: "Create Habit",
        caption:
          "Create a Habit: Set up a routine with the schedule and tracking options that fit your goal.",
      },
      {
        src: "/images/projects/didt/showcase-v3-sign-in.webp",
        alt: "DIDT Sign In screen",
        platform: "showcase",
        label: "Sign In",
        caption:
          "Sign In: Return to your routines with a straightforward sign-in experience.",
      },
      {
        src: "/images/projects/didt/showcase-v3-create-account.webp",
        alt: "DIDT Create Account registration screen",
        platform: "showcase",
        label: "Create Account",
        caption:
          "Create Account: Set up an account to begin tracking your habits.",
      },
      {
        src: "/images/projects/didt/showcase-v3-appearance.webp",
        alt: "DIDT appearance settings showing available themes",
        platform: "showcase",
        label: "Appearance",
        caption: "Appearance: Choose a theme that suits your preferences.",
      },
    ],
  },

  milestones: [
    {
      platform: "Mobile",
      status: "Alpha launched",
      description:
        "React Native and Expo app with daily tracking, habit management, calendar history, recovery, and theme support.",
    },
    {
      platform: "Backend",
      status: "Functional",
      description:
        "Shared NestJS REST API with Prisma and PostgreSQL, handling authentication, scheduling, tracking, and history for both clients.",
    },
    {
      platform: "Web",
      status: "Approaching Alpha",
      description:
        "Next.js client integrating authentication, dashboard views, habits, categories, and history through the shared API.",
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
    "Developed the React Native and Expo client for habit management and daily check-ins",
    "Implemented schedule-aware check-off and quantity-based tracking with undo support",
    "Built calendar history, completion analytics, and a 30-day habit recovery workflow",
    "Extending shared API contracts and tracking rules to the Next.js web client",
  ],

  metrics: [],

  architecture: originalDidtArchitecture,

  engineeringStory: originalDidtStory,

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
};

/** Snapshot values do not depend on current data/projects.ts. */
export const didtVersions: readonly ProjectVersion[] = [
  {
    id: "2026-09",
    label: "DIDT Alpha",
    // The first TestFlight build dates to September 2026 based on expiry evidence.
    // Preserve month-level chronology without asserting an exact debut day.
    releaseMonth: "2026-09",
    sequence: 1,
    summary: originalDidtProject.impact ?? originalDidtProject.description,
    description: originalDidtProject.description,
    highlights: originalDidtProject.highlights,
    technologies: originalDidtProject.technologies,
    milestones: originalDidtProject.milestones,
    architecture: originalDidtArchitecture,
    engineeringStory: originalDidtStory,
    media: originalDidtProject.media,
    snapshot: originalDidtProject,
  },
];
