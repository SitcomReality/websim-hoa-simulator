/**
 * Factory for creating homeowner actions based on goals
 */

import { 
  generateRoofAction,
  generateDoorAction,
  generateWindowAction,
  generateFenceAction,
  generateYardAction,
  generateColorAction,
  generateRandomAction
} from './ActionGenerators.js';

/**
 * Generates an action that would help achieve the given goal
 * @param {Object} homeowner - The homeowner who will perform the action
 * @param {Object} goal - The goal to work towards
 * @param {Array} bylaws - The current bylaws
 * @param {Array} allHomeowners - All homeowners in the game
 * @returns {Object} An action object describing what to change
 */
export const generateActionForGoal = (homeowner, goal, bylaws, allHomeowners) => {
  // Parse the goal description to determine what type of action is needed
  const goalText = goal.description.toLowerCase();
  
  // Check if the homeowner is inclined to follow bylaws
  const followsBylaws = Math.random() > 0.3; // 70% chance to follow bylaws
  
  // Actions based on goal types
  if (goalText.includes('roof')) {
    return generateRoofAction(homeowner, goal, bylaws, followsBylaws);
  } else if (goalText.includes('door')) {
    return generateDoorAction(homeowner, goal, bylaws, followsBylaws);
  } else if (goalText.includes('window')) {
    return generateWindowAction(homeowner, goal, bylaws, followsBylaws);
  } else if (goalText.includes('fence')) {
    return generateFenceAction(homeowner, goal, bylaws, followsBylaws);
  } else if (goalText.includes('yard') || goalText.includes('tree') || goalText.includes('flower')) {
    return generateYardAction(homeowner, goal, bylaws, followsBylaws);
  } else if (goalText.includes('color') || goalText.includes('paint')) {
    return generateColorAction(homeowner, goal, bylaws, followsBylaws);
  } else {
    // Default to a random action if we can't determine a specific one
    return generateRandomAction(homeowner, bylaws, followsBylaws);
  }
};