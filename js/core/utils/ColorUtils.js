// Convert RGB to hex
export const rgbToHex = (r, g, b) => {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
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

// --- New HSL Conversion Functions ---

/**
 * Converts an RGB color value to HSL. Conversion formula
 * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes r, g, and b are contained in the set [0, 255] and
 * returns h, s, and l in the set [0, 1].
 *
 * @param   Number  r       The red color value
 * @param   Number  g       The green color value
 * @param   Number  b       The blue color value
 * @return  Array           The HSL representation
 */
export const rgbToHsl = (r, g, b) => {
  r /= 255, g /= 255, b /= 255;
  let max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max == min) {
    h = s = 0; // achromatic
  } else {
    let d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return [h, s, l];
};

/**
 * Converts an HSL color value to RGB. Conversion formula
 * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes h, s, and l are contained in the set [0, 1] and
 * returns r, g, and b in the set [0, 255].
 *
 * @param   Number  h       The hue
 * @param   Number  s       The saturation
 * @param   Number  l       The lightness
 * @return  Array           The RGB representation
 */
export const hslToRgb = (h, s, l) => {
  let r, g, b;

  if (s == 0) {
    r = g = b = l; // achromatic
  } else {
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    }

    let q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    let p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
};

// Convert hex to HSL
export const hexToHsl = (hex) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return rgbToHsl(rgb.r, rgb.g, rgb.b);
};

// Convert HSL to hex
export const hslToHex = (h, s, l) => {
  const rgb = hslToRgb(h, s, l);
  return rgbToHex(rgb[0], rgb[1], rgb[2]);
};

// --- New Function to Ensure Lightness ---

/**
 * Ensures a hex color has a minimum lightness value.
 * @param {string} hex - The input hex color string.
 * @param {number} minLightness - The minimum lightness (0 to 1, default 0.75).
 * @returns {string} - The adjusted hex color string.
 */
export const ensureLightColor = (hex, minLightness = 0.75) => {
  const hsl = hexToHsl(hex);
  if (!hsl) return hex; // Return original if conversion fails

  let [h, s, l] = hsl;

  if (l < minLightness) {
    l = minLightness;
    // Optionally reduce saturation slightly if lightness is boosted significantly
    // to avoid overly vibrant colors, but keep it simple for now.
    // s = s * 0.9;
  }

  return hslToHex(h, s, l);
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