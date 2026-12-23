import type { SectionId } from '../lib/types';

export interface SectionMeta {
  id: SectionId;
  name: string;
  tier: 'Learn' | 'Field Tools';
  tagline: string;
  icon: string; // emoji glyph — no icon font dependency
  phase: 1 | 2 | 3;
  /** Content count shown on home cards (all sections are live). */
  countLabel: string;
  /** What the section will contain (placeholder pages + home cards). */
  planned: string[];
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'ohmbook',
    name: 'Ohmbook',
    tier: 'Learn',
    tagline: 'Theories & fundamentals, in plain English',
    icon: 'Ω',
    phase: 1,
    countLabel: '11 articles',
    planned: ['Ohm’s law & power', 'AC vs DC', 'Grounding vs bonding', 'How breakers work'],
  },
  {
    id: 'spark-notes',
    name: 'Spark Notes',
    tier: 'Learn',
    tagline: 'Dictionary & glossary of the trade',
    icon: '✦',
    phase: 1,
    countLabel: '128 terms',
    planned: ['100+ terms', 'Slang & aka names', 'NEC article references'],
  },
  {
    id: 'circuit-academy',
    name: 'Circuit Academy',
    tier: 'Learn',
    tagline: 'Quizzes, flashcards & exam prep',
    icon: '🎓',
    phase: 2,
    countLabel: '170 questions',
    planned: [
      'Topic quiz drills with explanations',
      'Flashcards with mastery tracking',
      'Tape-measure & wire-color games',
      'Timed mock exams (apprentice → journeyman)',
      'Streaks and score history',
    ],
  },
  {
    id: 'junction',
    name: 'Junction',
    tier: 'Learn',
    tagline: 'Scenarios & wiring diagrams',
    icon: '🔀',
    phase: 3,
    countLabel: '7 diagrams',
    planned: [
      'Interactive wiring diagrams (single-pole, 3-way, 4-way)',
      'GFCI protection layouts',
      'Subpanel & service one-line diagrams',
      'Blueprint symbol decoder',
      'Real-world scenario walkthroughs',
    ],
  },
  {
    id: 'load-calc',
    name: 'Load Calc',
    tier: 'Field Tools',
    tagline: 'Calculators with worked solutions',
    icon: '🧮',
    phase: 1,
    countLabel: '10 calculators',
    planned: ['Ohm’s law wheel', 'Voltage drop', 'Conduit & box fill', 'Wire & breaker sizing', 'Motors, transformers, dwelling load'],
  },
  {
    id: 'codebook',
    name: 'Codebook',
    tier: 'Field Tools',
    tagline: 'NEC summaries & quick tables',
    icon: '📖',
    phase: 2,
    countLabel: '12 tables',
    planned: [
      'Ampacity tables (NEC 2023)',
      'Color-code standards: 120/240, 208Y/120, 480Y/277',
      'Burial depths & support distances',
      'GFCI/AFCI requirements by room',
      'Working-space clearances around panels',
    ],
  },
  {
    id: 'wireguide',
    name: 'WireGuide',
    tier: 'Field Tools',
    tagline: 'Step-by-step how-to procedures',
    icon: '🛠️',
    phase: 3,
    countLabel: '11 procedures',
    planned: [
      'Replace a receptacle, step by step',
      'Wire a 3-way switch',
      'Bend conduit offsets',
      'Test a breaker safely',
      'Tools & materials lists, safety steps first',
    ],
  },
  {
    id: 'grounded',
    name: 'Grounded',
    tier: 'Field Tools',
    tagline: 'Troubleshooting, safety & LOTO',
    icon: '⏚',
    phase: 3,
    countLabel: '6 decision trees',
    planned: [
      'Guided troubleshooting: breaker trips, open neutral, dead circuit',
      'Multimeter, clamp meter & Megger guides',
      'Lockout/tagout checklists',
      'Arc-flash basics & PPE categories',
    ],
  },
  {
    id: 'toolbelt',
    name: 'Toolbelt',
    tier: 'Field Tools',
    tagline: 'Pocket checklists & templates',
    icon: '🧰',
    phase: 3,
    countLabel: '4 checklists',
    planned: [
      'Rough-in inspection checklist',
      'Panel schedule builder',
      'Tool & material loadouts by job type',
      'Print / export your checklists',
    ],
  },
];

export const sectionById = (id: string) => SECTIONS.find((s) => s.id === id);
