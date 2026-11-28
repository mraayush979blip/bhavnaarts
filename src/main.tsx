import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import ErrorBoundary from './components/ErrorBoundary'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

// After a new deploy, an open/stale page may ask for JS chunks that no longer exist. Reload once to get the new build.
window.addEventListener('vite:preloadError', (e) => {
  try {
    if (sessionStorage.getItem('bhavna_chunk_reload')) return;
    sessionStorage.setItem('bhavna_chunk_reload', '1');
  } catch { /* ignore */ }
  e.preventDefault();
  window.location.reload();
});

// Make sure no stale service worker / cache from older builds is kept.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
}
