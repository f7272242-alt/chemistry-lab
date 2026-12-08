import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
);

// The PWA service worker is only needed on the hosted website.
// Capacitor Android uses bundled local files and does not need a service worker.
if (
  'serviceWorker' in navigator &&
  window.location.protocol === 'https:' &&
  window.location.hostname !== 'localhost'
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
      .then(() => console.log('Chemistry Lab offline cache ready'))
      .catch((error) => console.error('Service Worker Error:', error));
  });
}
