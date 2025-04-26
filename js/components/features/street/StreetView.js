// No React import needed - use global React
import House from './House.js';
import HomeownerTooltip from '../homeowners/HomeownerTooltip.js';

const StreetView = ({ houses, onShowHomeownerDetails }) => {
  return React.createElement(
    'div',
    { className: "street-view" },
    houses.map((house, index) =>
      React.createElement(House, { key: index, house: house, position: index, onShowHomeownerDetails })
    )
  );
};

export default StreetView;

