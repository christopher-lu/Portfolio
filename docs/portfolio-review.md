# Portfolio Design, Architecture, and Security Review

## Release constraints

- Work on `review/portfolio-design-security`.
- Preserve the portfolio's established identity.
- Do not change DIDT screenshots, demo recordings, or
  release-specific descriptions until the updated mobile build
  and approved showcase assets are available.
- Do not merge into `main` or release to production before
  the final DIDT integration and explicit approval.
- Verify and push each completed checkpoint to the review
  branch only.

## Fixed revision plan

1. Visual Foundation & Trust
   - Typography comparison
   - Design token and contrast corrections
   - Privacy disclosure
   - Metadata consistency

2. Navigation & Accessibility
   - Mobile drawer keyboard and focus handling
   - Reduced motion
   - Semantic landmarks and focus indicators
   - Responsive reflow and interaction verification

3. Architecture & Maintainability
   - Targeted component cleanup
   - Relevant security hardening and header review
   - Regression coverage and documentation
   - Removal of confirmed obsolete scaffolding

4. Quality Assurance & Release Preparation
   - TypeScript, lint, format, tests, build, dependency audit
   - Rendered browser and responsive verification
   - Security verification and remaining issue disposition
   - Final DIDT media integration and release review

## Typography comparison

Current preference: C > B > A.

- C: Manrope headings + IBM Plex Sans content (default)
- B: IBM Plex Sans throughout (`plex`)
- A: Manrope throughout (`manrope`)
- Baseline: Inter throughout (`inter`)

The temporary comparison uses CSS variables on the root element.

Run in browser developer tools:

    document.documentElement.dataset.fontReview = "plex"
    document.documentElement.dataset.fontReview = "manrope"
    document.documentElement.dataset.fontReview = "inter"

Restore the preferred pairing:

    delete document.documentElement.dataset.fontReview

Evaluate actual home, project, experience, skills, and contact
pages in light and dark modes at narrow and wide viewports.

Before release, remove comparison-only fonts and selectors.
Keep no more than the two selected families.

## Verification policy

Do not mark visual, accessibility, security, or browser testing
as passed without actual results.

Document findings and implementation decisions alongside changes.

## DIDT Development Journey

### Decision

Preserve previous DIDT demonstrations as historical evidence of the
application's evolution rather than replacing or deleting them.

The latest verified demo must remain the default visible demonstration.
The existing Demo CTA must continue linking to #project-demo.

Historical demonstrations must not compete with the primary demo.

### Architecture

During Checkpoint 3/4:

- Add an optional, typed demo-history collection to ProjectMedia.
- Keep media.demoVideo as the authoritative current demo.
- Build a reusable historical-demo presentation that renders only
  when verified historical entries exist.
- Use progressive disclosure for older videos.
- Preserve existing filenames and asset URLs where practical.
- Do not introduce a CMS, database, or new dependency.

### Historical Entry Requirements

Each entry should include:

- Stable identifier and descriptive release label
- Preserved video path and optional poster
- Verified release or recording date when available
- Capabilities shown in that version
- Meaningful engineering changes and decisions
- Relevant tradeoffs and lessons supported by evidence

Do not invent release numbers, dates, metrics, or completed features.

### Final DIDT Integration

During Checkpoint 4/4, after the new mobile version and media are ready:

1. Preserve the currently deployed DIDT recording.
2. Add the new verified recording under a distinct filename.
3. Update media.demoVideo to point to the latest recording.
4. Add the previous demo to the historical collection.
5. Update screenshots and version-specific case-study descriptions.
6. Verify Demo CTA behavior and historical media playback.
7. Perform complete portfolio regression and release QA.

### Release Hold

Do not merge the portfolio redesign into production until the final
DIDT content update is integrated and explicitly approved.

Security-only maintenance is handled through a separate PR.

## Typography Selection

Preferred system: Option C.

- Manrope: primary headings and project titles.
- IBM Plex Sans: body content, navigation, buttons, and metadata.
- No decorative monospace or third-party font requests.
- Temporary Inter and font-switching experiments removed.

The initial selection is based on screenshots of the homepage,
Experience, Skills, About, and DIDT architecture in dark mode.

Pending verification:

- Light theme
- Mobile and tablet typography
- Enlarged text and responsive reflow
- Final spacing and visual hierarchy refinement

## About Page Refinement

### Decision

Replace the repetitive five-card About presentation with:

- One short personal introduction.
- A concise Background section.
- A concise What I'm Working On section.

Use straightforward, first-person language grounded in actual
education, professional experience, and current technical interests.

Avoid generic claims about engineering excellence, motivational
slogans, repeated technology lists, and invented personal details.

### Visual Direction

- Use the approved Manrope / IBM Plex Sans pairing.
- Prioritize typography and spacing over card borders.
- Use a two-column editorial layout on larger screens.
- Stack sections on mobile.
- Preserve semantic heading hierarchy.
- Do not add animations purely for decoration.

### Deferred Cleanup

During Checkpoint 3/4, inspect and remove unused About components
only after verifying their remaining references.

### Pending QA

