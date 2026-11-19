// Generates stand-in "architectural" illustrations so the site can be previewed
// before real project photography is added. Run: node scripts/make-placeholders.mjs
// Replace every generated image with real photography before launch.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

const palettes = {
  dusk: { sky: ['#b9bdb3', '#ece7de'], ground: '#4a5448', a: '#efe9df', b: '#2b2d28', c: '#8f6c4c', glass: '#2f3a35' },
  morning: { sky: ['#cfcfc4', '#f5f2ec'], ground: '#5c6555', a: '#f6f1e8', b: '#1f221e', c: '#a57e59', glass: '#35403a' },
  stone: { sky: ['#d8d2c6', '#f5f2ec'], ground: '#6f6d61', a: '#e2dbcd', b: '#262722', c: '#86664a', glass: '#3a433e' },
  green: { sky: ['#c6cabd', '#f1ede4'], ground: '#314136', a: '#efe9df', b: '#20291f', c: '#9d7853', glass: '#2d3a32' },
};

function tree(x, y, s, color) {
  return `<g opacity="0.9"><rect x="${x - 2 * s}" y="${y - 40 * s}" width="${4 * s}" height="${40 * s}" fill="#3d3a33"/>
    <ellipse cx="${x}" cy="${y - 70 * s}" rx="${38 * s}" ry="${52 * s}" fill="${color}"/>
    <ellipse cx="${x - 22 * s}" cy="${y - 52 * s}" rx="${26 * s}" ry="${30 * s}" fill="${color}" opacity="0.85"/></g>`;
}

// Massing variants: each returns SVG building shapes on a 2400x1500 canvas, ground at y=1180.
const buildings = {
  house: (p) => `
    <rect x="620" y="760" width="1160" height="420" fill="${p.a}"/>
    <rect x="620" y="760" width="1160" height="26" fill="${p.b}"/>
    <rect x="860" y="470" width="760" height="290" fill="${p.a}"/>
    <rect x="820" y="450" width="840" height="24" fill="${p.b}"/>
    <rect x="900" y="520" width="420" height="200" fill="${p.glass}"/>
    <rect x="1360" y="520" width="220" height="200" fill="${p.c}"/>
    <rect x="680" y="840" width="560" height="340" fill="${p.glass}"/>
    ${[0, 1, 2, 3].map((i) => `<rect x="${700 + i * 140}" y="840" width="4" height="340" fill="${p.a}" opacity="0.5"/>`).join('')}
    <rect x="1300" y="840" width="420" height="340" fill="${p.c}"/>
    ${Array.from({ length: 20 }, (_, i) => `<rect x="${1300 + i * 21}" y="840" width="3" height="340" fill="#000" opacity="0.18"/>`).join('')}`,
  duplex: (p) => `
    ${[0, 1].map((k) => {
      const x = 560 + k * 660;
      return `<polygon points="${x},700 ${x + 320},480 ${x + 640},700" fill="${p.b}"/>
      <rect x="${x + 20}" y="700" width="600" height="480" fill="${p.a}"/>
      <rect x="${x + 80}" y="760" width="200" height="170" fill="${p.glass}"/>
      <rect x="${x + 340}" y="760" width="200" height="170" fill="${p.glass}"/>
      <rect x="${x + 80}" y="990" width="220" height="190" fill="${p.c}"/>
      <rect x="${x + 360}" y="990" width="200" height="190" fill="${p.glass}"/>`;
    }).join('')}`,
  childcare: (p) => `
    <rect x="480" y="820" width="1440" height="360" fill="${p.a}"/>
    <rect x="460" y="800" width="1480" height="28" fill="${p.b}"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${540 + i * 270}" y="880" width="200" height="300" fill="${i % 2 ? p.c : p.glass}"/>`).join('')}
    <path d="M480 820 Q 1200 640 1920 820" fill="none" stroke="${p.b}" stroke-width="18"/>
    <rect x="0" y="1150" width="2400" height="40" fill="#8a9a6b" opacity="0.6"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${500 + i * 180}" y="1110" width="6" height="70" fill="${p.b}"/>`).join('')}
    <rect x="500" y="1110" width="1266" height="6" fill="${p.b}"/>`,
  tower: (p) => `
    <rect x="900" y="300" width="600" height="880" fill="${p.a}"/>
    ${Array.from({ length: 7 }, (_, i) => `<rect x="880" y="${330 + i * 122}" width="640" height="22" fill="${p.b}"/>
      <rect x="930" y="${358 + i * 122}" width="540" height="88" fill="${p.glass}"/>`).join('')}
    <rect x="1500" y="700" width="260" height="480" fill="${p.c}"/>`,
  interior: (p) => `
    <rect x="0" y="0" width="2400" height="1500" fill="${p.a}"/>
    <rect x="300" y="160" width="1100" height="900" fill="${p.sky[0]}"/>
    ${[0, 1, 2].map((i) => `<rect x="${300 + i * 367}" y="160" width="10" height="900" fill="${p.b}"/>`).join('')}
    <rect x="300" y="160" width="1100" height="10" fill="${p.b}"/>
    <rect x="0" y="1060" width="2400" height="440" fill="${p.c}"/>
    <rect x="1500" y="760" width="700" height="300" fill="${p.b}"/>
    <rect x="1480" y="740" width="740" height="30" fill="#f4f2ed"/>
    <ellipse cx="850" cy="1180" rx="420" ry="40" fill="#000" opacity="0.12"/>
    <rect x="560" y="930" width="600" height="160" rx="30" fill="#d9d3c7"/>`,
  portrait: (p) => `
    <rect x="0" y="0" width="2400" height="1500" fill="${p.sky[1]}"/>
    <circle cx="1200" cy="560" r="230" fill="${p.c}" opacity="0.55"/>
    <path d="M760 1500 Q 780 900 1200 880 Q 1620 900 1640 1500 Z" fill="${p.b}" opacity="0.8"/>`,
};

function svg(kind, paletteName, label) {
  const p = palettes[paletteName];
  const landscape = kind !== 'interior' && kind !== 'portrait';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1500" viewBox="0 0 2400 1500">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs>
  <rect width="2400" height="1500" fill="url(#sky)"/>
  ${landscape ? `<rect x="0" y="1180" width="2400" height="320" fill="${p.ground}"/>
  ${tree(300, 1180, 2.2, '#4d5d45')}${tree(2120, 1180, 2.6, '#56664c')}${tree(460, 1180, 1.4, '#62735a')}` : ''}
  ${buildings[kind](p)}
  <text x="60" y="1450" font-family="Arial, sans-serif" font-size="30" letter-spacing="6" fill="#ffffff" opacity="0.75">${label}</text>
</svg>`;
}

