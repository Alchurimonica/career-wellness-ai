# Career & Wellness AI — local-first PWA (v5.1)

A mobile-first personal planner for working professionals, students and job switchers. No login, backend, API key or cloud database is required. This is a separate open-source-ready implementation; the former private hosted site is unchanged. The new version runs entirely in the browser.

## Getting started
1. Run a local static development server from the folder containing index.html:
   ```sh
   python -m http.server 8000
   ```
2. Open http://localhost:8000 in a regular browser. Configure your preferred name, target role, skills, work location, shift and study time.
3. To deploy to GitHub Pages: create a repository, upload the contents of this folder (including index.html and manifest.webmanifest), then enable GitHub Pages from the repository Settings > Pages, selecting your main branch and root folder. Open the URL shown by GitHub after publication. A public repository/page exposes only the application files, not records in the browser. For private repository Pages availability, check your GitHub plan/settings.
4. Alternatively, use any HTTPS static host, such as Cloudflare Pages. Build command: none. Output directory: this folder.
5. Open the published URL directly in Chrome on Android; use the browser install menu or the in-app Install app button. On iPhone open in Safari > Share > Add to Home Screen. PWA paths are relative so a GitHub project subdirectory works. Installability still needs a real device test.

## Personalization and preparation
Select Data Analyst, Generative AI Analyst, Data + Generative AI, Business Analyst, Software Developer, or Data Engineer. Each named track has an original curated technical curriculum (8 weeks, or 12 weeks for the combined track), a daily learning task, supporting practice and English/career activity. A custom career option builds a structured plan based on the job title and topics entered by the user, rather than pretending to generate specialized content for an arbitrary profession.

The completion percentage is calculated from the number of checked primary learning tasks in the complete roadmap divided by the total planned daily learning tasks. Reviews count as learning tasks. Recovery-only days do not count toward the learning numerator. The percentage measures recorded activity, not proficiency. Use the mock tests to assess understanding. Each named track has three 5-question original quizzes, per-attempt scores, answer explanations and history. The custom track has general learning and interview-readiness quizzes, not automatically generated industry certification questions. All tests can be retaken. Changing role restores that track's previous roadmap where available; changes to dates or custom topics can affect which tasks count.

## Included modules
- Personalized onboarding and dashboard, monthly rotational shift schedule and daily timetable.
- Role-specific roadmaps, study activity, English practice, mock tests and mobile study resources.
- Study calendar with configurable reminders, ICS export for calendar notifications.
- Wellness log, meal and protein/vitamin tracking with optional reference estimates.
- Career tracking, job search links, project milestones and resume workspace.
- Notes and locally saved PDFs; JSON record backup and PDF download.
- Optional external coach prompt. No AI API is invoked, and no records are sent automatically. Nutrition estimates are not medical advice.

## Storage and privacy
All records are stored in the current browser's localStorage; PDFs use IndexedDB. The service worker caches app assets only. On different devices, users have independent records, not shared cloud accounts. People using the same browser profile can access the same local records. Anyone with an accessible public app URL can open the app; there is no authorization or cross-device sync. Do not add sensitive data to the Git repository, nor publish real user backups. Clearing website data, uninstalling, private browsing restrictions, storage eviction, or changing origin may remove records. Export backups regularly and download PDFs separately.
The old hosted app used server-side identity storage. Export its JSON backup in Coach if needed, then import into the new version; PDFs need to be downloaded from the old app and uploaded separately. The ZIP doesn't include those files or records. Existing personal settings have been removed from code.

## Tests
- All JavaScript files can be checked using node --check.
- Run `node tests/smoke.cjs` to test role plans, progress, test scoring and history, template rendering, local record saving and career switching with lightweight browser mocks.
- Real browser verification of first-use onboarding, account-free PDF storage and viewing, mobile installation, offline reload, UI interaction, font/layout and notifications must still be performed after hosting.
- Reminders inside the app work while it is open subject to browser permission. Export the calendar events to a phone calendar for reminders when the app is closed.

## White theme (v5.1)
White surfaces, neutral gray text/borders and high-contrast slate controls are used on desktop and mobile, including the PWA theme and splash background. This update forces light mode and keeps the same data storage keys; the original installed app icon is unchanged.
