// Ensure createRoot is imported from react-dom/client
import { createRoot } from 'react-dom/client';
import React from 'react';
import App from './components/App.js';
import GameStateProvider from './core/GameStateProvider.js';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <GameStateProvider>
      <App />
    </GameStateProvider>
  </React.StrictMode>
);

