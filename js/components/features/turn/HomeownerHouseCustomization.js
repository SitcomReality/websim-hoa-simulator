import { useGameState } from '../../../core/GameStateProvider.js';

const HomeownerHouseCustomization = ({ homeowner }) => {
  const { gameState } = useGameState();

  // This component would show a preview of the changes being made by the AI
  // In a real implementation, this would show the before/after or changes being considered

  return React.createElement(
    'div',
    { className: "customization-preview" },
    React.createElement(
      'div',
      { style: { padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '5px' } }, // CSS handles dark mode bg
      React.createElement(
        'p',
        { style: { fontStyle: 'italic' } },
        `${homeowner.name} is considering changes to their property...`
      ),
      React.createElement(
        'ul',
        { style: { marginTop: '10px' } },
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