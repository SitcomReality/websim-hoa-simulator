import React from 'react';
import { useGameState } from '../../../core/GameStateProvider.js';

const HomeownerHouseCustomization = ({ homeowner }) => {
  const { gameState } = useGameState();
  
  // This component would show a preview of the changes being made by the AI
  // In a real implementation, this would show the before/after or changes being considered
  
  return (
    <div className="customization-preview">
      <div style={{ padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
        <p style={{ fontStyle: 'italic' }}>
          {homeowner.name} is considering changes to their property...
        </p>
        <ul style={{ marginTop: '10px' }}>
          {homeowner.pendingChanges && homeowner.pendingChanges.map((change, index) => (
            <li key={index}>{change.description}</li>
          ))}
          {(!homeowner.pendingChanges || homeowner.pendingChanges.length === 0) && (
            <li>No changes visible yet. The AI is thinking...</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default HomeownerHouseCustomization;

