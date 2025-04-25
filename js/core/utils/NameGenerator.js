export const generateName = () => {
  const firstNames = [
    'Karen', 'Bob', 'Susan', 'Richard', 'Margaret', 'David', 'Linda', 'Michael', 
    'Patricia', 'William', 'Barbara', 'James', 'Elizabeth', 'John', 'Jennifer', 
    'Robert', 'Mary', 'Thomas', 'Dorothy', 'Charles'
  ];
  
  const lastNames = [
    'Smith', 'Johnson', 'Williams', 'Jones', 'Brown', 'Davis', 'Miller', 'Wilson', 
    'Moore', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 
    'Martin', 'Thompson', 'Garcia', 'Martinez', 'Robinson'
  ];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${firstName} ${lastName}`;
};

