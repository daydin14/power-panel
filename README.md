# Dave's Power Panel ⚡ DP²

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![daisyUI](https://img.shields.io/badge/daisyUI-1ad1a5?style=for-the-badge&logo=daisyui&logoColor=white)](https://daisyui.com/)

A handbook, field-tool, and learning platform for electricians — apprentice
to journeyman. Learn the theory, look up the term, run the calculation,
follow the procedure, all in one panel.

## Sections

**Learn** — Ohmbook (theories & fundamentals) · Spark Notes (glossary) ·
Circuit Academy (quizzes, flashcards, exam prep) · Junction (scenarios &
wiring diagrams)

**Field Tools** — Load Calc (calculators) · Codebook (NEC summaries &
tables) · WireGuide (step-by-step how-tos) · Grounded (troubleshooting &
safety) · Toolbelt (checklists & templates)

## Principles

- **$0 running cost** — static site, no backend, works offline (PWA)
- **Accuracy is the product** — calculator formulas unit-tested against
  known values; code tables tagged with their NEC edition; plain-English
  summaries in our own words, NEC article numbers cited as references
- **Plain English** — written for apprentices learning the trade
- **Your data is yours** — progress/checklists in your browser, JSON
  export/import

> Educational reference only. Verify against the adopted code and your
> local AHJ. De-energize and test before work.

See [SPEC.md](SPEC.md) for the full plan and phases. Built in phases,
one pull request per phase.

🤖 Built with Muse

## Phase status

- **Phase 1 (v0.1.0) — built:** app shell with DP² branding, theme
  toggle + theme chooser, global search, PWA offline install;
  **Ohmbook** (11 plain-English articles), **Load Calc** (Ohm's law
  wheel, voltage drop, conduit fill, box fill, wire & breaker sizing —
  all with worked solutions), **Spark Notes** (100+ glossary terms).
  JSON export/import of user data in Settings.
- **Phase 2 (v0.2.0) — built:** **Circuit Academy** (160+ question bank
  across 10 topics with explanations, topic/timed drills, flashcards with
  mastery tracking, tape-measure / wire-color / gauge↔breaker games,
  daily drill, streaks, progress dashboard) and **Codebook** (12 NEC-2023
  quick tables: ampacity, color codes for 120/240 + 208Y/120 + 480Y/277,
  burial depths, support distances, GFCI/AFCI by room, working clearances,
  receptacle spacing, standard breaker sizes, box-fill allowances).
  User-data schema migrated v1 → v2 (progress added, nothing lost).
- **Polish (v0.3.1):** two-row desktop header (all sections + search fit 1024px+), answered-quiz/game contrast, countable 1/16" tape ticks, Codebook deep-links clear filters and scroll, badge/checkbox contrast, theme dropdown closes on select, content-count home badges, diagram label/legend fixes, and PWA update checks (hourly + on-focus).
- **Polish 2 (v0.3.2):** quiz/game choice contrast, Home continue strip, Codebook filter polish, Settings/package version bump.

**Phase 3 (v0.3.0) — built:** **Junction** (7 interactive SVG wiring
diagrams — single-pole, 3-way, 4-way, GFCI line/load, receptacle
pigtail vs feed-through, subpanel feeder, ceiling fan/light — plus a
blueprint symbol decoder and scenario walkthroughs), **WireGuide**
(11 step-by-step procedures, safety rendered first), **Grounded**
(6 troubleshooting decision trees, meter guides, interactive LOTO
checklist, PPE/arc-flash basics), **Toolbelt** (checklist templates
with persisted check state + print/CSV/JSON export, panel schedule
builder, loadouts by job type). All nine sections live. User-data
schema migrated v2 → v3 (toolbelt added, nothing lost).

- **Polish 3 (v0.3.3):** tablet (768–1023px) section nav +
  search; mobile More menu so all nine sections are reachable; PWA
  updates prompt before reload (in-progress quizzes/games survive);
  LOTO checklist persisted (schema v3 → v4); JSON import confirmation;
  mixed wire sizes in Box Fill; keyboard-accessible diagram switches,
  skip-to-content, per-route titles, Apple touch icon + Open Graph tags.
- **Layout & motion (v0.4.0):** DaisyUI drawer sidebar
  grouped into Learn / Field Tools / Settings (persistent on large
  screens, collapsible on tablet); mobile DaisyUI dock with More opening
  the drawer; breadcrumbs, Ohmbook/WireGuide TOC rails, Codebook
  collapse accordions, Home stats dashboard, skeleton route loaders,
  toast feedback, icon tooltips; reduced-motion-safe card entrances,
  flashcard 3D flip, progress/theme transitions, and View Transitions.
- **High-value features (v0.5.0) — this release:** five new Load Calc
  tools (motor FLA/OCPD, transformer, dwelling service, conduit offsets,
  parallel conductors); Circuit Academy mock exams; bookmarks; saved
  calculator history and share links; `/` search and `1`–`4` answer keys;
  read-aloud on Ohmbook articles and Spark Notes terms. Schema v4 → v5.
- **Later:** AI assistant (bring-your-own-key first), accounts/sync only
  if wanted.

## Develop

```bash
cd client
npm install
npm run dev        # local dev server
npm test           # Vitest: calculators, content validation, storage
npm run typecheck
npm run build      # production build (base /power-panel/)
```

Stack: React 19 + Vite + TypeScript, Tailwind CSS v4 + DaisyUI v5
(custom `panel-dark` / `panel-light` themes plus a theme chooser),
React Router (**HashRouter** — GitHub Pages has no rewrites, so hash
routes keep deep links and the offline PWA reliable), Zustand, Fuse.js
search, vite-plugin-pwa. No backend, no API keys, $0 hosting on GitHub
Pages.

## Accuracy policy

Calculator constants are the published NEC 2023 table values (Table
310.16 ampacities, Chapter 9 Tables 1/4/5/8, Table 314.16 box fill),
kept in `client/src/content/tables.ts` with source notes. Every
calculator is a pure function with unit tests against known values;
content (duplicate ids, broken cross-links) is validated by tests in
CI. Summaries are written in our own words; NEC article numbers are
cited as references, code text is not reproduced.

**New Jersey note:** NJ's Uniform Construction Code adopted the NEC
2020 (effective 2022). Whether NJ has since adopted the 2023 edition
should be verified against the current NJ UCC — the table values used
here are materially the same in both editions for the sizes listed,
but edition-specific rules (e.g. GFCI locations) do change. Always
verify against your local AHJ.
