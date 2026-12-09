// Le numéro en lettres — (450) 400-NOEL, compose +14504006635 (2026-11-24,
// confirmé par Yahir le 2026-12-02) : le numéro de la fiche Google Business
// et la ligne de Sophie. L'ancien 438 812-6635 / (438) 812-NOEL ne doit
// JAMAIS apparaître, sous aucune forme (code, publications Google, pages construites).
//
//   node scripts/check-telephone.mjs
//
// Statique (aucun serveur). Vérifie :
//   · les lettres composent bien les chiffres du lien (clavier téléphonique) ;
//   · aucun numéro écrit en dur dans les pages : tout passe par `company` ;
//   · chaque lien tel: porte un aria-label avec les CHIFFRES (un lecteur
//     d'écran doit lire un vrai numéro, pas « N O E L ») ;
//   · le JSON-LD et les balises meta gardent la forme numérique seulement.
import fs from "node:fs";
import path from "node:path";

const RACINE = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
let pass = 0, fail = 0;
const t = (nom, ok, d = "") => { console.log(`  ${ok ? "✅" : "❌"} ${nom}${d ? ` — ${d}` : ""}`); ok ? pass++ : fail++; };
const lire = (f) => fs.readFileSync(path.join(RACINE, f), "utf8");

const data = lire("components/data.js");
const champ = (n) => data.match(new RegExp(`${n}: "([^"]+)"`))?.[1];
const affichage = champ("phoneDisplay"), href = champ("phoneHref"), lettres = champ("phoneVanity"), aria = champ("phoneAria");

console.log("\n--- 1. Les lettres composent le bon numéro ---");
const CLAVIER = { A: 2, B: 2, C: 2, D: 3, E: 3, F: 3, G: 4, H: 4, I: 4, J: 5, K: 5, L: 5, M: 6, N: 6, O: 6, P: 7, Q: 7, R: 7, S: 7, T: 8, U: 8, V: 8, W: 9, X: 9, Y: 9, Z: 9 };
const enChiffres = (s) => (s || "").toUpperCase().replace(/[A-Z]/g, (c) => CLAVIER[c]).replace(/\D/g, "");
t("🚨 phoneVanity = phoneHref sur le clavier", !!lettres && "1" + enChiffres(lettres) === href?.replace(/\D/g, ""), `${lettres} → ${enChiffres(lettres)} / ${href}`);
t("phoneDisplay = phoneHref", "1" + enChiffres(affichage) === href?.replace(/\D/g, ""), `${affichage} / ${href}`);
t("🚨 l'aria-label lit les CHIFFRES", !!aria && aria.includes(affichage) && !/[A-Z]{3,}/.test(aria.replace(/Appeler/i, "")), aria);

