# Sagar Gupta - Portfolio

![GitHub stars](https://img.shields.io/github/stars/Sagargupta16/portfolio-react?style=flat-square&cacheSeconds=86400)
![GitHub forks](https://img.shields.io/github/forks/Sagargupta16/portfolio-react?style=flat-square&cacheSeconds=86400)
![License](https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square)
![Last Commit](https://img.shields.io/github/last-commit/Sagargupta16/portfolio-react?style=flat-square&cacheSeconds=86400)

[![CI/CD Pipeline](https://github.com/Sagargupta16/portfolio-react/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/Sagargupta16/portfolio-react/actions/workflows/ci-cd.yml)

![React Version](https://img.shields.io/badge/react-19-blue)
![TypeScript](https://img.shields.io/badge/typescript-strict-3178c6)
![Vite Version](https://img.shields.io/badge/vite-8-purple)
![Tailwind CSS](https://img.shields.io/badge/tailwindcss-v4-06b6d4)
![Tests](https://img.shields.io/badge/tests-68%20passing-22c55e)
![Version](https://img.shields.io/badge/version-4.24.2-2563eb)

**Live:** [sagargupta.online/portfolio-react](https://sagargupta.online/portfolio-react/)

---

## About

A minimal dark personal portfolio: near-black canvas, one blue accent family, flat bordered cards, and an ambient aurora-and-beams background. Every project card carries an animated SVG cover scene that shows how that project actually works. Built as a single-page scroll application with strict TypeScript, sections loaded near the viewport, data validation, and a persisted Full/Reduced motion preference.

Section and project detail links support reloads and browser history. Opening a project's details gives you a link you can share directly. Navigation loads the content before scrolling to its destination, while motion changes preserve form drafts, project filters, and keyboard focus.

---

## Tech Stack

| Category          | Technologies                                                                       |
| ----------------- | ---------------------------------------------------------------------------------- |
| **Core**          | React 19, TypeScript 7, Vite 8 (Rolldown), Tailwind CSS v4                         |
| **Animations**    | Motion (Framer Motion)                                                             |
| **Fonts**         | Bricolage Grotesque, Inter, Geist Mono, Instrument Serif, Yellowtail (self-hosted) |
| **Smooth Scroll** | Lenis (ReactLenis)                                                                 |
| **Icons**         | Lucide React, React Icons                                                          |
| **Contact**       | EmailJS                                                                            |
| **GitHub**        | Custom contribution heatmap (live API, no library)                                 |
| **Testing**       | Vitest 5, React Testing Library                                                    |
| **Code Quality**  | ESLint 10, typescript-eslint, jsx-a11y-x, Prettier                                 |
| **Deployment**    | GitHub Actions, GitHub Pages                                                       |

---

## Sections

| Section          | Features                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Hero**         | Logo tile, status badge, data-driven introduction, latest project and upstream contribution                                                                                                                                                                                                                                                                                          |
| **About**        | Character reveal, highlight cards with jargon tooltips, quick facts under the portrait                                                                                                                                                                                                                                                                                               |
| **Experience**   | Timeline of roles, each with an animated scene of what that role did; details modal with case-study briefs and a scene per engagement                                                                                                                                                                                                                                                |
| **Education**    | Academic timeline on the same card as Experience: institution logos, a CGPA label with rolling digits, coursework chips and accessible achievement disclosures                                                                                                                                                                                                                       |
| **Skills**       | Moving brand-icon rails under dashed category rules, every AWS service in one group (154 primary skills (174 with the three secondary rails); static chips in Reduced); a skill used in projects shows a count and opens them                                                                                                                                                        |
| **Projects**     | Filterable cards with status (Active, Beta, Complete, plus the synced version) and evidence badges; repo-accurate animated cover scenes for every project; detail sheet with an at-a-glance brief, live demos and a Copy link (`?project=<slug>`); open source digest (group chips, the five newest of a group, the whole list with search in a sheet); phones start with four cards |
| **Achievements** | Certifications with expiry state (auto-synced from Credly), badges sized to one visual height with up to three lines of name and a full-name tip, and competitions                                                                                                                                                                                                                   |
| **Focus Areas**  | Seven fact-based focus areas, Forward Deployed Engineering first across the full row with a wide scene, then an even grid; each card's scene shows the real mechanism, labels at the project covers' 8 px; links to related projects                                                                                                                                                 |
| **Stats**        | Highlights, impact, delivery and open-source counters, each with a small figure drawn from its own number; GitHub card with a contribution heatmap and languages; LeetCode rating curve and best rank; weekly sync                                                                                                                                                                   |
| **News**         | Dated milestones as a commit graph with stable hashes and a tint per type (titles up to two lines on desktop), filterable by type; runs of accepted answers fold into one line                                                                                                                                                                                                       |
| **Contact**      | Bounded EmailJS form with inline validation, a check that the sender's address can receive mail, error toast, a confirmation that plays a short `git push` log, a vCard download, and slide-to-email on phones                                                                                                                                                                       |
| **Site-wide**    | Ctrl+K command palette, "How it's built" annotation pins, swipe-to-close sheets on phones, and a machine view (`llms.txt`, `index.md`, `rss.xml`, vCard) generated at build                                                                                                                                                                                                          |
| **Footer**       | Four switchable scenes (Rooftop by default, Rush hour, Pictionary, Around me) that each answer the email control, a scene switcher with swipe on touch, the end line, hold-to-copy or slide-to-email, icon-only social links, and the Simple Analytics text badge its free plan requires                                                                                             |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Sagargupta16/portfolio-react.git
cd portfolio-react

# Install dependencies (requires pnpm >=11, Node >=26)
pnpm install

# Start dev server (port 3000)
pnpm dev

# Run tests
pnpm test

# Production build
pnpm build
```

For a file map, editing recipes, and contribution checks, read the [contributor guide](CONTRIBUTING.md).

## Scripts

| Command              | Description                                    |
| -------------------- | ---------------------------------------------- |
| `pnpm dev`           | Start development server                       |
| `pnpm build`         | Validate data and build to `/build`            |
| `pnpm preview`       | Preview production build                       |
| `pnpm test`          | Run 68 focused Vitest tests                    |
| `pnpm validate:data` | Validate JSON schemas and cross-file rules     |
| `pnpm lint`          | ESLint app and scripts (zero warnings)         |
| `pnpm lint:fix`      | ESLint with auto-fix                           |
| `pnpm format`        | Prettier format all files                      |
| `pnpm format:check`  | Verify formatting without writing              |
| `pnpm type-check`    | TypeScript strict-mode checking                |
| `pnpm check`         | Run format, lint, types, tests, and data gates |
| `pnpm fetch:resume`  | Fetch and pre-render the latest released CV    |
| `pnpm brand:icons`   | Regenerate the favicons from the Maker mark    |
| `pnpm clean`         | Remove build artifacts and cache               |

---

## Project Structure

```
data/                                  # JSON content files (edit these to customize)
├── personal.json
├── experience.json
├── education.json
├── skills.json
├── projects.json
├── achievements.json
├── services.json
├── news.json
├── sections.json
├── glossary.json
├── annotations.json
├── ui.json
└── contact.json
src/
├── __tests__/                         # Navigation, real form/filter, accessibility, utility, and data tests
├── assets/
│   ├── brand/                         # Maker mark drawing, About bust, mascot frames
│   ├── footer/                        # Footer scene art: cast sprite strips, two backdrops, provenance README
│   └── logos/                         # Experience and education logos
├── components/
│   ├── common/                        # ErrorBoundary
│   ├── layout/
│   │   ├── AmbientBackground.tsx      # Aurora glows + dot lattice + light beams
│   │   ├── Header/                    # Hero (split into sub-components)
│   │   ├── Navigation/                # Nav + DesktopNav (+ More menu) + MobileMenu (page map)
│   │   ├── Footer/                    # Footer, FooterStage (loads and swaps scenes), HoldToCopy, SlideToContact, FooterSocial
│   │   │   └── scenes/                # types.ts contract, registry.ts, one folder per scene, cast/ sprite engine
│   │   ├── DeferredSection.tsx        # Stable anchors + lazy loading/error boundaries
│   │   └── PageSection.tsx            # Shared section heading and content layout
│   └── ui/
│       ├── CharacterReveal.tsx        # Spring char-by-char animation (word-wrapped)
│       ├── DevAvatar.tsx              # About avatar: monogram + orbit of real stack glyphs
│       ├── GlassCard.tsx              # Flat card with optional pointer tilt
│       ├── MotionPreferenceControl.tsx # Persisted Full/Reduced motion toggle
│       ├── TechTag.tsx                # Reusable skill/tech tag
│       ├── VariantSwitcher.tsx        # Arrows, dots and a name for choosing between versions of a section
│       └── ...
├── constants/
│   ├── annotations.ts                 # "How it's built" pin ids and selectors
│   ├── sections.ts                    # Section IDs, labels, order, and surfaces
│   └── theme.ts                       # Centralized colors, fonts, spacing
├── data/                              # Domain-specific typed JSON accessors
│   ├── personal.ts
│   ├── projects.ts
│   ├── sections.ts                    # getSectionCopy: section headings
│   └── ...
├── hooks/                             # Breakpoint, focus, section-navigation, and motion providers; off-screen loop pause, on-demand Lenis, scene clock, useStoredChoice (a remembered choice from a fixed list)
├── pages/                             # 10 page sections (each split into sub-files)
│   ├── about/
│   ├── experience/
│   ├── education/
│   ├── skill/
│   ├── projects/                      # Projects.tsx, filters, cards, and detail modal
│   │   └── covers/                    # Cover registry, lazy scene families, shared kit/
│   ├── achievement/
│   ├── services/
│   │   └── animations/                # 7 service card animations: 80x112 beside the copy, 160x80 on phones and for the lead card
│   ├── stats/                         # Stats.tsx, impact figures, and coding profiles
│   ├── news/                          # News.tsx: the dated commit-log feed
│   └── contact/
├── types/
│   └── index.ts                       # Data contracts
├── utils/
│   ├── animations.ts                  # Shared Motion variants
│   ├── projectMetadata.ts             # Project date parsing and link availability
│   ├── skillIcons.ts                  # Shared brand/concept icon registry
│   └── ...                            # Date ranges, social icons, and credential images
├── App.tsx                            # Stable Lenis root + viewport-deferred section boundaries
├── index.tsx                          # Entry point
└── index.css                          # Tailwind theme tokens + component classes
```

---

## Data-Driven Content

All portfolio content lives in JSON files under `data/` at the project root:

| File                | Content                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `personal.json`     | Name, intro, bio, impact, Stats band headings and tile copy (`stats`), languages, social profiles, site copy |
| `education.json`    | Degrees, institutions, CGPA                                                                                  |
| `experience.json`   | Professional experience + positions of responsibility                                                        |
| `skills.json`       | Categorized skills (8 primary incl. AWS + 3 secondary) and each category's display label (`categories`)      |
| `services.json`     | Focus areas, each with a stable `key` that selects its animation and icon                                    |
| `projects.json`     | Featured, collaborative, community, other projects, open source PRs, and community discussions               |
| `achievements.json` | Certifications, badges, competitions, coding stats (auto-synced)                                             |
| `news.json`         | Dated milestones for the News feed (the live-data sync adds merged PRs and accepted answers)                 |
| `sections.json`     | Each section's nav label, title, subtitle, More-menu blurb and in-section copy, keyed by section id          |
| `ui.json`           | Site chrome copy: nav, hero buttons, footer, palette, CV viewer, notes, error and loading states             |
| `glossary.json`     | Jargon tooltip terms, the phrases they match, and their definitions                                          |
| `annotations.json`  | "How it's built" pin titles and bodies, keyed by the pin ids in `src/constants/annotations.ts`               |
| `contact.json`      | Contact options + EmailJS config                                                                             |

Domain modules under `src/data/` expose typed getters without forcing every JSON file into the initial bundle. The entry chunk reads the few fields of `personal.json`, `ui.json` and `sections.json` it shows from `@data/copyShell`, a slice the build makes (`src/data/copyShellPlugin.js`), and the build fails if a full file lands in it again. `scripts/validate-data.js` enforces required fields, unique IDs and URLs, status/date rules, consistent repository stars, credential fields, and exact project-cover parity. It also requires a heading in `sections.json` for every section registered in `src/constants/sections.ts`, in page order and with at most one `*accent*` word; only known `{name}` placeholders in the Stats tile notes; a label for every skill category; a unique service `key` registered in `ServiceAnimation.tsx`; one glossary term per matched phrase; an `annotations.json` entry for every pin id; a valid IANA `personal.timezone`; project dates in the "September 2026" form; and demo copy (`projects.json` `demos`) for every demo in `demoRegistry.ts`. Existing text and metadata can usually be updated in JSON alone. Adding or removing a project also requires a matching cover registration; follow the [project editing recipe](CONTRIBUTING.md#add-or-remove-a-project).

Each project sets a `status` (`active`, `beta` or `complete`) by hand. For active and beta projects, `scripts/sync-live-data.js` keeps `version` current every week: it takes the higher of the latest release tag and the root manifest version, and writes it only when it is higher than the stored one. A project whose live link is an npm package page shows the registry's latest published version instead, since that is what the link installs.

Certifications are synced from Credly by a weekly GitHub Actions workflow (`sync-credly.yml`). Like the live-data sync, it validates the data, then opens or updates a pull request for review instead of pushing to `main`. It never writes an empty badge list, and writes a shorter one only when a manual run sets `allow_fewer`.

---

## Environment Variables

Copy `.env.example` to `.env.local` only if you want to override the optional analytics toggle:

- `VITE_ANALYTICS_ENABLED` - set to `false` to skip Simple Analytics and Google Analytics

EmailJS browser identifiers are public client configuration and live in `data/contact.json` with the contact content. Never place secrets in client-side Vite variables.

## Motion Preference

The floating control at the bottom-left toggles between two persisted modes: **Full** is the default and enables the complete visual treatment regardless of the OS setting, and **Reduced** disables smooth scrolling and freezes looping/decorative movement while keeping project and service artwork visible.

---

## Deployment

Automated via GitHub Actions CI/CD pipeline (all actions pinned to SHA hashes):

1. Install dependencies from the frozen lockfile
2. Check Prettier formatting
3. Lint application code and Node scripts with zero warnings
4. Run strict TypeScript checking
5. Validate JSON schemas and cross-file invariants
6. Run all 68 focused tests
7. Audit all dependencies for high and critical advisories and verify the [local picomatch fix](CONTRIBUTING.md#dependency-audit)
8. Fetch and pre-render the latest resume only for deployment builds
9. Build and deploy to GitHub Pages only from verified `main` artifacts

Pull requests run every code/data gate and a production build without depending on the external resume release. A push to `main` deploys, and so does a manual run on `main`. The resume check is scheduled every six hours, and GitHub runs it about twice a day in practice: a scheduled run compares the release tag of the CV the live site serves with the latest `latex-resume` release, and rebuilds the CV and deploys only when that tag has changed.

The two weekly bot workflows (`sync-live-data.yml`, `sync-credly.yml`) never push to `main`. Each runs in two jobs, so the write token never meets npm code: `sync` installs dependencies and runs the sync script with a read-only token and no stored git credential, then passes the changed data files on as an artifact; `open-pr` runs no npm code and alone holds the write token to push a bot branch, open or update its PR, and dispatch CI on that branch. This gives the PR a `ci` check even when GitHub holds its own pull request run for approval. Deployment runs only on `main`.

A complete refresh with no changes closes a pending bot PR. If a live-data source is unavailable while a PR is open, the workflow adds the changes it did get on top of that PR, so the PR keeps its pending values from the missing source; when they do not apply cleanly, it leaves the PR as it is. If there is no open PR, the workflow can still open one with changes from the sources it reached.

---

## More Projects

| Project                                                                                | Description                                                             |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [claude-cost-optimizer](https://github.com/Sagargupta16/claude-cost-optimizer)         | Claude Code cost strategies, benchmarks and the claude-rate CLI         |
| [Ledger Sync](https://github.com/Sagargupta16/ledger-sync)                             | Self-hosted personal finance dashboard built from Excel bank statements |
| [InstagramLikesLeaderboard](https://github.com/Sagargupta16/InstagramLikesLeaderboard) | Browser tool showing who likes your Instagram posts the most            |
| [LeetCode Rating Predictor](https://github.com/Sagargupta16/LeetCode_Rating_Predictor) | Full-stack ML-powered LeetCode contest rating predictor                 |

---

## License

GPL-3.0 -- see [LICENSE](LICENSE) for details.
