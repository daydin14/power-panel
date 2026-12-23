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

/** Phase 3 content models (Junction / WireGuide / Grounded / Toolbelt). */

export interface Procedure {
  id: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estMinutes?: number;
  tools: string[];
  materials: string[];
  /** Always rendered FIRST, before tools/steps. Never empty. */
  safety: string[];
  steps: { title: string; detail: string; warning?: string }[];
  necRef?: string;
  relatedDiagrams?: string[];
  relatedTerms?: string[];
  keywords?: string;
  lastReviewed: string; // ISO date
}

export interface DiagramMeta {
  id: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  /** Plain-English explanation, markdown. */
  body: string;
  legend: { color: string; label: string; meaning: string }[];
  mistakes: string[];
  relatedProcedure?: string;
  relatedTerms?: string[];
  keywords?: string;
  lastReviewed: string;
}

export interface Scenario {
  id: string;
  title: string;
  summary: string;
  /** Decision narrative, markdown. Not a procedure. */
  body: string;
  relatedDiagrams?: string[];
  relatedProcedures?: string[];
  relatedTerms?: string[];
  keywords?: string;
  lastReviewed: string;
}

export interface BlueprintSymbol {
  id: string;
  name: string;
  meaning: string;
  category: string;
  /** Key into the symbol glyph renderer in the Junction page. */
  glyph: string;
}

export type TreeNode =
  | {
      kind: 'question';
      prompt: string;
      help?: string;
      options: { label: string; next: string }[];
    }
  | {
      kind: 'result';
      title: string;
      severity: 'info' | 'caution' | 'danger';
      causes: string[];
      nextSteps: string[];
      /** When to stop and call a licensed electrician. */
      callPro: string;
    };

export interface TroubleTree {
  id: string;
  title: string;
  summary: string;
  symptom: string;
  root: string;
  nodes: Record<string, TreeNode>;
  relatedProcedures?: string[];
  relatedTerms?: string[];
  keywords?: string;
  lastReviewed: string;
}

export interface ChecklistTemplate {
  id: string;
  title: string;
  jobType: string;
  summary: string;
  items: { id: string; label: string; note?: string }[];
}

export interface Loadout {
  id: string;
  title: string;
  jobType: string;
  summary: string;
  tools: string[];
  materials: string[];
  notes?: string[];
}
