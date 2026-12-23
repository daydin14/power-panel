import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { Home } from './pages/Home';
import { CalculatorPage, LoadCalcList } from './pages/LoadCalc';
import { NotFoundPage, SettingsPage } from './pages/Misc';
// Phase 2 pages carry the question bank + code tables; lazy-load them so
// the home screen stays light. The PWA precaches the chunks for offline.
const CircuitAcademyPage = lazy(() =>
  import('./pages/CircuitAcademy').then((m) => ({ default: m.CircuitAcademyPage })),
);
const CodebookPage = lazy(() =>
  import('./pages/Codebook').then((m) => ({ default: m.CodebookPage })),
);
// Phase 3 pages carry diagrams/procedures/trees; lazy-load likewise.
const JunctionPage = lazy(() =>
  import('./pages/Junction').then((m) => ({ default: m.JunctionPage })),
);
const WireGuidePage = lazy(() =>
  import('./pages/WireGuide').then((m) => ({ default: m.WireGuidePage })),
);
const GroundedPage = lazy(() =>
  import('./pages/Grounded').then((m) => ({ default: m.GroundedPage })),
);
const ToolbeltPage = lazy(() =>
  import('./pages/Toolbelt').then((m) => ({ default: m.ToolbeltPage })),
);
const lazyFallback = (
  <div className="flex justify-center py-16">
    <span className="loading loading-spinner loading-lg" aria-label="Loading" />
  </div>
);
import { ArticlePage, OhmbookList } from './pages/Ohmbook';
import { SparkNotesList, TermPage } from './pages/SparkNotes';
import './index.css';
import { registerPwa } from './pwa';

registerPwa();

/**
 * HashRouter: GitHub Pages is static hosting with no rewrites, so hash
 * routes guarantee deep links and refreshes work everywhere (including
 * the installed PWA offline). Trade-off: URLs contain "#".
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Home />} />
          <Route path="ohmbook" element={<OhmbookList />} />
          <Route path="ohmbook/:id" element={<ArticlePage />} />
          <Route path="spark-notes" element={<SparkNotesList />} />
          <Route path="spark-notes/:id" element={<TermPage />} />
          <Route path="load-calc" element={<LoadCalcList />} />
          <Route path="load-calc/:id" element={<CalculatorPage />} />
          <Route path="circuit-academy" element={<Suspense fallback={lazyFallback}><CircuitAcademyPage /></Suspense>} />
          <Route path="codebook" element={<Suspense fallback={lazyFallback}><CodebookPage /></Suspense>} />
          <Route path="junction" element={<Suspense fallback={lazyFallback}><JunctionPage /></Suspense>} />
          <Route path="wireguide" element={<Suspense fallback={lazyFallback}><WireGuidePage /></Suspense>} />
          <Route path="grounded" element={<Suspense fallback={lazyFallback}><GroundedPage /></Suspense>} />
          <Route path="toolbelt" element={<Suspense fallback={lazyFallback}><ToolbeltPage /></Suspense>} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
