// Convert RGB to hex
export const rgbToHex = (r, g, b) => {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

// Convert hex to RGB
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

// Check if a color is "red" enough according to a threshold
export const isRedEnough = (hex, threshold = 150) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return false;
  return rgb.r > threshold && rgb.g < threshold && rgb.b < threshold;
};

// Check if a color is "blue" enough according to a threshold
export const isBlueEnough = (hex, threshold = 150) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return false;
  return rgb.b > threshold && rgb.r < threshold && rgb.g < threshold;
};

// Get the dominant color component (r, g, or b)
export const getDominantComponent = (hex) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  
  if (rgb.r > rgb.g && rgb.r > rgb.b) return 'red';
  if (rgb.g > rgb.r && rgb.g > rgb.b) return 'green';
  if (rgb.b > rgb.r && rgb.b > rgb.g) return 'blue';
  
  return null; // No dominant component (gray, white, black)
};