- Light and dark mode
- Mobile and desktop reflow
- Text enlargement
- Keyboard navigation
- Final visual review

### About Typography Hierarchy

The About page uses one primary page heading followed by a
direct first-person introduction and two supporting sections.

Removed the oversized secondary headline because it repeated
the introduction and competed with the page heading.

Prefer authentic writing, readable typography, and whitespace
over decorative cards and repeated professional slogans.

### About Navigation and Current Technology

- Reference NestJS rather than Node.js in the current-work section.
- Keep View Projects as the more prominent next action.
- Include Connect with Me linking to /contact.
- Use accessible text links rather than prominent CTA buttons.
- Maintain 44px minimum link target height.
- Preserve the editorial layout and avoid additional cards.

## Sitewide Design Consistency

### Principles

- One primary page heading per page.
- No redundant hero headlines or repeated introductions.
- Prefer concise, natural descriptions over promotional language.
- Use Manrope for major headings and IBM Plex Sans for content.
- Use whitespace and grouping before borders and cards.
- Keep actions distinguishable from decorative elements.
- Preserve meaningful differences between page layouts.
- Avoid unnecessary motion and duplicate UI abstractions.

### Page Review

- About: editorial introduction and two supporting sections.
- Contact: primary email action and quiet secondary links.
- Home: refine hero spacing and concise introduction.
- Experience: improve achievement hierarchy and scannability.
- Projects: preserve authentic media and engineering evidence.
- Skills: reduce repetitive card and pill emphasis.
- Writing: correct top-level heading semantics.
- Education: correct top-level heading semantics.
- Certifications: verify status and card hierarchy.
- Publications: remove redundant eyebrow labeling.

### Contact Decision

Remove the duplicate hero and four-card contact grid.

Use:

- One page-level h1.
- A concise and direct introduction.
- Email as the primary contact action.
- Secondary links for LinkedIn, GitHub, and Resume.

The contact page should remain a static server component.
Do not add contact forms, APIs, or unrelated dependencies.

The previous Contact presentation components may be removed during
Checkpoint 3/4 after confirming they have no remaining references.

### QA Remaining

- Mobile and tablet layout
- Light and dark mode contrast
- Enlarged text and reflow
- Keyboard focus and link navigation
- Reduced motion where applicable

### Contact Link Hierarchy

- Remove the redundant visible "Elsewhere" heading.
- Retain the subtle divider for meaningful grouping.
- Make LinkedIn, GitHub, and Resume the visual anchors.
- Keep descriptions smaller and quieter.
- Use an accessible navigation label without a decorative heading.
- Maintain accessible focus and touch-target behavior.

## Design Token and Contrast Remediation

### Confirmed Findings

- `--primary` and `--secondary` were referenced without definitions.
- The dark-mode accent #60a5fa had insufficient contrast with white text.
- Light-mode accent #2563eb provides adequate contrast with white.

### Decisions

- Use `--accent` for emphasized text and primary surfaces.
- Use `--surface` instead of the undefined secondary surface token.
- Add `--accent-foreground` for text on accent backgrounds.
- Light-mode accent foreground: #ffffff.
- Dark-mode accent foreground: #09090b.
- Preserve the existing blue palette and light/dark themes.
- Do not add ambiguous primary/secondary aliases.

### Verification

Review all accent-filled components in both themes.
Verify focus indicators, links, button states, and readable contrast.
Remove unused legacy About and Contact components in Checkpoint 3/4.

## Projects Showcase Carousel

### Checkpoint 2/4 Decision

Replace the large featured project plus additional card grid on /projects
with a centered, manually controlled showcase carousel.

### Design

- The first featured project is selected by default.
- The active project is visually prominent and centered.
- Adjacent project previews are visible on desktop.
- Mobile displays a single active project at a time.
- Selecting adjacent previews changes the active project.
- Case-study navigation remains the primary action.
- Public Demo links retain their existing destinations.
- Do not duplicate long technical descriptions and technology lists.

### Interaction and Accessibility

- Previous and next controls are explicitly labeled.
- Left and right arrow keys are supported.
- Horizontal touch swipes navigate between projects.
- All project selection changes are announced with a live status.
- No autoplay or forced scrolling.
- Honor prefers-reduced-motion.
- Keep selected case studies reachable without using the carousel.
- No new carousel or animation dependency.

### Content Protection

- Do not change project registry data.
- Do not alter DIDT screenshots, demo files, or release-specific copy.
- Preserve the current DIDT Demo anchor and current recording.
- Integrate verified newer DIDT content only during the final release stage.

### Remaining Verification

- Desktop: centered item, side previews, and animated transitions.
- Mobile: swipe, controls, touch targets, and no horizontal overflow.
- Keyboard: focus order, selection, activation, and announcements.
- Light and dark mode: readability and contrast.
- Reduced motion: instantaneous carousel changes.
- Project count edge cases: zero, one, two, and several projects.
- Browser QA and regression tests before production release.

## Experience Timeline

### Checkpoint 2/4 Decision

Replace stacked experience cards with an editorial, scroll-led
career timeline.

- Show currently active experience first, then remaining roles
  by descending start year.
