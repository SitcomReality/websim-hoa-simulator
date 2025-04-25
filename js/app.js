import { createRoot } from 'react-dom';
import React from 'react';
import App from './components/App.js';
import GameStateProvider from './core/GameStateProvider.js';

const root = createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <GameStateProvider>
      <App />
    </GameStateProvider>
  </React.StrictMode>
);

