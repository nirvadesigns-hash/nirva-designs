// Generates favicon, apple-touch-icon, logo.png and the default social share image.
// Run: node scripts/make-brand-assets.mjs
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { markSvg, markPath } from './mark.mjs';

await writeFile('public/favicon.svg', markSvg());

const square = (size, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="836 443 330 330" width="${size}" height="${size}">
  <rect x="836" y="443" width="330" height="330" fill="${bg}"/>
  <path d="${markPath}" fill="none" stroke="#314136" stroke-width="23"/>
  <rect x="876" y="705.5" width="23" height="23" fill="#314136"/></svg>`;

await sharp(Buffer.from(square(180, '#ffffff'))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(square(512, '#ffffff'))).png().toFile('public/logo.png');
await sharp(Buffer.from(square(32, '#ffffff'))).png().toFile('public/favicon-32.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f5f2ec"/>
  <svg x="505" y="120" width="190" height="198" viewBox="866 458 270 282">
    <path d="${markPath}" fill="none" stroke="#314136" stroke-width="23"/>
    <rect x="876" y="705.5" width="23" height="23" fill="#314136"/>
  </svg>
  <text x="600" y="410" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="64" fill="#111312">NIRVA DESIGNS</text>
  <text x="600" y="455" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" letter-spacing="9" fill="#314136">DESIGNS FOR BETTER LIVING</text>
  <text x="600" y="545" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#6b6f6c">Sydney building design · Custom homes · Duplexes · Childcare · Interiors</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 88 }).toFile('public/og-default.jpg');
console.log('brand assets written');
