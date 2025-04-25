import { useGameState } from '../../core/GameStateProvider.js';
import GossipFeed from '../features/gossip/GossipFeed.js';
import SuggestionBox from '../features/suggestions/SuggestionBox.js';
import HomeownersList from '../features/homeowners/HomeownersList.js';
import BylawsList from '../features/bylaws/BylawsList.js';

const Sidebar = () => {
  const { gameState } = useGameState();

  // The wrapping element now serves as the left column
  return React.createElement(
    'div', 
    { className: 'left-column' },
    React.createElement(HomeownersList, { homeowners: gameState.homeowners }),
    React.createElement(BylawsList, { bylaws: gameState.bylaws }),
    React.createElement(GossipFeed, { gossips: gameState.gossips }),
    React.createElement(SuggestionBox, {})
  );
};

export default Sidebar;