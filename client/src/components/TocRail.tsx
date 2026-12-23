import type { TocItem } from '../lib/toc';

export function TocRail({ items, label = 'On this page' }: { items: TocItem[]; label?: string }) {
  if (items.length === 0) return null;
  return (
    <nav
      className="toc-rail bg-base-200 border-base-300 sticky top-24 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-2xl border p-4 lg:block"
      aria-label={label}
    >
      <p className="mb-2 text-xs font-bold tracking-wide uppercase opacity-70">{label}</p>
      <ul className="space-y-1.5 text-sm">
        {items.map((item) => (
          <li key={item.id} className={item.level > 2 ? 'pl-3' : ''}>
            {/* HashRouter owns the URL hash, so jump by scrolling rather than href="#id". */}
            <button
              type="button"
              className="link link-hover text-left"
              onClick={() =>
                document.getElementById(item.id)?.scrollIntoView({
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth',
                  block: 'start',
                })
              }
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
