import { ActionTypes, ActionProps } from './types.js';
import { getColorName } from '../utils/colors';

export default (homeowners, goal, laws, followsBys) => {
  const roofColors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080'];
  const roofStyles = ['gable', 'flat', 'hipped'];

  // Check if any bylaws restrict roof colors or styles
  const roofColorBylaw = laws.find(b => 
    b.text.toLowerCase().includes('roof') && b.text.toLowerCase().includes('color')
  );

  // Determine if we're changing color or style
  const changeColor = Math.random() > 0.5;

  if (changeColor) {
    let newColor;
    if (followsBys && roofColorBylaw) {
      // Choose a "safe" color that likely complies with bylaws
      newColor = '#8B4513'; // brown is usually acceptable
    } else {
      // Choose a random color
      newColor = roofColors[Math.floor(Math.random() * roofColors.length)];
    }

    return {
      type: ActionTypes.MODIFY,
      target: 'roof',
      property: 'color',
      newValue: newColor,
      oldValue: homeowners.house.roofColor,
      description: `${homeowners.name} is painting their roof ${getColorName(newColor)}.`,
      violatesBylaw: !followsBys && roofColorBylaw ? roofColorBylaw.id : null,
      goalId: goal.id
    };
  } else {
    const newStyle = roofStyles.filter(s => s !== homeowners.house.roofStyle)[
      Math.floor(Math.random() * (roofStyles.length - 1))
    ];

    return {
      type: ActionTypes.MODIFY,
      target: 'roof',
      property: 'style',
      newValue: newStyle,
      oldValue: homeowners.house.roofStyle,
      description: `${homeowners.name} is changing their roof style to ${newStyle}.`,
      violatesBylaw: null, // Assume no bylaws restrict roof styles for simplicity
      goalId: goal.id
    };
  }
};