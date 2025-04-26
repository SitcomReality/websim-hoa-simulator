// No React import needed - use global React
// Destructure necessary hooks from global React
const { useEffect, useState, createContext, useContext, createElement, useCallback, useMemo } = React;
import { useGameState } from '../core/GameStateProvider.js';
import Header from './ui/Header.js';
import Footer from './ui/Footer.js';
import LoadingScreen from './ui/LoadingScreen.js';
import GameSetup from './screens/GameSetup.js';
// Rename import to avoid conflict
import StreetViewComponent from './features/street/StreetView.js';
// Import the tooltip component
import HomeownerTooltip from './features/homeowners/HomeownerTooltip.js';
// Import speech bubble component
import SpeechBubble from './features/speech/SpeechBubble.js';
// Import renamed MainContent component
import GameContent from './ui/GameContent.js';
// Import components for the bottom section
import GossipFeed from './features/gossip/GossipFeed.js';
import BylawsList from './features/bylaws/BylawsList.js';
// Import suggestion box panel
import SuggestionBoxPanel from './features/suggestions/SuggestionBoxPanel.js';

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
  // State for suggestion box panel visibility
  const [suggestionPanelVisible, setSuggestionPanelVisible] = useState(false);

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
    // Access gameState directly, it will update when needed
    return gameState.homeowners.map(h => h.house);
  }, [gameState.homeowners]); // Only recalculate when the homeowners array reference changes

  // Callback for StreetView to update the bubble state in App
  const handleUpdateSpeechBubble = useCallback((bubbleState) => {
    // Use functional update to avoid stale state issues if updates happen quickly
    setSpeechBubbleState(prevState => ({ ...prevState, ...bubbleState }));
  }, []); // Empty dependency array means this function is stable

  // Function to show the tooltip
  const handleShowHomeownerDetails = (homeowner, position) => {
    setTooltipData({ homeowner, position });
  };

  // Function to close the tooltip
  const handleCloseTooltip = () => {
    setTooltipData({ homeowner: null, position: null });
  };

  // Toggle suggestion panel visibility
  const toggleSuggestionPanel = () => {
    setSuggestionPanelVisible(prev => !prev);
  };

  if (isLoading) {
    return createElement(ThemeProvider, null, createElement(LoadingScreen, {}));
  }

  if (!gameState.isInitialized) {
    return createElement(ThemeProvider, null, createElement(GameSetup, {}));
  }

  // Main component render logic
  return createElement(
    ThemeProvider,
    null,
    createElement('div', { className: 'app-container' },
      createElement(Header, {}),
      // street-view-container
      createElement(
        'div',
        { className: 'street-view-container' },
        createElement(StreetViewComponent, {
          houses: houses,
          onShowHomeownerDetails: handleShowHomeownerDetails,
          onUpdateSpeechBubble: handleUpdateSpeechBubble
        }),
        createElement(SpeechBubble, {
          content: speechBubbleState.content,
          position: speechBubbleState.position,
          visible: speechBubbleState.visible
        })
      ),
      
      // Full-width game content section (formerly right column)
      createElement(GameContent, { className: 'game-content-section' }),
      
      // Bottom two-column layout
      createElement(
        'div',
        { className: 'bottom-columns-container' },
        // Left column - Gossip Feed
        createElement(
          'div',
          { className: 'bottom-column' },
          createElement(GossipFeed, { gossips: gameState.gossips })
        ),
        // Right column - Bylaws List
        createElement(
          'div',
          { className: 'bottom-column' },
          createElement(BylawsList, { bylaws: gameState.bylaws })
        )
      ),
      
      // Suggestion box button
      createElement(
        'button',
        { 
          className: 'suggestion-toggle-btn',
          onClick: toggleSuggestionPanel 
        },
        '💡 Suggestions'
      ),
      
      // Conditionally render suggestion box panel
      suggestionPanelVisible && createElement(SuggestionBoxPanel, {
        onClose: () => setSuggestionPanelVisible(false)
      }),
      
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