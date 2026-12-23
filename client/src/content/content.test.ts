import { describe, expect, it } from 'vitest';
import { ARTICLES } from './articles';
import { CALCULATORS } from './calculators';
import { GLOSSARY, GLOSSARY_CATEGORIES } from './glossary';
import { SECTIONS } from './sections';
import { CODEBOOK_TABLES } from './codebook';
import { DEDICATED_FLASHCARDS } from './flashcards';
import { QUESTIONS, QUIZ_TOPICS } from './questions';
import { CONDUCTORS, CONDUIT_AREAS } from './tables';
import { PROCEDURES } from './procedures';
import { BLUEPRINT_SYMBOLS, DIAGRAMS, SCENARIOS } from './junction';
import { LOTO_STEPS, METER_GUIDES, PPE_ARTICLE, TROUBLE_TREES } from './grounded';
import { CHECKLISTS, LOADOUTS } from './toolbelt';
import { DIAGRAM_COMPONENTS } from '../components/diagrams';

/**
 * Content validation — runs in CI so bad content fails the build,
 * the same as bad code.
 */
describe('content integrity', () => {
  it('has at least 100 glossary terms and 8 articles', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(100);
    expect(ARTICLES.length).toBeGreaterThanOrEqual(8);
  });

  it('has unique ids everywhere', () => {
    for (const list of [GLOSSARY, ARTICLES, CALCULATORS, SECTIONS, CONDUCTORS, QUESTIONS, CODEBOOK_TABLES, DEDICATED_FLASHCARDS, PROCEDURES, DIAGRAMS, SCENARIOS, BLUEPRINT_SYMBOLS, TROUBLE_TREES, CHECKLISTS, LOADOUTS]) {
      const ids = list.map((x) => x.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('glossary categories are all valid', () => {
    for (const term of GLOSSARY) {
      expect(GLOSSARY_CATEGORIES).toContain(term.category);
    }
  });

  it('glossary related links resolve', () => {
    const ids = new Set(GLOSSARY.map((t) => t.id));
    for (const term of GLOSSARY) {
      for (const rel of term.related ?? []) {
        expect(ids.has(rel), `${term.id} → ${rel}`).toBe(true);
      }
    }
  });

  it('article related terms/calculators resolve', () => {
    const termIds = new Set(GLOSSARY.map((t) => t.id));
    const calcIds = new Set(CALCULATORS.map((c) => c.id));
    for (const article of ARTICLES) {
      for (const rel of article.relatedTerms ?? []) {
        expect(termIds.has(rel), `${article.id} → term ${rel}`).toBe(true);
      }
      for (const rel of article.relatedCalculators ?? []) {
        expect(calcIds.has(rel), `${article.id} → calc ${rel}`).toBe(true);
      }
      expect(article.lastReviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.body.length).toBeGreaterThan(500);
    }
  });

  it('reference tables are sane', () => {
    // Circular mils and areas increase with size; ampacity increases too.
    for (let i = 1; i < CONDUCTORS.length; i++) {
      expect(CONDUCTORS[i].circularMils).toBeGreaterThan(CONDUCTORS[i - 1].circularMils);
      expect(CONDUCTORS[i].areaThhn).toBeGreaterThan(CONDUCTORS[i - 1].areaThhn);
    }
    for (const sizes of Object.values(CONDUIT_AREAS)) {
      for (let i = 1; i < sizes.length; i++) {
        expect(sizes[i].area).toBeGreaterThan(sizes[i - 1].area);
      }
    }
    // Spot-check well-known ampacities (NEC Table 310.16, 75 °C copper).
    const byId = (id: string) => CONDUCTORS.find((c) => c.id === id)!;
    expect(byId('12').ampacity.copper[75]).toBe(25);
    expect(byId('10').ampacity.copper[75]).toBe(35);
    expect(byId('8').ampacity.copper[75]).toBe(50);
    expect(byId('6').ampacity.copper[75]).toBe(65);
    expect(byId('4/0').ampacity.aluminum[75]).toBe(180);
  });

  it('question bank: 150+ questions, every topic covered, well-formed', () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(150);
    for (const topic of QUIZ_TOPICS) {
      const inTopic = QUESTIONS.filter((q) => q.topic === topic.id);
      expect(inTopic.length, topic.id).toBeGreaterThanOrEqual(10);
    }
    for (const q of QUESTIONS) {
      expect(q.choices, q.id).toHaveLength(4);
      expect(new Set(q.choices).size, q.id).toBe(4);
      expect(q.answerIndex, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex, q.id).toBeLessThan(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(20);
      expect(q.question.length, q.id).toBeGreaterThan(10);
      expect(['apprentice', 'journeyman', 'master'], q.id).toContain(q.difficulty);
    }
    // Answers are spread across positions, not parked in one slot.
    const positions = [0, 1, 2, 3].map(
      (i) => QUESTIONS.filter((q) => q.answerIndex === i).length,
    );
    for (const n of positions) expect(n).toBeGreaterThan(QUESTIONS.length / 8);
  });

  it('codebook tables: edition-tagged, sourced, rectangular rows', () => {
    expect(CODEBOOK_TABLES.length).toBeGreaterThanOrEqual(10);
    for (const t of CODEBOOK_TABLES) {
      expect(t.necEdition, t.id).toBe('2023');
      expect(t.sourceNote.length, t.id).toBeGreaterThan(20);
      expect(t.summary && t.summary.length, t.id).toBeGreaterThan(20);
      expect(t.lastReviewed, t.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(t.rows.length, t.id).toBeGreaterThan(0);
      for (const row of t.rows) {
        expect(row.length, `${t.id} row`).toBe(t.columns.length);
      }
    }
  });

  it('procedures: 10+, safety first and non-empty, steps and cross-links valid', () => {
    expect(PROCEDURES.length).toBeGreaterThanOrEqual(10);
    const diagramIds = new Set(DIAGRAMS.map((d) => d.id));
    const termIds = new Set(GLOSSARY.map((t) => t.id));
    for (const p of PROCEDURES) {
      expect(p.safety.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.steps.length, p.id).toBeGreaterThanOrEqual(5);
      expect(p.tools.length, p.id).toBeGreaterThan(0);
      expect(p.materials.length, p.id).toBeGreaterThan(0);
      expect(p.lastReviewed, p.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const d of p.relatedDiagrams ?? []) {
        expect(diagramIds.has(d), `${p.id} → diagram ${d}`).toBe(true);
      }
      for (const t of p.relatedTerms ?? []) {
        expect(termIds.has(t), `${p.id} → term ${t}`).toBe(true);
      }
    }
  });

  it('diagrams: every meta has a component, legend, mistakes; links resolve', () => {
    expect(DIAGRAMS.length).toBeGreaterThanOrEqual(7);
    const procedureIds = new Set(PROCEDURES.map((p) => p.id));
    const termIds = new Set(GLOSSARY.map((t) => t.id));
    for (const d of DIAGRAMS) {
      expect(DIAGRAM_COMPONENTS[d.id], d.id).toBeDefined();
      expect(d.legend.length, d.id).toBeGreaterThanOrEqual(3);
      expect(d.mistakes.length, d.id).toBeGreaterThanOrEqual(3);
      expect(d.body.length, d.id).toBeGreaterThan(300);
      if (d.relatedProcedure) {
        expect(procedureIds.has(d.relatedProcedure), `${d.id} → ${d.relatedProcedure}`).toBe(true);
      }
      for (const t of d.relatedTerms ?? []) {
        expect(termIds.has(t), `${d.id} → term ${t}`).toBe(true);
      }
    }
    // No orphan components without metadata.
    for (const id of Object.keys(DIAGRAM_COMPONENTS)) {
      expect(DIAGRAMS.some((d) => d.id === id), id).toBe(true);
    }
  });

  it('scenarios and symbols are complete; scenario links resolve', () => {
    expect(SCENARIOS.length).toBeGreaterThanOrEqual(3);
    expect(BLUEPRINT_SYMBOLS.length).toBeGreaterThanOrEqual(18);
    const diagramIds = new Set(DIAGRAMS.map((d) => d.id));
    const procedureIds = new Set(PROCEDURES.map((p) => p.id));
    const termIds = new Set(GLOSSARY.map((t) => t.id));
    for (const s of SCENARIOS) {
      expect(s.body.length, s.id).toBeGreaterThan(500);
      for (const d of s.relatedDiagrams ?? []) expect(diagramIds.has(d), `${s.id} → ${d}`).toBe(true);
      for (const p of s.relatedProcedures ?? []) expect(procedureIds.has(p), `${s.id} → ${p}`).toBe(true);
      for (const t of s.relatedTerms ?? []) expect(termIds.has(t), `${s.id} → ${t}`).toBe(true);
    }
    for (const sym of BLUEPRINT_SYMBOLS) {
      expect(sym.meaning.length, sym.id).toBeGreaterThan(10);
      expect(sym.glyph.length, sym.id).toBeGreaterThan(0);
    }
  });

  it('trouble trees: nodes reachable, options resolve, results complete', () => {
    expect(TROUBLE_TREES.length).toBeGreaterThanOrEqual(6);
    const procedureIds = new Set(PROCEDURES.map((p) => p.id));
    const termIds = new Set(GLOSSARY.map((t) => t.id));
    for (const tree of TROUBLE_TREES) {
      expect(tree.nodes[tree.root], tree.id).toBeDefined();
      // BFS from root: every node must be reachable, every next must exist.
      const seen = new Set<string>([tree.root]);
      const queue = [tree.root];
      let results = 0;
      while (queue.length) {
        const node = tree.nodes[queue.shift()!];
        if (node.kind === 'question') {
          expect(node.options.length, `${tree.id} question`).toBeGreaterThanOrEqual(2);
          for (const opt of node.options) {
            expect(tree.nodes[opt.next], `${tree.id} → ${opt.next}`).toBeDefined();
            if (!seen.has(opt.next)) {
              seen.add(opt.next);
              queue.push(opt.next);
            }
          }
        } else {
          results += 1;
          expect(node.causes.length, tree.id).toBeGreaterThan(0);
          expect(node.nextSteps.length, tree.id).toBeGreaterThan(0);
          expect(node.callPro.length, tree.id).toBeGreaterThan(20);
          expect(['info', 'caution', 'danger'], tree.id).toContain(node.severity);
        }
      }
      expect(seen.size, `${tree.id} unreachable nodes`).toBe(Object.keys(tree.nodes).length);
      expect(results, tree.id).toBeGreaterThanOrEqual(3);
      for (const p of tree.relatedProcedures ?? []) expect(procedureIds.has(p), `${tree.id} → ${p}`).toBe(true);
      for (const t of tree.relatedTerms ?? []) expect(termIds.has(t), `${tree.id} → ${t}`).toBe(true);
    }
  });

  it('grounded guides, PPE, LOTO, checklists, loadouts are complete', () => {
    expect(METER_GUIDES.length).toBeGreaterThanOrEqual(3);
    for (const a of [...METER_GUIDES, PPE_ARTICLE]) {
      expect(a.section, a.id).toBe('grounded');
      expect(a.body.length, a.id).toBeGreaterThan(500);
    }
    expect(LOTO_STEPS.length).toBeGreaterThanOrEqual(8);
    expect(new Set(LOTO_STEPS.map((s) => s.id)).size).toBe(LOTO_STEPS.length);
    expect(CHECKLISTS.length).toBeGreaterThanOrEqual(4);
    for (const c of CHECKLISTS) {
      expect(c.items.length, c.id).toBeGreaterThanOrEqual(10);
      expect(new Set(c.items.map((i) => i.id)).size, c.id).toBe(c.items.length);
    }
    expect(LOADOUTS.length).toBeGreaterThanOrEqual(4);
    for (const l of LOADOUTS) {
      expect(l.tools.length, l.id).toBeGreaterThanOrEqual(8);
      expect(l.materials.length, l.id).toBeGreaterThanOrEqual(6);
    }
  });
});
