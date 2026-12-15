// Builds the site icons and logo images from public/favicon.svg (the chilli mark) with sharp.
// Run: node scripts/make-icons.mjs
// Writes: favicon.ico (16, 32, 48), apple-touch-icon.png (180), icon-192.png, icon-512.png,
// icon-maskable-512.png, logo-512.png (schema logo), logo.svg and logo.png (mark + wordmark),
// and site.webmanifest.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const PUB = fileURLToPath(new URL('../public/', import.meta.url));
const mark = readFileSync(join(PUB, 'favicon.svg'));
const png = (size, svg = mark) => sharp(svg, { density: Math.max(72, Math.ceil((size / 64) * 72 * 2)) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

// ICO with PNG entries (supported by every current browser).
async function ico(sizes) {
  const imgs = await Promise.all(sizes.map((s) => png(s)));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(sizes.length, 4);
  const dir = Buffer.alloc(16 * sizes.length);
  let offset = 6 + dir.length;
  sizes.forEach((s, i) => {
    const o = i * 16;
    dir.writeUInt8(s >= 256 ? 0 : s, o);
    dir.writeUInt8(s >= 256 ? 0 : s, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(imgs[i].length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += imgs[i].length;
  });
  return Buffer.concat([header, dir, ...imgs]);
}

writeFileSync(join(PUB, 'favicon.ico'), await ico([16, 32, 48]));
writeFileSync(join(PUB, 'apple-touch-icon.png'), await png(180));
writeFileSync(join(PUB, 'icon-192.png'), await png(192));
writeFileSync(join(PUB, 'icon-512.png'), await png(512));
writeFileSync(join(PUB, 'logo-512.png'), await png(512));

// Maskable icon: the chilli sits inside the 80% safe zone on a full bleed red square.
const inner = await png(400);
writeFileSync(
  join(PUB, 'icon-maskable-512.png'),
  await sharp({ create: { width: 512, height: 512, channels: 4, background: '#B40F28' } })
    .composite([{ input: inner, left: 56, top: 56 }])
    .png({ compressionLevel: 9 })
    .toBuffer()
);

// Full logo: mark + "Nando's Menu" wordmark + "UK guide" tag.
const markInner = mark.toString().replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const font = "Poppins, 'Segoe UI', Arial, sans-serif";
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 96" role="img" aria-label="Nando's Menu UK guide">
  <svg x="0" y="8" width="80" height="80" viewBox="0 0 64 64">${markInner}</svg>
  <text x="98" y="56" font-family="${font}" font-size="40" font-weight="800" letter-spacing="-0.5" fill="#111318">Nando's <tspan fill="#C8102E">Menu</tspan></text>
  <rect x="99" y="66" width="104" height="22" rx="11" fill="#F4A300"/>
  <text x="151" y="81.5" text-anchor="middle" font-family="${font}" font-size="12.5" font-weight="800" letter-spacing="1.6" fill="#111318">UK GUIDE</text>
</svg>
`;
writeFileSync(join(PUB, 'logo.svg'), logoSvg);
writeFileSync(join(PUB, 'logo.png'), await sharp(Buffer.from(logoSvg), { density: 300 }).resize(920).png({ compressionLevel: 9 }).toBuffer());

writeFileSync(
  join(PUB, 'site.webmanifest'),
  JSON.stringify(
    {
      name: "Nando's Menu UK",
      short_name: "Nando's Menu",
      description: "Independent guide to Nando's UK menu prices, calories, allergens and branches.",
      start_url: '/',
      scope: '/',
      display: 'standalone',
      background_color: '#F6F7F9',
      theme_color: '#C8102E',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2
  ) + '\n'
);
console.log('icons and logo written to public/');
