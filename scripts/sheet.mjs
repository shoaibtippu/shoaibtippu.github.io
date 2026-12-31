// Joins screenshots into one sheet. node scripts/sheet.mjs <out.jpg> <columns> <tileWidth> <files...>
import sharp from "sharp";
const [, , out, cols, tile, ...files] = process.argv;
const [c, w] = [Number(cols), Number(tile)];
const tiles = await Promise.all(files.map(async (f) => { const { data, info } = await sharp(f).resize({ width: w }).toBuffer({ resolveWithObject: true }); return { data, h: info.height }; }));
const layers = [];
let y = 0;
for (let i = 0; i < tiles.length; i += c) { const row = tiles.slice(i, i + c); row.forEach((t, k) => layers.push({ input: t.data, left: k * (w + 8), top: y })); y += Math.max(...row.map((t) => t.h)) + 8; }
await sharp({ create: { width: c * (w + 8) - 8, height: y - 8, channels: 3, background: "#888" } }).composite(layers).jpeg({ quality: 84 }).toFile(out);
