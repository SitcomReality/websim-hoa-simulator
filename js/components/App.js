// No React import needed - use global React
// Destructure necessary hooks from global React
const { useEffect, useState } = React;
import { useGameState } from '../core/GameStateProvider.js';
import Header from './ui/Header.js';
import Sidebar from './ui/Sidebar.js';
import MainContent from './ui/MainContent.js';
import Footer from './ui/Footer.js';
import LoadingScreen from './ui/LoadingScreen.js';
import GameSetup from './screens/GameSetup.js';
import StreetViewWithCloud from './features/street/StreetView.js';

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

  const houses = gameState.homeowners.map(h => h.house);

  return React.createElement(
    'div',
    { className: 'app-container' },
    React.createElement(Header, {}),
    React.createElement(
      'div',
      { className: 'street-view-container' },
      React.createElement(StreetViewWithCloud, { houses: houses })
    ),
    React.createElement(
      'div',
      { className: 'columns-container' },
      React.createElement(Sidebar, {}),
      React.createElement(MainContent, {})
    ),
    React.createElement(Footer, {})
  );
};

export default App;