- Preserve overlapping employment and open-source work.
- Use a sticky date/employer navigator on desktop.
- Highlight the relevant timeline entry while scrolling.
- Use a simple vertical timeline on mobile.
- Keep every achievement and technology accessible in the page.
- Avoid forced transitions, hidden content, and scroll-jacking.
- Respect reduced-motion preferences.
- Preserve existing roles, dates, descriptions, and metrics.

### Verification

- Test sticky navigation and active-entry changes.
- Verify anchor navigation and keyboard focus.
- Inspect light/dark themes, mobile layouts, and 200% zoom.
- Verify overlapping dates display without alteration.
- Confirm all roles, achievements, and technologies remain present.

### Experience Timeline Layout and Technology Refinement

- Move desktop experience content to the left.
- Move sticky chronology to the right.
- Preserve existing scrolling and active-role tracking.
- Render experience content before supplementary navigation.
- Restore technology logos from the centralized registry.
- Use compact, borderless technology labels.
- Keep professional achievements visually dominant.
- Preserve all original experience data and metrics.
- Keep the mobile layout single-column.

### Technology Capsule Visual System

Experience technology labels use soft, full-radius capsules.

- Retain registered technology icons and recognizable names.
- Use IBM Plex Sans with readable, medium-weight labels.
- Keep a consistent 16px icon size.
- Use theme-aware neutral backgrounds and subtle borders.
- Ensure light-mode capsules remain visibly distinct.
- Avoid shadows, gradients, animation, and decorative accent colors.
- Keep static technology labels non-interactive.
- Preserve all original technology entries.

Review this treatment before reusing it in Skills and case studies.

## Skills Index

### Checkpoint 3/4 Decision

Replace the repeated Skills category-card grid with an editorial
technical index.

### Layout

- Desktop: sticky category index on the left.
- Desktop: all technology categories in a continuous reading column.
- Mobile: a compact, labeled category-jump control.
- Keep every category present in the document.
- Use semantic sections and meaningful headings.
- Avoid category cards, marquees, autoplay, and decorative motion.

### Navigation

- Selecting a desktop category navigates to its section.
- The desktop active category follows natural page scrolling.
- Mobile selection and Go navigate to the selected section.
- Keyboard focus is preserved during programmatic navigation.
- Respect prefers-reduced-motion.
- Categories remain available without hiding content.

### Technology Capsules

- Reuse the theme-aware technology capsule tokens.
- Preserve authentic icons and existing technology names.
- Use the centralized registry for all links.
- Linked technologies open their registered website in a new tab.
- Non-linked technologies remain non-interactive.
- Provide visible keyboard focus and restrained hover feedback.
- Preserve existing TechBadge behavior outside the Skills page.

### Content Integrity

- Do not change lib/technologies.ts.
- Do not remove technologies or categories.
- Do not invent skill levels or proficiency ratings.
- Do not add third-party dependencies.

### Verification

- All categories and technologies rendered.
- Sticky category index and scroll tracking on desktop.
- Mobile jump selection and focus behavior.
- Keyboard navigation and external links.
- Light and dark theme capsule contrast.
- Reduced motion, 200% zoom, and narrow viewports.
- No horizontal overflow.
- No unintended changes to Experience or project technology labels.

### Skills Responsive Navigation Refinement

- Replace the mobile native select and Go button with a
  compact category disclosure menu.
- Apply the same responsive control at enlarged desktop zoom
  when the layout collapses below the desktop breakpoint.
- Selecting a category immediately follows its fragment link.
- Focus the selected section and close the disclosure.
- Preserve browser history and deep-link anchors.
- Preserve desktop sticky navigation and scroll tracking.
- Retain all technology links, icons, and category content.
- Respect the existing reduced-motion scrolling rule.
- Do not introduce a new dropdown library or dependency.

Verification: test touch, keyboard, screen reader, mobile,
200% zoom, light/dark themes, and browser Back behavior.

## Editorial Project Case Studies

### Checkpoint 3/4 — Presentation

Refine the shared case-study layout for DIDT, KlusterBud,
and the developer portfolio.

- Lead with project identity, status, and relevant actions.
- Keep authentic screenshots and demo recordings prominent.
- Preserve disclosures distinguishing composed imagery
  from actual product demonstrations.
- Replace the italic impact callout with readable supporting text.
- Present development milestones as editorial status rows.
- Present engineering decisions as structured reading sections,
  not repeated bordered cards.
- Reuse established technology capsules.
- Preserve meaningful architecture-diagram grouping.
- Maintain semantic headings and responsive reflow.
- Avoid unnecessary motion and new dependencies.

### Content and Release Protection

- Do not change data/projects.ts.
- Do not change engineering-story content or architecture data.
- Do not replace DIDT screenshots, demo files, or poster artwork.
- Keep the current Demo anchor at #project-demo.
- Preserve all existing project resources and visibility rules.
- Complete the typed historical-demo framework separately
  within Checkpoint 3/4 before final DIDT integration.
- Do not merge to production until explicit release approval.

### Visual and Functional Verification

