// This module is responsible for determining what action a homeowner should take during their turn
// based on their goals and the current bylaws

import { areAllGoalsCompleted, selectGoalToWorkTowards } from './homeowner-actions/ActionUtils.js';
import { generateActionForGoal } from './homeowner-actions/ActionFactory.js';

/**
 * Determines what action a homeowner should take based on their goals and the current bylaws
 * @param {Object} homeowner - The homeowner whose turn it is
 * @param {Array} bylaws - The current bylaws in effect
 * @param {Array} allHomeowners - All homeowners in the game (to check neighborhood state)
 * @returns {Object} An action object describing what the homeowner wants to change
 */
export const determineHomeownerAction = (homeowner, bylaws, allHomeowners) => {
  // Skip turn if all goals are completed
  if (areAllGoalsCompleted(homeowner)) {
    return {
      type: 'SKIP',
      description: `${homeowner.name} is satisfied with their home and the neighborhood.`,
      reason: 'All goals are completed'
    };
  }

  // Find an incomplete goal to work towards
  const goal = selectGoalToWorkTowards(homeowner);
  if (!goal) {
    return {
      type: 'SKIP',
      description: `${homeowner.name} can't decide what to change today.`,
      reason: 'No incomplete goals found'
    };
  }

  // Determine an action that would help achieve the goal
  return generateActionForGoal(homeowner, goal, bylaws, allHomeowners);
};