import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookmarkButton } from '../components/BookmarkButton';
import { Disclaimer } from '../components/Logo';
import { CODEBOOK_TABLES } from '../content/codebook';
import type { CodeTable } from '../lib/types';

const COLOR_SWATCHES: Record<string, string> = {
  black: '#111111',
  red: '#cc2222',
  blue: '#2255cc',
  brown: '#7a4a21',
  orange: '#e07b1f',
  yellow: '#e8c832',
  white: '#f2f2f2',
  gray: '#9a9a9a',
  grey: '#9a9a9a',
  green: '#2e9e4f',
};

function Cell({ value }: { value: string | number }) {
  const text = String(value);
  const swatch = COLOR_SWATCHES[text.trim().toLowerCase()];
  if (swatch) {
    return (
      <span className="inline-flex items-center gap-2">
        <span
          className="border-base-300 inline-block h-4 w-4 shrink-0 rounded border"
          style={{ backgroundColor: swatch }}
          aria-hidden
        />
        {text}
      </span>
    );
  }
  return <>{text}</>;
}

function TableCard({
  table,
  defaultOpen,
  forceOpen = false,
}: {
  table: CodeTable;
  defaultOpen: boolean;
  forceOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  // Deep-link target: expand even if the card was already mounted closed.
  useEffect(() => {
    if (forceOpen) setOpen(true);
  }, [forceOpen]);
  return (
    <section
      className={`collapse-arrow collapse bg-base-200 border-base-300 scroll-mt-24 border ${open ? 'collapse-open' : ''}`}
      id={table.id}
    >
      <button
        type="button"
        className="collapse-title flex w-full flex-wrap items-center gap-2 text-left"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <h2 className="text-lg font-bold">{table.title}</h2>
        <span className="badge badge-primary badge-sm">NEC {table.necEdition}</span>
        {table.category && <span className="badge badge-outline badge-sm">{table.category}</span>}
      </button>
      <div className="collapse-content space-y-3">
        <BookmarkButton
          kind="table"
          id={table.id}
          title={table.title}
          path={`/codebook?table=${table.id}`}
        />
        {table.summary && <p className="text-base-content/80">{table.summary}</p>}
        <div className="max-w-full overflow-x-auto">
          <table className="table-zebra table-sm table w-full">
            <thead>
              <tr>
                {table.columns.map((c) => (
                  <th key={c} className="break-words whitespace-normal">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className={`break-words whitespace-normal ${j === 0 ? 'font-semibold' : ''}`}>
                      <Cell value={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {table.footnotes && table.footnotes.length > 0 && (
          <ul className="text-base-content/70 list-inside list-disc space-y-1 text-sm">
            {table.footnotes.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        {table.njNote && (
          <p className="bg-warning/10 border-warning/40 rounded-xl border p-3 text-sm">
            🗽 <strong>New Jersey:</strong> {table.njNote}
          </p>
        )}
        <p className="text-base-content/50 text-xs">
          Source: {table.sourceNote}
          {table.lastReviewed && <> · Last reviewed {table.lastReviewed}</>}
        </p>
      </div>
    </section>
  );
}

export function CodebookPage() {
  const [params] = useSearchParams();
  const focusId = params.get('table');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  // Deep link (?table=<id>, e.g. from global search): clear any active
  // search/filter that would hide the target, expand it, scroll to it.
  useEffect(() => {
    if (!focusId) return;
    setQuery('');
    setCategory('all');
    const t = setTimeout(() => {
      document
        .getElementById(focusId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(t);
  }, [focusId]);
  const categories = useMemo(
    () => [...new Set(CODEBOOK_TABLES.map((t) => t.category ?? 'General'))].sort(),
    [],
  );
  const visible = CODEBOOK_TABLES.filter((t) => {
    if (category !== 'all' && (t.category ?? 'General') !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const haystack = [t.title, t.summary ?? '', t.keywords ?? '', t.sourceNote]
      .join(' ')
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-3xl font-black">📖 Codebook</h1>
        <p className="text-base-content/70">
          NEC quick tables and plain-English summaries — the numbers you look
          up on the job, without flipping through 900 pages. Every table is
          tagged with its NEC edition and source article.
        </p>
      </header>

      <div className="no-print flex flex-wrap gap-2">
        <input
          type="search"
          className="input input-bordered min-w-52 flex-1"
          placeholder="Search tables — try “burial”, “GFCI”, “ampacity”…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search Codebook tables"
        />
        <select
          className="select select-bordered"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Codebook category"
        >
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="text-base-content/70 py-8 text-center">
          No tables match “{query}”. Try a shorter search.
        </p>
      ) : (
        visible.map((t) => (
          <TableCard
            key={t.id}
            table={t}
            defaultOpen={focusId === t.id || visible.length <= 3}
            forceOpen={focusId === t.id}
          />
        ))
      )}

      <Disclaimer />
      <p className="text-base-content/50 text-xs">
        Summaries in our own words; NEC article numbers are references for the
        full rule, which always has exceptions. Verify against the edition
        your state has adopted and your local AHJ before relying on a number.
      </p>
    </div>
  );
}
