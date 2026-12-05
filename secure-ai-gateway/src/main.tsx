import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import iconFontUrl from 'material-symbols/material-symbols-outlined.woff2?url';

// Précharge la police d'icônes (~3,4 Mo) dès le démarrage pour éviter des icônes vides à la 1re visite
const preload = document.createElement('link');
preload.rel = 'preload'; preload.as = 'font'; preload.type = 'font/woff2'; preload.href = iconFontUrl; preload.crossOrigin = 'anonymous';
document.head.appendChild(preload);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
