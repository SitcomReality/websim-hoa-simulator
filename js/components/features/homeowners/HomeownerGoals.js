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
        { className: 'homeowner-goals-list' },
        homeowner.persistentGoals.map((goal, index) => 
          React.createElement(
            'li',
            { 
              key: index, 
              className: goal.completed ? 'homeowner-goal completed' : 'homeowner-goal'
            },
            goal.description
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'homeowner-goals-section' },
      React.createElement('strong', null, 'Flexible Goals:'),
      React.createElement(
        'ul',
        { className: 'homeowner-goals-list' },
        homeowner.flexibleGoals.map((goal, index) => 
          React.createElement(
            'li',
            { 
              key: index, 
              className: goal.completed ? 'homeowner-goal completed' : 'homeowner-goal'
            },
            goal.description
          )
        )
      )
    )
  );
};

export default HomeownerGoals;

