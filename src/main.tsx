import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/app/App';
import { installStorageEvents } from '@/shared/progress/storageEvents';
import '@/shared/styles/global.css';

// Every platform writes its progress to localStorage. Observing those writes
// once, here, is what lets the academy track activity and sync progress
// without touching each platform's own persistence code.
installStorageEvents();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
