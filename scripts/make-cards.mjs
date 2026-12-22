// Génère les images de cartes (WebP légères, 600 × 315) à partir des couvertures
// 1200 × 630 de public/og/. Les couvertures restent en JPG pour le haut d'article
// et le partage (og:image).
// Usage : node scripts/make-cards.mjs
import { mkdir } from "node:fs/promises";
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const srcDir = path.resolve("public/og");
const outDir = path.join(srcDir, "card");
const WIDTH = 600;
const HEIGHT = 315;
const QUALITY = 72;

await mkdir(outDir, { recursive: true });
const files = (await readdir(srcDir)).filter((f) => /\.(jpe?g|png)$/i.test(f));
let totalSrc = 0;
let totalOut = 0;

for (const file of files) {
  const name = file.replace(/\.(jpe?g|png)$/i, "");
  const src = path.join(srcDir, file);
  const out = path.join(outDir, `${name}.webp`);
  const info = await sharp(src)
    .resize(WIDTH, HEIGHT, { fit: "cover" })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(out);
  totalSrc += (await sharp(src).metadata()).size || 0;
  totalOut += info.size;
  console.log(`${name}.webp  ${(info.size / 1024).toFixed(1)} Ko`);
}
console.log(`Terminé : ${files.length} images WebP, ${(totalOut / 1024).toFixed(0)} Ko au total.`);
