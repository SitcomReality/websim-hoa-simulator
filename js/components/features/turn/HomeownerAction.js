// Component to display the action a homeowner is taking
// No React import needed - use global React

const HomeownerAction = ({ action }) => {
  if (!action) {
    return React.createElement(
      'div', 
      { className: 'homeowner-action homeowner-action-waiting' },
      React.createElement('p', null, 'Waiting for homeowner to decide on an action...')
    );
  }

  if (action.type === 'SKIP') {
    return React.createElement(
      'div', 
      { className: 'homeowner-action homeowner-action-skip' },
      React.createElement(
        'div', 
        { className: 'action-title' },
        'Skipping Turn'
      ),
      React.createElement(
        'p', 
        { className: 'action-description' }, 
        action.description
      ),
      React.createElement(
        'p', 
        { className: 'action-reason' }, 
        `Reason: ${action.reason}`
      )
    );
  }

  // For ADD, REMOVE, or MODIFY actions
  const iconMap = {
    'ADD': '➕',
    'REMOVE': '➖',
    'MODIFY': '🔄'
  };

  const getPropertyLabel = (property) => {
    switch(property) {
      case 'color': return 'Color';
      case 'style': return 'Style';
      case 'count': return 'Count';
      case 'position': return 'Position';
      case 'items': return 'Items';
      default: return property.charAt(0).toUpperCase() + property.slice(1);
    }
  };

  const renderChanges = () => {
    if (action.type === 'MODIFY') {
      return React.createElement(
        'div',
        { className: 'action-changes' },
        React.createElement('div', { className: 'action-change-row' },
          React.createElement('span', { className: 'action-label' }, `From: `),
          React.createElement('span', { className: 'action-old-value' }, formatValue(action.oldValue))
        ),
        React.createElement('div', { className: 'action-change-row' },
          React.createElement('span', { className: 'action-label' }, `To: `),
          React.createElement('span', { className: 'action-new-value' }, formatValue(action.newValue))
        )
      );
    } else if (action.type === 'ADD' || action.type === 'REMOVE') {
      // For items, just show the count change
      const oldCount = action.oldValue ? action.oldValue.length : 0;
      const newCount = action.newValue ? action.newValue.length : 0;
      
      return React.createElement(
        'div',
        { className: 'action-changes' },
        React.createElement('div', { className: 'action-change-row' },
          React.createElement('span', { className: 'action-label' }, `${action.target} items: `),
          React.createElement('span', { className: 'action-old-value' }, `${oldCount} → ${newCount}`)
        )
      );
    }
    
    return null;
  };

  const formatValue = (value) => {
    if (typeof value === 'string') {
      return value;
    } else if (typeof value === 'number') {
      return value.toString();
    } else if (Array.isArray(value)) {
      return `${value.length} items`;
    }
    return 'complex value';
  };
  
  const violationSection = action.violatesBylaw 
    ? React.createElement(
        'div', 
        { className: 'action-violation warning' },
        React.createElement('span', { className: 'violation-icon' }, '⚠️'),
        `This may violate bylaw §${action.violatesBylaw}`
      )
    : null;

  return React.createElement(
    'div',
    { className: `homeowner-action homeowner-action-${action.type.toLowerCase()}` },
    React.createElement(
      'div', 
      { className: 'action-title' },
      React.createElement('span', { className: 'action-icon' }, iconMap[action.type] || '🏠'),
      `${action.type.charAt(0).toUpperCase() + action.type.slice(1).toLowerCase()}: ${action.target}`
    ),
    React.createElement('p', { className: 'action-description' }, action.description),
    React.createElement(
      'div',
      { className: 'action-details' },
      React.createElement('div', { className: 'action-property' }, 
        `Property: ${getPropertyLabel(action.property)}`
      ),
      renderChanges()
    ),
    violationSection
  );
};

export default HomeownerAction;