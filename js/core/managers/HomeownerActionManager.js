// This module is responsible for determining what action a homeowner should take during their turn
// based on their goals and the current bylaws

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

/**
 * Checks if all goals (both persistent and flexible) are completed
 * @param {Object} homeowner - The homeowner to check
 * @returns {Boolean} True if all goals are completed
 */
const areAllGoalsCompleted = (homeowner) => {
  const allGoals = [...homeowner.persistentGoals, ...homeowner.flexibleGoals];
  return allGoals.every(goal => goal.completed);
};

/**
 * Selects an incomplete goal to work towards, prioritizing persistent goals
 * @param {Object} homeowner - The homeowner whose goals to check
 * @returns {Object|null} The selected goal or null if all are completed
 */
const selectGoalToWorkTowards = (homeowner) => {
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
 * Generates an action that would help achieve the given goal
 * @param {Object} homeowner - The homeowner who will perform the action
 * @param {Object} goal - The goal to work towards
 * @param {Array} bylaws - The current bylaws
 * @param {Array} allHomeowners - All homeowners in the game
 * @returns {Object} An action object describing what to change
 */
const generateActionForGoal = (homeowner, goal, bylaws, allHomeowners) => {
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

// Helper functions to generate specific action types
const generateRoofAction = (homeowner, goal, bylaws, followsBylaws) => {
  const roofColors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  const roofStyles = ['gable', 'flat', 'hipped'];
  
  // Check if any bylaws restrict roof colors or styles
  const roofColorBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('roof') && b.text.toLowerCase().includes('color')
  );
  
  // Determine if we're changing color or style
  const changeColor = Math.random() > 0.5;
  
  if (changeColor) {
    let newColor;
    if (followsBylaws && roofColorBylaw) {
      // Choose a "safe" color that likely complies with bylaws
      newColor = '#8B4513'; // brown is usually acceptable
    } else {
      // Choose a random color
      newColor = roofColors[Math.floor(Math.random() * roofColors.length)];
    }
    
    return {
      type: 'MODIFY',
      target: 'roof',
      property: 'color',
      newValue: newColor,
      oldValue: homeowner.house.roofColor,
      description: `${homeowner.name} is painting their roof ${getColorName(newColor)}.`,
      violatesBylaw: !followsBylaws && roofColorBylaw ? roofColorBylaw.id : null,
      goalId: goal.id
    };
  } else {
    const newStyle = roofStyles.filter(s => s !== homeowner.house.roofStyle)[
      Math.floor(Math.random() * (roofStyles.length - 1))
    ];
    
    return {
      type: 'MODIFY',
      target: 'roof',
      property: 'style',
      newValue: newStyle,
      oldValue: homeowner.house.roofStyle,
      description: `${homeowner.name} is changing their roof style to ${newStyle}.`,
      violatesBylaw: null, // Assume no bylaws restrict roof styles for simplicity
      goalId: goal.id
    };
  }
};

const generateDoorAction = (homeowner, goal, bylaws, followsBylaws) => {
  const doorColors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  const doorPositions = ['left', 'center', 'right'];
  
  // Check if any bylaws restrict door colors or positions
  const doorColorBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('door') && b.text.toLowerCase().includes('color')
  );
  
  // Determine if we're changing color or position
  const changeColor = Math.random() > 0.3; // More likely to change color
  
  if (changeColor) {
    let newColor;
    if (followsBylaws && doorColorBylaw) {
      // Choose a "safe" color
      newColor = '#8B4513'; // brown is usually acceptable
    } else {
      // Choose a random color
      newColor = doorColors[Math.floor(Math.random() * doorColors.length)];
    }
    
    return {
      type: 'MODIFY',
      target: 'door',
      property: 'color',
      newValue: newColor,
      oldValue: homeowner.house.doorColor,
      description: `${homeowner.name} is painting their door ${getColorName(newColor)}.`,
      violatesBylaw: !followsBylaws && doorColorBylaw ? doorColorBylaw.id : null,
      goalId: goal.id
    };
  } else {
    const newPosition = doorPositions.filter(p => p !== homeowner.house.doorPosition)[
      Math.floor(Math.random() * (doorPositions.length - 1))
    ];
    
    return {
      type: 'MODIFY',
      target: 'door',
      property: 'position',
      newValue: newPosition,
      oldValue: homeowner.house.doorPosition,
      description: `${homeowner.name} is moving their door to the ${newPosition} of the house.`,
      violatesBylaw: null, // Assume no bylaws restrict door positions for simplicity
      goalId: goal.id
    };
  }
};

