import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { SECTIONS } from '../content/sections';
import type { SearchEntry } from '../lib/search';
import { applyPwaUpdate, subscribePwaUpdate } from '../pwa';
import { THEMES, isDarkTheme, useAppStore } from '../stores/appStore';
import { Logo } from './Logo';
import { ToastHost } from './ToastHost';

const LEARN = SECTIONS.filter((s) => s.tier === 'Learn');
const FIELD = SECTIONS.filter((s) => s.tier === 'Field Tools');

const DOCK = [
  { to: '/', label: 'Home', icon: '⌂' },
  { to: '/load-calc', label: 'Load Calc', icon: '🧮' },
  { to: '/wireguide', label: 'WireGuide', icon: '🛠️' },
  { to: '/toolbelt', label: 'Toolbelt', icon: '🧰' },
];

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

function ThemeControls() {
  const theme = useAppStore((s) => s.data.settings.theme);
  const setTheme = useAppStore((s) => s.setTheme);
  const toggleDarkLight = useAppStore((s) => s.toggleDarkLight);
  const dark = isDarkTheme(theme);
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
  }, [open]);
  return (
    <div className="flex items-center gap-1">
      <div className="tooltip tooltip-left hidden sm:inline-flex" data-tip={dark ? 'Light mode' : 'Dark mode'}>
        <button
          className="btn btn-ghost btn-circle btn-sm text-lg"
          onClick={toggleDarkLight}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {dark ? '☀️' : '🌙'}
        </button>
      </div>
      <button
        className="btn btn-ghost btn-circle btn-sm text-lg sm:hidden"
        onClick={toggleDarkLight}
        aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {dark ? '☀️' : '🌙'}
      </button>
      <div ref={boxRef} className="relative">
        <div className="tooltip tooltip-left hidden sm:inline-flex" data-tip="Choose theme">
          <button
            className="btn btn-ghost btn-sm gap-1"
            aria-label="Choose theme"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            🎨 <span className="hidden sm:inline">Theme</span> ▾
          </button>
        </div>
        <button
          className="btn btn-ghost btn-sm gap-1 sm:hidden"
          aria-label="Choose theme"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          🎨 ▾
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
    navigate(entry.path, { viewTransition: true });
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
        <ul className="menu bg-base-200 rounded-box absolute right-0 left-0 z-50 mt-2 max-h-[70dvh] min-w-full overflow-x-hidden overflow-y-auto overscroll-contain p-2 shadow-2xl max-md:fixed max-md:top-14 max-md:right-3 max-md:left-3 max-md:min-w-0 md:min-w-[22rem]">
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

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'active font-semibold' : '';
  return (
    <nav aria-label="Primary" className="flex h-full flex-col">
      <Link to="/" viewTransition className="mb-4 flex items-center gap-2 px-2" onClick={onNavigate}>
        <Logo size="sm" />
        <span className="font-bold">Dave&apos;s Power Panel</span>
      </Link>
      <ul className="menu w-full gap-1 p-0">
        <li>
          <NavLink to="/" end viewTransition className={linkClass} onClick={onNavigate}>
            <span aria-hidden>⌂</span> Home
          </NavLink>
        </li>
        <li className="menu-title mt-2">Learn</li>
        {LEARN.map((s) => (
          <li key={s.id}>
            <NavLink to={`/${s.id}`} viewTransition className={linkClass} onClick={onNavigate}>
              <span aria-hidden>{s.icon}</span> {s.name}
            </NavLink>
          </li>
        ))}
        <li className="menu-title mt-2">Field Tools</li>
        {FIELD.map((s) => (
          <li key={s.id}>
            <NavLink to={`/${s.id}`} viewTransition className={linkClass} onClick={onNavigate}>
              <span aria-hidden>{s.icon}</span> {s.name}
            </NavLink>
          </li>
        ))}
        <li className="menu-title mt-2">Panel</li>
        <li>
          <NavLink to="/settings" viewTransition className={linkClass} onClick={onNavigate}>
            <span aria-hidden>⚙</span> Settings
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export function Shell() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setDrawerOpen(false);
    document.title = titleForPath(location.pathname);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement | null)?.isContentEditable) {
        return;
      }
      e.preventDefault();
      document.querySelector<HTMLInputElement>('input[aria-label="Search Dave\'s Power Panel"]')?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <div className="drawer lg:drawer-open bg-base-100 text-base-content min-h-dvh">
      <input
        id="app-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={drawerOpen}
        onChange={(e) => setDrawerOpen(e.target.checked)}
      />

      <div className="drawer-content flex min-h-dvh flex-col">
        <button
          type="button"
          className="skip-to-content"
          onClick={() => document.getElementById('main-content')?.focus()}
        >
          Skip to content
        </button>

        <header className="bg-base-100/85 border-base-300 sticky top-0 z-40 border-b backdrop-blur">
          <div className="flex w-full items-center gap-2 px-3 py-2.5 sm:px-4">
            <div className="tooltip tooltip-bottom lg:hidden" data-tip="Open sections">
              <label
                htmlFor="app-drawer"
                className="btn btn-ghost btn-square btn-sm"
                aria-label="Open section menu"
              >
                ☰
              </label>
            </div>
            <Link to="/" viewTransition className="flex shrink-0 items-center gap-2 lg:hidden">
              <Logo size="sm" />
              <span className="hidden font-bold whitespace-nowrap sm:inline">
                Dave&apos;s Power Panel
              </span>
            </Link>
            <div className="min-w-0 flex-1 md:max-w-md lg:max-w-lg">
              <GlobalSearch />
            </div>
            <ThemeControls />
          </div>
          <p className="text-base-content/50 hidden w-full text-xs md:block">
            Keyboard: <kbd className="kbd kbd-xs">/</kbd> search · <kbd className="kbd kbd-xs">1</kbd>–<kbd className="kbd kbd-xs">4</kbd> quiz answers
          </p>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 pb-[calc(6.5rem+env(safe-area-inset-bottom))] outline-none md:pb-10"
        >
          <Outlet />
        </main>

        <PwaUpdateBanner />
        <ToastHost />

        <nav className="dock dock-md border-base-300 z-40 border-t md:hidden" aria-label="Primary mobile">
          {DOCK.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              viewTransition
              className={({ isActive }) => (isActive ? 'dock-active text-primary' : '')}
            >
              <span className="text-lg leading-none" aria-hidden>
                {item.icon}
              </span>
              <span className="dock-label">{item.label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            className={drawerOpen ? 'dock-active text-primary' : ''}
            aria-label="More sections"
            aria-expanded={drawerOpen}
            aria-controls="app-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <span className="text-lg leading-none" aria-hidden>
              ☰
            </span>
            <span className="dock-label">More</span>
          </button>
        </nav>
      </div>

      <div className="drawer-side z-50">
        <label htmlFor="app-drawer" aria-label="Close section menu" className="drawer-overlay" />
        <aside className="bg-base-200 min-h-full w-72 p-4">
          <SidebarNav onNavigate={() => setDrawerOpen(false)} />
        </aside>
      </div>
    </div>
  );
}
