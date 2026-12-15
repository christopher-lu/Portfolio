# Current Portfolio and DIDT media handoff — Checkpoint 4/4

The website already has a reusable `ProjectDemoVideo` component and an
accessible `#project-demo` anchor. **No missing or rejected videos are
registered.** The historical August Portfolio and September DIDT archives
remain immutable.

## Approved final asset landing paths

- Current Portfolio: `public/videos/projects/portfolio-redesign-walkthrough.mp4`
  and `public/images/projects/portfolio-redesign-walkthrough-poster.jpg`.
- Current DIDT: `public/videos/projects/didt-updated-walkthrough.mp4`
  and `public/images/projects/didt-updated-walkthrough-poster.jpg`.

These are _reserved paths, not existing assets_. Do not add references to them
until each approved file exists and has been fingerprinted. Prefer H.264 MP4,
a real poster from the final recording and, where speech is present, captions.

## Final integration contract

1. Verify native DIDT build/recording provenance and visually approve the
   newly recorded Portfolio tour; neither older version is to be overwritten.
2. Put the accepted files at the paths above and record SHA-256, recording
   date, platform/build version, dimensions and duration.
3. In the **current project** entry in `data/projects.ts`, set
   `media.demoVideo`, `media.poster`, `media.demoVideoHeading`,
   `media.demoVideoDescription`, and `media.demoVideoLayout`. For Portfolio
   optionally add a public Demo resource linking to
   `/projects/portfolio#project-demo`, **only after** the actual player works.
4. For DIDT, preserve its earlier recording and poster at their original
   paths, keep the current `#project-demo` action, and record the older version
   in the existing historical-demo collection as appropriate.
5. Test actual player controls, desktop/mobile streaming, keyboard access,
   captions when applicable, load time, video posters, and both historical
   pages. Run typecheck, lint, build, dependency audit and browser QA again.

A media file alone does not dynamically register itself in a Next.js project
record. The final integration is a small **explicit data update**, not a
background or automatic deployment. Both video tasks remain blocked until
final media is approved.
