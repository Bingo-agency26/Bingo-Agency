import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { legacyDestination } from './lib/legacy-urls.mjs';
import './index.css';
const legacy=legacyDestination(window.location.hash);
if (legacy) {
  window.location.replace(legacy + window.location.search);
} else {
  const root=document.getElementById('root')!;
  if (root.hasChildNodes()) ReactDOM.hydrateRoot(root,<React.StrictMode><App /></React.StrictMode>);
  else ReactDOM.createRoot(root).render(<React.StrictMode><App /></React.StrictMode>);
}