- All three project case studies.
- Light and dark presentation.
- Desktop, mobile, and 200% zoom.
- Screenshot gallery, thumbnail buttons, and keyboard navigation.
- Project Demo anchor and video playback.
- Public/private project resource behavior.
- Engineering-story and architecture content preservation.
- Readability, heading order, and horizontal overflow.

## Case-Study Refinements: Visual QA Follow-Up

### Checkpoint 3/4

- Make Working App Demo a full section heading, with clear hierarchy over its description.
- Increase Project focus title hierarchy without competing with the Overview heading.
- Use restrained project resource actions and display private source references as explanatory text, not disabled calls to action.
- Simplify architecture-diagram surfaces while preserving all clients, stages, text, and semantic relationships.
- Replace the large horizontally scrolling thumbnail filmstrip with an accessible, compact gallery: one media stage, caption, position, segment navigation, explicit previous/next buttons, and keyboard controls. It supports landscape showcases and future portrait mobile captures.
- Preserve all existing DIDT media filenames, posters, screenshots, descriptions, and the Demo CTA anchor. No new DIDT release media are authorized yet.
- Update DIDT milestone text to distinguish the existing iOS TestFlight alpha, functional shared API, and functional web client still under integration QA. Do not claim a new mobile build or public web/backend release.
- Update Developer Portfolio copy to distinguish the current site from the unreleased redesign. Retain current portfolio cover imagery until replacement is verified.
- Keep all other project descriptions, architecture data, and engineering stories unchanged.

### Release and QA gates

- Verify mobile, tablet, desktop, light/dark, 200% zoom and reduced motion.
- Verify screenshot changing, focus visibility, screen-reader announcements, and no horizontal overflow.
- Verify every public project link and that private projects have no misleading disabled actions.
- Verify the Demo CTA still reaches `#project-demo` and videos retain native controls.
- Verify that all DIDT current media and architecture source data are unchanged.
- Update later release-specific DIDT recordings and screenshots only after the new mobile TestFlight build and evidence are ready.
- Do not merge the redesign to production without explicit final approval.

## Checkpoint 3/4 — Release-Ready Copy and Compact Architecture

- This is **future release copy**, prepared on the unmerged review branch. It must NOT be deployed or publicly presented as completed TestFlight distribution until the new mobile build, final media, and content are verified.
- The DIDT mobile milestone anticipates a refreshed iOS TestFlight release. Verify actual build distribution and supported capabilities before final merge; do not invent a build number or release date.
- The backend and web descriptions reflect their functional source architecture without asserting public web release or completed backend security/deployment gates.
- The Developer Portfolio case study now describes the whole website, not merely this redesign sprint, including reusable components, responsive/themed design, discoverability, authentic evidence, navigable experience and skills, contact, and analytics. Validate these claims against final release QA.
- Single-column diagrams (KlusterBud and Developer Portfolio) use a narrower, denser layer presentation. DIDT's two parallel clients and larger shared layers keep their existing proportions. The same visual tokens and semantic connector relationships remain.
- Preserve DIDT's existing screenshots, demo video, poster, demo anchor, and historical media until verified replacements and the planned version history are integrated.
- Do not commit/merge to production until the full review, visual/device/accessibility checks, refreshed DIDT media, and explicit approval are complete.

## Checkpoint 3/4 — Highlight Hierarchy and Editorial Spacing

- Engineering-story rows use balanced vertical padding above and below content so
  the bottom line of each paragraph does not touch the next divider.
- `What I built` summarizes enduring capabilities, not a sprint-by-sprint changelog.
  Six relevant highlights are retained for each DIDT and Developer Portfolio;
  equal counts are an editorial choice here, not a global project rule.
- DIDT emphasizes tracking semantics, recoverability, historical accuracy,
  cross-platform work, and the shared backend. Claims about the refreshed
  TestFlight build still require release verification before production merge.
- Developer Portfolio emphasizes reusable architecture, responsive theming,
  authentic project evidence, navigation, accessibility, and discoverability.
- Vercel Web Analytics and dependency auditing remain documented in their
  technical/security context, but are not elevated to headline portfolio features.
- Public Repository links remain secondary text links with an icon, hover state,
  and visible keyboard focus; a prominent Demo action remains primary where present.
  Do not restyle disabled/private repository labels as active buttons.
- No screenshots, demo files, architecture data, or DIDT release gates change.

### DIDT Previous Alpha Content Snapshot

The original published DIDT case study is archived from `origin/main` at
`e22a1d599663b6426946959c632a783a155d2a08` into an independent versioned source module. The history index,
archived content page, and link are activated on the review branch. This is
not a second live version of DIDT: the main project will switch to the refreshed
TestFlight content before release. Until then both routes intentionally show
similar product evidence. All original media bytes/paths must remain stable,
and no production merge occurs without the new assets and explicit approval.

### Project History Visual Consistency and Chronology

Checkpoint 3/4: Historical pages use the current portfolio design while
preserving the original screenshots, walkthrough, engineering narrative,
and stable URL. The current project stays authoritative. Private repositories
appear as quiet informational labels, not outdated disabled buttons.
The shared release timeline is on the right at desktop sizes and follows
content on mobile. Dates display **Month Year** without an exact day.
No commit, merge, or deployment is part of the history refinement.

