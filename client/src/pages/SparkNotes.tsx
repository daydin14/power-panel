import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Fuse from 'fuse.js';
import { BookmarkButton } from '../components/BookmarkButton';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ReadAloud } from '../components/ReadAloud';
import { GLOSSARY, GLOSSARY_CATEGORIES, termById } from '../content/glossary';
import { useAppStore } from '../stores/appStore';

const glossaryFuse = new Fuse(GLOSSARY, {
  keys: [
    { name: 'term', weight: 3 },
    { name: 'aka', weight: 2 },
    { name: 'definition', weight: 1 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
});

function searchGlossary(query: string) {
  const q = query.trim();
  if (!q) return GLOSSARY;
  return glossaryFuse.search(q).map((r) => r.item);
}

export function SparkNotesList() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const results = useMemo(() => {
    const found = searchGlossary(query);
    return category === 'All' ? found : found.filter((t) => t.category === category);
  }, [query, category]);

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-black">✦ Spark Notes</h1>
        <p className="text-base-content/70 mt-1">
          {GLOSSARY.length} terms of the trade, in plain English — slang included.
        </p>
      </header>

      <label className="input input-bordered flex w-full items-center gap-2 rounded-full">
        <span aria-hidden>🔍</span>
        <input
          className="grow"
          type="search"
          placeholder="Search terms or slang — try “sparky” or “hot leg”…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search glossary"
        />
      </label>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {['All', ...GLOSSARY_CATEGORIES].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`btn btn-xs shrink-0 rounded-full ${category === c ? 'btn-primary' : 'btn-ghost border-base-300 border'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <p className="text-base-content/60 text-sm">
        {results.length} term{results.length === 1 ? '' : 's'}
        {category !== 'All' && ` in ${category}`}
        {query && ` matching “${query}”`}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {results.map((t) => (
          <Link
            key={t.id}
            to={`/spark-notes/${t.id}`}
            className="card bg-base-200 border-base-300 lift-card border"
          >
            <div className="card-body p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-bold">{t.term}</h2>
                <span className="badge badge-ghost badge-sm shrink-0">{t.category}</span>
              </div>
              <p className="text-base-content/70 line-clamp-3 text-sm">{t.definition}</p>
              {t.aka && (
                <p className="text-base-content/50 text-xs">aka: {t.aka.join(', ')}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
      {results.length === 0 && (
        <p className="text-base-content/60 py-8 text-center">
          No terms match. Try a shorter search or a different category.
        </p>
      )}
    </div>
  );
}

export function TermPage() {
  const { id } = useParams();
  const term = id ? termById(id) : undefined;
  const addRecent = useAppStore((s) => s.addRecent);

  useEffect(() => {
    if (term) {
      addRecent({
        kind: 'term',
        id: term.id,
        title: term.term,
        path: `/spark-notes/${term.id}`,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [term?.id]);

  if (!term) {
    return (
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Term not found</h1>
        <Link to="/spark-notes" className="btn btn-primary btn-sm">
          ← Back to Spark Notes
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl space-y-5">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Spark Notes', to: '/spark-notes' },
          { label: term.term },
        ]}
      />
      <header className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight">{term.term}</h1>
        <div className="flex flex-wrap gap-1.5">
          <span className="badge badge-primary">{term.category}</span>
          {term.necRef && <span className="badge badge-outline">{term.necRef}</span>}
          {term.aka?.map((a) => (
            <span key={a} className="badge badge-ghost">
              aka {a}
            </span>
          ))}
        </div>
        <BookmarkButton
          kind="term"
          id={term.id}
          title={term.term}
          path={`/spark-notes/${term.id}`}
        />
        <ReadAloud text={`${term.term}. ${term.definition}${term.detail ? ` ${term.detail}` : ''}`} />
      </header>
      <p className="text-lg leading-relaxed">{term.definition}</p>
      {term.detail && <p className="leading-relaxed">{term.detail}</p>}

      {term.related && term.related.length > 0 && (
        <section className="bg-base-200 rounded-2xl p-5">
          <h2 className="mb-3 font-bold">Related terms</h2>
          <div className="flex flex-wrap gap-2">
            {term.related.map((rid) => {
              const rel = termById(rid);
              return rel ? (
                <Link key={rid} to={`/spark-notes/${rid}`} className="btn btn-outline btn-sm rounded-full">
                  {rel.term}
                </Link>
              ) : null;
            })}
          </div>
        </section>
      )}
    </article>
  );
}
