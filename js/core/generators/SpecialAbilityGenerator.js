export const generateSpecialAbilities = (count = 1) => {
  const allAbilities = [
    {
      name: 'Throw Dead Cat on the Table',
      description: 'Introduce a shocking topic that derails the current debate.'
    },
    {
      name: 'The Card Says Moops',
      description: 'Insist on a technically correct but misleading interpretation of a bylaw.'
    },
    {
      name: 'Scapegoat',
      description: 'Deflect a fine to another homeowner.'
    },
    {
      name: 'Filibuster',
      description: 'Extend the debate by talking at length without making a point.'
    },
    {
      name: 'Appeal to Authority',
      description: 'Claim to have expert knowledge on the topic, increasing credibility.'
    },
    {
      name: 'Slippery Slope',
      description: 'Argue that a seemingly small change will lead to disastrous consequences.'
    },
    {
      name: 'Whataboutism',
      description: 'Deflect criticism by pointing to someone else\'s worse violation.'
    },
    {
      name: 'Circular Logic',
      description: 'Make an argument where the premise is the conclusion.'
    }
  ];
  
  // Randomly select 'count' abilities
  const total = Math.min(count, allAbilities.length);
  const indices = [];
  while (indices.length < total) {
    const n = Math.floor(Math.random() * allAbilities.length);
    if (!indices.includes(n)) {
      indices.push(n);
    }
  }
  
  return indices.map(index => allAbilities[index]);
};