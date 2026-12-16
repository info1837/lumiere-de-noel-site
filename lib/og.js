// Image de partage (og:image / twitter:image) : TOUJOURS la version
// 1200 × 630 recadrée de la photo, jamais l'original (passe de finition 2,
// 2026-12-16). Facebook, LinkedIn et iMessage recadrent au 1,91:1 ; en leur
// donnant le bon format et ses dimensions, l'aperçu s'affiche dès le
// premier partage, sans recadrage au hasard.
//
// Les fichiers vivent dans public/images/og/ et sont produits par
// `npm run images:og` (scripts/preparer-og.mjs : recadrage « cover »,
// jamais étiré). `npm run check:og` refuse le build si une page annonce
// une image de partage absente ou au mauvais format.
import { PHOTOS } from "@/components/photos";

export const OG_LARGEUR = 1200;
export const OG_HAUTEUR = 630;
const DOSSIER = "/images/og/";

const ALT = new Map();
for (const p of Object.values(PHOTOS)) {
  for (const src of [p.src, p.paysage, p.portrait]) if (src && p.alt && !ALT.has(src)) ALT.set(src, p.alt);
}

/** /images/reel/noel-blainville-01.jpg → /images/og/noel-blainville-01.jpg */
export function cheminOG(src) {
  const nom = src.split(/[?#]/)[0].split("/").pop().replace(/\.[a-z0-9]+$/i, "");
  // Concaténé, pas en gabarit : check-photos lit tout « /images/….jpg »
  // entre guillemets comme une référence de fichier. check:og tient ces
  // fichiers-ci, sur les pages compilées.
  return DOSSIER + nom + ".jpg";
}

/** L'objet complet pour `openGraph.images` / `twitter.images`. */
export function imageOG(src, alt) {
  if (!src) return undefined;
  return {
    url: cheminOG(src),
    width: OG_LARGEUR,
    height: OG_HAUTEUR,
    alt: alt || ALT.get(src) || "Installation de lumières de Noël par Solution Lumière de Noël",
  };
}
