# Dave's Power Panel — Specification

**Version:** 1.1 (approved by David 2026-12-23; decisions locked below)
**Date:** 2026-12-23
**Owner:** David Aydin
**Repo:** https://github.com/daydin14/power-panel
**Logo:** DP²

A handbook, field-tool, and learning platform for electricians — apprentice to
journeyman — built by an apprentice learning the trade. North star: the app
an electrician opens first, on the job site and while studying.

**Hard constraints:**
- **$0 running cost.** Static hosting, no backend, no paid services.
- **Accuracy is the product.** Every calculator formula unit-tested against
  known values; every code table tagged with its NEC edition; plain-English
  summaries, never verbatim NEC text; "verify against your local AHJ"
  disclaimers where code is referenced.
- **Works offline.** Job sites have bad signal; the whole app must work
  after first load with no connection (PWA).

---

## 1. Decisions (locked 2026-12-23)

| Area | Proposed decision |
|---|---|
| Product name | **Dave's Power Panel**, logo **DP²** |
| Repo | `power-panel` (created); "Dave's" branding in the app |
| Hosting | **GitHub Pages** (static, `404.html` SPA fallback), Vite base `/power-panel/` |
| Backend | **None.** Static content + client-side math + localStorage/IndexedDB |
| Stack | React 19 + Vite + TypeScript, Tailwind CSS + DaisyUI, React Router |
| PWA | `vite-plugin-pwa` — installable, offline cache of app + content |
| Search | Client-side fuzzy search (Fuse.js) over glossary + articles |
| Content format | Typed TypeScript data modules (glossary, tables, questions) + Markdown/MDX for articles, validated at build |
| Persistence | localStorage (progress, streaks, checklists, settings) behind a small repository interface so a cloud sync could swap in later |
| Workflow | **Phases on branches, one PR per phase** (same as Dave's Flow Chat) |
| Secrets | None needed. No API keys in v1 |

---

## 2. Information architecture

Two tiers, nine sections (names from David's naming session):

**Learn**
- **Ohmbook** — Theories & fundamentals: Ohm's law, power, AC/DC,
  series/parallel, grounding/bonding, transformers, motors basics
- **Spark Notes** — Dictionary / glossary / encyclopedia, searchable
- **Circuit Academy** — Practice games, quizzes, flashcards, exam prep
- **Junction** — Common practices, scenarios, wiring diagrams/schematics

**Field Tools**
- **Load Calc** — Calculators: Ohm's law/power wheel, voltage drop,
  conduit fill, box fill, wire/breaker sizing, motor/transformer sizing
- **Codebook** — NEC plain-English summaries + quick tables: ampacity,
  color codes, burial depths, GFCI/AFCI by room, working clearances
- **Grounded** — Troubleshooting decision trees, safety, LOTO, PPE
- **WireGuide** — Searchable step-by-step how-to procedures: replace a
  receptacle, wire a 3-way switch, bend conduit offsets, test a breaker.
  Tools/materials list, safety steps first, numbered procedure,
  cross-linked to Junction diagrams
- **Toolbelt** — Pocket checklists & templates: rough-in, panel schedule,
  tool/material loadouts; JSON/CSV/print export

Home screen: DP² brand, global search, the nine section cards grouped by
tier, "continue where you left off" (recent articles/calculators), daily
drill card (Phase 2+).

---

## 3. Content & data model

All content is typed data in the repo, reviewed like code:

```ts
interface GlossaryTerm {
  id: string;            // slug
  term: string;
  aka?: string[];        // slang/synonyms ("sparky", "hot leg")
  definition: string;    // plain English, 1–3 sentences
  detail?: string;       // longer explanation (markdown)
  category: CategoryId;
  related?: string[];    // term ids
  necRef?: string;       // e.g. "NEC 2023 Art. 100" — reference, not text
}

interface Article {        // Ohmbook / Junction / Grounded
  id: string; title: string; section: SectionId;
  summary: string; body: string;        // markdown
  tags: string[]; difficulty: 'apprentice' | 'journeyman' | 'master';
  necEdition?: string; lastReviewed: string; // ISO date
  relatedTerms?: string[]; relatedCalculators?: string[];
}

interface CodeTable {      // Codebook
  id: string; title: string;
  necEdition: string;      // e.g. "2023"
  sourceNote: string;      // where values come from, in our words
  columns: string[]; rows: (string | number)[][];
  footnotes?: string[];
}

interface QuizQuestion {   // Circuit Academy
  id: string; topic: string; difficulty: Difficulty;
  question: string; choices: string[]; answerIndex: number;
  explanation: string;     // why — the teaching moment
  necRef?: string;
}

interface Procedure {      // WireGuide
  id: string; title: string; summary: string;
  difficulty: Difficulty; estMinutes?: number;
  tools: string[]; materials: string[];
  safety: string[];        // always rendered first
  steps: { title: string; detail: string; warning?: string }[];
  necRef?: string; relatedDiagrams?: string[]; relatedTerms?: string[];
  lastReviewed: string;
}

interface ChecklistTemplate {  // Toolbelt
  id: string; title: string; jobType: string;
  items: { id: string; label: string; note?: string }[];
}
```

Calculator inputs/outputs are pure functions in `src/lib/calc/` with unit
tests against published worked examples. Reference data they need (wire
resistance, conduit areas, box-fill allowances, ampacities) lives in typed
tables with NEC edition tags.

**User data (localStorage, versioned schema):** quiz history + streaks,
flashcard mastery, checklist instances + check state, panel schedules,
recent items, theme, units preference. Export/import JSON from day one —
the user's data is theirs and survives a cleared browser only if they can
back it up.

---

## 4. Calculators (Load Calc) — accuracy rules

Each calculator: inputs with units, step-by-step worked solution shown
(not just the answer — this is a learning app), NEC references where
applicable, and unit tests with at least three known-value cases including
edge cases.

Phase 1 set:
1. **Ohm's Law & Power Wheel** — enter any two of V/I/R/P, get all four,
   with the formulas used. (Seeded by the Fundamentals Trainer.)
2. **Voltage Drop** — wire size, material (Cu/Al), length, load amps,
   voltage, phase; % drop + pass/fail vs 3%/5% guidance; minimum size
   recommendation for a target drop.
3. **Conduit Fill** — conduit type/size, mixed conductors; % fill vs
   40% rule (and 53%/31% for 1/2 conductors).
4. **Box Fill** — conductors, devices, clamps, grounds, fittings;
   required volume vs box size, NEC 314.16 allowances.
5. **Wire & Breaker Sizing** — load amps → conductor size + breaker,
   continuous-load 125% rule, temperature rating selection.

Later: motor FLA/overcurrent, transformer sizing, service load calc
(dwelling, NEC 220), conduit bending offsets, parallel conductor check.

---

## 5. Features by phase

### Phase 1 — MVP: the field tool + fundamentals (build first)
- App shell: DP² branding, two-tier home, global search, dark/light,
  responsive mobile-first layout, PWA install + offline
- **Ohmbook:** 8–12 core articles (Ohm's law, power, AC vs DC,
  series/parallel, grounding vs bonding, wire gauges, color codes,
  tape-measure fractions, safety basics) — seeded from the Fundamentals
  Trainer content
- **Load Calc:** the 5 calculators above, worked solutions, unit-tested
- **Spark Notes:** 100+ glossary terms, fuzzy search, categories,
  related-term links
- Section placeholder pages for the rest (honest "coming in Phase N")
- JSON export/import of user data; README with architecture + accuracy
  policy; CI (typecheck, test, build) + Pages deploy workflow

### Phase 2 — Learn: Circuit Academy + Codebook ✅ built (v0.2.0, 2026-12-23)
- **Circuit Academy:** quiz engine (topic drills, timed mode), flashcards
  with mastery tracking, streaks, score history, tape-measure drill game,
  wire-color/gauge games; 150+ questions with explanations
- **Codebook:** ampacity tables, color-code standards (120/240, 208Y/120,
  480Y/277), burial depths, support/strapping distances, GFCI/AFCI by
  room, working clearances — all NEC-edition-tagged
- Daily drill card on home; progress dashboard

### Phase 3 — Field depth: Junction, WireGuide, Grounded, Toolbelt ✅ built (v0.3.0, 2026-12-23)
- **WireGuide:** searchable how-to procedures (tools/materials, safety
  first, numbered steps), cross-linked to Junction diagrams; built
  alongside Junction so procedures and diagrams link to each other
- **Junction:** interactive SVG wiring diagrams (single-pole, 3-way,
  4-way, GFCI protection, subpanel), scenario walkthroughs, blueprint
  symbol decoder
- **Grounded:** troubleshooting decision trees (breaker trips, open
  neutral, dead circuit), meter guides, LOTO checklists, PPE/arc-flash
  basics
- **Toolbelt:** checklist templates with check state + print/export,
  panel schedule builder, loadout lists
- Exam-prep tracks (apprentice → journeyman mock exams) if question bank
  is deep enough; otherwise Phase 4
- As built: 7 interactive diagrams, blueprint symbol decoder, 4 scenarios;
  11 WireGuide procedures; 6 troubleshooting trees, 3 meter guides,
  interactive LOTO, PPE article; 4 checklists, panel schedule builder,
  4 loadouts. Storage schema v3. Exam-prep tracks deferred to Phase 4.

### Later / only if wanted
- **AI assistant** ("explain this simply", ask over glossary/codebook,
  quiz generation, troubleshooting chat). Needs the API key kept out of
  the browser bundle. Options, in order of preference: (1) bring-your-own
  -key — user pastes their own free Gemini key, stored in localStorage,
  browser calls Gemini directly, still zero backend; (2) a tiny
  Cloudflare Worker proxy (free tier) holding David's key with rate
  limiting, app stays static; (3) a Railway server — overkill here.
  Explicit-action only, same privacy pattern as Dave's Flow Chat.
  Nothing in the static architecture blocks adding this later.
- Accounts + cloud sync (would introduce a backend/BaaS)
- Community content, comments, shared templates
- Paid tier, licensing-exam guarantees, telemetry

---

## 6. Repo structure

```
power-panel/
  client/                  # the whole app (single package; no server/)
    public/                # icons, manifest assets
    src/
      components/          # shell, cards, search, calculator UI kit
      pages/               # Home, Ohmbook, SparkNotes, LoadCalc, ...
      content/             # glossary.ts, articles/, tables/, questions/
      lib/calc/            # pure calculator functions + tests
      lib/search.ts        # Fuse.js index
      lib/storage.ts       # versioned localStorage repository
      stores/              # zustand: settings, progress
  .github/workflows/       # CI + Pages deploy (David uploads these)
  SPEC.md
  README.md
```

Single package at repo root vs `client/` folder is a decision below —
`client/` keeps the door open for a future `server/` without restructuring.

---

## 7. Testing & quality

- **Calculator unit tests** are the core: known-value cases from published
  worked examples; a wrong answer is a failing build
- Content validation at build: duplicate ids, broken related-links,
  missing NEC edition on tables → build error
- Component/store tests for quiz engine, checklist state, storage
  migration
- Typecheck + tests + build in CI on every PR; Pages deploy on merge
- Live smoke after each phase deploy (install PWA, offline reload,
  calculator spot-checks against known values)

---

## 8. Accuracy & liability policy

- Plain-English summaries in our own words; NEC article numbers cited as
  references, code text not reproduced
- Every table/calculator shows its NEC edition and last-reviewed date
- Disclaimers: educational reference, verify against the adopted code and
  local AHJ, de-energize and test before work
- Content corrections are normal PRs with the same review as code

---

## 9. Decisions for David

1. **Structure:** `client/` folder (room for a future server) or single
   package at repo root (simpler now)?
2. **Styling:** Tailwind + DaisyUI with a custom theme like Flow Chat's
   refresh — and which look: dark "panel/schematic" (charcoal, amber/copper
   accents, blueprint grid) or clean light field-manual? Dark-first fits
   the DP²/panel metaphor and job-site glare; light is friendlier for
   long reading. Both themes ship either way — this picks the default.
3. **Phase 1 scope check:** Ohmbook + Load Calc (5 calculators) +
   Spark Notes as above — or swap something in/out (e.g. a first quiz
   drill in Phase 1 to seed Circuit Academy early)?
4. **Content voice:** apprentice-friendly plain English throughout
   (recommended — matches "learning as you build"), or more
   journeyman-reference terse?
5. **NEC edition target:** 2023 (current in most states; NJ adopted 2020
   with amendments for now — verify) — tag everything 2023 and note
   state variations, or match NJ's adopted edition?
