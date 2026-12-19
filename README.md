# Career & Wellness AI

**A personal career, study and wellness companion — v5.1**

Career & Wellness AI is a mobile-first, local-first Progressive Web App (PWA) for working professionals, students and job switchers. Plan your learning around rotational work shifts, prepare for your next job, and track daily wellness in one place.

## Open the app

**[Launch Career & Wellness AI](https://alchurimonica.github.io/career-wellness-ai/)**

Open the GitHub Pages address on your mobile or desktop browser. No login, installation fee, AI API key, backend or cloud database is required for the tracking features.

## Getting started

1. Open the app using the link above.
2. Enter your preferred name, existing skills, job target and work location.
3. Configure your monthly shift, commute and available study time.
4. Follow the personalized roadmap, complete daily tasks and take mock tests.
5. Export regular backups to keep a copy of your records.

## Key features

| Module | Functionality |
| --- | --- |
| Personal dashboard | Personalized onboarding, daily overview and progress |
| Study planner | Role-based roadmaps, daily tasks, English practice and learning resources |
| Mock tests | Scores, answer explanations, retakes and attempt history |
| Shift planner | Monthly rotational shifts, flexible daily timetable and recovery days |
| Calendar | Configurable study reminders and calendar event (ICS) export |
| Wellness | Meal, protein and vitamin logs with optional reference estimates |
| Career | Job search links, application tracking, project milestones and resume workspace |
| Notes & PDFs | Local document storage, notes and downloads |
| Data management | Export and import JSON record backups |
| AI coach | Optional prompts for an external AI chat; no direct AI API integration |

## Career roadmaps

Choose from the following supported tracks:

- Data Analyst
- Generative AI Analyst
- Data Analyst + Generative AI
- Business Analyst
- Software Developer
- Data Engineer
- Custom career preference

Named role tracks contain original curated learning plans of eight weeks, or twelve weeks for the combined track. A custom roadmap is created using the job title and learning topics entered by the user.

The completion percentage reflects checked primary learning tasks divided by all planned primary learning tasks. Review days count; recovery-only days do not count toward completed learning tasks. Progress measures recorded activity, not mastery. Each named track includes three five-question mock tests, explanations and attempt history. The custom track provides general learning and interview-readiness quizzes, not specialized certification exams. Switching career tracks restores the previous roadmap where available.

## Install on mobile

### Android

1. Open the published app directly in Google Chrome.
2. Open the three-dot browser menu.
3. Select **Install app** or **Add to Home screen**, if available.
4. Confirm and open the app from your home screen.

### iPhone

1. Open the published app in Safari.
2. Tap **Share**.
3. Select **Add to Home Screen** (enable **Open as Web App** if offered).
4. Tap **Add**.

The in-app Install app button also provides installation guidance. Browser and device support may vary; installation still needs verification on physical devices.

## What's new in v5.1

- Clean white theme with neutral gray borders and slate controls.
- White PWA splash background and mobile browser theme.
- Personalized career roadmaps and study completion percentages.
- Mock tests and performance history.
- Monthly shift-aware planning.
- Login-free, local-first architecture.
- Relative asset paths for GitHub Pages deployment.

The original app icon and existing storage keys are preserved.

## Technology stack

- HTML5, CSS3 and vanilla JavaScript
- Web App Manifest and service worker (PWA)
- LocalStorage for records and preferences
- IndexedDB for PDF storage
- GitHub Pages for static hosting

## Storage and privacy

The app runs in the browser. Records are stored in the current browser's LocalStorage and PDFs use IndexedDB. The service worker caches application assets only. Different devices have separate records; people using the same browser profile can access the same records.

The public website can be opened by anyone. There is no authentication, cloud synchronization or account-based isolation. Never commit personal backups, health information, resumes or sensitive documents to this public GitHub repository. Clearing site data, uninstalling, browser storage restrictions or moving to a different website origin may remove local records. Export JSON backups regularly and download PDFs separately.

For migration from the earlier private hosted app, export the JSON backup from Coach, then import into this version. Download and upload PDFs separately. The repository contains source code, not those personal records.

The external AI coach does not automatically send records or invoke an AI API. Nutrition estimates are reference values, not medical advice.

## Developer setup (optional)

Localhost is only for developers testing the source code on their own computer. It is not the public website address.

1. Clone the repository or download its source:

   ```sh
   git clone https://github.com/Alchurimonica/career-wellness-ai.git
   cd career-wellness-ai
   ```

2. Start a local static web server:

   ```sh
   python -m http.server 8000
   ```

3. Visit http://localhost:8000 in your browser.

No package installation, environment variables or build command is required.

## Deployment

This project is configured for static hosting. On GitHub, select **Settings → Pages → Deploy from a branch**, then **main → / (root)** and save. The expected published URL is the app link at the top of this README. Confirm deployment status in the repository's Actions tab. Alternatively, another HTTPS static host such as Cloudflare Pages can serve the root folder without a build command.

## Testing

- JavaScript syntax checks and dependency-free smoke tests for role plans, progress, quiz scoring/history, template rendering, career switching and simulated local record saving passed before deployment.
- Run the smoke tests locally:

  ```sh
  node tests/smoke.cjs
  ```

- Real-device/browser verification of onboarding, PDF storage and viewing, installation, offline behavior, layout and notifications remains pending.
- App reminders work while the app is open, subject to browser permission. Export ICS events to your phone's calendar for reminders when the app is closed.

See [TEST-REPORT.md](TEST-REPORT.md) for the implementation verification summary.