### Historical DIDT Alpha Month-Year Chronology

Checkpoint 3/4: DIDT Alpha is displayed as **September 2026** across the
historical index, detail page, and timeline. The stored month is
`releaseMonth: "2026-09"`; the exact testing debut day was not verified or
invented. All future project versions display Month Year, including legacy
`releaseDate` values. No media, current DIDT copy, `AGENTS.md`, Git refs, or
deployment changed.

### Canonical Project History URLs (Checkpoint 3/4)

Historical routes use YYYY-MM URL identifiers rather than editorial titles.
DIDT Alpha is `/projects/didt/versions/2026-09`, displayed as September 2026.
The shared project-history selector enforces one entry per project per month.
No current project content, archived media, unrelated `AGENTS.md` work, Git
refs, or production deployment is changed by this routing refinement.

### Checkpoint 4/4 — DIDT Integrated Case Study (Media Pending)

The DIDT main case study is revised as a complete, ongoing product story rather
than a release changelog. The overview, highlights, platform milestones,
architecture narrative and engineering insights reflect confirmed Mobile,
Backend, and Web source capabilities. Native reminders, historical insights,
account management and recovery are described in their respective client/API
boundaries, not as an unverified synchronized public release.

Evidence reviewed: DIDT Mobile native visual refresh Checkpoint 5/6 source and
platform audit notes; Backend authoritative tracking/reminder and account
contracts; Web architecture, History analytics and account/settings source.
The refreshed native interface has not yet passed final device acceptance or
been distributed as the new TestFlight update. Browser/backend integration and
hosted rollout acceptance are separate gates.

Unchanged pending verified media: existing DIDT screenshots, poster, original
working-app recording and Demo anchor. The September 2026 historical release
at `/projects/didt/versions/2026-09` remains independent and immutable. Final
release work still requires approved replacement media, responsive and
accessibility review, security findings disposition, release regression and
explicit production approval. This editorial update does not authorize a
TestFlight build, backend migration, commit, branch push, merge or deployment.

## Checkpoint 4/4 — Home, Writing, and Atmospheric Design

The Home and Writing refinements remain in the existing four-checkpoint plan.

- Keep one sitewide, static, theme-aware blue/slate ambient wash over a gently
  tinted neutral canvas. Home receives a modestly stronger gradient near the
  introduction. Other pages share the same palette and restraint, without
  introducing decorative images, animated blobs, or a fixed gradient layer.
- Keep Home concise: professional introduction, authentic current work, one
  primary Projects action, secondary Resume link, and a compact featured case
  study rather than reproducing its complete detail page.
- Present Writing & Speaking as date-led editorial entries, not an animated card
  grid. Preserve existing contribution data, dates, organizations, and topics.
  The panel entry has no verified destination (`href: "#"`), so it must not
  become a misleading clickable action. Do not invent a recording or article.
- Use a small mount animation for Home's introduction, with single-use scroll
  reveals on Home's featured work and Writing entries. Content is visible in
  server-rendered HTML and without JavaScript. Reduced Motion disables movement.
  No parallax, scroll-jacking, repeated reveals, or new runtime dependencies.
- Preserve DIDT media and the September 2026 history snapshot, existing project
  content, the completed Checkpoint 3/4 commits, and unrelated `AGENTS.md`.
- Before committing: run format, TypeScript, lint, build, audit, and
  `git diff --check`. Verify Home and Writing in both themes, 375px, desktop,
  200% zoom, reduced motion, keyboard navigation, and actual external links.
  Do not merge or deploy before the separately approved release gate.

## Checkpoint 4/4 — Light Mode Atmospheric Refinement

Visual review at desktop widths showed that the light-theme ambient color was
nearly imperceptible compared with the dark-theme homepage. Increase only the
light-theme blue/slate wash opacity, while keeping a static, localized gradient
and the existing restrained dark mode. Preserve foreground and card contrast,
the neutral reading canvas, reduced-motion behavior, and all project content.
Before release, visually inspect Home and longer editorial pages at desktop,
375px, light/dark themes, and 200% zoom. No additional sticky navigator on
Writing while its history remains limited to two entries; retain its date-led
editorial rows.

## Checkpoint 4/4 — Document-Length Atmospheric Background

- Visual review identified that the sitewide `body` gradient was constrained to
  `1100px`, making the first viewport atmospheric and long pages almost flat.
- Extend the static, shared blue/slate palette across the document. Apply subtle
  washes near the top, middle, and lower portions, while retaining Home's
  slightly stronger hero accent.
- Keep gradient layers in normal document flow: no fixed or sticky attachment,
  parallax, keyframes, or scroll-position-driven effects.
- Preserve neutral reading surfaces, readable contrast, and the existing
  reduced-motion behavior in both themes. No card, link, media, or project
  history changes are included here.
- Before release, compare Home, About, Writing, Projects, Skills, and the long
  case studies on desktop and 375px in both themes, at 200% zoom and with
  reduced motion enabled.

## Checkpoint 4/4 — Required Current-Version Walkthrough Media (Pre-Deployment)

