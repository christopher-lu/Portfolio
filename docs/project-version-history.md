# Reusable Project Version History

## Purpose

Maintain **one current project case study** and a separate, verified record of older
releases. DIDT is the first intended user, but the infrastructure is project-agnostic.

## Canonical pages

- `/projects/[id]`: current, authoritative showcase and its Demo CTA.
- `/projects/[id]/versions`: chronological historical index; unavailable while empty.
- `/projects/[id]/versions/[YYYY-MM]`: one immutable historical snapshot.

## Source-of-truth boundaries

- Current projects remain defined in `data/projects.ts` with the existing `Project` type.
- Historical records live in `data/project-versions.ts` and use the
  `ProjectVersion` type from `types/project-version.ts`.
- Never re-use a current project description, screenshots, or demo path as implicit
  historical content. Snapshot each historical detail when the release is archived.
- The current Demo CTA still targets `#project-demo` on the main project page.
- All prior media gets distinct, stable paths in `/public`. Never overwrite a historical
  asset with a newer version under the same filename.
- Keep project version data static. No CMS, database, account, or new runtime library.

## Snapshot quality gates

Each version must have a unique YYYY-MM URL id within its project, verified label, explicit ordering,
summary, description, and verified highlights. Release dates are optional and
must not be guessed. Screenshots, demos, milestones, diagrams, decisions, and
technical stack are optional but must describe that version only.

Historical snapshots are editorially immutable: corrections should be documented,
not silently rewritten to match newer functionality. Unverified milestones and
unreleased claims must not be published as facts.

## Activation process

1. Keep the current DIDT demo and its seven screenshots unchanged during preparation.
2. When the new TestFlight build and media are verified, preserve the old video,
   poster, screenshot files, and historic descriptions at their existing URLs.
3. Create an explicit `ProjectVersion` entry for the previous release. Do not
   invent its version number or release date.
4. Store its entry in `data/project-versions.ts` (or import it from a per-project
   data module) and order entries explicitly newest-first.
5. Verify the already-wired conditional `ProjectHistoryLink` appears only after
   validated entries exist.
6. Update the current project with approved new screenshots, video, poster, and copy.
7. Update sitemap/metadata discovery as appropriate; verify 404 handling for absent histories.
8. Run desktop/mobile/light/dark/keyboard/video QA plus TypeScript, lint, format,
   tests where configured, build, and dependency audit.
9. Commit and push the verified branch batch only. **No production merge before
   final DIDT media integration and explicit approval.**

## Reuse on other projects

Add a version entry keyed by the existing project ID. The shared index, detail
routes, media gallery, demo player, technology pills, and engineering-story
presentation require no project-specific UI changes. Current projects without
history keep their existing routes and show no history link.

## Scope of the initial scaffold

The scaffold deliberately adds shared types, data selectors, components, routes,
and documentation without changing existing case-study files. The new data registry
is empty and no historical pages are linked or published yet. The current
uncommitted Checkpoint 3/4 worktree is protected.

## Conditional current-page link

- `app/projects/[id]/page.tsx` renders the shared `ProjectHistoryLink` after the
  engineering-story content and before related projects. No project-specific branching.
- The link returns `null` when `getProjectVersions(project.id)` is empty; the
  current DIDT showcase, screenshots, demo, and CTA remain authoritative.
- When a verified older release is archived, its project automatically receives
  an “Explore project evolution” link without additional page edits.
- Empty histories and unknown version routes must return 404. Verify these in
  browser QA; no historical media or release claims are published in this batch.
- Preserve uncommitted redesign work, `AGENTS.md`, and all DIDT assets. No
  production merge until final DIDT media verification and explicit approval.

## Original DIDT Alpha Snapshot — Activated

- **Current published `origin/main` is the source of the original case study.**
  Original project copy, tagline, impact, status, milestones, highlights,
  technologies, seven showcase screenshots with captions, demo video, poster,
  resource visibility, architecture, and engineering narrative are copied into
  `data/project-versions/didt-original-alpha.ts`.
