import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { Home } from './pages/Home';
import { CalculatorPage, LoadCalcList } from './pages/LoadCalc';
import { NotFoundPage, PlaceholderPage, SettingsPage } from './pages/Misc';
// Phase 2 pages carry the question bank + code tables; lazy-load them so
// the home screen stays light. The PWA precaches the chunks for offline.
const CircuitAcademyPage = lazy(() =>
  import('./pages/CircuitAcademy').then((m) => ({ default: m.CircuitAcademyPage })),
);
const CodebookPage = lazy(() =>
  import('./pages/Codebook').then((m) => ({ default: m.CodebookPage })),
);
const lazyFallback = (
  <div className="flex justify-center py-16">
    <span className="loading loading-spinner loading-lg" aria-label="Loading" />
  </div>
);
import { ArticlePage, OhmbookList } from './pages/Ohmbook';
import { SparkNotesList, TermPage } from './pages/SparkNotes';
import './index.css';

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
          {/* Phase 3 sections — honest placeholders */}
          <Route path="junction" element={<PlaceholderPage sectionId="junction" />} />
          <Route path="wireguide" element={<PlaceholderPage sectionId="wireguide" />} />
          <Route path="grounded" element={<PlaceholderPage sectionId="grounded" />} />
          <Route path="toolbelt" element={<PlaceholderPage sectionId="toolbelt" />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>,
);
