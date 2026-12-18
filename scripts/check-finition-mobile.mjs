// La finition mobile (2026-12-02) — mesurée sur le RENDU, pas dans le code.
//
//   BASE_URL=http://127.0.0.1:3000 node scripts/check-finition-mobile.mjs
//
// Contre un serveur lancé (`next start`). Vérifie, à 390 × 844 sauf mention :
//   1. le chrome fixe (entête + barre du bas) couvre ≤ 120 px en
//      cours de défilement ; plus de bandeau d'annonce (retiré le 2026-12-08) ;
//      entête 56 px opaque ;
//   2. la barre du bas : absente tant que le hero est à l'écran, présente
//      après, absente pendant que le formulaire est à l'écran ;
//   3. l'accueil tient en 8 écrans ; les pages de service et de ville en 8 ;
//      /realisations en 5 avant « Voir plus » ; le Vieux-Montréal sous 9 ;
//   4. les jetons : ≤ 6 tailles de texte, ≤ 4 couleurs de texte, ≤ 2 rayons ;
//      sections à 48–56 px ;
//   5. aucun débordement horizontal à 360, 390, 430, 768 et 1440 ;
//   6. les avis Google : bande de confiance (5 éléments, la note en tête),
//      une carte par texte de data/avis-google.js sur l'accueil, lien vers la fiche, et AUCUN JSON-LD
//      Review / AggregateRating nulle part ;
//   7. le formulaire en deux étapes au téléphone, champs ≥ 48 px ;
//   8. (450) 400-NOEL partout (+14504006635, la fiche Google et Sophie), jamais le 438 812.
import { chromium } from "playwright";
import fs from "node:fs";
// Le compte et le nombre de textes viennent de la source unique (data/avis-google.js).
const AVIS_SRC = fs.readFileSync(new URL("../data/avis-google.js", import.meta.url), "utf8");
const AVIS_TOTAL = Number(AVIS_SRC.match(/total: (\d+),/)[1]);
const AVIS_TEXTES = (AVIS_SRC.match(/^\s*\{\s*id: "/gm) || []).length;

const BASE = (process.env.BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
let pass = 0, fail = 0;
const t = (nom, ok, d = "") => { console.log(`  ${ok ? "✅" : "❌"} ${nom}${d ? ` — ${d}` : ""}`); ok ? pass++ : fail++; };

const PAGES = {
  "/": 8, "/services/lumieres-de-noel-residentiel": 8, "/services/lumieres-de-noel-commercial": 8,
  "/realisations": 5, "/secteur/vieux-montreal": 9, "/secteur/blainville": 8, "/secteur/montreal": 8,
  "/soumission": 8, "/secteur": 8,
};

const chrome = () => {
  const vh = innerHeight, zones = [];
  for (const e of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(e);
    if ((cs.position === "fixed" || cs.position === "sticky") && cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity > 0.05) {
      const r = e.getBoundingClientRect();
      if (r.height > 0 && r.width > innerWidth * 0.5 && r.bottom > 0 && r.top < vh) zones.push([Math.max(0, r.top), Math.min(vh, r.bottom)]);
    }
  }
  zones.sort((a, b) => a[0] - b[0]);
  let s = 0, fin = -1;
  for (const [a, b] of zones) { if (a > fin) { s += b - a; fin = b; } else if (b > fin) { s += b - fin; fin = b; } }
  return Math.round(s);
};

const nav = await chromium.launch();
const mobile = await nav.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

console.log("\n--- 1–3. Chrome, barre du bas, longueur des pages (390 × 844) ---");
for (const [u, max] of Object.entries(PAGES)) {
  const p = await mobile.newPage();
  await p.goto(BASE + u, { waitUntil: "load", timeout: 120000 });
  await p.waitForTimeout(400);
  const ecrans = await p.evaluate(() => document.documentElement.scrollHeight / innerHeight);
  t(`${u} : ${ecrans.toFixed(1)} écrans (≤ ${max})`, ecrans <= max + 0.01);
  await p.evaluate(() => { scrollTo(0, 60); });
  await p.waitForTimeout(150);
  await p.evaluate(() => { scrollTo(0, document.documentElement.scrollHeight); }); await p.waitForTimeout(300); await p.evaluate(() => { scrollTo(0, Math.round(document.documentElement.scrollHeight * 0.45)); });
  await p.waitForTimeout(700);
  const c = await p.evaluate(chrome);
  t(`${u} : chrome fixe en défilant ${c} px (≤ 120)`, c <= 120);
  await p.close();
}

{
  const p = await mobile.newPage();
  await p.goto(BASE + "/", { waitUntil: "load" });
  await p.waitForTimeout(400);
  const b = await p.evaluate(() => {
    const en = document.querySelector(".entete-pilule");
    return {
      // Le bandeau d'annonce est retiré (2026-12-08) : rien au-dessus de l'entête.
      bandeau: document.querySelectorAll(".bandeau-rarete, [class*='bandeau-rarete']").length,
      haut: Math.round(en.getBoundingClientRect().top),
      padHaut: getComputedStyle(document.body).paddingTop,
      entete: Math.round(en.getBoundingClientRect().height),
      fondEntete: getComputedStyle(en).backgroundColor,
      barre: getComputedStyle(document.querySelector(".mobile-bottom-bar")).opacity,
    };
  });
  t("plus de bandeau d'annonce ; l'entête colle au haut, aucun vide au-dessus", b.bandeau === 0 && b.haut === 0 && b.padHaut === "0px", JSON.stringify({ n: b.bandeau, haut: b.haut, pad: b.padHaut }));
  t("entête 56 px, opaque", b.entete === 56 && /^rgb\(/.test(b.fondEntete), `${b.entete} px, ${b.fondEntete}`);
  t("barre du bas absente au premier écran (hero visible)", +b.barre < 0.1, `opacité ${b.barre}`);
  await p.evaluate(() => scrollTo(0, document.querySelector(".hero-section").getBoundingClientRect().bottom + scrollY + 40));
  await p.waitForTimeout(700);
  t("barre du bas présente une fois le hero sorti", +(await p.evaluate(() => getComputedStyle(document.querySelector(".mobile-bottom-bar")).opacity)) > 0.9);
  await p.evaluate(() => document.querySelector("form[data-barre-masque]").scrollIntoView({ block: "center" }));
  await p.waitForTimeout(700);
  t("barre du bas absente pendant que le formulaire est à l'écran", +(await p.evaluate(() => getComputedStyle(document.querySelector(".mobile-bottom-bar")).opacity)) < 0.1);
  const pad = await p.evaluate(() => getComputedStyle(document.querySelector(".mobile-bottom-bar")).paddingBottom);
  t("barre du bas : zone sûre d'iOS prévue (env(safe-area-inset-bottom))", (await p.evaluate(() => [...document.styleSheets].some((s) => { try { return [...s.cssRules].some((r) => /safe-area-inset-bottom/.test(r.cssText) && /mobile-bottom-bar/.test(r.cssText)); } catch { return false; } }))), pad);
  await p.close();
}

console.log("\n--- 4. Jetons (rendu, 390 px, 9 pages) ---");
{
  const tailles = new Set(), couleurs = new Set(), rayons = new Set(), sections = new Set();
  for (const u of Object.keys(PAGES)) {
    const p = await mobile.newPage();
    await p.goto(BASE + u, { waitUntil: "load", timeout: 120000 });
    const r = await p.evaluate(() => {
      const o = { t: [], c: [], r: [], s: [] };
      for (const e of document.querySelectorAll("body *")) {
        if (e.closest("svg, script, style, noscript, .tiroir, [aria-hidden=true], .formulaire__erreur, [role=alert]")) continue;
        const cs = getComputedStyle(e);
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) { o.t.push(cs.fontSize); o.c.push(cs.color); }
        if (cs.borderTopLeftRadius !== "0px" && e.getBoundingClientRect().width > 0) o.r.push(cs.borderTopLeftRadius);
        if (e.tagName === "SECTION" && !e.classList.contains("hero-section") && !e.classList.contains("page-entete") && !e.closest(".hero-section"))
          o.s.push(`${cs.paddingTop}|${cs.paddingBottom}`);
      }
      return o;
    });
    r.t.forEach((x) => tailles.add(x)); r.c.forEach((x) => couleurs.add(x)); r.r.forEach((x) => rayons.add(x)); r.s.forEach((x) => sections.add(x));
    await p.close();
  }
  t(`🚨 ≤ 6 tailles de texte`, tailles.size <= 6, [...tailles].join(", "));
  t(`🚨 ≤ 4 couleurs de texte`, couleurs.size <= 4, [...couleurs].join(", "));
  t(`🚨 ≤ 2 rayons`, rayons.size <= 2, [...rayons].join(", "));
  const hors = [...sections].filter((s) => s.split("|").some((v) => { const n = parseFloat(v); return n > 56; }));
  t("sections : rien au-delà de 56 px de marge verticale au téléphone", hors.length === 0, hors.join(", ") || [...sections].join(", "));
}

console.log("\n--- 5. Aucun débordement horizontal ---");
for (const l of [360, 390, 430, 768, 1440]) {
  const ctx = await nav.newContext({ viewport: { width: l, height: l < 500 ? 844 : 900 }, isMobile: l < 500, hasTouch: l < 500 });
  const fautifs = [];
  for (const u of Object.keys(PAGES)) {
    const p = await ctx.newPage();
    await p.goto(BASE + u, { waitUntil: "load", timeout: 120000 });
    if (await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) fautifs.push(u);
    await p.close();
  }
  t(`${l} px : aucune page ne déborde`, fautifs.length === 0, fautifs.join(", "));
  await ctx.close();
}

console.log("\n--- 6. Avis Google : visibles, jamais en données structurées ---");
{
  const p = await mobile.newPage();
  await p.goto(BASE + "/", { waitUntil: "load" });
  const r = await p.evaluate(() => ({
    bande: [...document.querySelectorAll(".bande-confiance a")].map((a) => a.textContent.trim()),
    cartes: document.querySelectorAll("#avis .avis-carte").length,
    lien: document.querySelector("#avis a[href*='google.com/maps?cid=3327085805956900720']")?.target,
    ordre: [...document.querySelectorAll("main > section, main > nav")].map((s) => s.id || s.className.split(" ")[0]),
  }));
  t("bande de confiance : la note Google en tête, 5 éléments", r.bande.length === 5 && r.bande[0] === `5,0 ★ sur Google · ${AVIS_TOTAL} avis`, r.bande.join(" | "));
  t("bande de confiance : seulement des noms déjà sur le site", ["Fier partenaire de la Ville de Montréal", "Hôtel Nelligan", "Hôtel Place d'Armes", "Notre équipe"].every((x) => r.bande.includes(x)));
  t(`accueil : ${AVIS_TEXTES} cartes d'avis`, r.cartes === AVIS_TEXTES, String(r.cartes));
  t("« Voir tous les avis sur Google » ouvre la fiche dans un nouvel onglet", r.lien === "_blank");
  const iInclus = r.ordre.indexOf("inclus"), iAvis = r.ordre.indexOf("avis");
  t("les avis suivent « ce qui est inclus + prix »", iAvis === iInclus + 1, r.ordre.join(" > "));
  await p.close();
  const jsonld = [];
  for (const u of [...Object.keys(PAGES), "/secteur/laval", "/secteur/terrebonne"]) {
    const html = await (await fetch(BASE + u)).text();
    if (/"@type"\s*:\s*"(Review|AggregateRating)"|aggregateRating/i.test(html)) jsonld.push(u);
  }
  t("🚨 aucun JSON-LD Review / AggregateRating (avis autoproclamés interdits)", jsonld.length === 0, jsonld.join(", "));
  const villes = {};
  for (const v of ["blainville", "terrebonne", "saint-jerome", "laval", "montreal", "rive-sud"]) {
    const q = await mobile.newPage();
    await q.goto(`${BASE}/secteur/${v}`, { waitUntil: "domcontentloaded" });
    villes[v] = (await q.$$eval("#avis .avis-nom", (n) => n.map((x) => x.textContent))).join(", ");
    await q.close();
  }
  const ens = Object.values(villes);
  t("6 villes : 3 avis chacune, aucune paire de villes identique", ens.every((x) => x.split(", ").length === 3) && new Set(ens).size === 6, JSON.stringify(villes));
}

console.log("\n--- 7. Formulaire : deux étapes au téléphone ---");
{
  const p = await mobile.newPage();
  await p.goto(BASE + "/soumission", { waitUntil: "load" });
  const avant = await p.evaluate(() => ({
    courriel: getComputedStyle(document.querySelector("#qf-mail")).display !== "none" && !!document.querySelector("#qf-mail").offsetParent,
    hauteur: Math.round(document.querySelector("#qf-nom").getBoundingClientRect().height),
    telType: document.querySelector("#qf-tel").type + "/" + document.querySelector("#qf-tel").inputMode + "/" + document.querySelector("#qf-tel").autocomplete,
    mailType: document.querySelector("#qf-mail").type + "/" + document.querySelector("#qf-mail").inputMode + "/" + document.querySelector("#qf-mail").autocomplete,
    progression: document.querySelector(".formulaire__progression")?.textContent || "",
  }));
  t("étape 1 : le courriel attend l'étape 2", !avant.courriel);
  t("champs de 48 px au moins", avant.hauteur >= 48, `${avant.hauteur} px`);
  t("claviers et remplissage auto (tel, courriel)", avant.telType === "tel/tel/tel" && avant.mailType === "email/email/email", `${avant.telType} · ${avant.mailType}`);
  t("indicateur d'avancement", /Étape 1 sur 2/.test(avant.progression), avant.progression);
  await p.click(".formulaire__continuer button");
  t("Continuer sans les champs obligatoires : message d'erreur, on reste à l'étape 1", (await p.$("[role=alert].formulaire__erreur")) !== null && (await p.evaluate(() => document.querySelector("form").dataset.etape)) === "1");
  await p.fill("#qf-nom", "Test Finition");
  await p.fill("#qf-tel", "450 555-0100");
  await p.fill("#qf-adresse", "118 rue des Érables, Blainville");
  await p.keyboard.press("Escape");
  await p.click(".formulaire__continuer button");
  await p.waitForTimeout(200);
  t("étape 2 : courriel, service, détails et envoi", await p.isVisible("#qf-mail") && await p.isVisible("button[type=submit]"));
  await p.close();
}

console.log("\n--- 8. Le numéro ---");
{
  const html = await (await fetch(BASE + "/")).text();
  t("(450) 400-NOEL affiché, +14504006635 composé", /\(450\) 400-NOEL/.test(html) && /tel:\+14504006635/.test(html));
  t("🚨 le 438 812 n'apparaît nulle part", !/438[\s.)\-]*812|812[\s.\-]?(6635|NOEL)|4388126635/.test(html));
}

await nav.close();
console.log(`\n${pass}/${pass + fail} vérifications passées.`);
process.exit(fail ? 1 : 0);
