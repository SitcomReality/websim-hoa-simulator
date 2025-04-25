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

// Crescent moon SVG for dark mode, simple, stylized
const MoonSVG = () => React.createElement(
  "svg", {
    viewBox: "0 0 60 60",
    width: "32",
    height: "32",
    xmlns: "http://www.w3.org/2000/svg",
    style: { verticalAlign: 'middle' }
  },
  React.createElement("circle", {
    cx: "30", cy: "30", r: "18",
    fill: "#efeac7" // soft moonlight yellow
  }),
  React.createElement("path", {
    d: "M42 12 A18 18 0 0 1 30 48 A17 17 0 0 0 42 12 Z",
    fill: "#27283b" // night sky so crescent is visible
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