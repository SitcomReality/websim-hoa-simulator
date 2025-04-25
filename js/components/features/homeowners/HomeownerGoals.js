import React from 'react';

const HomeownerGoals = ({ homeowner }) => {
  return (
    <div className="homeowner-goals">
      <div>
        <strong>Persistent Goals:</strong>
        <ul style={{ paddingLeft: '20px' }}>
          {homeowner.persistentGoals.map((goal, index) => (
            <li key={index} style={{ 
              textDecoration: goal.completed ? 'line-through' : 'none',
              color: goal.completed ? '#888' : 'inherit'
            }}>
              {goal.description}
            </li>
          ))}
        </ul>
      </div>
      
      <div style={{ marginTop: '10px' }}>
        <strong>Flexible Goals:</strong>
        <ul style={{ paddingLeft: '20px' }}>
          {homeowner.flexibleGoals.map((goal, index) => (
            <li key={index} style={{ 
              textDecoration: goal.completed ? 'line-through' : 'none',
              color: goal.completed ? '#888' : 'inherit'
            }}>
              {goal.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HomeownerGoals;

