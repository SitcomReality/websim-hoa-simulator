import React from 'react';

const LoadingScreen = () => {
  return React.createElement(
    'div',
    { style: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column' } },
    React.createElement('h1', null, 'HOA Simulator'),
    React.createElement('p', null, 'Loading neighborhood data...'),
    React.createElement(
      'div',
      { style: { width: '200px', height: '20px', background: '#eee', borderRadius: '10px', overflow: 'hidden', marginTop: '20px' } },
      React.createElement('div', { style: { width: '70%', height: '100%', background: 'var(--primary-color)', animation: 'loading 2s infinite' } })
    ),
    React.createElement(
      'style',
      null,
      `@keyframes loading { 0% { width: 0; } 50% { width: 100%; } 100% { width: 0; } }`
    )
  );
};

export default LoadingScreen;

