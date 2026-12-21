import type { EngineeringStory } from "@/types/engineering-story";

export const didtStory: EngineeringStory = {
  featured: true,

  summary:
    "DIDT combines action-first native tracking, a complementary web client, account-saved regional date preferences, and shared scheduling and history rules. The engineering work centers on recording progress quickly without compromising historical accuracy or account boundaries.",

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
      body: "DIDT has a React Native and Expo mobile app and a Next.js and React web client, both using a NestJS REST API backed by Prisma and PostgreSQL. The backend owns account boundaries, regional preferences, habit lifecycle, schedule eligibility, tracking occurrences, and historical interpretation. Mobile owns native gestures, device reminders, and account-specific date display; Web owns browser navigation, forms, and chart presentation.",
    },
    {
      id: "decisions",
      type: "decision",
      title: "Backend-Owned Tracking",
      body: "The API persists at most one authoritative occurrence for a habit on an eligible calendar date. Check-off completion can be undone, while quantity-based progress supports increments, decrements, corrections, and values above a target. Timezone and configuration snapshots preserve what each occurrence meant, and tracking-sensitive edits take effect prospectively. User-facing date preferences never rewrite canonical YYYY-MM-DD tracking dates.",
    },
    {
      id: "regional-preferences",
      type: "decision",
      title: "Regional Dates as a User Preference",
      body: "After registration, initial account setup offers recommended regional formatting, customization, or skip. Users can later change their locale, numeric date order, and separator in Settings, with live previews and account-owned persistence. The accepted native experience applies those settings across Today, habit scheduling, History, and Recently Deleted, including native calendar selection for custom ranges. Formatting stays separate from canonical calendar keys, timezone rules, reminders, and tracking history; production API rollout remains separately gated.",
    },
    {
      id: "history",
      type: "tradeoff",
      title: "Preserving Historical Accuracy",
      body: "History combines Overview, Explore, and Calendar with selectable time periods and native custom-range date selection. The backend interprets lifecycle events, effective schedules, and recorded occurrences together, distinguishing known activity, confirmed non-occurrences, and unknown dates that must not count as misses. Trends, targets, and saved quantities respect their original dates and units rather than inventing values or combining incompatible measurements.",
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
      body: "Automated tests cover tracking, History, recovery, reminders, form validation, and regional preferences. The native regional sprint passed isolated-backend and iOS/Android functional acceptance; an earlier iOS alpha reached invited TestFlight testers. Backend restricted-role isolation and concurrency controls have local test evidence, while foldable-device behavior, comprehensive security, cross-client hosted integration, and release deployment remain open. These results do not imply public adoption or a completed production rollout.",
    },
    {
      id: "lessons",
      type: "lesson",
      title: "Engineering Lessons",
      body: "Shared APIs are useful only when their domain rules are authoritative. Backend-owned eligibility and history let native and browser experiences evolve without disagreeing on a completed day. Separating date presentation from canonical calendar data makes regional customization possible without corrupting historical meaning. Reversible updates and explicit recovery keep the interface forgiving without weakening data integrity.",
    },
  ],
};
