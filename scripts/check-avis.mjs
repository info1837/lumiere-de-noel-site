// LES AVIS GOOGLE — une source, un compte, des textes copiés tels quels.
//
//   node --import ./scripts/next-alias-register.mjs scripts/check-avis.mjs           — données + code
//   node --import ./scripts/next-alias-register.mjs scripts/check-avis.mjs --build   — en plus, les pages construites
//
// Règles (data/avis-google.js) : le compte de la fiche s'écrit à UN endroit ;
// chaque page de ville montre un trio DIFFÉRENT ; aucune donnée structurée
// Review / AggregateRating ; un avis n'est jamais reformulé.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
let pass = 0, fail = 0;
const t = (nom, ok, d = "") => { console.log(`  ${ok ? "✅" : "❌"} ${nom}${d ? ` — ${d}` : ""}`); ok ? pass++ : fail++; };
const lire = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const { AVIS_GOOGLE, avisVille, VILLES_AVIS, AVIS_ACCUEIL } = await import(path.join(ROOT, "data/avis-google.js"));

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

console.log("\n--- 1. La fiche (relevé du 2026-12-08) ---");
{
  t("🚨 5,0 étoiles", AVIS_GOOGLE.note === "5,0");
  t("🚨 15 avis au total", AVIS_GOOGLE.total === 15, String(AVIS_GOOGLE.total));
  t("🚨 relevé le 2026-12-08", AVIS_GOOGLE.releve === "2026-12-08", AVIS_GOOGLE.releve);
  t("pas plus de textes que d'avis sur la fiche", AVIS_GOOGLE.avis.length <= AVIS_GOOGLE.total);
  const ids = AVIS_GOOGLE.avis.map((a) => a.id);
  t("ids uniques", new Set(ids).size === ids.length);
  const jf = AVIS_GOOGLE.avis.find((a) => a.id === "jean-francois-t");
  t("🚨 l'avis du Dr Jean-Francois T., mot pour mot",
    jf?.nom === "Dr Jean-Francois T." && jf?.texte === "Très bon service et belles décorations. Je recommande. Merci" && !jf?.extrait,
    JSON.stringify(jf));
  t("noms : prénom + initiale (« Dr » permis)", AVIS_GOOGLE.avis.every((a) => /^(Dr )?[A-ZÉÈ][\p{L}-]+( [\p{L}]+)?( [A-ZÉ]\.)?$/u.test(a.nom)),
    AVIS_GOOGLE.avis.map((a) => a.nom).join(", "));
  t("aucune étoile en émoji dans les textes", AVIS_GOOGLE.avis.every((a) => !/[★⭐]/.test(a.texte)));
  // `extrait` = des phrases entières du texte, dans l'ordre, rien de reformulé.
  const phrases = (x) => x.match(/[^.!?]+[.!?]+/g)?.map((p) => p.trim()) || [x.trim()];
  const extraitsOk = AVIS_GOOGLE.avis.filter((a) => a.extrait).every((a) => {
    const src = phrases(a.texte); let i = 0;
    return phrases(a.extrait).every((p) => { while (i < src.length && src[i] !== p) i++; return i++ < src.length; });
  });
  t("🚨 chaque extrait est fait de phrases entières du texte, dans l'ordre", extraitsOk);
}

console.log("\n--- 2. La rotation ---");
{
  t("l'accueil montre tous les textes", AVIS_ACCUEIL.length === AVIS_GOOGLE.avis.length);
  const trios = VILLES_AVIS.map((v) => avisVille(v).map((a) => a.id));
  t("chaque ville reçoit trois avis distincts", trios.every((x) => x.length === 3 && new Set(x).size === 3), JSON.stringify(trios));
  const cles = trios.map((x) => [...x].sort().join("+"));
  t("🚨 chaque page de ville montre un trio DIFFÉRENT", new Set(cles).size === cles.length, cles.join(" | "));
  const vus = new Set(trios.flat());
  t("🚨 le nouvel avis est dans la rotation des villes", vus.has("jean-francois-t"));
  t("tous les avis passent dans la rotation des villes", AVIS_GOOGLE.avis.every((a) => vus.has(a.id)), [...AVIS_GOOGLE.avis.map((a) => a.id)].filter((i) => !vus.has(i)).join(", "));
}

console.log("\n--- 3. Le compte s'écrit à UN endroit ---");
{
  const src = ["app", "components", "lib"].flatMap((d) => fichiers(d, /\.(jsx?|mjs)$/));
  const enDur = src.filter((f) => /\b\d+ avis\b/.test(fs.readFileSync(f, "utf8").replace(/\/\/.*|\/\*[\s\S]*?\*\//g, ""))).map((f) => path.relative(ROOT, f));
  t("🚨 aucun « N avis » écrit en dur dans le code", enDur.length === 0, enDur.join(", "));
  t("la bande de confiance lit la source", /\$\{AVIS_GOOGLE\.total\} avis/.test(lire("components/BandeConfiance.jsx")));
  t("l'en-tête « Ce que nos clients disent » lit la source", /\{AVIS_GOOGLE\.total\} avis/.test(lire("components/AvisGoogle.jsx")));
  t("/soumission lit la source", /\{AVIS_GOOGLE\.total\} avis/.test(lire("app/(fr)/soumission/page.jsx")));
  // Un `"@type": "Review"` / `"AggregateRating"` écrit dans le code, ou une
  // clé `aggregateRating:` posée dans un objet (JSON-LD). Les commentaires
  // ne comptent pas.
  const sansCom = (c) => c.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
  const jsonld = src.filter((f) => /"@type"\s*:\s*"(Review|AggregateRating)"|\baggregateRating\s*:/.test(sansCom(fs.readFileSync(f, "utf8")))).map((f) => path.relative(ROOT, f));
  t("🚨 aucune donnée structurée Review / AggregateRating", jsonld.length === 0, jsonld.join(", "));
}

if (process.argv.includes("--build")) {
  console.log("\n--- 4. Les pages construites (.next) ---");
  const html = fichiers(".next/server/app", /\.html$/);
  t("des pages construites existent (lancer `npm run build` avant)", html.length > 0, String(html.length));
  const tout = fichiers(".next/server", /\.(html|rsc|body|js)$/);
  const faux = [], ld = [];
  for (const f of tout) {
    const c = fs.readFileSync(f, "utf8");
    for (const m of c.matchAll(/(\d+) avis\b/g)) if (Number(m[1]) !== AVIS_GOOGLE.total) { faux.push(`${path.relative(ROOT, f)} : « ${m[0]} »`); break; }
    if (/"@type"\s*:\s*"(Review|AggregateRating)"|aggregateRating/i.test(c)) ld.push(path.relative(ROOT, f));
  }
  t(`🚨 chaque « N avis » construit dit ${AVIS_GOOGLE.total}`, faux.length === 0, faux.slice(0, 8).join(" ; "));
  t("🚨 aucun JSON-LD Review / AggregateRating construit", ld.length === 0, ld.slice(0, 5).join(", "));
  const accueil = fs.readFileSync(path.join(ROOT, ".next/server/app/index.html"), "utf8");
  t("🚨 l'accueil affiche « 5,0 ★ sur Google · 15 avis »", accueil.includes(`5,0 ★ sur Google · ${AVIS_GOOGLE.total} avis`));
  t("🚨 l'accueil affiche le texte du Dr Jean-Francois T.", accueil.includes("Très bon service et belles décorations. Je recommande. Merci") && accueil.includes("Dr Jean-Francois T."));
}

console.log(`\n${pass} ✅  ${fail} ❌`);
process.exit(fail ? 1 : 0);
