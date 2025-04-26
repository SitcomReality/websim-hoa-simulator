// Remove React import - rely on global React
import { ensureLightColor, hexToRgb, rgbToHex } from '../../../core/utils/ColorUtils.js';

// Function to significantly darken a hex color, more than the default darkenColor
const darkenMore = (hex, amount = 0.4) => {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const r = Math.max(0, Math.floor(rgb.r * amount));
  const g = Math.max(0, Math.floor(rgb.g * amount));
  const b = Math.max(0, Math.floor(rgb.b * amount));
  return rgbToHex(r, g, b);
};

const HomeownerPortrait = ({ portrait, size = 40 }) => {
  if (!portrait) return null;

  const {
    skinColor, hairColor, hairStyle, eyeColor: originalEyeColor, eyeShape,
    eyebrowStyle, eyebrowColor, noseShape, mouthShape, lipColor: originalLipColor // Keep original for reference if needed
  } = portrait;

  const lightEyeColor = ensureLightColor(originalEyeColor, 0.75);

  // Make lip color much darker for visibility
  const darkLipColor = darkenMore(skinColor, 0.5);
  const noseStrokeColor = '#333'; // Darker nose outline

  const viewBoxSize = 100;

  const head = React.createElement('ellipse', {
    cx: 50, cy: 50, rx: 40, ry: 45,
    fill: skinColor, stroke: '#333', strokeWidth: 1
  });

  let hair;
  switch (hairStyle) {
    case 'short-spiky':
      hair = React.createElement('path', {
        d: "M20,35 Q50,10 80,35 L75,45 Q50,25 25,45 Z",
        fill: hairColor
      });
      break;
    case 'short-flat':
      hair = React.createElement('path', {
        d: "M20,30 Q50,20 80,30 L80,40 Q50,35 20,40 Z",
        fill: hairColor
      });
      break;
    case 'medium-parted':
      hair = React.createElement(React.Fragment, null,
        React.createElement('path', { d: "M20,30 Q40,20 50,22 L50,50 Q30,55 20,45 Z", fill: hairColor }),
        React.createElement('path', { d: "M80,30 Q60,20 50,22 L50,50 Q70,55 80,45 Z", fill: hairColor })
      );
      break;
    case 'long-straight':
      hair = React.createElement('path', {
        d: "M15,30 Q50,20 85,30 L80,70 Q50,80 20,70 Z",
        fill: hairColor
      });
      break;
     case 'afro':
       hair = React.createElement('circle', { cx: 50, cy: 35, r: 30, fill: hairColor });
       break;
     case 'mohawk':
        hair = React.createElement('path', {
            d: "M40,25 Q50,5 60,25 L55,40 Q50,30 45,40 Z",
            fill: hairColor
        });
        break;
     case 'bun':
        hair = React.createElement(React.Fragment, null,
            React.createElement('path', { d: "M20,30 Q50,20 80,30 L80,45 Q50,40 20,45 Z", fill: hairColor }),
            React.createElement('circle', { cx: 50, cy: 20, r: 10, fill: hairColor })
        );
        break;
    case 'bald':
    default:
      hair = null;
      break;
  }

  let eyeLeft, eyeRight;
  const eyeY = 55;
  const eyeSizeFactor = 2.8;
  switch (eyeShape) {
    case 'oval':
      eyeLeft = React.createElement('ellipse', { cx: 35, cy: eyeY, rx: 5 * eyeSizeFactor, ry: 7 * eyeSizeFactor, fill: lightEyeColor });
      eyeRight = React.createElement('ellipse', { cx: 65, cy: eyeY, rx: 5 * eyeSizeFactor, ry: 7 * eyeSizeFactor, fill: lightEyeColor });
      break;
    case 'narrow':
      eyeLeft = React.createElement('ellipse', { cx: 35, cy: eyeY, rx: 6 * eyeSizeFactor, ry: 3 * eyeSizeFactor * 1.5, fill: lightEyeColor });
      eyeRight = React.createElement('ellipse', { cx: 65, cy: eyeY, rx: 6 * eyeSizeFactor, ry: 3 * eyeSizeFactor * 1.5, fill: lightEyeColor });
      break;
    case 'round':
    default:
      eyeLeft = React.createElement('circle', { cx: 35, cy: eyeY, r: 5 * eyeSizeFactor, fill: lightEyeColor });
      eyeRight = React.createElement('circle', { cx: 65, cy: eyeY, r: 5 * eyeSizeFactor, fill: lightEyeColor });
      break;
  }
  const pupilRadiusMultiplier = 0.9;
  const pupilLeft = React.createElement('circle', { cx: 35, cy: eyeY + 2, r: 2 * eyeSizeFactor * pupilRadiusMultiplier, fill: '#000' });
  const pupilRight = React.createElement('circle', { cx: 65, cy: eyeY + 2, r: 2 * eyeSizeFactor * pupilRadiusMultiplier, fill: '#000' });

  const eyes = React.createElement(React.Fragment, null, eyeLeft, eyeRight, pupilLeft, pupilRight);

  let eyebrowLeft, eyebrowRight;
  const ebY = 32;
  const ebColor = eyebrowColor || hairColor;
  switch (eyebrowStyle) {
    case 'thin':
      eyebrowLeft = React.createElement('path', { d: `M28,${ebY} Q35,${ebY-3} 42,${ebY}`, stroke: ebColor, strokeWidth: 1.5, fill: "none" });
      eyebrowRight = React.createElement('path', { d: `M58,${ebY} Q65,${ebY-3} 72,${ebY}`, stroke: ebColor, strokeWidth: 1.5, fill: "none" });
      break;
    case 'thick':
      eyebrowLeft = React.createElement('path', { d: `M27,${ebY+1} Q35,${ebY-4} 43,${ebY+1} Z`, fill: ebColor });
      eyebrowRight = React.createElement('path', { d: `M57,${ebY+1} Q65,${ebY-4} 73,${ebY+1} Z`, fill: ebColor });
      break;
     case 'arched':
       eyebrowLeft = React.createElement('path', { d: `M28,${ebY+2} Q35,${ebY-5} 42,${ebY+2}`, stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" });
       eyebrowRight = React.createElement('path', { d: `M58,${ebY+2} Q65,${ebY-5} 72,${ebY+2}`, stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" });
       break;
    case 'medium':
    default:
      eyebrowLeft = React.createElement('path', { d: `M28,${ebY+1} Q35,${ebY-2} 42,${ebY+1}`, stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" });
      eyebrowRight = React.createElement('path', { d: `M58,${ebY+1} Q65,${ebY-2} 72,${ebY+1}`, stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" });
      break;
  }
  const eyebrows = React.createElement(React.Fragment, null, eyebrowLeft, eyebrowRight);

  let nose;
  const noseY = 75;
  switch (noseShape) {
    case 'large-hook':
      nose = React.createElement('path', { d: `M50,${noseY-5} Q45,${noseY+5} 50,${noseY+10} Q55,${noseY+5} 50,${noseY-5}`, fill: skinColor, stroke: noseStrokeColor, strokeWidth: 0.8 });
      break;
    case 'medium-straight':
      nose = React.createElement('path', { d: `M48,${noseY} L52,${noseY} L50,${noseY+8} Z`, fill: skinColor, stroke: noseStrokeColor, strokeWidth: 0.8 });
      break;
    case 'button':
       nose = React.createElement('circle', { cx: 50, cy: noseY + 4, r: 3, fill: skinColor, stroke: noseStrokeColor, strokeWidth: 0.8 });
       break;
    case 'none':
        nose = null;
        break;
    case 'small-round':
    default:
      nose = React.createElement('path', { d: `M47,${noseY+2} Q50,${noseY+5} 53,${noseY+2}`, stroke: noseStrokeColor, strokeWidth: 1.5, fill: "none" });
      break;
  }

  let mouth;
  const mouthY = 88;
  switch (mouthShape) {
    case 'medium-smile':
      mouth = React.createElement('path', { d: `M35,${mouthY} Q50,${mouthY+7} 65,${mouthY}`, stroke: darkLipColor, strokeWidth: 2, fill: "none" });
      break;
    case 'full-neutral':
      mouth = React.createElement('ellipse', { cx: 50, cy: mouthY, rx: 12, ry: 4, fill: darkLipColor });
      break;
    case 'smirk':
       mouth = React.createElement('path', { d: `M38,${mouthY} Q45,${mouthY+3} 50,${mouthY+1} Q58,${mouthY} 62,${mouthY+2}`, stroke: darkLipColor, strokeWidth: 1.5, fill: "none" });
       break;
     case 'o-shape':
       mouth = React.createElement('ellipse', { cx: 50, cy: mouthY + 2, rx: 5, ry: 7, fill: darkLipColor });
       break;
    case 'thin-line':
    default:
      mouth = React.createElement('line', { x1: 38, y1: mouthY, x2: 62, y2: mouthY, stroke: darkLipColor, strokeWidth: 1.5 });
      break;
  }

  return React.createElement(
    'svg',
    {
      width: size,
      height: size,
      viewBox: `0 0 ${viewBoxSize} ${viewBoxSize}`,
      className: 'homeowner-portrait-svg'
    },
    head,
    eyebrows,
    hair,
    eyes,
    nose,
    mouth
  );
};

export default HomeownerPortrait;