const generateWindowAction = (homeowner, goal, bylaws, followsBylaws) => {
  const windowColors = ['#B0E0E6', '#F0FFFF', '#E0FFFF', '#AFEEEE'];
  const trimColors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  
  // Check if any bylaws restrict window count or colors
  const windowCountBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('window') && b.text.toLowerCase().includes('count')
  );
  
  // Determine if we're changing count, color, or trim
  const actionType = Math.random();
  
  if (actionType < 0.4) { // Change window count
    const currentCount = homeowner.house.windowCount;
    let newCount;
    
    // If goal mentions minimum windows, try to add windows
    if (goal.description.toLowerCase().includes('at least') && goal.description.toLowerCase().includes('window')) {
      newCount = currentCount + 1;
    } 
    // If goal mentions maximum windows, try to remove windows
    else if (goal.description.toLowerCase().includes('at most') && goal.description.toLowerCase().includes('window')) {
      newCount = Math.max(1, currentCount - 1);
    }
    // Otherwise random change
    else {
      newCount = Math.max(1, currentCount + (Math.random() > 0.5 ? 1 : -1));
    }
    
    return {
      type: 'MODIFY',
      target: 'window',
      property: 'count',
      newValue: newCount,
      oldValue: currentCount,
      description: newCount > currentCount 
        ? `${homeowner.name} is adding a window to their house.`
        : `${homeowner.name} is removing a window from their house.`,
      violatesBylaw: !followsBylaws && windowCountBylaw ? windowCountBylaw.id : null,
      goalId: goal.id
    };
  } else if (actionType < 0.7) { // Change window color
    const newColor = windowColors[Math.floor(Math.random() * windowColors.length)];
    
    return {
      type: 'MODIFY',
      target: 'window',
      property: 'color',
      newValue: newColor,
      oldValue: homeowner.house.windowColor,
      description: `${homeowner.name} is changing their window glass color to ${getColorName(newColor)}.`,
      violatesBylaw: null, // Assume no bylaws restrict window glass color for simplicity
      goalId: goal.id
    };
  } else { // Change trim color
    const newTrimColor = trimColors[Math.floor(Math.random() * trimColors.length)];
    
    return {
      type: 'MODIFY',
      target: 'window',
      property: 'trimColor',
      newValue: newTrimColor,
      oldValue: homeowner.house.windowTrimColor,
      description: `${homeowner.name} is painting their window trim ${getColorName(newTrimColor)}.`,
      violatesBylaw: null, // Assume no bylaws restrict window trim color for simplicity
      goalId: goal.id
    };
  }
};

const generateFenceAction = (homeowner, goal, bylaws, followsBylaws) => {
  const fenceColors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  const fenceStyles = ['none', 'picket', 'ranch'];
  
  // Check if any bylaws restrict fence style or colors
  const fenceBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('fence')
  );
  
  // Determine if we're changing color or style
  const changeColor = Math.random() > 0.5;
  
  if (changeColor) {
    const newColor = fenceColors[Math.floor(Math.random() * fenceColors.length)];
    
    return {
      type: 'MODIFY',
      target: 'fence',
      property: 'color',
      newValue: newColor,
      oldValue: homeowner.house.fenceColor,
      description: `${homeowner.name} is painting their fence ${getColorName(newColor)}.`,
      violatesBylaw: !followsBylaws && fenceBylaw ? fenceBylaw.id : null,
      goalId: goal.id
    };
  } else {
    let newStyle;
    
    // If the goal mentions removing fences
    if (goal.description.toLowerCase().includes('no fence') || goal.description.toLowerCase().includes('remove fence')) {
      newStyle = 'none';
    } 
    // If the goal mentions adding fences
    else if (goal.description.toLowerCase().includes('add fence') || goal.description.toLowerCase().includes('with fence')) {
      newStyle = homeowner.house.fenceStyle === 'none' 
        ? fenceStyles[1 + Math.floor(Math.random() * (fenceStyles.length - 1))]
        : homeowner.house.fenceStyle;
    }
    // Otherwise change to a random different style
    else {
      newStyle = fenceStyles.filter(s => s !== homeowner.house.fenceStyle)[
        Math.floor(Math.random() * (fenceStyles.length - 1))
      ];
    }
    
    return {
      type: 'MODIFY',
      target: 'fence',
      property: 'style',
      newValue: newStyle,
      oldValue: homeowner.house.fenceStyle,
      description: newStyle === 'none'
        ? `${homeowner.name} is removing their fence.`
        : `${homeowner.name} is changing their fence style to ${newStyle}.`,
      violatesBylaw: !followsBylaws && fenceBylaw ? fenceBylaw.id : null,
      goalId: goal.id
    };
  }
};

