import React, { useEffect, useState } from 'react';
import { useGameState } from '../core/GameStateProvider.js';
import Header from './ui/Header.js';
import Sidebar from './ui/Sidebar.js';
import MainContent from './ui/MainContent.js';
import Footer from './ui/Footer.js';
import LoadingScreen from './ui/LoadingScreen.js';
import GameSetup from './screens/GameSetup.js';

const App = () => {
  const { gameState, initializeGame } = useGameState();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadGame = async () => {
      setIsLoading(true);
      try {
        await initializeGame();
      } catch (error) {
        console.error('Failed to initialize game:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadGame();
  }, []);

  if (isLoading) {
    return React.createElement(LoadingScreen, {});
  }

  if (!gameState.isInitialized) {
    return React.createElement(GameSetup, {});
  }

  return (
    <div className="app-container">
      <Header />
      <Sidebar />
      <MainContent />
      <Footer />
    </div>
  );
};

export default App;