import { describe, expect, it } from 'vitest';
import { annotateHeadings, slugifyHeading } from './toc';

describe('article table of contents', () => {
  it('slugifies heading text', () => {
    expect(slugifyHeading("Ohm's Law & Power")).toBe('ohm-s-law-power');
  });

  it('adds ids to h2/h3 and lists them in order', () => {
    const { html, items } = annotateHeadings(
      '<p>Intro</p><h2>The water analogy</h2><p>…</p><h3>Try it</h3><h2>The water analogy</h2>',
    );
    expect(items).toEqual([
      { id: 'the-water-analogy', text: 'The water analogy', level: 2 },
      { id: 'try-it', text: 'Try it', level: 3 },
      { id: 'the-water-analogy-2', text: 'The water analogy', level: 2 },
    ]);
    expect(html).toContain('id="the-water-analogy"');
    expect(html).toContain('id="try-it"');
    expect(html).toContain('id="the-water-analogy-2"');
  });
});
