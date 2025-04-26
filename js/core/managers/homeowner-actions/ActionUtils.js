/**
 * Utility functions for homeowner actions
 */

/**
 * Checks if all goals (both persistent and flexible) are completed for a homeowner
 * @param {Object} homeowner - The homeowner to check
 * @returns {Boolean} True if all goals are completed
 */
export const areAllGoalsCompleted = (homeowner) => {
  const allGoals = [...homeowner.persistentGoals, ...homeowner.flexibleGoals];
  return allGoals.every(goal => goal.completed);
};

/**
 * Selects an incomplete goal to work towards, prioritizing persistent goals
 * @param {Object} homeowner - The homeowner whose goals to check
 * @returns {Object|null} The selected goal or null if all are completed
 */
export const selectGoalToWorkTowards = (homeowner) => {
  // First try persistent goals
  const incompletePersistentGoals = homeowner.persistentGoals.filter(goal => !goal.completed);
  if (incompletePersistentGoals.length > 0) {
    // Pick the goal with the least progress
    return incompletePersistentGoals.sort((a, b) => a.progress - b.progress)[0];
  }
  
  // If no incomplete persistent goals, try flexible goals
  const incompleteFlexibleGoals = homeowner.flexibleGoals.filter(goal => !goal.completed);
  if (incompleteFlexibleGoals.length > 0) {
    return incompleteFlexibleGoals.sort((a, b) => a.progress - b.progress)[0];
  }
  
  return null;
};

/**
 * Converts a hex color to a name
 * @param {string} hex - The hex color to convert
 * @returns {string} The name of the color
 */
export const getColorName = (hex) => {
  // Simple mapping of common colors
  const colorMap = {
    '#FF0000': 'red',
    '#00FF00': 'green',
    '#0000FF': 'blue',
    '#FFFF00': 'yellow',
    '#FFA500': 'orange',
    '#800080': 'purple',
    '#FFC0CB': 'pink',
    '#A52A2A': 'brown',
    '#808080': 'gray',
    '#FFFFFF': 'white',
    '#000000': 'black',
    '#B0E0E6': 'light blue',
    '#F0FFFF': 'azure',
    '#E0FFFF': 'light cyan',
    '#AFEEEE': 'pale turquoise',
    '#228B22': 'forest green',
    '#FF69B4': 'hot pink',
    '#C0C0C0': 'silver',
    '#8B4513': 'saddle brown',
  };
  
  return colorMap[hex] || 'a custom color';
};