const generateYardAction = (homeowner, goal, bylaws, followsBylaws) => {
  const yardItemTypes = ['tree', 'flower', 'statue'];
  const yardItemColors = ['#228B22', '#FF69B4', '#C0C0C0'];
  
  // Check if any bylaws restrict yard items
  const yardBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('yard') || 
    b.text.toLowerCase().includes('lawn') ||
    b.text.toLowerCase().includes('tree') ||
    b.text.toLowerCase().includes('flower')
  );
  
  // Determine if we're adding or removing items
  const isAddingItem = Math.random() > 0.3 || homeowner.house.frontYardItems.length === 0;
  
  if (isAddingItem) {
    const itemType = yardItemTypes[Math.floor(Math.random() * yardItemTypes.length)];
    const itemColor = yardItemColors[yardItemTypes.indexOf(itemType)];
    const xPos = 10 + Math.floor(Math.random() * 130);
    
    const newItem = {
      type: itemType,
      color: itemColor,
      x: xPos
    };
    
    return {
      type: 'ADD',
      target: 'frontYard',
      property: 'items',
      newValue: [...homeowner.house.frontYardItems, newItem],
      oldValue: homeowner.house.frontYardItems,
      description: `${homeowner.name} is adding a ${itemType} to their front yard.`,
      violatesBylaw: !followsBylaws && yardBylaw ? yardBylaw.id : null,
      goalId: goal.id
    };
  } else {
    if (homeowner.house.frontYardItems.length === 0) {
      // If no items to remove, default to adding an item
      return generateYardAction(homeowner, goal, bylaws, followsBylaws);
    }
    
    const indexToRemove = Math.floor(Math.random() * homeowner.house.frontYardItems.length);
    const itemToRemove = homeowner.house.frontYardItems[indexToRemove];
    const newItems = [...homeowner.house.frontYardItems];
    newItems.splice(indexToRemove, 1);
    
    return {
      type: 'REMOVE',
      target: 'frontYard',
      property: 'items',
      newValue: newItems,
      oldValue: homeowner.house.frontYardItems,
      description: `${homeowner.name} is removing a ${itemToRemove.type} from their front yard.`,
      violatesBylaw: !followsBylaws && yardBylaw ? yardBylaw.id : null,
      goalId: goal.id
    };
  }
};

const generateColorAction = (homeowner, goal, bylaws, followsBylaws) => {
  const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  
  // Determine which part of the house to paint
  const parts = ['wall', 'roof', 'door', 'fence', 'gutter'];
  const partToPaint = parts[Math.floor(Math.random() * parts.length)];
  
  // Check if any bylaws restrict colors
  const colorBylaw = bylaws.find(b => 
    b.text.toLowerCase().includes('color') || 
    b.text.toLowerCase().includes('paint')
  );
  
  let newColor;
  if (followsBylaws && colorBylaw) {
    // Choose a "safe" color
    newColor = '#FFFFFF'; // white is usually acceptable
  } else {
    // Choose a random color
    newColor = colors[Math.floor(Math.random() * colors.length)];
  }
  
  const targetProperty = partToPaint + 'Color';
  
  return {
    type: 'MODIFY',
    target: partToPaint,
    property: 'color',
    newValue: newColor,
    oldValue: homeowner.house[targetProperty],
    description: `${homeowner.name} is painting their ${partToPaint} ${getColorName(newColor)}.`,
    violatesBylaw: !followsBylaws && colorBylaw ? colorBylaw.id : null,
    goalId: goal.id
  };
};

const generateRandomAction = (homeowner, bylaws, followsBylaws) => {
  // Pick a random modification to make
  const actions = [
    generateRoofAction,
    generateDoorAction,
    generateWindowAction,
    generateFenceAction,
    generateYardAction,
    generateColorAction
  ];
  
  const randomAction = actions[Math.floor(Math.random() * actions.length)];
  return randomAction(homeowner, { id: null, description: 'Random goal' }, bylaws, followsBylaws);
};

// Helper function to convert hex color to a name
const getColorName = (hex) => {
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