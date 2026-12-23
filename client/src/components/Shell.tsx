import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import type { SearchEntry } from '../lib/search';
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

/** Five-thumb mobile bar; every section is also one tap from Home. */
const MOBILE_NAV = [
  NAV[0],
  NAV[5], // Load Calc
  NAV[7], // WireGuide
  NAV[9], // Toolbelt
  NAV[10], // Settings
];

function ThemeControls() {
  const theme = useAppStore((s) => s.data.settings.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const toggleDarkLight = useAppStore((s) => s.toggleDarkLight);
  const dark = isDarkTheme(theme);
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
      <div className="dropdown dropdown-end">
        <button tabIndex={0} className="btn btn-ghost btn-sm gap-1" aria-label="Choose theme">
          🎨 <span className="hidden sm:inline">Theme</span> ▾
        </button>
        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-200 rounded-box z-50 w-52 p-2 shadow-xl"
        >
          {THEMES.map((t) => (
            <li key={t.name}>
              <button
                className={t.name === theme ? 'active' : ''}
                onClick={() => setTheme(t.name)}
              >
                <span>{t.dark ? '🌙' : '☀️'}</span> {t.label}
                {t.name === theme && <span className="ml-auto">✓</span>}
              </button>
            </li>
          ))}
        </ul>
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
        <ul className="menu bg-base-200 rounded-box absolute right-0 left-0 z-50 mt-2 max-h-96 overflow-y-auto p-2 shadow-2xl">
          {results.length === 0 && (
            <li className="text-base-content/60 px-3 py-2 text-sm">
              No matches for “{query}” yet.
            </li>
          )}
          {results.map((r) => (
            <li key={`${r.kind}-${r.id}`}>
              <button onClick={() => go(r)} className="flex flex-col items-start gap-0.5">
                <span className="font-semibold">
                  <span className="badge badge-sm badge-outline mr-2 capitalize">{r.kind}</span>
                  {r.title}
                </span>
                <span className="text-base-content/60 line-clamp-1 text-xs">{r.subtitle}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Shell() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="bg-base-100 text-base-content flex min-h-dvh flex-col">
      <header className="bg-base-100/85 border-base-300 sticky top-0 z-40 border-b backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-2.5">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <Logo size="sm" />
            <span className="hidden font-bold sm:inline">
              Dave&apos;s Power Panel
            </span>
          </Link>
          <nav className="ml-2 hidden gap-0.5 overflow-x-auto lg:flex" aria-label="Primary">
            {NAV.slice(1).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `btn btn-ghost btn-sm whitespace-nowrap px-2 ${isActive ? 'text-primary' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-64 lg:block">
              <GlobalSearch />
            </div>
            <ThemeControls />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-24 md:pb-10">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="bg-base-200/95 border-base-300 fixed right-0 bottom-0 left-0 z-40 border-t backdrop-blur md:hidden"
        aria-label="Primary mobile"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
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
        </div>
      </nav>
    </div>
  );
}
