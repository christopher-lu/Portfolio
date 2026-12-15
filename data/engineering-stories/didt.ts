import type { EngineeringStory } from "@/types/engineering-story";

export const didtStory: EngineeringStory = {
  featured: true,

  summary:
    "DIDT combines an action-first native experience and an accessible web client with shared scheduling, tracking, and history rules. The engineering work centers on making everyday progress quick to record and dependable to revisit.",

  sections: [
    {
      id: "problem",
      type: "problem",
      title: "The Problem",
      body: "Recording a habit should take seconds, yet recurring schedules, changing goals, missed days, and accidental taps make progress easy to misinterpret. DIDT keeps the daily interaction straightforward: see eligible habits, log check-off or numeric progress, correct a mistake, and review the result later.",
    },
    {
      id: "architecture",
      type: "architecture",
      title: "Cross-Platform Architecture",
      body: "DIDT has a React Native and Expo mobile app and a Next.js and React web client, both using a NestJS REST API backed by Prisma and PostgreSQL. The backend owns account boundaries, habit lifecycle, schedule eligibility, tracking occurrences, and historical interpretation. Mobile owns native gestures and opt-in device reminders; Web owns browser navigation, accessible forms, and chart presentation.",
    },
    {
      id: "decisions",
      type: "decision",
      title: "Backend-Owned Tracking",
      body: "The API persists at most one authoritative occurrence for a habit on an eligible calendar date. Check-off completion can be undone, while quantity-based progress supports increments, decrements, corrections, and values above a target. Timezone and configuration snapshots preserve what each occurrence meant, and tracking-sensitive edits take effect prospectively.",
    },
    {
      id: "history",
      type: "tradeoff",
      title: "Preserving Historical Accuracy",
      body: "History interprets lifecycle events, effective schedules, and recorded occurrences together. It distinguishes recorded activity, confirmed non-occurrences, and dates with insufficient information; unknown dates are not counted as misses. Completion trends, goal comparisons, and saved quantities respect the original habit, date, and unit rather than inventing values or combining incompatible measurements.",
    },
    {
      id: "recovery",
      type: "challenge",
      title: "Habit Management and Recovery",
      body: "Active, archived, and recently deleted habits have different meanings. Archiving pauses a habit while preserving its settings and history; soft deletion allows recovery for 30 days. Explicit management actions, mobile undo, favorites, pins, and priorities help people organize routines without making an irreversible action too easy. For reminders, the API projects eligible upcoming dates and the mobile app schedules notifications only with device permission.",
    },
    {
      id: "results",
      type: "results",
      title: "Validation and Reuse",
      body: "Automated coverage exercises daily tracking, history and analytics, lifecycle recovery, reminders, and client flows. An iOS alpha has reached invited TestFlight testers, while the refreshed native interface and recent web account experiences still require device and isolated integration acceptance. This is evidence of functional cross-client implementation, not a claim of public adoption or completed production rollout.",
    },
    {
      id: "lessons",
      type: "lesson",
      title: "Engineering Lessons",
      body: "Shared APIs are useful only when their domain rules are authoritative. Keeping eligibility and history interpretation in the backend lets native and browser experiences evolve without disagreeing on a completed day. Reversible updates, careful treatment of unknown historical dates, and explicit recovery flows keep the interface forgiving without weakening data integrity.",
    },
  ],
};
