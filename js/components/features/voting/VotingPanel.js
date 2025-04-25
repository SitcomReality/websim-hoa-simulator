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
        { className: 'voting-empty-state', key: 'wait' },
        React.createElement('div', { className: 'voting-empty-icon' }, '🗳️'),
        React.createElement('p', { className: 'voting-empty-text' }, 'Waiting for voting options to be generated...'),
        React.createElement('p', { className: 'voting-empty-subtext' }, 
          'The HOA is preparing the ballot based on the debate.'
        )
      )
    );
  } else {
    parts.push(
      React.createElement(
        'div', 
        { className: 'voting-topic', key: 'topic' },
        React.createElement('h3', { className: 'voting-topic-heading' }, 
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
        { className: 'voting-header-title' },
        React.createElement('span', { className: 'voting-icon' }, '🗳️'),
        'HOA Voting'
      ),
      React.createElement(
        'div',
        { className: 'votes-cast-badge' },
        `${votesReceived.length} votes cast`
      )
    ),
    React.createElement('div', { className: 'content-block-body' }, ...parts)
  );
};

export default VotingPanel;

