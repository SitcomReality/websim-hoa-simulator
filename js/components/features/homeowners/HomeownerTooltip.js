// Module: HomeownerTooltip.js
// Purpose: Tooltip panel for showing homeowner details on house click

import HomeownerCard from './HomeownerCard.js';

// Utility to clamp value between min and max
const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

const TOOLTIP_WIDTH = 330;   // Estimate of panel width (px)
const TOOLTIP_HEIGHT = 260;  // Estimate of panel height (px, could grow)

const HomeownerTooltip = ({ homeowner, position, onClose }) => {
  // Compute the confining bounds based on window/document size
  const [panelDims, setPanelDims] = React.useState({ width: TOOLTIP_WIDTH, height: TOOLTIP_HEIGHT });

  // Ref for the panel, to measure its real size after render if needed
  const panelRef = React.useRef();

  // On initial mount, measure the panel's rendered dimensions (once)
  React.useEffect(() => {
    if (panelRef.current) {
      const rect = panelRef.current.getBoundingClientRect();
      setPanelDims({
        width: rect.width,
        height: rect.height
      });
    }
  }, [homeowner]); // re-measure if different homeowner

  // Calculate safe position for the tooltip panel to keep it on screen
  let baseX = (position?.x ?? window.innerWidth / 2) + 12;
  let baseY = (position?.y ?? window.innerHeight / 2) + 12;

  // Boundaries so panel stays within viewport (with 16px margin)
  const MARGIN = 16;
  const windowWidth = window.innerWidth || document.documentElement.clientWidth;
  const windowHeight = window.innerHeight || document.documentElement.clientHeight;
  const width = panelDims.width;
  const height = panelDims.height;

  let safeX = baseX;
  let safeY = baseY;

  // Shift left if off right edge
  if (safeX + width + MARGIN > windowWidth) {
    safeX = windowWidth - width - MARGIN;
  }
  // Clamp to left bound
  if (safeX < MARGIN) safeX = MARGIN;

  // Shift up if off bottom edge
  if (safeY + height + MARGIN > windowHeight) {
    safeY = windowHeight - height - MARGIN;
  }
  // Clamp to top bound
  if (safeY < MARGIN) safeY = MARGIN;

  const style = {
    position: 'fixed',
    top: safeY,
    left: safeX,
    zIndex: 50,
    background: 'none'
  };

  // Dismiss on outside click or escape key
  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const handleClick = (e) => {
      if (e.target.closest('.homeowner-tooltip-panel') === null) onClose();
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('mousedown', handleClick);
    };
  }, [onClose]);

  // Render an "arrow" with SVG (styled for dark mode as needed)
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
      style
    },
    React.createElement(
      'div',
      {
        className: 'homeowner-tooltip-panel content-block',
        ref: panelRef
      },
      React.createElement(
        'button',
        {
          onClick: onClose,
          className: 'btn btn-danger tooltip-close-btn',
          tabIndex: 0
        },
        '×'
      ),
      React.createElement('div', { className: 'homeowner-tooltip-panel-arrow' }, Arrow),
      React.createElement(HomeownerCard, { homeowner })
    )
  );
};

export default HomeownerTooltip;