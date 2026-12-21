import type { ArchitectureDiagram } from "@/types/architecture";

export const didtArchitecture: ArchitectureDiagram = {
  title: "Cross-Platform System Architecture",

  // Each client connects directly to the same backend.
  parallelClients: [
    {
      id: "mobile",
      title: "Mobile Application",
      details: ["React Native", "Expo", "Local Reminders"],
    },
    {
      id: "web",
      title: "Web Application",
      details: ["Next.js", "React", "TanStack Query"],
    },
  ],

  layers: [
    {
      id: "backend",
      title: "Shared Backend API",
      details: [
        "NestJS REST API",
        "Account, Habit Lifecycle & Regional Preferences",
        "Tracking, History & Reminder Projections",
      ],
    },
    {
      id: "database",
      title: "Persistence",
      details: ["PostgreSQL", "Prisma ORM"],
    },
  ],
};
