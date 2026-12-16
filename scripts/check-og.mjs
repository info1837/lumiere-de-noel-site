// Garde de build — images de partage (passe de finition 2, 2026-12-16).
// Toute page compilée qui annonce un og:image doit pointer vers
// /images/og/*.jpg, un fichier qui EXISTE, de 1200 × 630 réels, avec
// og:image:width = 1200, og:image:height = 630 et un og:image:alt.
// Réparer : `npm run images:og` (après next build), puis relancer.
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { pagesCompilees, chemin, PUBLIC } from "./og-commun.mjs";

const erreurs = [];
const vues = new Map();
let n = 0;
for (const p of pagesCompilees()) {
  for (const o of p.og) {
    n++;
    const c = chemin(o.url);
    if (!c.startsWith("/images/og/")) { erreurs.push(`${p.page} : og:image hors de /images/og/ (${c})`); continue; }
    if (o.width !== "1200" || o.height !== "630") erreurs.push(`${p.page} : og:image:width/height = ${o.width}×${o.height}, attendu 1200×630`);
    if (!o.alt) erreurs.push(`${p.page} : og:image:alt manquant`);
    if (!vues.has(c)) {
      const f = join(PUBLIC, c);
      vues.set(c, existsSync(f) ? await sharp(f).metadata() : null);
    }
    const m = vues.get(c);
    if (!m) erreurs.push(`${p.page} : ${c} n'existe pas (npm run images:og)`);
    else if (m.width !== 1200 || m.height !== 630) erreurs.push(`${p.page} : ${c} fait ${m.width}×${m.height}`);
  }
  for (const t of p.twitter) if (!chemin(t).startsWith("/images/og/")) erreurs.push(`${p.page} : twitter:image hors de /images/og/ (${chemin(t)})`);
}
if (erreurs.length) { console.error(`✗ check:og — ${erreurs.length} problème(s) :\n  ` + erreurs.join("\n  ")); process.exit(1); }
console.log(`✓ check:og — ${n} og:image sur ${vues.size} fichier(s), tous 1200×630 avec alt.`);
