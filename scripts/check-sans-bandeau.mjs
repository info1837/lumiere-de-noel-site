// PLUS DE BANDEAU D'ANNONCE, PLUS DE DATE DE FIN DE SAISON (Yahir, 2026-12-08).
//
//   node scripts/check-sans-bandeau.mjs           — le code source, les publications Google
//   node scripts/check-sans-bandeau.mjs --build   — en plus, les pages construites (.next)
//
// Le bandeau du haut de page (« Saison 2026 · Places limitées — dernières
// installations le … ») est retiré COMPLÈTEMENT, sans texte de remplacement :
// ni composant, ni CSS, ni décalage de l'entête, ni phrase dans la page, le
// blogue, les meta ou les publications Google Business (gbp-posts/).
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
let pass = 0, fail = 0;
const t = (nom, ok, d = "") => { console.log(`  ${ok ? "✅" : "❌"} ${nom}${d ? ` — ${d}` : ""}`); ok ? pass++ : fail++; };
const lire = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const existe = (f) => fs.existsSync(path.join(ROOT, f));

function fichiers(dossier, filtre) {
  const out = [];
  const marcher = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { if (!["node_modules", "cache"].includes(e.name)) marcher(p); }
      else if (filtre.test(e.name)) out.push(p);
    }
  };
  marcher(path.join(ROOT, dossier));
  return out;
}

// La phrase, sous toutes ses formes (accents ou non, majuscules ou non).
const PHRASE = /12 d[ée]cembre|derni[èe]res? installations?/i;
const TEXTE = /\.(jsx?|mjs|tsx?|css|html?|json|txt|xml|md|webmanifest|svg)$/i;

console.log("\n--- 1. Le bandeau n'existe plus ---");
{
  t("🚨 components/BandeauRarete.jsx retiré", !existe("components/BandeauRarete.jsx"));
  t("🚨 components/MesureBandeau.jsx retiré", !existe("components/MesureBandeau.jsx"));
  t("🚨 lib/season.js (la phrase de saison) retiré", !existe("lib/season.js"));
  t("🚨 /api/disponibilites (le relais du bandeau) retiré", !existe("app/api/disponibilites/route.js"));
  const layout = lire("app/RacineSite.jsx");
  t("🚨 le layout ne le monte plus", !/BandeauRarete|bandeau-rarete|messageRarete/.test(layout));
  t("🚨 le <body> ne porte plus de classe de décalage", !/avec-bandeau/.test(layout));
  const css = lire("app/globals.css").replace(/\/\*[\s\S]*?\*\//g, "");
  t("🚨 aucune règle CSS du bandeau ni de son décalage", !/bandeau-rarete|avec-bandeau|--bandeau-h|bandeau-replie|bandeau-ferme/.test(css));
  t("🚨 plus de messageRarete dans lib/disponibilites.js", !/messageRarete|SAISON_DERNIERE_INSTALLATION/.test(lire("lib/disponibilites.js")));
  t("🚨 l'accueil ne porte plus de phrase de saison", !/rarete/.test(lire("app/(fr)/page.jsx")));
}

console.log("\n--- 2. La phrase n'est écrite nulle part ---");
{
  const sources = ["app", "components", "lib", "data", "public", "gbp-posts"].flatMap((d) => fichiers(d, TEXTE));
  const trouves = sources.filter((f) => PHRASE.test(fs.readFileSync(f, "utf8"))).map((f) => path.relative(ROOT, f));
  t("🚨 ni « 12 décembre » ni « dernières installations » (code, blogue, meta, publications Google)", trouves.length === 0, trouves.join(", "));
}

if (process.argv.includes("--build")) {
  console.log("\n--- 3. Les pages construites (.next) ---");
  const construits = fichiers(".next/server", /\.(html|rsc|body|json|js)$/i);
  t("des pages construites existent (lancer `npm run build` avant)", construits.length > 0, String(construits.length));
  const trouves = construits.filter((f) => {
    const c = fs.readFileSync(f, "utf8");
    return PHRASE.test(c) || /bandeau-rarete/.test(c);
  }).map((f) => path.relative(ROOT, f));
  t("🚨 aucune page construite ne porte la phrase ni le bandeau", trouves.length === 0, trouves.slice(0, 8).join(", "));
}

console.log(`\n${pass} ✅  ${fail} ❌`);
process.exit(fail ? 1 : 0);
