import Fuse from 'fuse.js';
import { ARTICLES } from '../content/articles';
import { CALCULATORS } from '../content/calculators';
import { CODEBOOK_TABLES } from '../content/codebook';
import { GLOSSARY } from '../content/glossary';
import { DIAGRAMS, SCENARIOS } from '../content/junction';
import { PROCEDURES } from '../content/procedures';
import { TROUBLE_TREES } from '../content/grounded';
import { CHECKLISTS } from '../content/toolbelt';
import { SECTIONS } from '../content/sections';

export interface SearchEntry {
  kind: 'article' | 'term' | 'calculator' | 'section' | 'table' | 'procedure' | 'diagram' | 'tree' | 'checklist' | 'scenario';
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
  ...PROCEDURES.map<SearchEntry>((p) => ({
    kind: 'procedure',
    id: p.id,
    title: p.title,
    subtitle: `WireGuide · ${p.summary}`,
    path: `/wireguide?procedure=${p.id}`,
    keywords: `${p.keywords ?? ''} ${p.difficulty} ${p.necRef ?? ''}`,
  })),
  ...DIAGRAMS.map<SearchEntry>((d) => ({
    kind: 'diagram',
    id: d.id,
    title: d.title,
    subtitle: `Junction diagram · ${d.summary}`,
    path: `/junction?diagram=${d.id}`,
    keywords: d.keywords ?? '',
  })),
  ...SCENARIOS.map<SearchEntry>((s) => ({
    kind: 'scenario',
    id: s.id,
    title: s.title,
    subtitle: `Junction scenario · ${s.summary}`,
    path: `/junction?scenario=${s.id}`,
    keywords: s.keywords ?? '',
  })),
  ...TROUBLE_TREES.map<SearchEntry>((t) => ({
    kind: 'tree',
    id: t.id,
    title: t.title,
    subtitle: `Grounded troubleshooting · ${t.symptom}`,
    path: `/grounded?tree=${t.id}`,
    keywords: t.keywords ?? '',
  })),
  ...CHECKLISTS.map<SearchEntry>((c) => ({
    kind: 'checklist',
    id: c.id,
    title: c.title,
    subtitle: `Toolbelt checklist · ${c.summary}`,
    path: `/toolbelt?tab=checklists&checklist=${c.id}`,
    keywords: c.jobType,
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

