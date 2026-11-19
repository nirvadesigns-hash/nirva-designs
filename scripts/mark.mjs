// Nirva Designs logo mark, traced from the supplied logo artwork.
export const markPath =
  'M887.5 672V549.6L1000 483.4l56.5 33.3V660.5H999.5V549.8L943.5 582.6V716.5H1112.5V537';
export const markViewBox = '866 458 270 282';
export const markSvg = (color = '#0f9747') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${markViewBox}"><path d="${markPath}" fill="none" stroke="${color}" stroke-width="23" stroke-linejoin="miter" stroke-miterlimit="10"/><rect x="876" y="705.5" width="23" height="23" fill="${color}"/></svg>`;
