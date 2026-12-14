import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);

// Earlier builds (Create React App) registered an offline service worker.
// This build has none, so remove any left over in visitors' browsers;
// otherwise it would keep serving them the old cached app.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => registrations.forEach((r) => r.unregister()));
}