const jobs = [
  ['src/assets/site/hero.jpg', 'house', 'dusk'],
  ['src/assets/site/studio.jpg', 'interior', 'stone'],
  ['src/assets/site/founder.jpg', 'portrait', 'stone'],
  ['src/assets/site/residential.jpg', 'house', 'morning'],
  ['src/assets/site/duplex.jpg', 'duplex', 'stone'],
  ['src/assets/site/childcare.jpg', 'childcare', 'green'],
  ['src/assets/projects/courtyard-house/hero.jpg', 'house', 'morning'],
  ['src/assets/projects/courtyard-house/1.jpg', 'interior', 'stone'],
  ['src/assets/projects/courtyard-house/2.jpg', 'house', 'dusk'],
  ['src/assets/projects/courtyard-house/3.jpg', 'interior', 'morning'],
  ['src/assets/projects/twin-gable-duplex/hero.jpg', 'duplex', 'morning'],
  ['src/assets/projects/twin-gable-duplex/1.jpg', 'duplex', 'dusk'],
  ['src/assets/projects/twin-gable-duplex/2.jpg', 'interior', 'stone'],
  ['src/assets/projects/garden-early-learning-centre/hero.jpg', 'childcare', 'green'],
  ['src/assets/projects/garden-early-learning-centre/1.jpg', 'interior', 'green'],
  ['src/assets/projects/garden-early-learning-centre/2.jpg', 'childcare', 'morning'],
  ['src/assets/projects/terrace-townhouses/hero.jpg', 'tower', 'stone'],
  ['src/assets/projects/terrace-townhouses/1.jpg', 'duplex', 'green'],
  ['src/assets/projects/pavilion-house/hero.jpg', 'house', 'stone'],
  ['src/assets/projects/pavilion-house/1.jpg', 'interior', 'dusk'],
  ['src/assets/posts/duplex-da-or-cdc/cover.jpg', 'duplex', 'dusk'],
  ['src/assets/posts/childcare-site-checklist/cover.jpg', 'childcare', 'morning'],
  ['src/assets/posts/knockdown-rebuild-or-renovate/cover.jpg', 'house', 'green'],
];

for (const [out, kind, palette] of jobs) {
  await mkdir(dirname(out), { recursive: true });
  await sharp(Buffer.from(svg(kind, palette, 'PLACEHOLDER — REPLACE WITH PROJECT PHOTOGRAPHY')))
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  console.log('wrote', out);
}
