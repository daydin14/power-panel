import Fuse from 'fuse.js';
import { ARTICLES } from '../content/articles';
import { CALCULATORS } from '../content/calculators';
import { CODEBOOK_TABLES } from '../content/codebook';
import { GLOSSARY } from '../content/glossary';
import { SECTIONS } from '../content/sections';

export interface SearchEntry {
  kind: 'article' | 'term' | 'calculator' | 'section' | 'table';
  id: string;
  title: string;
  subtitle: string;
  path: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
  ...ARTICLES.map<SearchEntry>((a) => ({
    kind: 'article',
    id: a.id,
    title: a.title,
    subtitle: `Ohmbook · ${a.summary}`,
    path: `/ohmbook/${a.id}`,
    keywords: a.tags.join(' '),
  })),
  ...GLOSSARY.map<SearchEntry>((t) => ({
    kind: 'term',
    id: t.id,
    title: t.term,
    subtitle: `Spark Notes · ${t.definition}`,
    path: `/spark-notes/${t.id}`,
    keywords: [t.category, ...(t.aka ?? [])].join(' '),
  })),
  ...CALCULATORS.map<SearchEntry>((c) => ({
    kind: 'calculator',
    id: c.id,
    title: c.title,
    subtitle: `Load Calc · ${c.summary}`,
    path: `/load-calc/${c.id}`,
    keywords: c.necRefs.join(' '),
  })),
  ...CODEBOOK_TABLES.map<SearchEntry>((t) => ({
    kind: 'table',
    id: t.id,
    title: t.title,
    subtitle: `Codebook · NEC ${t.necEdition} · ${t.summary ?? ''}`,
    path: `/codebook?table=${t.id}`,
    keywords: t.keywords ?? '',
  })),
  ...SECTIONS.map<SearchEntry>((s) => ({
    kind: 'section',
    id: s.id,
    title: s.name,
    subtitle: `${s.tier} · ${s.tagline}`,
    path: `/${s.id}`,
    keywords: s.planned.join(' '),
  })),
];

const fuse = new Fuse(SEARCH_INDEX, {
  keys: [
    { name: 'title', weight: 3 },
    { name: 'keywords', weight: 2 },
    { name: 'subtitle', weight: 1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
});

export function searchAll(query: string, limit = 12): SearchEntry[] {
  const q = query.trim();
  if (!q) return [];
  return fuse.search(q, { limit }).map((r) => r.item);
}

const glossaryFuse = new Fuse(GLOSSARY, {
  keys: [
    { name: 'term', weight: 3 },
    { name: 'aka', weight: 2 },
    { name: 'definition', weight: 1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
});

export function searchGlossary(query: string) {
  const q = query.trim();
  if (!q) return GLOSSARY;
  return glossaryFuse.search(q).map((r) => r.item);
}
