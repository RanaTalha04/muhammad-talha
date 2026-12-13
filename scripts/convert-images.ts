/**
 * One-off: converts PNG/JPEG files in src/assets to WebP (max 1600px wide).
 * Run with `npx vite-node scripts/convert-images.ts`, then point imports at the .webp files.
 */
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const dir = join(import.meta.dirname ?? __dirname, "..", "src", "assets");

for (const file of readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
  const src = join(dir, file);
  const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
  const info = await sharp(src).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  console.log(`${file} ${Math.round(statSync(src).size / 1024)}KB -> ${Math.round(info.size / 1024)}KB ${info.width}x${info.height}`);
}
