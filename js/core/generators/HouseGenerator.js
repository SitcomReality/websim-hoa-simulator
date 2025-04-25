export const generateHouse = () => {
  // Random house attributes
  const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FFA500', '#800080', '#FFC0CB', '#A52A2A', '#808080', '#FFFFFF'];
  
  return {
    // Basic structure
    roofColor: colors[Math.floor(Math.random() * colors.length)],
    roofStyle: ['gable', 'flat', 'hipped'][Math.floor(Math.random() * 3)],
    wallColor: colors[Math.floor(Math.random() * colors.length)],
    wallStyle: ['plain', 'brick', 'siding'][Math.floor(Math.random() * 3)],
    
    // Door and windows
    doorColor: colors[Math.floor(Math.random() * colors.length)],
    doorPosition: ['left', 'center', 'right'][Math.floor(Math.random() * 3)],
    windowCount: 1 + Math.floor(Math.random() * 3), // 1-3 windows
    windowColor: '#B0E0E6', // Default window color
    windowTrimColor: colors[Math.floor(Math.random() * colors.length)],
    
    // Exterior features
    gutterColor: colors[Math.floor(Math.random() * colors.length)],
    fenceColor: colors[Math.floor(Math.random() * colors.length)],
    fenceStyle: ['none', 'picket', 'ranch'][Math.floor(Math.random() * 3)],
    
    // Yard features
    grassColor: '#7CFC00', // Default grass color
    natureStripColor: '#7CFC00', // Default nature strip color
    
    // Yard items
    frontYardItems: generateRandomYardItems('frontYard'),
    natureStripItems: generateRandomYardItems('natureStrip'),
    roadsideItems: generateRandomYardItems('roadside')
  };
};

const generateRandomYardItems = (yardType) => {
  const items = [];
  const count = Math.floor(Math.random() * 3); // 0-2 items
  
  for (let i = 0; i < count; i++) {
    const x = 10 + Math.floor(Math.random() * 130); // Random x position
    
    let itemType;
    let color;
    
    if (yardType === 'frontYard') {
      itemType = ['tree', 'statue', 'flower'][Math.floor(Math.random() * 3)];
      color = ['#228B22', '#FF69B4', '#C0C0C0'][Math.floor(Math.random() * 3)];
    } else if (yardType === 'natureStrip') {
      itemType = ['tree', 'flower'][Math.floor(Math.random() * 2)];
      color = ['#228B22', '#FF69B4'][Math.floor(Math.random() * 2)];
    } else if (yardType === 'roadside') {
      itemType = ['car'];
      color = ['#FF0000', '#0000FF', '#000000', '#FFFFFF'][Math.floor(Math.random() * 4)];
    }
    
    items.push({
      type: itemType,
      x,
      color
    });
  }
  
  return items;
};