### Scope and version boundary

This media work is part of the existing **Checkpoint 4/4: Quality Assurance & Release Preparation**. It does not create a fifth checkpoint, authorize a production release, or alter the completed historical archives.

- **Current DIDT project:** Replace the default working-app demonstration only after a verified updated native build and recording are approved. Retain the existing recording as historical evidence without overwriting its bytes. The September 2026 historical DIDT page remains independent.
- **Current Developer Portfolio project:** Add a real walkthrough recorded from the final validated **unreleased redesign**, not the still-deployed older website. Integrate it with the current project page, not `/projects/portfolio/versions/2026-08`.
- **Historical Portfolio V2.0:** Keep the original August 2026 screenshot and December 15, 2026 live pre-redesign page captures together, with their distinct provenance and release labels; do not add the new-redesign walkthrough to the historical page.
- **Existing completed media:** The current Portfolio cover and full-homepage capture, plus the historical screenshot gallery, have passed the reported local build/browser QA. Preserve the image assets and capture manifests.

### Required media deliverable A — Updated DIDT walkthrough (pending)

- [ ] Confirm native-device acceptance and identify the **actual** validated DIDT build/version. Do not infer TestFlight distribution from source or build output.
- [ ] Capture authentic screen interactions from that build: Today, boolean and quantitative check-ins, correction/undo, habit creation/editing, History and insights, lifecycle recovery, and supported theme/navigation changes. Omit unsupported or unverified flows.
- [ ] Keep recordings free from real user information, personal credentials, notification secrets, and private account data; use a controlled demo account.
- [ ] Produce an optimized playback file and a matching poster derived from the recording; record capture date, build provenance, dimensions, and SHA-256 hashes. Use new asset paths rather than overwriting the old video/poster.
- [ ] Update only the **current** DIDT `media.demoVideo`, poster, description, and version-specific copy once accepted. Move the previously current recording into the historical-demo presentation if not already present; retain its original bytes and the `#project-demo` Demo CTA.
- [ ] Verify native player controls, accessible heading/description, playback on desktop and mobile browsers, and no regressions in the September 2026 historical page.

### Required media deliverable B — Redesigned Portfolio walkthrough (pending)

- [ ] Record a concise **60–90 second** walkthrough from the final local/preview production build of the redesigned website, after layout and motion are accepted. Do not use production `christopherlu.dev` until the redesign is deployed.
- [ ] Show the new homepage and its motion, project discovery, current Portfolio case study and historical gallery, Skills navigation, Writing page, light/dark themes, and mobile responsive layout. Avoid inactive or unfinished features.
- [ ] Follow a suggested ~85-second sequence: 0–10 s Home; 10–25 s Projects; 25–40 s Portfolio case study/history; 40–52 s Skills; 52–63 s Writing; 63–73 s theme switching; 73–85 s mobile navigation. Adjust to the actual footage; do not claim exact times before recording.
- [ ] Export an optimized MP4 (H.264; AAC only if audio is included), a real poster frame, and optional captions/transcript if there is narration. Record capture date, source revision, dimensions, and SHA-256 hashes.
- [ ] Add the accepted recording to the **current** Portfolio case study through its existing `ProjectDemoVideo` component and `media.demoVideo`/poster fields, with a landscape layout and useful heading/description. Add a Demo CTA pointing to `#project-demo` only after its playback destination exists and works.
- [ ] Test native controls, loading, focus, 200% zoom, mobile/desktop playback, accessible descriptions, light/dark UI, and reduced motion where appropriate.

### Final release gate — both videos

- [ ] Both media files and poster images exist at registered paths and are verified against recorded fingerprints.
- [ ] Current Portfolio cover/full-page screenshots and all historical galleries remain correctly attributed; no historical media is replaced or silently reconstructed.
- [ ] DIDT's updated recording matches the actual accepted mobile release state, and the prior video remains accessible in history.
- [ ] Re-run targeted media/browser QA and full TypeScript, lint, formatting, production build, and dependency audit; record outcomes without assuming success.
- [ ] Complete broader responsive/accessibility/security checks and obtain **explicit approval** before merging or deploying the redesign.

**Status as of December 15, 2026:** Both walkthrough videos are pending. The current Portfolio homepage cover/full-page screenshot and historical eight-image gallery were locally captured and passed reported QA. No media recording, Git staging, commit, push, merge, or deployment is authorized by this roadmap entry.

### Walkthrough review disposition — December 15, 2026

The first automated local Portfolio browser walkthrough was recorded as a
review-only WebM, with a verified file hash, but **rejected after visual
review**. The transitions were jumpy and the pauses landed in whitespace
with page elements cut off. It is **not approved release media** and is not
registered in either current or historical project data. An intentionally
framed, manually directed recording remains required, as does the verified
new DIDT walkthrough. Both videos and their posters are still
**pre-deployment blockers**. Do not substitute the rejected draft.

## Checkpoint 4/4 — SEO Remediation and Release Acceptance

