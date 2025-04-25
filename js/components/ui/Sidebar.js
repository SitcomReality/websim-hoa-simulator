import React from 'react';
import { useGameState } from '../../core/GameStateProvider.js';
import GossipFeed from '../features/gossip/GossipFeed.js';
import SuggestionBox from '../features/suggestions/SuggestionBox.js';
import HomeownersList from '../features/homeowners/HomeownersList.js';
import BylawsList from '../features/bylaws/BylawsList.js';

const Sidebar = () => {
  const { gameState } = useGameState();

  return (
    <aside className="sidebar flex flex-column">
      <HomeownersList homeowners={gameState.homeowners} />
      <BylawsList bylaws={gameState.bylaws} />
      <GossipFeed gossips={gameState.gossips} />
      <SuggestionBox />
    </aside>
  );
};

export default Sidebar;

