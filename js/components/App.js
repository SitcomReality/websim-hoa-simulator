// No React import needed - use global React
// Destructure necessary hooks from global React
const { useEffect, useState, createContext, useContext, createElement, useCallback, useMemo } = React;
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

  // --- Hooks must be called unconditionally at the top ---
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

  // Memoize the houses array to prevent unnecessary re-renders
  // Moved before conditional returns
  const houses = useMemo(() => {
    // console.log("App: Recalculating houses array"); // Debug log
    // Access gameState directly, it will update when needed
    return gameState.homeowners.map(h => h.house);
  }, [gameState.homeowners]); // Only recalculate when the homeowners array reference changes

  // Callback for StreetView to update the bubble state in App
  const handleUpdateSpeechBubble = useCallback((bubbleState) => {
    // Use functional update to avoid stale state issues if updates happen quickly
    setSpeechBubbleState(prevState => ({ ...prevState, ...bubbleState }));
  }, []); // Empty dependency array means this function is stable

  // Add a log to see when speechBubbleState changes in App
  useEffect(() => {
     if (speechBubbleState.visible && speechBubbleState.content) {
        // console.log("App: speechBubbleState updated:", speechBubbleState);
     } else {
        // console.log("App: speechBubbleState cleared (no content or not visible)");
     }
  }, [speechBubbleState]); // Depend on the entire state object
  // --- End of Hooks ---

  // Function to show the tooltip
  const handleShowHomeownerDetails = (homeowner, position) => {
    setTooltipData({ homeowner, position });
  };

  // Function to close the tooltip
  const handleCloseTooltip = () => {
    setTooltipData({ homeowner: null, position: null });
  };


  if (isLoading) {
    return createElement(ThemeProvider, null, createElement(LoadingScreen, {}));
  }

  if (!gameState.isInitialized) {
    return createElement(ThemeProvider, null, createElement(GameSetup, {}));
  }

  // Main component render logic (now safe to access `houses`)
  return createElement(
    ThemeProvider,
    null,
    createElement('div', { className: 'app-container' },
      createElement(Header, {}),
      // street-view-container now rendered here, containing StreetViewComponent and SpeechBubble
      createElement(
        'div',
        { className: 'street-view-container' },
        createElement(StreetViewComponent, {
          houses: houses, // Pass the memoized array
          onShowHomeownerDetails: handleShowHomeownerDetails,
          onUpdateSpeechBubble: handleUpdateSpeechBubble
        }),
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