# 🚀 DevsHub — The Open Source Hackathon Platform

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.3.1-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Ko-Fi](https://img.shields.io/badge/Ko--fi-Support%20Project-F16061?logo=ko-fi&logoColor=white)](https://ko-fi.com/Q6U6253YC2)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**An open, end-to-end platform for organizing and competing in global online hackathons.**

[Explore Features](#-features) • [Getting Started](#-getting-started) • [Architecture](#-architecture) • [Support on Ko-fi](#-support-the-project) • [Contributing](#-contributing) • [License](#-license)

<br />

<a href="https://ko-fi.com/Q6U6253YC2">
  <img src="https://storage.ko-fi.com/cdn/kofi2.png?v=3" height="42" alt="Buy Me a Coffee at ko-fi.com" />
</a>

</div>

---

## 💡 About DevsHub

**DevsHub** is an open-source platform designed to make running and participating in virtual hackathons seamless, transparent, and engaging for everyone worldwide.

Whether you're an **organizer** hosting a global AI or Web3 hackathon with custom rubric scoring, a **builder** looking for teammates to form a squad, or a **judge** evaluating projects across weighted criteria—DevsHub gives you the complete toolkit.

---

## ✨ Features

### 🔍 For Participants & Hackers
- **Hackathon Discovery Hub**: Browse live, upcoming, and past hackathons with smart filters (Tracks, Prize Pool size, Deadline, Mode).
- **Interactive Hackathon Hub**: 8 sub-views covering Overviews, Prize breakdowns, Milestone timeline with live countdown timer, Squad matchmaking, Project showcase, Rules, and Organizer broadcasts.
- **Squad Matchmaking ("Teammate Finder")**: Search teams looking for specific skills (*Frontend, Backend, AI/ML, Smart Contracts, UI/UX*), or post your own open roles.
- **Interactive Project Submission Portal**: 4-step wizard for project title, elevator pitch, product story, GitHub repo validation, live demo URLs, and video walkthroughs with celebratory confetti.
- **Showcase & Community Voting**: Discover submitted projects, launch live demos, inspect code repositories, and cast community upvotes.

### 🛠️ For Organizers
- **Hackathon Creation Wizard**: Launch new online hackathons with custom prize structures, challenge tracks, timeline milestones, starter kits, and sponsor tiers.
- **Organizer Command Center**: Real-time telemetry on enrolled builders, submissions, squads, and active prize pools.
- **Submission Workflow Management**: Review incoming projects, verify repository links, advance statuses (*Under Review ➔ Finalist ➔ Winner*), and assign judges.
- **Live Broadcast Feed**: Send pinned announcements and deadline reminders to all participants.

### ⚖️ For Judges
- **Rubric-Based Scoring Portal**: Evaluate submissions across weighted dimensions (*Innovation, Technical Execution, Real-World Impact, UX Polish, Demo Presentation*).
- **Automated Score Calculations**: Normalized scores and rankings calculated dynamically.
- **Feedback Workspace**: Provide constructive technical feedback for hacker teams alongside private notes for organizers.

### 🏆 Global Arena & Hall of Fame
- **Winners Podium**: Dynamic 1st, 2nd, and 3rd place trophy showcase with prize allocations.
- **Leaderboard Table**: Ranked standings sorted by judge evaluations and community votes.
- **Builder Hall of Fame**: Top hacker profiles ranked by lifetime wins and hackathons completed.

---

## ☕ Support the Project

DevsHub is a free and open-source project built for the global developer community. If you find this platform helpful, consider supporting our ongoing development, hosting, and server infrastructure on **Ko-fi**:

<div align="center">

[![Support on Ko-fi](https://img.shields.io/badge/Support%20me%20on-Ko--fi-ff5e5b?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/Q6U6253YC2)

👉 **[https://ko-fi.com/Q6U6253YC2](https://ko-fi.com/Q6U6253YC2)**

</div>

Your support helps us keep the platform open, add AI evaluation features, and provide free tools for students and open-source organizers worldwide!

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version `v20.x` or `v22.x+`)
- [npm](https://www.npmjs.com/) (version `10.x+`)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Mukh74r/devshub-prod.git
   cd devshub-prod
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view DevsHub live.

---

## 🧱 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVG Brand Icons
- **Celebration Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **State & Storage**: React Context + Browser `LocalStorage` persistence
- **Funding & Support**: [Ko-fi Widget & Sponsorships](https://ko-fi.com/Q6U6253YC2)

---

## 📂 Project Structure

```text
devshub-prod/
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens & dark slate theme styles
│   │   ├── layout.tsx           # Global RootLayout with HackathonProvider
│   │   └── page.tsx             # Main application orchestrator & views
│   ├── components/
│   │   ├── common/              # SVG brand icons (GitHub, Twitter, Discord, Ko-fi) & KofiWidget
│   │   ├── hackathons/          # HackathonCard, Filter & 8-tab DetailView
│   │   ├── judging/             # JudgingPortal & Rubric sliders
│   │   ├── layout/              # Navbar, Footer & NotificationDrawer
│   │   ├── leaderboard/         # LeaderboardView & Top 3 Podium
│   │   ├── organizer/           # OrganizerDashboard & CreateHackathonModal
│   │   ├── submissions/         # SubmissionPortal, ProjectCard & DetailModal
│   │   └── teams/               # TeamFinder & CreateTeamModal
│   ├── context/
│   │   └── HackathonContext.tsx # Central state management & LocalStorage persistence
│   ├── lib/
│   │   ├── data.ts              # Seed hackathons, users, teams & submissions
│   │   └── utils.ts             # Utility helpers (formatPrizeAmount, cn)
│   └── types/
│       └── index.ts             # TypeScript domain models
├── public/                      # Static assets & favicons
├── CONTRIBUTING.md               # Open source contribution guidelines
├── CODE_OF_CONDUCT.md           # Contributor code of conduct
├── LICENSE                      # MIT Open Source License
└── package.json
```

---

## 👥 Multi-Role Persona Switcher

DevsHub includes a built-in **Role Switcher** in the top navigation bar. You can switch between roles in one click:
- **Participant** (`Alex Chen`): Browse hackathons, register, find squads, and submit projects.
- **Organizer** (`Sarah Jenkins`): Manage submissions, host hackathons, and post announcements.
- **Judge** (`Dr. Marcus Vance`): Evaluate projects on the rubric scoring matrix.

---

## 🤝 Contributing

Contributions are what make the open-source community an incredible place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please check out our [Contributing Guide](CONTRIBUTING.md) to get started.

---

## 📄 License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.
