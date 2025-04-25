import { useGameState } from '../../../core/GameStateProvider.js';
import VotingOption from './VotingOption.js';
import VotingControls from './VotingControls.js';

const VotingPanel = ({ votingOptions, votesReceived }) => {
  const { gameState } = useGameState();
  const parts = [];

  if (!votingOptions || votingOptions.length === 0) {
    parts.push(React.createElement('p', { key: 'wait' }, 'Waiting for voting options to be generated...'));
  } else {
    const opts = votingOptions.map(opt =>
      React.createElement(VotingOption, {
        key: opt.id,
        option: opt,
        votes: votesReceived.filter(v => v.optionId === opt.id),
        homeowners: gameState.homeowners
      })
    );
    parts.push(
      React.createElement('h3', { key: 'topic' }, gameState.currentVoting.topic),
      React.createElement('div', { className: 'voting-options', key: 'opts' }, ...opts),
      React.createElement(VotingControls, { key: 'ctrl' })
    );
  }

  // Changed outer div class from 'card' to 'content-block'
  // Changed header div class from 'card-header' to 'content-block-header'
  // Changed body div class from 'card-body' to 'content-block-body'
  return React.createElement(
    'div',
    { className: 'content-block' },
    React.createElement('div', { className: 'content-block-header' }, 'HOA Voting'),
    React.createElement('div', { className: 'content-block-body' }, ...parts)
  );
};

export default VotingPanel;

