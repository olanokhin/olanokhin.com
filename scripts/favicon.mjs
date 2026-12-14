// Builds every favicon file from one mark: two Syne ExtraBold "A"s that share a leg,
// white then blue, as in the nav logo "Alex Anokhin". See docs/design-system.md, "Favicon".
// Run: node scripts/favicon.mjs  (uses @fontsource/syne, plus sharp and fontkitten that Astro installs)
import { create } from "fontkitten";
import sharp from "sharp";
import fs from "node:fs";

const OUT = "public/favicon_io";
const BG = "#08090c";      // --bg
const WHITE = "#f2f4f8";   // --text-strong
const BLUE = "#4f8cff";    // --accent
const EDGE = "#262b3b";    // hairline that keeps the tile visible on dark tab bars
const SHARED = 865;        // font units: shifts the second A so its left leg lies on the first A's right leg

const font = create(fs.readFileSync("node_modules/@fontsource/syne/files/syne-latin-800-normal.woff"));
const glyph = font.glyphForCodePoint(65);
const d = glyph.path.toSVG();
const { minX, maxX, minY, maxY } = glyph.bbox;

// The pair of A's, `width` wide, centred in a square of side `size`.
function mark(size, width) {
  const s = width / (maxX - minX + SHARED);
  const x = (size - width) / 2 - minX * s;
  const y = size / 2 + ((maxY - minY) * s) / 2;
  const a = (dx, fill) => `<path d="${d}" fill="${fill}" transform="translate(${x + dx * s} ${y}) scale(${s} ${-s})"/>`;
  return a(0, WHITE) + a(SHARED, BLUE);
}

// Browser tab icon: rounded tile with a hairline edge, transparent corners.
const tab = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x=".5" y=".5" width="31" height="31" rx="7" fill="${BG}" stroke="${EDGE}"/>${mark(32, 27)}</svg>`;
// Home-screen icon: full square, iOS and Android round the corners themselves.
const home = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${BG}"/>${mark(32, 23)}</svg>`;

const png = (svg, px) => sharp(Buffer.from(svg), { density: (72 * px) / 32 }).resize(px, px).png().toBuffer();

fs.writeFileSync(`${OUT}/favicon.svg`, tab + "\n");
const files = { "favicon-16x16.png": [tab, 16], "favicon-32x32.png": [tab, 32], "apple-touch-icon.png": [home, 180],
  "android-chrome-192x192.png": [home, 192], "android-chrome-512x512.png": [home, 512] };
for (const [name, [svg, px]] of Object.entries(files)) fs.writeFileSync(`${OUT}/${name}`, await png(svg, px));

// favicon.ico: 16, 32 and 48 px PNGs in one ICO container.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((px) => png(tab, px)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((px, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(px, e); head.writeUInt8(px, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(images[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
const ico = Buffer.concat([head, ...images]);
fs.writeFileSync(`${OUT}/favicon.ico`, ico);
fs.writeFileSync("public/favicon.ico", ico); // browsers also ask for /favicon.ico on their own
console.log("favicon files written to", OUT);
