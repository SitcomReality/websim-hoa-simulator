export const generateName = () => {
  const firstNames = [
    'Gilgamesh', 'Borlack', 'Shuvero', 'Hilch', 'Mape', 'Vone', 'Linpel', 'Mimmo', 
    'Plaitry', 'Wilgo', 'Barmbar', 'Juzzet', 'Elopole', 'Jozzo', 'Jennifer', 
    'Roogeff', 'Marzria', 'Thumk', 'Dort', 'Larchen'
  ];
  
  const lastNames = [
    'Smoth', 'Jootablia', 'Wug', 'Quoneson', 'Brapartio', 'Daptren', 'Milviols', 'Anderwiljack', 
    'Mool', 'Taylyat', 'Bunderbon', 'Thapley', 'Crackson', 'Flubber', 'Capulet', 
    'Murtin', 'Thompo', 'Garglia', 'Fartinez', 'Lubinstant'
  ];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${firstName} ${lastName}`;
};

