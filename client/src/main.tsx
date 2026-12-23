import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { Home } from './pages/Home';
import { CalculatorPage, LoadCalcList } from './pages/LoadCalc';
import { NotFoundPage, PlaceholderPage, SettingsPage } from './pages/Misc';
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
          {/* Phase 2/3 sections — honest placeholders */}
          <Route path="circuit-academy" element={<PlaceholderPage sectionId="circuit-academy" />} />
          <Route path="junction" element={<PlaceholderPage sectionId="junction" />} />
          <Route path="codebook" element={<PlaceholderPage sectionId="codebook" />} />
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
