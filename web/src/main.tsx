import React from 'react';
import { createRoot } from 'react-dom/client';
// SET 58 — the ONE seam: mount the new shell. App.tsx remains in the tree,
// unimported (zombie code by explicit decision).
import { Shell } from './shell/Shell';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Shell />
  </React.StrictMode>,
);