The December 15, 2026 read-only production-rendered baseline on review
commit `466c85f` found 17 high-priority SEO findings. The homepage was
clear; the audit identified non-home canonical errors and additional
metadata/indexing issues. The saved baseline is under Downloads, not in
the repository. The baseline does not establish real Google indexing or
field Core Web Vitals.

The scoped SEO correction assigns a distinct canonical URL, page title,
description, Open Graph URL and Twitter metadata to each named page,
including all current project and version-history routes. It adds those
case studies and history routes, Writing, and Education to the sitemap
without fabricated modification timestamps; Education receives a page-level
H1. No project content or media is changed.

SEO release acceptance remains pending until a fresh local production
build and the same 17-route rendered audit show no unresolved findings.
Run mobile and desktop Lighthouse for SEO, performance, accessibility and
best practices; record real results rather than inventing scores. Finish
responsive, keyboard, 200% zoom, light/dark and reduced-motion acceptance.
After final approved deployment, verify the production canonicals, sitemap,
robots directives, social previews, security headers and Search Console
indexing status. The updated Portfolio and DIDT videos remain required.
No additional checkpoint, merge, deployment or automatic release is authorized.

## Checkpoint 4/4 — Featured Card and Historical Portfolio Navigation Refinement

- Retain the established split-image Featured Work card. Use one accessible, keyboard-focusable link for the entire card rather than two redundant anchors; the CTA remains visible and is styled as text within the link. No unrelated project-card changes.
- Rename only the displayed historical Portfolio release label to **Developer Portfolio — August 2026**. Preserve `/projects/portfolio/versions/2026-08`, the pinned source revision and the original August image bytes. Existing filenames can retain their provenance-based names.
- Present dated pre-redesign captures in navbar order: Home (light/dark), About, Experience, Projects (directory/case study), Skills, Writing, Contact. Keep the original August preview as the final, clearly identified archival image.
- Experience and Contact are separately dated full-page captures of the public pre-redesign deployment, not reconstructions of the August 2026 source. Preserve original capture hashes and the manifest's original creation timestamp.
- Verify full-card mouse/keyboard navigation, ten-image gallery selection, fullscreen arrows/Escape/focus restoration, screen-width/mobile reflow, and source, production build, type, lint and dependency security checks before review-branch commit.
- Supplied mobile Lighthouse results for the local production build: Home 100/100/96/100, Projects 95/100/96/100, Portfolio detail 94/96/96/100, Skills 100/100/96/100, and Experience 100/100/96/100 (Performance/Accessibility/Best Practices/SEO). These are lab measurements, not deployed field metrics.
- Portfolio case study accessibility still reports a color-contrast issue; inspect the expanded affected elements and correct them before release. The local-only Vercel Analytics script 404 appears in the screenshots; verify production deployment behavior rather than suppressing the script merely to raise the Best Practices score.
- The automated Portfolio walkthrough remains rejected and both approved videos remain pre-deployment blockers. Do not merge or deploy without explicit release approval.

## Checkpoint 4/4 — Lighthouse Accessibility and Local Analytics Remediation

December 15, 2026 mobile Lighthouse evidence on
`/projects/portfolio`, in both themes, reported Accessibility 96,
Best Practices 96, and SEO 100. The two accessibility failures were:

- Completed status badge: 3.65:1 white/green contrast, below 4.5:1
  for its 12px text. Use an accessible green with white text.
- View full screenshot control: `aria-label` omitted the visible
  wording. Keep the visible wording in the accessible name.

Local browser errors included a missing `/favicon.ico` and an
`/_vercel/insights/script.js` request without the Vercel endpoint.
Provide the favicon and render Vercel Analytics only in a Vercel
deployment. Retain analytics on deployed previews and production.

The first case-study image is the mobile LCP candidate and receives
a high-priority fetch hint. Do not globally elevate image priority.

Acceptance remains pending until the local production build and
Lighthouse are rerun in both light and dark themes. Confirm the
Analytics endpoint on the actual hosted Vercel preview. The two
walkthrough videos, manual accessibility testing, security-header
verification, and explicit deployment approval remain outstanding.

## Checkpoint 4/4 — DIDT Current-Case-Study Content Reconciliation (December 19, 2026)

This content update describes the latest verified DIDT implementation without
representing development acceptance as a hosted release. The fixed Portfolio
checkpoint total remains **4/4**. No existing DIDT showcase or historical media
is replaced by this content-only revision.

### Verified source boundaries

- **Native regional preferences:** DIDT Mobile regional configuration closed
  at 9/9 on commit `42f6e4947fafc806415e6449088e8ef0c8c34969`.
  Isolated compatible-API acceptance and iOS/Android functional checks passed,
  including initial account setup, Settings edits, persistence across sign-in,
  account isolation, user-selected locale/date order/separator, and native
  History custom-range date selection. Canonical YYYY-MM-DD dates, timezone,
  tracking snapshots, and reminder timing remain unchanged. No production API
  enablement or public native release is inferred.
- **Foldable compatibility:** Mobile's following workstream is a fixed
  three-checkpoint/nine-step plan. Reviewed source commit
  `780299fc123d57bce91b32d66b69ac2f55b089fe` adds shared adaptive
  width and modal-layout primitives. Real fold/unfold, activity recreation,
  device accessibility, and final mobile security/release QA remain open.
  Shared-layout tests are not native foldable certification.
