// Module: HomeownerTooltip.js
// Purpose: Tooltip panel for showing homeowner details on house click

import HomeownerCard from './HomeownerCard.js';
import React from 'react';

const HomeownerTooltip = ({ homeowner, position, onClose }) => {
  // World position for tooltip: position { x, y } relative to window/document, or fallback to center
  // We'll use absolute positioning via style.
  const style = {
    position: 'fixed',
    top: (position?.y ?? window.innerHeight / 2) + 12,
    left: (position?.x ?? window.innerWidth / 2) + 12,
    zIndex: 50,
    background: 'none',
  };

  // Dismiss on outside click or escape key
  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClick = (e) => {
      // If click is outside the tooltip, close it
      if (e.target.closest('.homeowner-tooltip-panel') === null) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [onClose]);

  // Render an "arrow" with SVG
  const Arrow = React.createElement(
    'svg',
    { width: 22, height: 13, style: { display: 'block', position: 'absolute', top: -12, left: 30 }, viewBox: '0 0 22 13' },
    React.createElement('polygon', { points: '10,0 22,13 0,13', fill: 'white', stroke: 'var(--border-color)', strokeWidth: 1 }),
    React.createElement('style', null, `
      [data-theme="dark"] .homeowner-tooltip-panel-arrow polygon { fill: #232843; }
    `)
  );

  return React.createElement(
    'div',
    { 
      className: 'homeowner-tooltip-container', 
      style: style
    },
    React.createElement(
      'div',
      { 
        className: 'homeowner-tooltip-panel content-block', 
        style: { minWidth: 280, minHeight: 180, position: 'relative', boxShadow: '0 8px 32px rgba(0,0,0,0.24)' }
      },
      React.createElement(
        'button',
        {
          onClick: onClose,
          className: 'btn btn-danger tooltip-close-btn',
          tabIndex: 0,
          style: {
            position: 'absolute', top: 8, right: 8, zIndex: 2, fontSize: '1.2rem', lineHeight: 1, padding: '0 8px',
            borderRadius: '50%' }
        },
        '×'
      ),
      React.createElement('div', { className: 'homeowner-tooltip-panel-arrow', style: { position: 'absolute', top: -12, left: 22 } }, Arrow),
      React.createElement(HomeownerCard, { homeowner }),
    )
  );
};

export default HomeownerTooltip;