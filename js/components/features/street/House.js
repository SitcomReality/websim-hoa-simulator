// No React import needed - use global React
import { useGameState } from '../../../core/GameStateProvider.js';
import HouseRoof from './HouseRoof.js';
import HouseWalls from './HouseWalls.js';
import HouseDoor from './HouseDoor.js';
import HouseWindows from './HouseWindows.js';
import HouseFrontYard from './HouseFrontYard.js';
import HouseFence from './HouseFence.js';
import HouseNatureStrip from './HouseNatureStrip.js';
import HouseGutter from './HouseGutter.js';
import HomeownerPortrait from '../homeowners/HomeownerPortrait.js';
import SpeechBubble from '../speech/SpeechBubble.js';

const House = ({ house, position, onShowHomeownerDetails }) => {
  const { gameState } = useGameState();
  const homeowner = gameState.homeowners.find(h => h.house.id === house.id) || {
    name: 'Unknown',
    equity: '?',
    portrait: null
  };
  const isCurrentTurn = gameState.currentTurn?.homeowner?.id === homeowner.id;

  // Get the homeowner's thought if they have one
  const homeownerThought = homeowner.currentThought || null;
  
  // Determine if we should show the speech bubble (only for current turn with a thought)
  const showSpeechBubble = isCurrentTurn && !!homeownerThought;

  // Use a ref to get the position of the house label for speech bubble positioning
  const houseLabelRef = React.useRef(null);
  const [labelPosition, setLabelPosition] = React.useState({ top: 0, left: 0 });

  // Update label position after render for accurate speech bubble positioning
  React.useEffect(() => {
    if (houseLabelRef.current && isCurrentTurn) {
      const rect = houseLabelRef.current.getBoundingClientRect();
      setLabelPosition({
        top: rect.top,
        left: rect.left
      });
    }
  }, [isCurrentTurn, homeownerThought]);

  // Calculate speech bubble position relative to the house label
  const speechBubblePosition = {
    bottom: '100%',  // Position above the house label
    left: '0',       // Align with left edge of house label
    marginBottom: '5px', // Small gap between bubble and label
  };

  // Wrap the whole house-container with a clickable div for the tooltip
  const handleClick = (e) => {
    // Find bounding rect for positioning
    const rect = e.currentTarget.getBoundingClientRect();
    // Place the tooltip near the mouse, but favor the right/below the house
    const offsetX = rect.left + rect.width / 2;
    const offsetY = rect.top + rect.height * 0.5;
    if (onShowHomeownerDetails) onShowHomeownerDetails(homeowner, { x: offsetX, y: offsetY });
  };

  return React.createElement(
    'div',
    {
      className: "house-container",
      tabIndex: 0,
      style: { cursor: 'pointer', userSelect: 'none', position: 'relative' },
      onClick: handleClick,
      title: "Click for homeowner details"
    },
    // Speech bubble for homeowner thoughts
    React.createElement(SpeechBubble, {
      content: homeownerThought,
      position: speechBubblePosition,
      visible: showSpeechBubble
    }),
    React.createElement(
      'div',
      { 
        className: `house-label-container ${isCurrentTurn ? 'current-turn' : ''}`,
        ref: houseLabelRef
      },
      homeowner.portrait && React.createElement(HomeownerPortrait, { portrait: homeowner.portrait, size: 30 }),
      React.createElement(
        'div',
        { className: 'house-label-text' },
        React.createElement('strong', null, homeowner.name),
        React.createElement('div', { className: 'equity-text' }, `Equity: ${homeowner.equity}`)
      )
    ),
    React.createElement(
      'svg',
      { width: "150", height: "200", viewBox: "0 0 150 200", className: 'house-svg' },
      React.createElement(HouseRoof, {
        color: house.roofColor,
        style: house.roofStyle
      }),
      React.createElement(HouseWalls, {
        color: house.wallColor,
        style: house.wallStyle
      }),
      React.createElement(HouseGutter, {
        color: house.gutterColor
      }),
      React.createElement(HouseDoor, {
        color: house.doorColor,
        position: house.doorPosition
      }),
      React.createElement(HouseWindows, {
        count: house.windowCount,
        color: house.windowColor,
        trimColor: house.windowTrimColor
      }),
      React.createElement(HouseFrontYard, {
        items: house.frontYardItems,
        grassColor: house.grassColor
      }),
      React.createElement(HouseFence, {
        color: house.fenceColor,
        style: house.fenceStyle
      }),
      React.createElement(HouseNatureStrip, {
        items: house.natureStripItems,
        grassColor: house.natureStripColor
      }),
      React.createElement(HouseGutter, {
        isRoadside: true,
        items: house.roadsideItems
      })
    )
  );
};

export default House;