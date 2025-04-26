import { hexToRgb, rgbToHex } from '../utils/ColorUtils.js';

const skinTones = ['#f8d6b3', '#e0ac69', '#c68642', '#8d5524', '#66381a', '#ffdbac', '#f1c27d', '#e0a363', '#a0522d'];
const hairColors = ['#000000', '#2C1F18', '#4A2A15', '#6B4423', '#8B4513', '#A0522D', '#B8860B', '#D2691E', '#FFD700', '#E6E6FA', '#808080', '#BDB76B'];
const eyeColors = ['#0000FF', '#008000', '#A52A2A', '#808080', '#000000', '#4682B4'];

const hairStyles = ['short-spiky', 'short-flat', 'medium-parted', 'long-straight', 'bald', 'afro'];
const eyeShapes = ['round', 'oval', 'narrow'];
const eyebrowStyles = ['thin', 'medium', 'thick'];
const noseShapes = ['small-round', 'medium-straight', 'large-hook'];
const mouthShapes = ['thin-line', 'medium-smile', 'full-neutral'];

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
  
  return {
    skinColor,
    hairColor,
    hairStyle: randomElement(hairStyles),
    eyeColor: randomElement(eyeColors),
    eyeShape: randomElement(eyeShapes),
    eyebrowStyle: randomElement(eyebrowStyles),
    eyebrowColor: darkenColor(hairColor), // Eyebrows usually match or are darker than hair
    noseShape: randomElement(noseShapes),
    mouthShape: randomElement(mouthShapes),
    lipColor: darkenColor(skinColor, 0.7) // Lips are usually a darker shade of the skin tone
  };
};