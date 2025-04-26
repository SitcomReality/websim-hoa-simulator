// No React import needed - use global React
// Destructure necessary hooks from global React
const { useEffect, useState, createContext, useContext, createElement, useCallback } = React;
import { useGameState } from '../core/GameStateProvider.js';
import Header from './ui/Header.js';
import Sidebar from './ui/Sidebar.js';
import MainContent from './ui/MainContent.js';
import Footer from './ui/Footer.js';
import LoadingScreen from './ui/LoadingScreen.js';
import GameSetup from './screens/GameSetup.js';
// Rename import to avoid conflict
import StreetViewComponent from './features/street/StreetView.js';
// Import the tooltip component
import HomeownerTooltip from './features/homeowners/HomeownerTooltip.js';
// Import speech bubble component
import SpeechBubble from './features/speech/SpeechBubble.js';

// Our own context for theme
const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext); // useContext comes from React global

const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false); // useState comes from React global

  // Persist dark mode preference in localStorage
  useEffect(() => { // useEffect comes from React global
    const stored = localStorage.getItem('hoa-theme');
    if (stored) setDark(stored === 'dark');
  }, []);
  useEffect(() => { // useEffect comes from React global
    localStorage.setItem('hoa-theme', dark ? 'dark' : 'light');
    // Also set data-theme for CSS
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return createElement(
    ThemeContext.Provider,
    { value: { dark, setDark } },
    children
  );
};

const App = () => {
  const { gameState, initializeGame } = useGameState();
  const [isLoading, setIsLoading] = useState(true); // useState comes from React global
  // State for the tooltip
  const [tooltipData, setTooltipData] = useState({ homeowner: null, position: null });
  // State for speech bubble - managed here in App
  const [speechBubbleState, setSpeechBubbleState] = useState({
    content: null,
    visible: false,
    position: { top: 0, left: 0 },
  });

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
  }, []); // Removed initializeGame from dependencies

  // Function to show the tooltip
  const handleShowHomeownerDetails = (homeowner, position) => {
    setTooltipData({ homeowner, position });
  };

  // Function to close the tooltip
  const handleCloseTooltip = () => {
    setTooltipData({ homeowner: null, position: null });
  };

  // Callback for StreetView to update the bubble state in App
  const handleUpdateSpeechBubble = useCallback((bubbleState) => {
    // Add log to confirm this is being called
    // console.log("App: handleUpdateSpeechBubble called with:", bubbleState);
    setSpeechBubbleState(bubbleState);
  }, []); // Empty dependency array means this function is stable

  // Add a log to see when speechBubbleState changes in App
  useEffect(() => {
     if (speechBubbleState.visible && speechBubbleState.content) {
        // console.log("App: speechBubbleState updated:", speechBubbleState);
     } else {
        // console.log("App: speechBubbleState cleared (no content or not visible)");
     }
  }, [speechBubbleState]); // Depend on the entire state object


  if (isLoading) {
    return createElement(ThemeProvider, null, createElement(LoadingScreen, {}));
  }

  if (!gameState.isInitialized) {
    return createElement(ThemeProvider, null, createElement(GameSetup, {}));
  }

  const houses = gameState.homeowners.map(h => h.house);

  return createElement(
    ThemeProvider,
    null,
    createElement('div', { className: 'app-container' },
      createElement(Header, {}),
      createElement(
        'div',
        { className: 'street-view-container' },
        // Pass the speech bubble state updater to StreetView
        createElement(StreetViewComponent, { 
          houses: houses, 
          onShowHomeownerDetails: handleShowHomeownerDetails,
          onUpdateSpeechBubble: handleUpdateSpeechBubble
        }),
        // Render the speech bubble with more explicit styles for visibility
        createElement(SpeechBubble, {
          content: speechBubbleState.content,
          position: speechBubbleState.position,
          visible: speechBubbleState.visible
        })
      ),
      createElement(
        'div',
        { className: 'columns-container' },
        createElement(Sidebar, {}),
        createElement(MainContent, {})
      ),
      createElement(Footer, {}),
      // Conditionally render the tooltip
      tooltipData.homeowner && createElement(HomeownerTooltip, {
        homeowner: tooltipData.homeowner,
        position: tooltipData.position,
        onClose: handleCloseTooltip
      })
    )
  );
};

export default App;