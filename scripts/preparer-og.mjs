// npm run images:og — après `next build`. Pour chaque image de partage
// annoncée (/images/og/NOM.jpg) qui manque, retrouve la photo d'origine
// (public/**/NOM.*) et la recadre en 1200 × 630, « cover » centré
// sur la zone la plus riche (sharp `attention`) : rognée, jamais étirée.
import { readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, basename, extname } from "node:path";
import sharp from "sharp";
import { pagesCompilees, chemin, PUBLIC } from "./og-commun.mjs";

const DOSSIER_OG = join(PUBLIC, "images/og");
// Cadrage choisi à l'œil quand `attention` rate le sujet (portrait 9:16 :
// la bande gardée ne fait qu'un tiers de la hauteur). Revoir la planche
// après tout ajout. `--refaire` refait tout ; `--refaire=nom` une seule.
const CADRAGE = {
  "noel-montreal-01": "centre", // attention gardait le perron, pas la ligne de toit
  "perm-led1": "centre",        // attention gardait la camionnette au premier plan
};
const refaire = process.argv.find((a) => a.startsWith("--refaire"));
mkdirSync(DOSSIER_OG, { recursive: true });

const sources = new Map(); // nom sans extension → [chemins]
(function parcourir(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (p !== DOSSIER_OG) parcourir(p); continue; }
    if (!/\.(jpe?g|png|webp|avif)$/i.test(e.name)) continue;
    const nom = basename(e.name, extname(e.name));
    sources.set(nom, [...(sources.get(nom) || []), p]);
  }
})(PUBLIC);

const voulues = new Set();
for (const p of pagesCompilees()) for (const o of p.og) if (chemin(o.url).startsWith("/images/og/")) voulues.add(chemin(o.url));

let faites = 0;
for (const v of voulues) {
  const cible = join(PUBLIC, v);
  const nom = basename(v, ".jpg");
  if (existsSync(cible) && !(refaire === "--refaire" || refaire === `--refaire=${nom}`)) continue;
  const cand = (sources.get(nom) || []).sort((a, b) => (/\.jpe?g$/i.test(b) ? 1 : 0) - (/\.jpe?g$/i.test(a) ? 1 : 0));
  if (!cand.length) { console.error(`✗ ${v} : aucune photo d'origine public/**/${nom}.*`); process.exitCode = 1; continue; }
  if (new Set(cand.map((c) => basename(c, extname(c)))).size > 1 || cand.filter((c) => /\.jpe?g$/i.test(c)).length > 1)
    console.warn(`⚠ ${nom} : plusieurs originaux, je prends ${cand[0]}`);
  const m = await sharp(cand[0]).metadata();
  await sharp(cand[0]).rotate()
    .resize(1200, 630, { fit: "cover", position: CADRAGE[nom] || sharp.strategy.attention, withoutEnlargement: false })
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(cible);
  faites++;
  console.log(`✓ ${v}  ← ${cand[0].slice(PUBLIC.length)} (${m.width}×${m.height})`);
}
console.log(`${faites} image(s) de partage produite(s), ${voulues.size} annoncée(s).`);
