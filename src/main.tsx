import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { PreloadContext } from './contexts/PreloadContext';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <PreloadContext.Provider value={window.__GP_PRELOAD__ ?? {}}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </PreloadContext.Provider>
  </StrictMode>
);

// Pages prerendered at build time already contain HTML: take it over in place.
// The app shell (unknown routes) is empty, so render from scratch there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