console.log("\n--- 2. Les liens tel: ---");
const fichiers = [];
(function marcher(d) {
  for (const e of fs.readdirSync(path.join(RACINE, d), { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "public", "scripts"].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) marcher(p);
    else if (/\.(jsx|js)$/.test(e.name)) fichiers.push(p);
  }
})(".");
const sansData = fichiers.filter((f) => !f.endsWith(path.join("components", "data.js")));
const enDur = sansData.filter((f) => /812[- ]?6635|812-NOEL|400[- ]?6635|400-NOEL|tel:\+?1?(438|450)/.test(lire(f)));
// 2026-12-02 : UN seul numéro public, (450) 400-NOEL / 450 400-6635, celui de
// Google. Le 438 812 est refusé PARTOUT, sous toutes ses formes :
// « 438 812-6635 », « (438) 812-NOEL », « 812-NOEL », « 4388126635 »,
// « +14388126635 », « 438-812-6635 », « 438.812.6635 ».
const ANCIEN = /438[\s.)\-]*812|812[\s.\-]?(6635|NOEL)|4388126635/i;
const ailleurs = ["gbp-posts/2026-season.json"].filter((f) => fs.existsSync(path.join(RACINE, f)));
const css = [];
(function marcherCss(d) {
  for (const e of fs.readdirSync(path.join(RACINE, d), { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "public"].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) marcherCss(p);
    else if (/\.(css|md|json)$/.test(e.name) && !/package(-lock)?\.json$/.test(e.name) && !/^CLAUDE\.md$/.test(e.name)) css.push(p);
  }
})(".");
const avecAncien = [...fichiers, ...ailleurs, ...css].filter((f) => ANCIEN.test(lire(f)));
t("🚨 aucun 438 812 dans le dépôt (code, styles, publications Google)", avecAncien.length === 0, avecAncien.join(", "));
t("🚨 company : (450) 400-NOEL, compose +14504006635", lettres === "(450) 400-NOEL" && href === "tel:+14504006635" && affichage === "450 400-6635", `${lettres} / ${href} / ${affichage}`);
{
  const posts = ailleurs.length ? lire(ailleurs[0]) : "";
  const n = (posts.match(/450 400-NOEL/g) || []).length;
  t("🚨 les 16 publications Google donnent le 450 400-NOEL", n === 16, `${n} sur 16`);
}
// Et dans les pages CONSTRUITES, si .next existe (après npm run build).
{
  const html = [];
  const dossier = path.join(RACINE, ".next", "server", "app");
  if (fs.existsSync(dossier)) (function m(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) m(p); else if (/\.(html|rsc|body)$/.test(e.name)) html.push(p); } })(dossier);
  const fautifs = html.filter((f) => ANCIEN.test(fs.readFileSync(f, "utf8")));
  t("🚨 aucune page construite n'affiche le 438 812 (.next)", fautifs.length === 0, html.length ? fautifs.map((f) => path.relative(RACINE, f)).join(", ") : "pas de .next — ignoré");
  const accueil = path.join(dossier, "index.html");
  if (fs.existsSync(accueil)) {
    const h = fs.readFileSync(accueil, "utf8");
    t("🚨 l'accueil construit affiche (450) 400-NOEL et compose +14504006635", /\(450\) 400-NOEL/.test(h) && /tel:\+14504006635/.test(h));
  }
}
t("🚨 aucun numéro écrit en dur (tout vient de company)", enDur.length === 0, enDur.join(", "));
const liensSansAria = [];
for (const f of sansData) {
  const src = lire(f);
  for (const m of src.matchAll(/<a\b[^>]*href=\{company\.phoneHref\}[^>]*>/g)) if (!/aria-label=/.test(m[0])) liensSansAria.push(`${f}: ${m[0].slice(0, 70)}`);
}
t("🚨 chaque lien tel: porte un aria-label", liensSansAria.length === 0, liensSansAria.join(" | "));
const lien = lire("components/LienTelephone.jsx");
t("LienTelephone : href = phoneHref, aria-label = phoneAria par défaut", /href=\{company\.phoneHref\}/.test(lien) && /libelle = company\.phoneAria/.test(lien) && /aria-label=\{libelle\}/.test(lien));
const tiroir = lire("components/TiroirMobile.jsx"), entete = lire("app/ClientLayout.jsx"), form = lire("components/sections.jsx"), pied = lire("app/ServerFooter.jsx");
t("tiroir, entête, formulaire : les lettres", /Appeler \{company\.phoneVanity\}/.test(tiroir) && /phone-label">\{company\.phoneVanity\}/.test(entete) && /parler à quelqu&apos;un \? <a[^>]*>\{company\.phoneVanity\}/.test(form));
t("barre du bas : aria-label avec les chiffres", /aria-label=\{company\.phoneAria\} className="bottom-bar-call"/.test(entete));
t("🚨 pied de page : les lettres PUIS les chiffres", /<LienTelephone[\s\S]{0,200}\{company\.phoneDisplay\}/.test(pied));
// L'indicatif seul en fin de ligne (2026-11-12) : tout lien d'appel reste d'un bloc.
t("🚨 un lien d'appel ne se coupe jamais (globals.css)", /a\[href\^="tel:"\]\s*\{[^}]*white-space:\s*nowrap/.test(lire("app/globals.css")));

console.log("\n--- 3. Moteurs de recherche : les chiffres seulement ---");
for (const f of ["app/RacineSite.jsx", "components/jsonld.jsx"]) {
  const src = lire(f);
  t(`${f} : telephone = chiffres (phoneHref), jamais les lettres`, /telephone: company\.phoneHref/.test(src) && !/phoneVanity/.test(src));
}
const metas = sansData.filter((f) => /export const metadata|generateMetadata/.test(lire(f)) && /phoneVanity/.test(lire(f).split(/export default/)[0]));
t("aucune balise meta avec les lettres", metas.length === 0, metas.join(", "));

console.log(`\n${pass}/${pass + fail} vérifications passées.`);
process.exit(fail ? 1 : 0);
