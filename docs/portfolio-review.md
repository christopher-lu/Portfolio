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