- **Backend:** Reviewed security candidate
  `aedeb55883e3fafaac2c9b499ea69526327eb74a` has local restricted-role
  PostgreSQL and concurrency acceptance. Remaining security/load work,
  hosted role/RLS and migration verification, account/client integration,
  and separately authorized Railway release are not complete.
- **Web:** The functional Next.js client has completed its earlier source
  security/dependency checkpoint; final shared account integration and
  hosted QA remain separate. Do not claim native regional preferences have
  already shipped in Web or imply complete platform parity.

### Current Portfolio file scope

- `data/projects.ts`: Refresh only the **current** DIDT description, impact,
  milestones, and highlights. Keep status **In Progress**, core tagline,
  product showcase media, existing Demo CTA, and private-repository notice.
- `data/engineering-stories/didt.ts`: Document the separation between
  account-owned date presentation and canonical tracking dates; distinguish
  isolated native/backend acceptance from future hosted release.
- `data/architecture/didt.ts`: Note regional preferences within the shared
  account API boundary, without changing the domain architecture.
- Leave `data/project-versions/didt-original-alpha.ts`, historical images,
  existing video, poster, and all other project data unchanged.

### Deferred media and release gate

- Record the **new** DIDT walkthrough only from the fully accepted native
  build after remaining compatibility and security gates. Preserve the
  earlier recording's bytes and add a verified historical-demo presentation
  before switching the primary video. Do not change `media.demoVideo`,
  poster, screenshot paths, or descriptions based on footage not yet recorded.
- Record the current redesigned Portfolio walkthrough separately. The prior
  rejected automated draft must not be used.
- When both recordings and posters are verified, integrate them in the
  existing **Checkpoint 4/4**, confirm playback and historical provenance,
  rerun full build, accessibility, browser/SEO, and security acceptance, then
  obtain **explicit approval** before merging or production deployment.

This reconciliation is a review-branch content change, not a claim that the
final native, backend, web integration, or production release gates are closed.

## Checkpoint 4/4 — DIDT Current Showcase Refresh (December 27, 2026)

The approved v4 still-image carousel replaces only the current DIDT media
references. The ten 1672 × 941 WebP compositions use genuine screenshots of the
reviewed iPhone 18 Pro simulator build, a fictional demonstration account, and
synthetic in-memory habit history. The native artifact reports version 1.1.0;
**v4 identifies the showcase media revision**, not an application release.
The captures are not evidence of hosted Backend acceptance or production release.

- Capture source baseline: `0befa873a0b56540ba7da2885968b6962a337350`.
- Reviewed candidate source SHA-256:
  `38624d7a4ad27eb817f43b5406926a0e8420a0a50f170e5a9da11057a3b5786e`.
- Signed simulator artifact receipt SHA-256:
  `6d2b9fda02b0772e30b32d62cd1cabe296fb244a27e9a98790f57d492975db08`.
- The ten approved images cover Today, quantitative tracking, History Overview
  and Calendar, habit creation, sign-in, account registration, initial regional
  setup, regional preferences, and appearance. The tracking composition includes
  an enlarged crop of the real quantity controls. The Today image is the cover.
- Preserve every v3 asset, the original alpha snapshot, existing walkthrough and
  poster, demo description, and unrelated project content. The current disclosure
  identifies the existing recording as earlier footage, not the refreshed build.
- This still-image refresh is separately approved; the new DIDT and Portfolio
  video recordings, playback acceptance, final native and cross-client gates,
  and explicit production release approval remain outstanding. No merge or
  deployment is authorized by this change.

Rerun source checks, production build, dependency audits, local asset and route
checks, and the carousel's mouse, keyboard, fullscreen and responsive acceptance
before scoped review-branch delivery. Hosted preview acceptance remains separate.

## Checkpoint 4/4 — Portfolio Walkthrough and Historical Carousel Labels (December 28, 2026)

- The approved focused V3 Portfolio tour was captured from the local production
  build at review commit `29155a58235967322151e31d319a738b60e5240c`.
  The source recording included the local homepage grammar correction. It covers
  nine selected desktop routes, one current DIDT carousel interaction, the
  previous DIDT release, and a short responsive home/menu segment.
- Integrate the original approved 120.9-second silent H.264 recording and its
  authentic poster as new Portfolio assets. The video is 1600 × 900 (16:9),
  25 fps; mobile footage remains centered in the landscape frame without
  stretching. The shared landscape player uses a 16:9 frame. The DIDT app
  recordings retain their portrait presentation, source and poster.
- The earlier DIDT release receives seven descriptive selector labels and
  corresponding accessible names only. Its historical screenshot URLs,
  captions, order, original demo, poster, and engineering content are preserved.
  This is a presentation-metadata improvement, not a historical content refresh.
  The approved recording predates the historical selector-label improvement.
- The integration guard validates the source capture manifest, actual encoded
  dimensions, media hashes, rendered labels, local playback, and preserved
  original media. The new DIDT recording and final hosted release acceptance
  remain pending; no production release is implied.
