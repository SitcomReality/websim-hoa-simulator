// This component is deprecated and replaced by HomeownerAction.js
// Keeping it for now in case we need to reuse any of its code later

import { useGameState } from '../../../core/GameStateProvider.js';

const HomeownerHouseCustomization = ({ homeowner }) => {
  const { gameState } = useGameState();

  return React.createElement(
    'div',
    { className: "customization-preview" },
    React.createElement(
      'div',
      { className: "customization-preview-content" },
      React.createElement(
        'p',
        { className: "preview-description" },
        `${homeowner.name} is considering changes to their property...`
      ),
      React.createElement(
        'ul',
        { className: "preview-changes" },
        homeowner.pendingChanges && homeowner.pendingChanges.length > 0
          ? homeowner.pendingChanges.map((change, index) => (
              React.createElement('li', { key: index }, change.description)
            ))
          : React.createElement('li', null, 'No changes visible yet. The AI is thinking...')
      )
    )
  );
};

export default HomeownerHouseCustomization;