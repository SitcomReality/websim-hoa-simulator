// No React needed globally
const HomeownerPortrait = ({ portrait, size = 40 }) => {
  if (!portrait) return null;

  const {
    skinColor, hairColor, hairStyle, eyeColor, eyeShape,
    eyebrowStyle, eyebrowColor, noseShape, mouthShape, lipColor
  } = portrait;

  const viewBoxSize = 100;
  // Remove scale calculation, viewBox handles scaling
  // const scale = size / viewBoxSize;

  // --- Define SVG components based on portrait data ---

  // Head Shape (simple ellipse)
  const head = React.createElement('ellipse', {
    cx: 50, cy: 50, rx: 40, ry: 45,
    fill: skinColor, stroke: '#333', strokeWidth: 1 // Adjusted strokeWidth
  });

  // Hair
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
    case 'bald':
    default:
      hair = null;
      break;
  }

  // Eyes
  let eyeLeft, eyeRight;
  const eyeY = 45;
  switch (eyeShape) {
    case 'oval':
      eyeLeft = React.createElement('ellipse', { cx: 35, cy: eyeY, rx: 5, ry: 7, fill: eyeColor });
      eyeRight = React.createElement('ellipse', { cx: 65, cy: eyeY, rx: 5, ry: 7, fill: eyeColor });
      break;
    case 'narrow':
      eyeLeft = React.createElement('ellipse', { cx: 35, cy: eyeY, rx: 6, ry: 3, fill: eyeColor });
      eyeRight = React.createElement('ellipse', { cx: 65, cy: eyeY, rx: 6, ry: 3, fill: eyeColor });
      break;
    case 'round':
    default:
      eyeLeft = React.createElement('circle', { cx: 35, cy: eyeY, r: 5, fill: eyeColor });
      eyeRight = React.createElement('circle', { cx: 65, cy: eyeY, r: 5, fill: eyeColor });
      break;
  }
  const eyes = React.createElement(React.Fragment, null, eyeLeft, eyeRight);

  // Eyebrows
  let eyebrowLeft, eyebrowRight;
  const ebY = 35;
  const ebColor = eyebrowColor || hairColor; // Fallback to hair color
  switch (eyebrowStyle) {
    case 'thin':
      eyebrowLeft = React.createElement('path', { d: "M28,35 Q35,32 42,35", stroke: ebColor, strokeWidth: 1.5, fill: "none" }); // Adjusted strokeWidth
      eyebrowRight = React.createElement('path', { d: "M58,35 Q65,32 72,35", stroke: ebColor, strokeWidth: 1.5, fill: "none" }); // Adjusted strokeWidth
      break;
    case 'thick':
      eyebrowLeft = React.createElement('path', { d: "M27,36 Q35,31 43,36 Z", fill: ebColor });
      eyebrowRight = React.createElement('path', { d: "M57,36 Q65,31 73,36 Z", fill: ebColor });
      break;
    case 'medium':
    default:
      eyebrowLeft = React.createElement('path', { d: "M28,36 Q35,33 42,36", stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" }); // Adjusted strokeWidth
      eyebrowRight = React.createElement('path', { d: "M58,36 Q65,33 72,36", stroke: ebColor, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" }); // Adjusted strokeWidth
      break;
  }
  const eyebrows = React.createElement(React.Fragment, null, eyebrowLeft, eyebrowRight);

  // Nose
  let nose;
  const noseY = 60;
  switch (noseShape) {
    case 'large-hook':
      nose = React.createElement('path', { d: `M50,${noseY-5} Q45,${noseY+5} 50,${noseY+10} Q55,${noseY+5} 50,${noseY-5}`, fill: skinColor, stroke: '#555', strokeWidth: 0.5 }); // Adjusted strokeWidth
      break;
    case 'medium-straight':
      nose = React.createElement('path', { d: `M48,${noseY} L52,${noseY} L50,${noseY+8} Z`, fill: skinColor, stroke: '#555', strokeWidth: 0.5 }); // Adjusted strokeWidth
      break;
    case 'small-round':
    default:
      nose = React.createElement('path', { d: `M47,${noseY+2} Q50,${noseY+5} 53,${noseY+2}`, stroke: '#555', strokeWidth: 1, fill: "none" }); // Adjusted strokeWidth
      break;
  }

  // Mouth
  let mouth;
  const mouthY = 75;
  switch (mouthShape) {
    case 'medium-smile':
      mouth = React.createElement('path', { d: `M35,${mouthY} Q50,${mouthY+7} 65,${mouthY}`, stroke: lipColor, strokeWidth: 2, fill: "none" }); // Adjusted strokeWidth
      break;
    case 'full-neutral':
      mouth = React.createElement('ellipse', { cx: 50, cy: mouthY, rx: 12, ry: 4, fill: lipColor });
      break;
    case 'thin-line':
    default:
      mouth = React.createElement('line', { x1: 38, y1: mouthY, x2: 62, y2: mouthY, stroke: lipColor, strokeWidth: 1.5 }); // Adjusted strokeWidth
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
    // Remove the wrapping <g> with transform
    head,
    hair, // Render hair under features
    eyes,
    eyebrows,
    nose,
    mouth
  );
};

export default HomeownerPortrait;