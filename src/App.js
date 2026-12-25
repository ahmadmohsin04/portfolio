import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AlmushtarakaDetail from './pages/AlmushtarakaDetail';
import StockPipelineDetail from './pages/StockPipelineDetail';
import CartographerDetail from './pages/CartographerDetail';

const App = () => (
  <ThemeProvider>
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

export default App;
