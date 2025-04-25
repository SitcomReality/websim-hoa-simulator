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
  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      'div',
      { className: "animated-cloud" },
      React.createElement(CloudSVG, null)
    ),
    React.createElement(StreetView, { houses })
  );
};

export default StreetViewWithCloud;