import * as React from 'react';

const HomeownerGoals = ({ homeowner }) => {
  return React.createElement(
    'div',
    { className: "homeowner-goals" },
    React.createElement(
      'div',
      null,
      React.createElement('strong', null, 'Persistent Goals:'),
      React.createElement(
        'ul',
        { style: { paddingLeft: '20px' } },
        homeowner.persistentGoals.map((goal, index) => 
          React.createElement(
            'li',
            { 
              key: index, 
              style: { 
                textDecoration: goal.completed ? 'line-through' : 'none',
                color: goal.completed ? '#888' : 'inherit'
              }
            },
            goal.description
          )
        )
      )
    ),
    React.createElement(
      'div',
      { style: { marginTop: '10px' } },
      React.createElement('strong', null, 'Flexible Goals:'),
      React.createElement(
        'ul',
        { style: { paddingLeft: '20px' } },
        homeowner.flexibleGoals.map((goal, index) => 
          React.createElement(
            'li',
            { 
              key: index, 
              style: { 
                textDecoration: goal.completed ? 'line-through' : 'none',
                color: goal.completed ? '#888' : 'inherit'
              }
            },
            goal.description
          )
        )
      )
    )
  );
};

export default HomeownerGoals;


