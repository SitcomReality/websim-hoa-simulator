import { hexToRgb, rgbToHex } from '../utils/ColorUtils.js';

const skinTones = [
  '#a0d2db', '#c0e8e8', '#75b8c8', // Blues
  '#b3e0b3', '#8fbc8f', '#98fb98', // Greens
  '#d8bfd8', '#dda0dd', '#ba55d3', // Purples
  '#c0c0c0', '#d3d3d3', '#e0e0e0', // Silvers/Grays
  '#ffccff', '#ffb6c1', // Pinks (unnatural)
  '#add8e6' // Light Blue
];

const hairColors = ['#000000', '#2C1F18', '#4A2A15', '#6B4423', '#8B4513', '#A0522D', '#B8860B', '#D2691E', '#FFD700', '#E6E6FA', '#808080', '#BDB76B', '#556b2f', '#483d8b', '#b03060'];

const eyeColors = ['#0000FF', '#008000', '#A52A2A', '#808080', '#000000', '#4682B4', '#FF00FF', '#FFA500', '#FFFF00'];

const hairStyles = ['short-spiky', 'short-flat', 'medium-parted', 'long-straight', 'bald', 'afro', 'mohawk', 'bun'];

const eyeShapes = ['round', 'oval', 'narrow'];

const eyebrowStyles = ['thin', 'medium', 'thick', 'arched'];

const noseShapes = ['small-round', 'medium-straight', 'large-hook', 'button', 'none'];

const mouthShapes = ['thin-line', 'medium-smile', 'full-neutral', 'smirk', 'o-shape'];

const randomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Function to slightly darken a hex color
const darkenColor = (hex, amount = 0.8) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.max(0, Math.floor(rgb.r * amount));
  const g = Math.max(0, Math.floor(rgb.g * amount));
  const b = Math.max(0, Math.floor(rgb.b * amount));
  return rgbToHex(r, g, b);
};

export const generatePortrait = () => {
  const skinColor = randomElement(skinTones);
  const hairColor = randomElement(hairColors);
  const eyeColor = randomElement(eyeColors);

  return {
    skinColor,
    hairColor,
    hairStyle: randomElement(hairStyles),
    eyeColor: eyeColor,
    eyeShape: randomElement(eyeShapes),
    eyebrowStyle: randomElement(eyebrowStyles),
    eyebrowColor: darkenColor(hairColor),
    noseShape: randomElement(noseShapes),
    mouthShape: randomElement(mouthShapes),
    lipColor: darkenColor(skinColor, 0.7)
  };
};