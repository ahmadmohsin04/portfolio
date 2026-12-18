import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AlmushtarakaDetail from './pages/AlmushtarakaDetail';
import StockPipelineDetail from './pages/StockPipelineDetail';
import CartographerDetail from './pages/CartographerDetail';
import { useSmoothScroll } from './components/motion/Motion';
// The shared row vocabulary the home page's sections are built from.
import './styles/index-rows.css';
// Imported last so the redesign's flat overrides win on equal specificity.
import './styles/detail-overrides.css';

function App() {
  // Lenis smooth scrolling, applied across every route.
  useSmoothScroll();

  return (
    <ThemeProvider>
    <div className="grain" aria-hidden="true" />
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/almushtaraka" element={<AlmushtarakaDetail />} />
        <Route path="/projects/stock-pipeline" element={<StockPipelineDetail />} />
        <Route path="/projects/codebase-cartographer" element={<CartographerDetail />} />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