- Provenance: `origin/main` commit `e22a1d599663b6426946959c632a783a155d2a08`. No invented version number or date.
- The snapshot is independent of `data/projects.ts`, `data/architecture/didt.ts`,
  and `data/engineering-stories/didt.ts`, so editing current project content
  cannot silently alter the historical case study.
- The current published demo/asset paths must remain on disk with unchanged
  content after new media is introduced. New TestFlight media uses new filenames.
- The archived page is `/projects/didt/versions/2026-09`.
  The index is `/projects/didt/versions`.
- The history link is visible on the review branch before current-page media
  changes; **temporary duplication is intentional** until the refreshed current
  showcase is finalized.
- Before production merge: confirm old video, poster, and all seven screenshot
  assets remain and render, then update the main DIDT page to the verified new
  TestFlight assets. Production merge is still gated on explicit approval.

## Historical release presentation refinement (Checkpoint 3/4)

- Historical snapshots preserve original **content and media**, not legacy site
  styling. The archived DIDT page uses the current design system, with its
  screenshot gallery and archived demo prioritized over private repositories.
- The shared release timeline appears on the right on desktop and below content
  on mobile, and is reusable for all projects.
- The human-facing title is **DIDT Alpha**. The stable original URL slug
  remains `2026-09`.
- Every historical version is displayed with **Month Year** only. New records
  use `releaseMonth: "YYYY-MM"`; verified legacy `releaseDate: "YYYY-MM-DD"`
  is also formatted as Month Year. Never invent a specific debut day.

## Month-year chronology (Checkpoint 3/4)

- DIDT Alpha uses `releaseMonth: "2026-09"`, displayed as **September 2026**
  in the historical index, detail page, and right-side timeline.
- The month is supported by the original TestFlight build's expiration period
  and the owner's confirmation. The exact day of public testing debut is not
  asserted, and no day is shown in the interface.
- Future project versions follow the same **Month Year** presentation rule.
- Preserve `2026-09` and all historical media. Do not alter
  the current DIDT case study, other projects, or `AGENTS.md`.

## Canonical release-month URLs (Checkpoint 3/4)

- All projects use `/projects/[id]/versions/[YYYY-MM]` for historical releases.
- DIDT Alpha uses `/projects/didt/versions/2026-09` and displays September 2026.
- `ProjectVersion.id` is the YYYY-MM route segment and must equal `releaseMonth`
  (or the month portion of a verified legacy `releaseDate`). Titles remain independent.
- The registry rejects duplicate months within one project. A project cannot
  publish two separate history pages for the same month without revisiting the
  URL policy. Keep existing media and release claims unchanged.
- This URL migration occurs on the review branch before deployment; the old
  `original-alpha-showcase` URL was not previously published as a history page.

## Developer Portfolio — August 2026

- August 2026 is the confirmed month of this archived Developer Portfolio release. The release is supported
  by Git history at `f40df2a85f9cb42c40b33ba9f98a9b012a2f0bb9` and the owner's confirmation.
- Historical page: `/projects/portfolio/versions/2026-08`.
- The project record, architecture and engineering story are captured from that
  source revision rather than the active project registry. The archived project
  image is an independent byte-for-byte copy of `public/images/projects/portfolio.webp` from the
  same commit, stored at `public/images/projects/portfolio-v2-2026-08.png` with its true PNG extension. The original
  .webp filename contained PNG bytes; the published path is left untouched.
- The single original project preview is displayed using the shared gallery.
  Additional August-era screenshots of Home, Writing or other screens must be
  sourced and verified before being added. Do not fabricate historical media.
- The archived repository link points to the immutable August 2026 source
  revision instead of following the repository's moving default branch.
- The page preserves the older _case-study content_ in today's portfolio design
  system. It is not a fully hosted copy of the older live website.
- The current Developer Portfolio page is free to continue evolving. Keep
  the archived image and snapshot independent of future redesign media.
- No changes to DIDT, the current project registry, user-owned `AGENTS.md`,
  or production deployment are part of this archival update.
