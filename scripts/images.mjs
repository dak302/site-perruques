// Crée des versions allégées (WebP, 400/800/1200 px de large) de chaque photo de public/wigs et public/photos,
// dans public/_img. Lancé automatiquement avant chaque build : il suffit d'ajouter une photo normale.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public");
const out = path.join(root, "_img");
const widths = [400, 800, 1200];
fs.mkdirSync(out, { recursive: true });

let made = 0;
for (const dir of ["wigs", "photos"]) {
  const src = path.join(root, dir);
  if (!fs.existsSync(src)) continue;
  for (const file of fs.readdirSync(src)) {
    if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
    const base = `${dir}-${file.replace(/\.[^.]+$/, "")}`;
    for (const w of widths) {
      const dest = path.join(out, `${base}-${w}.webp`);
      if (fs.existsSync(dest) && fs.statSync(dest).mtimeMs > fs.statSync(path.join(src, file)).mtimeMs) continue;
      await sharp(path.join(src, file)).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 74 }).toFile(dest);
      made++;
    }
  }
}
console.log(`images : ${made} version(s) allégée(s) créée(s)`);
