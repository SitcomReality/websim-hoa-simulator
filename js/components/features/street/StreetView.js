import { useTheme } from '../../App.js';
import House from './House.js';

const CloudSVG = () =>
  React.createElement(
    "svg",
    {
      className: "cloud-svg-shape",
      viewBox: "0 0 120 48",
      width: "120",
      height: "48",
      xmlns: "http://www.w3.org/2000/svg"
    },
    React.createElement("ellipse", {
      cx: "40", cy: "32", rx: "32", ry: "16",
      fill: "#fff", opacity: "0.83"
    }),
    React.createElement("ellipse", {
      cx: "55", cy: "23", rx: "26", ry: "13",
      fill: "#fff", opacity: "0.95"
    }),
    React.createElement("ellipse", {
      cx: "70", cy: "33", rx: "18", ry: "12",
      fill: "#fff", opacity: "0.75"
    }),
    React.createElement("ellipse", {
      cx: "100", cy: "37", rx: "10", ry: "9",
      fill: "#fff", opacity: "0.65"
    })
  );

// Crescent moon SVG for dark mode
const MoonSVG = () => React.createElement(
  "svg", {
    viewBox: "0 0 100 100", 
    width: "32",
    height: "32",
    xmlns: "http://www.w3.org/2000/svg",
    style: { verticalAlign: 'middle' }
  },
  // Draw the full moon circle
  React.createElement("circle", {
    cx: "50", cy: "50", r: "40",
    fill: "#F0EAD6" 
  }),
  // Draw a slightly offset circle with the sky color to "cut out" the crescent shape
  React.createElement("circle", {
    cx: "65", 
    cy: "45",
    r: "38", 
    fill: "var(--sky-color)" 
  })
);


const StreetView = ({ houses }) => {
  return React.createElement(
    'div',
    { className: "street-view" },
    houses.map((house, index) =>
      React.createElement(House, { key: index, house: house, position: index })
    )
  );
};

const StreetViewWithCloud = ({ houses }) => {
  // The parent .street-view-container renders this (see App.js)
  const theme = useTheme ? useTheme() : { dark: false };

  // For the sun/moon
  const sunOrMoon = theme.dark
    ? React.createElement('div', {
        className: 'sky-orb night',
        title: 'Moon'
      }, React.createElement(MoonSVG))
    : React.createElement('div', {
        className: 'sky-orb',
        title: 'Sun'
      }, '☀️');

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'div',
      { className: "animated-cloud" },
      React.createElement(CloudSVG, null)
    ),
    React.createElement(
      'div',
      { className: "sky-orb-wrapper" },
      sunOrMoon
    ),
    React.createElement(StreetView, { houses })
  );
};

export default StreetViewWithCloud;