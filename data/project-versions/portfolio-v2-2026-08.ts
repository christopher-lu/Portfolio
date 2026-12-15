/**
 * Preserved Developer Portfolio project case study, archived August 2026.
 * Original source revision: f40df2a85f9cb42c40b33ba9f98a9b012a2f0bb9
 * Historical project content/architecture/story are copied from that commit.
 * Original PNG preview bytes are independently frozen from that commit.
 * This is not a reconstruction or live deployment of the old website.
 */
import type { ArchitectureDiagram } from "@/types/architecture";
import type { EngineeringStory } from "@/types/engineering-story";
import type { Project } from "@/types/project";
import type { ProjectVersion } from "@/types/project-version";

const PORTFOLIO_V2_IMAGE = "/images/projects/portfolio-v2-2026-08.png";

const originalPortfolioArchitecture: ArchitectureDiagram = {
  title: "System Architecture",

  layers: [
    {
      id: "frontend",
      title: "Frontend",

      details: ["Next.js", "React", "TypeScript"],
    },

    {
      id: "content",
      title: "Content",

      details: ["Typed Data Models", "Engineering Stories"],
    },

    {
      id: "deployment",
      title: "Deployment",

      details: ["Vercel"],
    },
  ],
};

const originalPortfolioStory: EngineeringStory = {
  featured: false,

  summary:
    "The engineering journey behind building a scalable, reusable portfolio platform with Next.js and TypeScript.",

  sections: [],
};

const originalPortfolioProject: Project = {
  id: "portfolio",

  title: "Developer Portfolio",

  tagline: "Modern portfolio built with Next.js",

  description:
    "A responsive portfolio showcasing software engineering projects, publications, technical skills, and professional experience with reusable UI components and modern web technologies.",

  impact:
    "Designed a reusable component architecture emphasizing accessibility, responsive design, maintainability, and scalability for future portfolio growth.",

  category: "Frontend",

  status: "Completed",

  featured: false,

  displayOrder: 3,

  image: PORTFOLIO_V2_IMAGE,

  media: {
    cover: PORTFOLIO_V2_IMAGE,
    // This is the original release image, now explicitly available in the gallery.
    // Add more screenshots only after capturing and verifying real August-era pages.
    screenshots: [
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-home-light.png",
        alt: "Full-page homepage, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Home · Light",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Homepage, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-home-dark.png",
        alt: "Full-page homepage, dark theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Home · Dark",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Homepage, dark theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-about-light.png",
        alt: "Full-page about page, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "About",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: About page, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-experience-light.png",
        alt: "Full-page experience page, light theme, from the pre-redesign live website",
        platform: "web",
        label: "Experience",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Experience page, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-projects-light.png",
        alt: "Full-page projects directory, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Projects",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Projects directory, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-portfolio-detail-light.png",
        alt: "Full-page portfolio project case study, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Case study",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Portfolio project case study, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-skills-light.png",
        alt: "Full-page skills directory, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Skills",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Skills directory, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-writing-light.png",
        alt: "Full-page writing and speaking, light theme screenshot from the pre-redesign live portfolio",
        platform: "web",
        label: "Writing",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Writing and speaking, light theme.",
      },
      {
        src: "/images/projects/portfolio-v2-live-2026-12-15-contact-light.png",
        alt: "Full-page contact page, light theme, from the pre-redesign live website",
        platform: "web",
        label: "Contact",
        previewFit: "cover-top",
        caption:
          "Pre-redesign live website captured 2026-12-15: Contact page, light theme.",
      },
      {
        src: PORTFOLIO_V2_IMAGE,
        label: "Original preview",
        alt: "Original Developer Portfolio project preview from August 2026",
        platform: "web",
        caption: "Project preview preserved from the August 2026 release.",
      },
    ],
    showcaseDisclosure:
      "The final image is the original August 2026 PNG preserved from the pinned source commit. Other full-page images were captured from the public pre-redesign website in December 2026; they document the later live deployment and are not asserted to be exact August-era captures.",
  },

  technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],

  highlights: [
    "Reusable component architecture",
    "Dark & Light theme support",
    "Responsive design",
    "SEO-optimized App Router architecture",
  ],

  metrics: [],

  architecture: originalPortfolioArchitecture,

  engineeringStory: originalPortfolioStory,

  resourceNotice: undefined,

  resources: [
    {
      type: "github",
      label: "Repository",
      href: "https://github.com/christopher-lu/Portfolio/tree/f40df2a85f9cb42c40b33ba9f98a9b012a2f0bb9",
      public: true,
    },
  ],
};

/** Historical snapshot independent of current data/projects.ts. */
export const portfolioVersions: readonly ProjectVersion[] = [
  {
    id: "2026-08",
    label: "Developer Portfolio — August 2026",
    releaseMonth: "2026-08",
    sequence: 1,
    summary:
      originalPortfolioProject.impact ?? originalPortfolioProject.description,
    description: originalPortfolioProject.description,
    highlights: originalPortfolioProject.highlights,
    technologies: originalPortfolioProject.technologies,
    architecture: originalPortfolioArchitecture,
    engineeringStory: originalPortfolioStory,
    media: originalPortfolioProject.media,
    snapshot: originalPortfolioProject,
  },
];
