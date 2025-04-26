// New component for the suggestion box panel
import SuggestionBox from './SuggestionBox.js';

const SuggestionBoxPanel = ({ onClose }) => {
  // Handle click outside to close the panel
  React.useEffect(() => {
    const handleClickOutside = (e) => {
      if (e.target.closest('.suggestion-panel') === null && 
          e.target.closest('.suggestion-toggle-btn') === null) {
        onClose();
      }
    };
    
    // Also close on escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return React.createElement(
    'div',
    { className: 'suggestion-panel-overlay' },
    React.createElement(
      'div',
      { className: 'suggestion-panel' },
      React.createElement(
        'button',
        { className: 'suggestion-panel-close', onClick: onClose },
        '×'
      ),
      React.createElement(SuggestionBox, {})
    )
  );
};

export default SuggestionBoxPanel;

