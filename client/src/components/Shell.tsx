import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { SearchEntry } from '../lib/search';
import { applyPwaUpdate, subscribePwaUpdate } from '../pwa';
import { THEMES, isDarkTheme, useAppStore } from '../stores/appStore';
import { Logo } from './Logo';

const NAV = [
  { to: '/', label: 'Home', icon: '⌂' },
  { to: '/ohmbook', label: 'Ohmbook', icon: 'Ω' },
  { to: '/spark-notes', label: 'Spark Notes', icon: '✦' },
  { to: '/circuit-academy', label: 'Academy', icon: '🎓' },
  { to: '/junction', label: 'Junction', icon: '🔀' },
  { to: '/load-calc', label: 'Load Calc', icon: '🧮' },
  { to: '/codebook', label: 'Codebook', icon: '📖' },
  { to: '/wireguide', label: 'WireGuide', icon: '🛠️' },
  { to: '/grounded', label: 'Grounded', icon: '⏚' },
  { to: '/toolbelt', label: 'Toolbelt', icon: '🧰' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
];

/**
 * Compact mobile bar: four frequent destinations plus More, which lists
 * every remaining section so Learn, Codebook, and Grounded stay one tap
 * away without a trip back Home. The next layout PR can replace this
 * with a DaisyUI drawer/dock.
 */
const MOBILE_NAV = [
  NAV[0],
  NAV[5], // Load Calc
  NAV[7], // WireGuide
  NAV[9], // Toolbelt
];

const MOBILE_MORE = NAV.filter(
  (item) => !MOBILE_NAV.some((primary) => primary.to === item.to),
);

const APP_TITLE = "Dave's Power Panel — DP²";

const ROUTE_TITLES: { prefix: string; title: string }[] = [
  { prefix: '/ohmbook', title: "Ohmbook — Dave's Power Panel" },
  { prefix: '/spark-notes', title: "Spark Notes — Dave's Power Panel" },
  { prefix: '/circuit-academy', title: "Circuit Academy — Dave's Power Panel" },
  { prefix: '/junction', title: "Junction — Dave's Power Panel" },
  { prefix: '/load-calc', title: "Load Calc — Dave's Power Panel" },
  { prefix: '/codebook', title: "Codebook — Dave's Power Panel" },
  { prefix: '/wireguide', title: "WireGuide — Dave's Power Panel" },
  { prefix: '/grounded', title: "Grounded — Dave's Power Panel" },
  { prefix: '/toolbelt', title: "Toolbelt — Dave's Power Panel" },
  { prefix: '/settings', title: "Settings — Dave's Power Panel" },
];

function titleForPath(pathname: string): string {
  if (pathname === '/') return APP_TITLE;
  const match = ROUTE_TITLES.find(
    (r) => pathname === r.prefix || pathname.startsWith(`${r.prefix}/`),
  );
  return match?.title ?? `Page not found — Dave's Power Panel`;
}

function sectionIsActive(pathname: string, to: string): boolean {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

function ThemeControls() {
  const theme = useAppStore((s) => s.data.settings.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const toggleDarkLight = useAppStore((s) => s.toggleDarkLight);
  const dark = isDarkTheme(theme);
  // Controlled dropdown: closes on selection, outside click, and Escape.
  // (The CSS-only daisyUI dropdown stayed open after picking a theme.)
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open ]);
  return (
    <div className="flex items-center gap-1">
      <button
        className="btn btn-ghost btn-circle btn-sm text-lg"
        onClick={toggleDarkLight}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        title={dark ? 'Light mode' : 'Dark mode'}
      >
        {dark ? '☀️' : '🌙'}
      </button>
      <div ref={boxRef} className="relative">
        <button
          className="btn btn-ghost btn-sm gap-1"
          aria-label="Choose theme"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          🎨 <span className="hidden sm:inline">Theme</span> ▾
        </button>
        {open && (
          <ul
            role="menu"
            className="menu bg-base-200 rounded-box absolute right-0 z-50 mt-2 w-52 p-2 shadow-xl"
          >
            {THEMES.map((t) => (
              <li key={t.name}>
                <button
                  role="menuitem"
                  className={t.name === theme ? 'active' : ''}
                  onClick={() => {
                    setTheme(t.name);
                    setOpen(false);
                  }}
                >
                  <span>{t.dark ? '🌙' : '☀️'}</span> {t.label}
                  {t.name === theme && <span className="ml-auto">✓</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function GlobalSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchEntry[]>([]);
  const [open, setOpen] = useState(false);
  // The search index pulls in every content module; load it after first
  // paint so the home screen stays light (PWA precaches the chunk).
  const [searchAll, setSearchAll] = useState<((q: string) => SearchEntry[]) | null>(null);
  useEffect(() => {
    let live = true;
    import('../lib/search').then((m) => {
      if (live) setSearchAll(() => m.searchAll);
    });
    return () => {
      live = false;
    };
  }, []);
  const navigate = useNavigate();
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setResults(searchAll ? searchAll(query) : []);
    setOpen(query.trim().length > 0);
  }, [query, searchAll]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const go = (entry: SearchEntry) => {
    setQuery('');
    setOpen(false);
    navigate(entry.path);
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <label className="input input-bordered flex w-full items-center gap-2 rounded-full">
        <span aria-hidden>🔍</span>
        <input
          className="grow"
          type="search"
          placeholder="Search terms, procedures, diagrams…"
          value={query}
          autoFocus={autoFocus}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && results[0]) go(results[0]);
            if (e.key === 'Escape') setOpen(false);
          }}
          aria-label="Search Dave's Power Panel"
        />
      </label>
      {open && (
        <ul className="menu bg-base-200 rounded-box absolute right-0 left-0 z-50 mt-2 max-h-[70dvh] min-w-full overflow-x-hidden overflow-y-auto overscroll-contain p-2 shadow-2xl md:min-w-[22rem]">
          {results.length === 0 && (
            <li className="text-base-content/60 px-3 py-2 text-sm">
              No matches for “{query}” yet.
            </li>
          )}
          {results.map((r) => (
            <li key={`${r.kind}-${r.id}`}>
              <button
                onClick={() => go(r)}
                className="flex w-full min-w-0 max-w-full flex-col items-start gap-0.5 text-left whitespace-normal"
              >
                <span className="max-w-full font-semibold break-words whitespace-normal">
                  <span className="badge badge-sm badge-outline mr-2 capitalize">{r.kind}</span>
                  {r.title}
                </span>
                <span className="text-base-content/60 max-w-full text-xs break-words whitespace-normal">{r.subtitle}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PwaUpdateBanner() {
  const [ready, setReady] = useState(false);
  useEffect(() => subscribePwaUpdate(setReady), []);
  if (!ready) return null;
  return (
    <div className="toast toast-center z-50 mb-[calc(5.5rem+env(safe-area-inset-bottom))] md:mb-4">
      <div className="alert alert-info shadow-lg" role="status">
        <span>A new version is ready.</span>
        <button className="btn btn-sm btn-primary" onClick={() => applyPwaUpdate()}>
          Reload to update
        </button>
      </div>
    </div>
  );
}

export function Shell() {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const moreActive = MOBILE_MORE.some((item) => sectionIsActive(location.pathname, item.to));

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setMoreOpen(false);
    document.title = titleForPath(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  return (
    <div className="bg-base-100 text-base-content flex min-h-dvh flex-col">
      {/* HashRouter owns the URL hash, so skip uses a button that focuses main. */}
      <button
        type="button"
        className="skip-to-content"
        onClick={() => document.getElementById('main-content')?.focus()}
      >
        Skip to content
      </button>

      <header className="bg-base-100/85 border-base-300 sticky top-0 z-40 border-b backdrop-blur">
        {/* Two-row header from md (768px) up: row 1 = brand + search + theme,
            row 2 = all nine sections + Settings. Below md the bottom bar
            carries primary destinations plus a More menu. */}
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <Logo size="sm" />
            <span className="hidden font-bold whitespace-nowrap sm:inline">
              Dave&apos;s Power Panel
            </span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-80 shrink-0 md:block lg:w-80 xl:w-96">
              <GlobalSearch />
            </div>
            <ThemeControls />
          </div>
          <nav
            className="border-base-300/60 order-3 hidden w-full flex-wrap items-center justify-center gap-0.5 border-t pt-1.5 md:flex"
            aria-label="Primary"
          >
            {NAV.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `btn btn-ghost btn-sm px-2.5 whitespace-nowrap ${isActive ? 'text-primary' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] outline-none md:pb-10"
      >
        <Outlet />
      </main>

      <PwaUpdateBanner />

      {/* Mobile bottom nav */}
      <nav
        className="bg-base-200/95 border-base-300 fixed right-0 bottom-0 left-0 z-40 border-t backdrop-blur md:hidden"
        aria-label="Primary mobile"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div ref={moreRef} className="relative mx-auto max-w-lg">
          {moreOpen && (
            <ul
              className="menu bg-base-200 border-base-300 absolute right-2 bottom-full mb-2 w-56 rounded-2xl border p-2 shadow-2xl"
              role="menu"
              aria-label="More sections"
            >
              {MOBILE_MORE.map((item) => (
                <li key={item.to} role="none">
                  <NavLink
                    role="menuitem"
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMoreOpen(false)}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    <span aria-hidden>{item.icon}</span> {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
          <div className="grid grid-cols-5">
            {MOBILE_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
                    isActive ? 'text-primary' : 'text-base-content/70'
                  }`
                }
              >
                <span className="text-lg leading-none" aria-hidden>
                  {item.icon}
                </span>
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
                moreOpen || moreActive ? 'text-primary' : 'text-base-content/70'
              }`}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              aria-label="More sections"
              onClick={() => setMoreOpen((o) => !o)}
            >
              <span className="text-lg leading-none" aria-hidden>
                ☰
              </span>
              More
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
