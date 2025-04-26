import { generateHouse } from './HouseGenerator.js';
import { generateName } from '../utils/NameGenerator.js';
import { generateSpecialAbilities } from './SpecialAbilityGenerator.js';
import { generatePortrait } from './PortraitGenerator.js';

export const generateHomeowners = async (count = 7) => {
  // In a real implementation, this would use LLM to generate diverse personalities and goals
  const homeowners = [];
  
  for (let i = 0; i < count; i++) {
    const name = generateName();
    const house = generateHouse();
    const specialAbilities = generateSpecialAbilities(1 + Math.floor(Math.random() * 2)); // 1-2 abilities
    const portrait = generatePortrait();

    const homeowner = {
      id: `homeowner-${i + 1}`,
      name,
      equity: 100,
      house: {
        id: `house-${i + 1}`,
        ...house
      },
      portrait,
      persistentGoals: [
        {
          id: `pg-${i}-1`,
          description: `Every house should have a ${['blue', 'red', 'green', 'yellow'][i % 4]} ${['roof', 'door', 'fence', 'trim'][i % 4]}`,
          completed: false,
          progress: 0
        },
        {
          id: `pg-${i}-2`,
          description: `No ${['trees', 'cars', 'statues', 'flowers'][i % 4]} in ${i % 2 === 0 ? 'my' : 'any'} yard`,
          completed: false,
          progress: 0
        }
      ],
      flexibleGoals: [
        {
          id: `fg-${i}-1`,
          description: `All houses should have at least ${i % 3 + 2} windows`,
          completed: false,
          progress: 0
        },
        {
          id: `fg-${i}-2`,
          description: `The neighborhood should ban ${['bright colors', 'lawn ornaments', 'holiday decorations', 'outdoor furniture'][i % 4]}`,
          completed: false,
          progress: 0
        }
      ],
      specialAbilities,
      pendingChanges: []
    };
    
    homeowners.push(homeowner);
  }
  
  return homeowners;
};