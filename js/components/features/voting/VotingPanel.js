import { useGameState } from '../../../core/GameStateProvider.js';
import VotingOption from './VotingOption.js';
import VotingControls from './VotingControls.js';

const VotingPanel = ({ votingOptions, votesReceived }) => {
  const { gameState } = useGameState();
  const parts = [];

  if (!votingOptions || votingOptions.length === 0) {
    parts.push(
      React.createElement(
        'div', 
        { 
          style: { 
            padding: '2rem 1rem', 
            textAlign: 'center', 
            backgroundColor: 'var(--secondary-color)', 
            borderRadius: '8px',
            margin: '1rem 0'
          },
          key: 'wait'
        },
        React.createElement('div', { style: { fontSize: '2rem', marginBottom: '1rem' } }, '🗳️'),
        React.createElement('p', null, 'Waiting for voting options to be generated...'),
        React.createElement('p', { style: { fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' } }, 
          'The HOA is preparing the ballot based on the debate.'
        )
      )
    );
  } else {
    parts.push(
      React.createElement(
        'div', 
        { 
          style: { 
            backgroundColor: 'var(--secondary-color)', 
            padding: '1rem', 
            borderRadius: '8px',
            marginBottom: '1.5rem'
          },
          key: 'topic'
        },
        React.createElement('h3', { style: { textAlign: 'center', color: 'var(--primary-color)' } }, 
          gameState.currentVoting.topic
        )
      ),
      React.createElement('div', { className: 'voting-options', key: 'opts' }, 
        votingOptions.map(opt =>
          React.createElement(VotingOption, {
            key: opt.id,
            option: opt,
            votes: votesReceived.filter(v => v.optionId === opt.id),
            homeowners: gameState.homeowners
          })
        )
      ),
      React.createElement(VotingControls, { key: 'ctrl' })
    );
  }

  return React.createElement(
    'div',
    { className: 'content-block' },
    React.createElement(
      'div', 
      { className: 'content-block-header' },
      React.createElement(
        'div',
        { style: { display: 'flex', alignItems: 'center' } },
        React.createElement('span', { 
          style: { 
            marginRight: '8px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem'
          } 
        }, '🗳️'),
        'HOA Voting'
      ),
      React.createElement(
        'div',
        { 
          style: { 
            fontSize: '0.8rem', 
            backgroundColor: 'var(--primary-color)', 
            color: 'white',
            padding: '3px 8px',
            borderRadius: '10px'
          } 
        },
        `${votesReceived.length} votes cast`
      )
    ),
    React.createElement('div', { className: 'content-block-body' }, ...parts)
  );
};

export default VotingPanel;

