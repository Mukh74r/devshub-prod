# Contributing to DevsHub

Thank you for your interest in contributing to **DevsHub**, the open-source platform for conducting and participating in global online hackathons!

Whether you are fixing a bug, adding a new judging rubric model, improving accessibility, or proposing architectural enhancements, your help is warmly welcomed.

---

## 🌟 Code of Conduct

DevsHub adheres to the [Contributor Covenant](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to `opensource@devshub.io`.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v20.x` or `v22.x+`
- **npm**: `v10.x+` (or `pnpm` / `yarn` / `bun`)
- **Git**

### 1. Fork & Clone the Repository
```bash
# Clone your fork
git clone https://github.com/<your-username>/devshub-prod.git
cd devshub-prod
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the application running.

---

## 🏗️ Project Architecture

```text
devshub-prod/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind CSS v4 design tokens and theme rules
│   │   ├── layout.tsx           # Global RootLayout with HackathonProvider
│   │   └── page.tsx             # Main orchestrator page across views
│   ├── components/
│   │   ├── common/              # SVG brand icons & reusable helpers
│   │   ├── hackathons/          # HackathonCard, Filter, and HackathonDetailView (8 tabs)
│   │   ├── judging/             # JudgingPortal & Rubric scoring sliders
│   │   ├── layout/              # Navbar, Footer, and NotificationDrawer
│   │   ├── leaderboard/         # LeaderboardView & Top 3 Podium
│   │   ├── organizer/           # OrganizerDashboard & CreateHackathonModal
│   │   ├── submissions/         # SubmissionPortal, ProjectCard, and ProjectDetailModal
│   │   └── teams/               # TeamFinder & CreateTeamModal
│   ├── context/
│   │   └── HackathonContext.tsx # Central state management & LocalStorage persistence
│   ├── lib/
│   │   ├── data.ts              # Seed data for hackathons, teams, and submissions
│   │   └── utils.ts             # Utility helpers (formatPrizeAmount, cn)
│   └── types/
│       └── index.ts             # TypeScript domain interfaces
```

---

## 🔄 Development Workflow

1. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
2. **Make your changes**: Ensure clean TypeScript types and avoid `any`.
3. **Validate the build**:
   ```bash
   npm run build
   npm run lint
   ```
4. **Commit with Conventional Commits**:
   - `feat: add export to CSV in organizer dashboard`
   - `fix: resolve countdown timer timezone offset`
   - `docs: update setup guide in README`
5. **Push and Open a Pull Request**:
   ```bash
   git push origin feature/your-feature-name
   ```

---

## 💡 How to Contribute

- **Feature Requests**: Open an issue with the tag `[Feature Request]` detailing the user story.
- **Bug Fixes**: Open an issue or PR with reproduction steps.
- **Translations / i18n**: We welcome multilingual localization support for global developers.
- **UI & UX Improvements**: Make sure design changes follow the modern slate & indigo theme.

Thank you for helping build an open, accessible hackathon ecosystem for everyone! 🚀
