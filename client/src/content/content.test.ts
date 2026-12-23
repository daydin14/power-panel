import { describe, expect, it } from 'vitest';
import { ARTICLES } from './articles';
import { CALCULATORS } from './calculators';
import { GLOSSARY, GLOSSARY_CATEGORIES } from './glossary';
import { SECTIONS } from './sections';
import { CONDUCTORS, CONDUIT_AREAS } from './tables';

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
    for (const list of [GLOSSARY, ARTICLES, CALCULATORS, SECTIONS, CONDUCTORS]) {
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
});
