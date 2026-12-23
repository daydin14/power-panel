export type SectionId =
  | 'ohmbook'
  | 'spark-notes'
  | 'circuit-academy'
  | 'junction'
  | 'load-calc'
  | 'codebook'
  | 'wireguide'
  | 'grounded'
  | 'toolbelt';

export type Difficulty = 'apprentice' | 'journeyman' | 'master';

export interface GlossaryTerm {
  id: string;
  term: string;
  aka?: string[];
  definition: string;
  detail?: string;
  category: string;
  related?: string[];
  necRef?: string;
}

export interface Article {
  id: string;
  title: string;
  section: SectionId;
  summary: string;
  body: string; // markdown, plain English
  tags: string[];
  difficulty: Difficulty;
  necEdition?: string;
  lastReviewed: string; // ISO date
  relatedTerms?: string[];
  relatedCalculators?: string[];
}

export interface CodeTable {
  id: string;
  title: string;
  necEdition: string;
  sourceNote: string;
  columns: string[];
  rows: (string | number)[][];
  footnotes?: string[];
  /** Phase 2 Codebook fields. */
  summary?: string;
  category?: string;
  lastReviewed?: string;
  njNote?: string;
  keywords?: string;
}

export interface CalculatorMeta {
  id: string;
  title: string;
  summary: string;
  necRefs: string[];
}
