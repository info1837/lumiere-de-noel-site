// =============================================================================
// Garde de compilation — images
// =============================================================================
// Casse le build plutôt que de laisser passer, silencieusement :
//
//   1. une image référencée par le code qui n'existe PAS sur le disque
//      (en 2026-08, 20 des 24 références pointaient dans le vide) ;
//   2. une image NON réelle qui nomme une ville dans son alt ou sa légende
//      (une image générée n'est pas un chantier — voir components/photos.js) ;
//   3. deux villes qui partagent la même photo (une maison, trois villes) ;
//   4. une entrée du registre dont le fichier est absent ;
//   5. LA MÊME PHOTO DE CHANTIER DEUX FOIS SUR L'ACCUEIL (une maison en
//      hero et la même dans la vitrine : on a l'air de n'en avoir qu'une).
//   6. une photo de MOINS DE 1 200 px de large (largeur réelle du fichier), ou
//      une photo qui montre un camion, une échelle, un outil, une bâche ou un
//      bac à ordures à l'avant-plan (§11, Yahir, 2026-12-07).
//
// Une règle écrite dans un commentaire se perd. Une règle qui casse le build
// se transmet.
// =============================================================================

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(RACINE, "public");
const erreurs = [];

const { PHOTOS, CITY_PHOTO, CITY_VISUEL, REEL_PREFIX, sousReel, PHOTOS_MANQUANTES, CLES_GENERIQUES,
        PREFIXES_OPTIONNELS, cityPhoto, cityVisuel, cityHeroPhoto, servicePhoto,
        RESIDENTIEL_PAR_VILLE, carteServiceVille, heroVilleService } =
  await import(join(RACINE, "components/photos.js"));
const { CHANTIERS } = await import(join(RACINE, "components/realisations.js"));

// Les services dont une carte porte une image. Le municipal n'en a pas.
const SERVICES = [
  "lumieres-de-noel-residentiel",
  "lumieres-de-noel-commercial",
  "eclairage-architectural-permanent",
];

// Villes que le site nomme. Sert au contrôle « pas de ville sur une image
// non réelle ». En ajouter une ici est gratuit ; en oublier une ne l'est pas.
const VILLES = [
  "Blainville", "Terrebonne", "Saint-Jérôme", "St-Jérôme", "Laval", "Montréal",
  "Brossard", "Mirabel", "Sainte-Julienne", "Ste-Julienne", "Sainte-Anne",
  "Ste-Anne", "Saint-Donat", "St-Donat", "Stratford", "Léry", "Mercier",
  "Magog", "Granby", "Sherbrooke", "Longueuil", "Boucherville", "Repentigny",
  "Mascouche", "Bois-des-Filion", "Rosemère", "Lorraine", "Boisbriand",
  "Sainte-Thérèse", "Rive-Sud", "Rive-Nord", "Westmount",
];
const nommeUneVille = (txt) =>
  VILLES.filter((v) => txt && txt.includes(v));

// --- 1. Toute image référencée par le code existe -----------------------------
const fichiersSource = [];
(function marcher(dir) {
  for (const e of readdirSync(dir)) {
    // `scripts/` est de l'outillage, pas des pages rendues. L'audit visuel y
    // référence volontairement une image inexistante pour prouver que son
    // contrôle « image cassée » sait échouer — ce n'est pas un défaut du site.
    if (["node_modules", ".next", ".git", "public", "scripts"].includes(e)) continue;
    const p = join(dir, e);
    if (statSync(p).isDirectory()) marcher(p);
    else if (/\.(jsx?|mjs)$/.test(e)) fichiersSource.push(p);
  }
})(RACINE);

const refs = new Map(); // chemin image -> [fichiers qui la référencent]
for (const f of fichiersSource) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/["'`](\/images\/[^"'`\s)]+\.(?:jpe?g|png|svg|webp))["'`]/g)) {
    if (!refs.has(m[1])) refs.set(m[1], []);
    refs.get(m[1]).push(f.replace(RACINE + "/", ""));
  }
}
const optionnelles = [];
for (const [img, ou] of refs) {
  if (existsSync(join(PUBLIC, img))) continue;
  // Préfixes déclarés optionnels : signalés, jamais bloquants (le rendu les
  // masque tant que le fichier n'est pas là). Voir PREFIXES_OPTIONNELS.
  if ((PREFIXES_OPTIONNELS || []).some((p) => img.startsWith(p))) {
    optionnelles.push(`${img}  (optionnelle — ${[...new Set(ou)].join(", ")})`);
    continue;
  }
  erreurs.push(`Image RÉFÉRENCÉE mais ABSENTE du disque : ${img}\n    → ${[...new Set(ou)].join(", ")}`);
}

// --- 2. Le registre pointe sur des fichiers qui existent ----------------------
for (const [cle, p] of Object.entries(PHOTOS)) {
  if (!existsSync(join(PUBLIC, p.src)))
    erreurs.push(`PHOTOS["${cle}"] pointe sur un fichier absent : ${p.src}`);
}

// --- 2b. Les recadrages et les formats d'une photo existent ------------------
// Une photo peut porter `paysage` (16:9) et `portrait` (4:5). Chacun doit
// exister, vivre sous le même préfixe que l'entière, et — dans le dossier de
// la saison 2026 — avoir son WebP et son AVIF à côté du JPEG.
for (const [cle, p] of Object.entries(PHOTOS)) {
  for (const format of ["paysage", "portrait"]) {
    const v = p[format];
    if (!v) continue;
    if (!existsSync(join(PUBLIC, v))) erreurs.push(`PHOTOS["${cle}"].${format} pointe sur un fichier absent : ${v}`);
    if (p.src.startsWith(REEL_PREFIX) !== v.startsWith(REEL_PREFIX))
      erreurs.push(`PHOTOS["${cle}"].${format} n'est pas rangé avec son entière (${v}).`);
  }
  for (const f of [p.src, p.paysage, p.portrait].filter((x) => x && x.includes("/reel/2026/"))) {
    for (const ext of ["webp", "avif"]) {
      const frere = f.replace(/\.jpg$/, `.${ext}`);
      if (!existsSync(join(PUBLIC, frere))) erreurs.push(`${f} n'a pas son ${ext.toUpperCase()} (${frere}) — \`npm run images:2026\`.`);
    }
  }
  // L'alt dit ce qu'on a installé (2026-11-23) : plus de « maison illuminée
  // pour les Fêtes », qui vaut pour toutes les photos du site.
  if (!p.simulation && (!p.alt || p.alt.length < 40 || /illuminée?s? pour les Fêtes/.test(p.alt)))
    erreurs.push(`PHOTOS["${cle}"] : l'alt doit décrire l'installation (ligne de toit, colonnes, arbres…) — « ${p.alt} ».`);
}

// --- 3. Seule une photo réelle peut nommer une ville -------------------------
for (const [cle, p] of Object.entries(PHOTOS)) {
  const reelle = sousReel(p.src);
  if (reelle) continue;
  if (p.ville)
    erreurs.push(`PHOTOS["${cle}"] n'est pas sous ${REEL_PREFIX} et porte pourtant ville="${p.ville}".`);
  const trouvees = nommeUneVille(p.alt);
  if (trouvees.length)
    erreurs.push(
      `PHOTOS["${cle}"] n'est pas une vraie photo (${p.src}) mais son alt nomme ${trouvees.join(", ")}.\n` +
      `    Une image générée ne peut pas être présentée comme un chantier réel.\n` +
      `    → alt actuel : "${p.alt}"`);
}

// --- 4. Une photo par ville, jamais partagée ---------------------------------
const prises = new Map();
for (const [slug, cle] of Object.entries(CITY_PHOTO)) {
  if (!cle) continue;
  if (!PHOTOS[cle]) { erreurs.push(`CITY_PHOTO["${slug}"] → clé inconnue "${cle}".`); continue; }
  if (prises.has(cle))
    erreurs.push(`La photo "${cle}" sert à la fois à "${prises.get(cle)}" et à "${slug}".\n` +
                 `    Une maison ne peut pas illustrer deux villes.`);
  else prises.set(cle, slug);
}

// --- 5. Une page de ville ne montre jamais la photo d'une AUTRE ville -------
// C'est le contrôle qui manquait : les cartes de service choisissaient leur
// image par type de service et court-circuitaient le mappage par ville.
// /secteur/laval affichait la maison de Terrebonne, légendée « à Terrebonne ».
for (const slug of Object.keys(CITY_PHOTO)) {
  const sienne = cityPhoto(slug);
  const verifier = (p, ou) => {
    if (!p || !p.ville) return;                 // générique : autorisé partout
    if (sienne && p.src === sienne.src) return; // sa propre photo : autorisé
    if (p.zone === slug) return;                // une ville DE la zone (Mercier → Rive-Sud)
    erreurs.push(
      `${ou} pour « ${slug} » utilise une photo SITUÉE à ${p.ville}.\n` +
      `    ${p.src}\n` +
      `    alt : "${p.alt}"\n` +
      `    Une page de ville montre sa photo ou une générique — jamais celle d'une autre ville.`);
  };
  verifier(cityHeroPhoto(slug), "L'en-tête");
  for (const sv of SERVICES) verifier(servicePhoto(sv, slug), `La carte « ${sv} »`);
  // Les cartes de service de la page de ville, et le hero de ses pages
  // ville × service (components/photos.js → carteServiceVille).
  for (const cle of ["residentiel", "commercial", "permanent"]) {
    const p = carteServiceVille(cle, slug);
    if (!p) erreurs.push(`La carte « ${cle} » de « ${slug} » n'a aucune photo.`);
    verifier(p, `La carte de service « ${cle} »`);
  }
  for (const sv of SERVICES) verifier(heroVilleService(sv, slug), `Le hero ville × « ${sv} »`);
}

// --- 5b. Résidentiel : une photo DIFFÉRENTE par ville ------------------------
// Les six pages de ville (et leurs six pages ville × résidentiel) montraient
// la même maison de pierre. Chaque ville a maintenant la sienne.
{
  const vues = new Map();
  for (const slug of Object.keys(CITY_PHOTO)) {
    const cle = RESIDENTIEL_PAR_VILLE[slug];
    if (!cle || !PHOTOS[cle]) { erreurs.push(`RESIDENTIEL_PAR_VILLE["${slug}"] manque ou pointe sur une clé inconnue (${cle}).`); continue; }
    if (vues.has(cle)) erreurs.push(`« ${cle} » est la carte résidentielle de ${vues.get(cle)} ET de ${slug} — une photo par ville.`);
    else vues.set(cle, slug);
    const sienne = cityPhoto(slug);
    if (sienne && sienne.src === PHOTOS[cle].src) erreurs.push(`« ${slug} » : la carte résidentielle répète la photo de « À propos ».`);
  }
}

// --- 6. Une photo générique ne revendique aucun lieu ------------------------
for (const cle of CLES_GENERIQUES) {
  const p = PHOTOS[cle];
  if (p.ville)
    erreurs.push(`PHOTOS["${cle}"] est déclarée générique mais porte ville="${p.ville}".`);
  const t = nommeUneVille(p.alt);
  if (t.length)
    erreurs.push(
      `PHOTOS["${cle}"] est générique — elle peut apparaître sur n'importe quelle\n` +
      `    page de ville — mais son alt nomme ${t.join(", ")}.\n    → "${p.alt}"`);
}

// --- 7. 🚨 Jamais DEUX FOIS la même photo de chantier sur l'accueil ---------
//
// Léry a tenu le hero pleine page ET le côté « après » du comparateur,
// deux sections plus bas. Personne ne l'a vu pendant une PR entière :
// chaque bloc était juste pris isolément, et c'est l'accueil COMPLET qui
// ne l'était pas. Une maison deux fois sur un écran laisse croire qu'on
// n'en a qu'une — sur un site dont tout l'argument est « voilà ce qu'on
// a fait », c'est cher payé.
//
// ⚠️ ON RÉSOUT LES TROIS SOURCES, ON NE DEVINE PAS.
//
// Les photos de l'accueil n'apparaissent pas dans app/page.jsx : le hero
// a la sienne dans son composant, la vitrine vient de données, et le
// comparateur passe par une paire. Chercher « PHOTOS[ » dans page.jsx ne
// trouverait donc rien et la garde se déclarerait verte sur zéro
// résultat — le pire mode de panne. Chaque source est donc résolue
// explicitement, ET son extraction doit aboutir : si quelqu'un
// restructure l'un des trois fichiers, c'est une ERREUR, pas un silence.
{
  const lireSrc = (f) => readFileSync(join(RACINE, f), "utf8");
  const { paireAvantApres } = await import(join(RACINE, "components/photos.js"));

  // ⚠️ On NE PEUT PAS importer components/data.js ici : il importe
  // `@/lib/site-url.js`, et l'alias « @ » n'existe que sous le résolveur
  // de Next. `check-photos` tourne en Node nu, avant `next build` — c'est
  // tout l'intérêt, il casse le build AVANT qu'il commence. On lit donc
  // la vitrine dans le SOURCE, et l'extraction doit aboutir (voir plus
  // bas) plutôt que de rendre une liste vide.
  const data = lireSrc("components/data.js");
  const vitrineSrcs = (() => {
    const mIdx = data.match(/HOME_VITRINE_INDICES = \[([^\]]*)\]/);
    if (!mIdx) return null;
    const indices = mIdx[1].split(",").map((x) => Number(x.trim())).filter((n) => Number.isInteger(n));
    // La galerie de noelPage : celle dont les entrées portent une légende.
    const iNoel = data.indexOf("export const noelPage");
    if (iNoel < 0) return null;
    const iGal = data.indexOf("gallery: [", iNoel);
    if (iGal < 0) return null;
    const bloc = data.slice(iGal, data.indexOf("\n  ],", iGal));
    const cles = [...bloc.matchAll(/\{ image: PHOTOS\["([^"]+)"\]/g)].map((m) => m[1]);
    if (!cles.length || !indices.length) return null;
    return indices.map((i) => ({ cle: cles[i], photo: PHOTOS[cles[i]] }));
  })();

  /** `PHOTOS["cle"]` dans un fichier — la clé, ou null. */
  const clePhotoDe = (src, apres) => {
    const i = src.indexOf(apres);
    const m = (i >= 0 ? src.slice(i) : src).match(/PHOTOS\["([^"]+)"\]/);
    return m ? m[1] : null;
  };

  const usages = []; // { src, ou }

  // a. Le hero.
  const hero = lireSrc("components/Hero.jsx");
  const cleHero = hero.includes("const photo =") ? clePhotoDe(hero, "const photo =") : null;
  // Depuis 2026-11-12, le hero n'a plus de photo : ses deux affiches sont
  // des images tirées des montages vidéo (lib/hero-media.js, /videos/…),
  // pas des photos de chantier — elles ne comptent pas dans les doublons.
  const media = lireSrc("lib/hero-media.js");
  const heroAffiches = !cleHero
    && /HERO_MONTAGES\.portrait\.affiche/.test(hero) && /HERO_MONTAGES\.paysage\.affiche/.test(hero);
  if (heroAffiches) {
    for (const f of ["portrait", "paysage"]) {
      const m = media.match(new RegExp(`accueil:[\\s\\S]*?${f}: \\{[^}]*affiche: "([^"]+)"`));
      if (!m || !existsSync(join(PUBLIC, m[1]))) {
        erreurs.push(`lib/hero-media.js : l'affiche ${f} du hero d'accueil est introuvable (${m ? m[1] : "non lue"}).`);
      }
    }
  } else if (!cleHero || !PHOTOS[cleHero]) {
    erreurs.push(
      `Impossible de lire la photo du hero dans components/Hero.jsx.\n` +
      `    La garde « deux fois la même photo sur l'accueil » ne peut pas faire son travail.\n` +
      `    Si le hero a changé de forme, mettre à jour scripts/check-photos.mjs §7.`);
  } else {
    usages.push({ src: PHOTOS[cleHero].src, ou: "le hero" });
  }

  // b. La vitrine (4 photos, lues dans components/data.js).
  if (!vitrineSrcs || vitrineSrcs.some((v) => !v.photo)) {
    erreurs.push(
      `Impossible de lire la vitrine de l'accueil dans components/data.js ` +
      `(HOME_VITRINE_INDICES + noelPage.gallery).\n` +
      `    §7 ne peut pas vérifier les doublons — mettre à jour scripts/check-photos.mjs.`);
  } else {
    vitrineSrcs.forEach((v) => usages.push({ src: v.photo.src, ou: `la vitrine (${v.cle})` }));
  }

  // c. Le comparateur — les DEUX moitiés.
  const page = lireSrc("app/page.jsx");
  const mPaire = page.match(/paireAvantApres\("([^"]+)"\)/);
  if (!mPaire) {
    erreurs.push(`Aucun paireAvantApres() trouvé dans app/page.jsx — §7 ne peut pas vérifier le comparateur.`);
  } else {
    const paire = paireAvantApres(mPaire[1]);
    if (!paire) {
      erreurs.push(`app/page.jsx demande la paire « ${mPaire[1] } », qui n'existe pas.`);
    } else {
      usages.push({ src: paire.apres.src, ou: "le comparateur (après)" });
      usages.push({ src: paire.avant.src, ou: "le comparateur (avant)" });
    }
  }

  // Seules les VRAIES photos comptent : une simulation est par
  // construction la jumelle de son « après », et les deux doivent bien
  // se retrouver côte à côte dans le comparateur.
  const compte = new Map();
  for (const u of usages) {
    if (!u.src || !sousReel(u.src)) continue;
    if (!compte.has(u.src)) compte.set(u.src, []);
    compte.get(u.src).push(u.ou);
  }
  for (const [src, endroits] of compte) {
    if (endroits.length > 1) {
      erreurs.push(
        `🚨 ${src} apparaît ${endroits.length} fois sur l'accueil : ${endroits.join(" et ")}.\n` +
        `    Une même maison à deux endroits de la page laisse croire qu'on n'en a qu'une.\n` +
        `    Choisir une autre photo pour l'un des deux (components/photos.js les liste).`);
    }
  }

  // La garde doit avoir vu quelque chose : zéro usage = extraction
  // cassée, pas accueil vide.
  if (usages.length < 5) {
    erreurs.push(
      `§7 n'a résolu que ${usages.length} image(s) d'accueil — il en faut au moins 5 ` +
      `(1 hero + 4 vitrine + 2 comparateur). L'extraction est cassée.`);
  }
}

// --- 8b. Le cadre « ampoule » reprend le logo MOT POUR MOT ------------------
// components/CadreAmpoule.jsx dessine l'ampoule du logo avec les tracés de
// lib/logo-ampoule.js. Ils doivent se retrouver tels quels dans le fichier du
// logo : si le logo change, le cadre suit — on ne redessine pas le logo.
{
  const { LOGO_SOURCE, CULOT, VERRE, LOGO_CREME } = await import(join(RACINE, "lib/logo-ampoule.js"));
  const logo = readFileSync(join(RACINE, LOGO_SOURCE), "utf8");
  for (const t of [...CULOT, VERRE]) {
    if (!logo.includes(`d="${t.d}"`))
      erreurs.push(`🚨 Le cadre « ampoule » utilise un tracé absent du logo (${LOGO_SOURCE}) :\n    ${t.d}`);
    else if (!new RegExp(`d="${t.d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*stroke-width="${t.epaisseur}"`).test(logo))
      erreurs.push(`🚨 Le cadre « ampoule » n'a pas l'épaisseur du logo pour ${t.d.slice(0, 20)}… (attendu ${t.epaisseur}).`);
  }
  if (!logo.includes(`stroke="${LOGO_CREME}"`)) erreurs.push(`🚨 La crème du cadre (${LOGO_CREME}) n'est plus celle du logo.`);
}

// --- 9. /realisations : une photo n'appartient qu'à UN chantier -------------
// La galerie montrait la même propriété plusieurs fois et avait l'air de
// compter MOINS de chantiers. Une carte = un chantier ; une photo dans deux
// cartes, c'est le même chantier compté deux fois.
{
  const vue = new Map();
  for (const c of CHANTIERS) {
    if (!c.photos.length) erreurs.push(`Chantier « ${c.id} » sans photo.`);
    for (const ph of c.photos) {
      if (!PHOTOS[ph.cle]) { erreurs.push(`Chantier « ${c.id} » → photo inconnue "${ph.cle}".`); continue; }
      if (!sousReel(ph.src)) erreurs.push(`Chantier « ${c.id} » : ${ph.cle} n'est pas une vraie photo (${ph.src}).`);
      if (vue.has(ph.cle))
        erreurs.push(`La photo "${ph.cle}" est dans DEUX chantiers : « ${vue.get(ph.cle)} » et « ${c.id} ».\n` +
                     `    Une photo = un chantier. Si c'est la même propriété, fusionnez les cartes.`);
      else vue.set(ph.cle, c.id);
    }
    // L'étiquette d'un chantier ne nomme une ville que si une de SES photos
    // y est située.
    const villesDesPhotos = c.photos.map((ph) => ph.ville).filter(Boolean);
    for (const v of nommeUneVille(c.etiquette)) {
      if (!villesDesPhotos.some((vp) => vp.includes(v) || v.includes(vp)))
        erreurs.push(`Le chantier « ${c.id} » s'étiquette « ${c.etiquette} » mais aucune de ses photos n'est située à ${v}.`);
    }
    if (c.ambiances) {
      if (c.photos.some((ph) => !ph.couleur)) erreurs.push(`Chantier « ${c.id} » : chaque ambiance doit porter le nom de sa couleur.`);
      if (c.photos.length < 2) erreurs.push(`Chantier « ${c.id} » : une carte d'ambiances demande au moins deux photos.`);
    }
  }
}

// --- 10. 🚨 Chaque zone de /secteur a une image, et elle dit vrai ------------
// Laval et la Rive-Sud n'avaient AUCUNE image sur leur carte. Désormais :
//   · chaque zone a un visuel — sa photo, sinon CITY_VISUEL ;
//   · un visuel d'une AUTRE ville doit être une ville DE la zone (`zone`), et
//     son alt le dit (« Mercier, Rive-Sud ») ;
//   · un visuel générique ne nomme AUCUN lieu (« Laval » sous des conifères
//     d'ailleurs serait faux) — c'est aussi le §6 ;
//   · une même photo n'illustre pas deux zones.
{
  const data = readFileSync(join(RACINE, "components/data.js"), "utf8");
  const zones = [...data.matchAll(/slug: "([a-z-]+)",\s*\n\s*name: "([^"]+)",\s*\n\s*regionLabel:/g)]
    .map((m) => ({ slug: m[1], nom: m[2] }));
  if (zones.length < 6) erreurs.push(`check-photos ne trouve que ${zones.length} zone(s) dans data.js — le motif a changé ?`);
  const illustre = new Map();
  for (const { slug, nom } of zones) {
    if (!(slug in CITY_PHOTO)) erreurs.push(`La zone « ${slug} » n'est pas déclarée dans CITY_PHOTO.`);
    const v = cityVisuel(slug);
    if (!v) {
      erreurs.push(`🚨 La carte /secteur de « ${nom} » n'a AUCUNE image.\n` +
                   `    → une photo dans CITY_PHOTO, ou un visuel dans CITY_VISUEL (components/photos.js).`);
      continue;
    }
    if (illustre.has(v.src)) erreurs.push(`« ${v.src} » illustre à la fois ${illustre.get(v.src)} et ${nom}.`);
    else illustre.set(v.src, nom);
    if (!v.ville) {
      const t = nommeUneVille(v.alt);
      if (t.length) erreurs.push(`Le visuel de ${nom} est générique mais son alt nomme ${t.join(", ")} : « ${v.alt} ».`);
    } else if (v.ville !== nom) {
      if (v.zone !== slug)
        erreurs.push(`Le visuel de ${nom} est situé à ${v.ville}, qui n'est pas déclarée dans la zone (zone: "${slug}").`);
      if (!v.alt.includes(v.ville) || !v.alt.includes(nom))
        erreurs.push(`Le visuel de ${nom} vient de ${v.ville} : son alt doit nommer les deux — « ${v.alt} ».`);
      const autres = nommeUneVille(v.alt).filter((x) => !v.ville.includes(x) && !nom.includes(x));
      if (autres.length) erreurs.push(`Le visuel de ${nom} nomme aussi ${autres.join(", ")} : « ${v.alt} ».`);
    }
  }
  for (const [slug, cle] of Object.entries(CITY_VISUEL || {})) {
    if (!PHOTOS[cle]) erreurs.push(`CITY_VISUEL["${slug}"] → clé inconnue "${cle}".`);
    if (CITY_PHOTO[slug]) erreurs.push(`CITY_VISUEL["${slug}"] est inutile : la zone a déjà sa photo.`);
  }
}

// --- 8. Chaque photo a son aperçu flou ---------------------------------------
// Sans lui, next/image n'a rien à montrer tant que le fichier n'est pas
// arrivé : les vignettes de /realisations défilaient en rectangles marine
// vides. Ajouter une photo = `npm run images:flous`.
{
  const { FLOU } = await import(join(RACINE, "components/photos-flou.js"));
  for (const [cle, p] of Object.entries(PHOTOS)) {
    if (!existsSync(join(PUBLIC, p.src))) continue;   // déjà signalé au §4
    if (!FLOU[p.src]) {
      erreurs.push(`PHOTOS["${cle}"] (${p.src}) n'a pas d'aperçu flou — lancez \`npm run images:flous\`.`);
    }
  }
}

// --- 11. 🚨 Ce qu'une photo doit respecter pour aller sur le site -----------
// Yahir, 2026-12-07, après le retrait du bloc « Une propriété, deux services »
// (p02 : notre camion et notre échelle à l'avant-plan ; p01 : 990 px de large).
//
//   a. LARGEUR RÉELLE ≥ 1 200 px. Lue DANS LE FICHIER (l'entière), jamais dans
//      le registre : un `largeur:` déclaré ne prouve rien, et une photo
//      agrandie pour passer la règle n'est pas plus nette (« jamais agrandie »).
//   b. RIEN DU CHANTIER À L'AVANT-PLAN : véhicule de travail, échelle, outil,
//      bâche, bac à ordures. Seule exception : les photos de GRUE ou de NACELLE
//      qui montrent la pose elle-même (Aréna Ahuntsic) — `pose: true`.
//
// Un script ne regarde pas une photo. Pour (b), la garde lit ce que NOUS en
// disons : un alt ou une légende honnête nomme ce qu'on voit (« notre camion et
// notre échelle à l'avant-plan », disait l'alt de p02), et c'est là qu'elle
// l'attrape. Le vrai contrôle reste de REGARDER la photo en entier avant de
// l'ajouter (CLAUDE.md, « Ce qu'une photo doit respecter »).
//
// EN ATTENTE. Le 2026-12-07, toutes les photos du site ont été passées à la
// règle : celles qui échouent sont listées ici, SANS être retirées — Yahir
// décide. Ces deux listes ne font que RÉTRÉCIR : y ajouter une photo pour faire
// passer le build, c'est contourner la règle. Une photo retirée ou remplacée
// sort de la liste (la garde l'exige).
{
  const LARGEUR_MIN = 1200;
  // 74 photos, TOUTES verticales (900 × 1600 du drone, 1 080 × 1 920, et k01,
  // c04, l'installateur du Vieux-Montréal). Aucune photo horizontale du site
  // n'est sous 1 200 px.
  const LARGEUR_EN_ATTENTE = new Set([
    "ste-anne-01", "st-donat-01", "st-donat-02", "mercier-01", "montreal-01",
    "installateur-vieux-montreal", "lorraine-26-01", "lorraine-26-02", "lorraine-26-03",
    "lorraine-26-04", "lorraine-26-05", "lorraine-26-06", "lorraine-26-07", "saint-valentin-26-01",
    "saint-valentin-26-02", "saint-valentin-26-03", "saint-valentin-26-04", "saint-valentin-26-05",
    "saint-valentin-26-06", "saint-valentin-26-07", "saint-valentin-26-08", "beaconsfield-26-04",
    "beaconsfield-26-06", "blainville-26-02", "blainville-26-03", "blainville-26-04",
    "blainville-26-05", "blainville-26-06", "lery-26-04", "lery-26-05", "sainte-anne-26-01",
    "sainte-anne-26-02", "sainte-anne-26-03", "sainte-anne-26-04", "sainte-anne-26-05",
    "sainte-anne-26-06", "terrebonne-pierre-26-01", "terrebonne-pierre-26-02",
    "terrebonne-pierre-26-03", "terrebonne-pierre-26-04", "terrebonne-pierre-26-05",
    "terrebonne-sapin-26-01", "terrebonne-sapin-26-02", "terrebonne-sapin-26-03",
    "terrebonne-sapin-26-04", "terrebonne-sapin-26-05", "terrebonne-sapin-26-06", "vm-kyo-02",
    "vm-kyo-04", "vm-modavie-02", "vm-modavie-03", "vm-modavie-04", "vm-modavie-05", "vm-modavie-06",
    "vm-hotel-place-d-armes-01", "vm-hotel-place-d-armes-02", "vm-hotel-place-d-armes-03",
    "s26-modavie", "s26-condos-sapin", "g26-commercial-01", "g26-commercial-02", "g26-commercial-03",
    "g26-commercial-04", "g26-commercial-05", "g26-residentiel-01", "g26-residentiel-02",
    "g26-residentiel-03", "g26-residentiel-04", "g26-residentiel-05", "g26-residentiel-06",
    "g26-residentiel-07", "arbre-enrubanne", "arbres-01", "arbres-02",
  ]);
  // Ce qu'on voit à l'avant-plan, photo par photo (regardées une à une).
  const AVANT_PLAN_EN_ATTENTE = {
    "commercial-02": "notre camionnette et la remorque, une échelle contre la façade, un installateur qui charge",
    "commercial-01": "notre camionnette, phares allumés",
    "ste-anne-01": "la remorque ouverte, rampe baissée, et deux camionnettes",
    "permanent-01": "notre camionnette",
    "permanent-hero": "notre camionnette",
    "permanent-02": "notre camionnette, et une personne au bord du cadre",
    "permanent-03": "une échelle contre la façade et un escabeau",
    "ste-julienne-01": "une échelle contre la maison, une pelle sur les marches",
    "avant-ste-julienne": "la même échelle et la même pelle (moitié « avant » du comparateur)",
    "blainville-26-01": "un bac roulant, en bas à droite",
    "terrebonne-sapin-26-04": "deux bacs roulants, en bas",
    "terrebonne-sapin-26-03": "un bac et des sacs de feuilles au bord de la rue",
    "terrebonne-sapin-26-02": "les sacs de feuilles dans le coin, les bacs près du garage",
    "g26-residentiel-06": "les sacs de feuilles dans le coin, les bacs près du garage",
    "g26-residentiel-07": "une camionnette lettrée au milieu de l'entrée",
  };
  const MOTS = /(?<!\p{L})(camions?|camionnettes?|remorques?|échelles?|escabeaux?|nacelles?|grues?|bâches?|poubelles?|bacs? (?:à ordures|à déchets|de recyclage|roulants?)|outils?|pelles?)(?!\p{L})/iu;

  /** Largeur réelle d'un fichier image, sans dépendance (JPEG, PNG, WebP). */
  const largeurReelle = (fichier) => {
    const b = readFileSync(fichier);
    if (b[0] === 0xff && b[1] === 0xd8) {
      for (let i = 2; i + 9 < b.length;) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m === 0xff) { i++; continue; }
        if (m === 0x01 || (m >= 0xd0 && m <= 0xd9)) { i += 2; continue; }
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return b.readUInt16BE(i + 7);
        i += 2 + b.readUInt16BE(i + 2);
      }
      return null;
    }
    if (b.subarray(1, 4).toString() === "PNG") return b.readUInt32BE(16);
    if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") {
      const t = b.subarray(12, 16).toString();
      if (t === "VP8X") return 1 + b.readUIntLE(24, 3);
      if (t === "VP8 ") return b.readUInt16LE(26) & 0x3fff;
      if (t === "VP8L") return 1 + (b[21] | ((b[22] & 0x3f) << 8));
    }
    return null;
  };

  let mesurees = 0;
  for (const [cle, p] of Object.entries(PHOTOS)) {
    const f = join(PUBLIC, p.src);
    if (!existsSync(f)) continue;                     // déjà signalé au §2
    const l = largeurReelle(f);
    if (!l) { erreurs.push(`PHOTOS["${cle}"] : largeur illisible (${p.src}) — §11 ne peut pas la vérifier.`); continue; }
    mesurees++;
    if (p.largeur && p.largeur !== l)
      erreurs.push(`PHOTOS["${cle}"] déclare largeur ${p.largeur} mais le fichier fait ${l} px (${p.src}).`);
    if (l < LARGEUR_MIN && !LARGEUR_EN_ATTENTE.has(cle))
      erreurs.push(
        `🚨 PHOTOS["${cle}"] ne fait que ${l} px de large (${p.src}).\n` +
        `    Aucune photo de moins de ${LARGEUR_MIN} px de large sur le site (Yahir, 2026-12-07).\n` +
        `    Ne pas l'agrandir, ne pas l'ajouter à LARGEUR_EN_ATTENTE : demander l'original, ou s'en passer.`);
    if (l >= LARGEUR_MIN && LARGEUR_EN_ATTENTE.has(cle))
      erreurs.push(`PHOTOS["${cle}"] fait maintenant ${l} px : la retirer de LARGEUR_EN_ATTENTE (check-photos §11).`);

    const dit = [p.alt, p.legende].filter(Boolean).join(" — ");
    const vu = dit.match(MOTS);
    if (p.pose && !/nacelle|grue/i.test(p.alt || ""))
      erreurs.push(`PHOTOS["${cle}"] porte \`pose: true\` sans nacelle ni grue dans son alt : l'exception ne vaut que pour la pose elle-même.`);
    if (vu && !p.pose && !(cle in AVANT_PLAN_EN_ATTENTE))
      erreurs.push(
        `🚨 PHOTOS["${cle}"] montre « ${vu[0]} » (${p.src}).\n` +
        `    → « ${dit} »\n` +
        `    Ni véhicule de travail, ni échelle, ni outil, ni bâche, ni bac à ordures à l'avant-plan\n` +
        `    (Yahir, 2026-12-07). Seule exception : grue ou nacelle qui montre la pose (\`pose: true\`).`);
  }
  for (const cle of LARGEUR_EN_ATTENTE)
    if (!PHOTOS[cle]) erreurs.push(`LARGEUR_EN_ATTENTE nomme "${cle}", qui n'est plus au registre : retirer la ligne (check-photos §11).`);
  for (const cle of Object.keys(AVANT_PLAN_EN_ATTENTE))
    if (!PHOTOS[cle]) erreurs.push(`AVANT_PLAN_EN_ATTENTE nomme "${cle}", qui n'est plus au registre : retirer la ligne (check-photos §11).`);
  // La garde doit avoir mesuré quelque chose : zéro = lecture cassée.
  if (mesurees < 100) erreurs.push(`§11 n'a mesuré que ${mesurees} photo(s) — la lecture des largeurs est cassée.`);
  globalThis.__regle_photos = { largeur: LARGEUR_EN_ATTENTE.size, avantPlan: Object.keys(AVANT_PLAN_EN_ATTENTE).length, min: LARGEUR_MIN };
}

// --- Verdict -----------------------------------------------------------------
if (erreurs.length) {
  console.error(`\n✖ check-photos : ${erreurs.length} problème(s)\n`);
  erreurs.forEach((e, i) => console.error(`  ${i + 1}. ${e}\n`));
  process.exit(1);
}
const avecPhoto = Object.values(CITY_PHOTO).filter(Boolean).length;
const sansPhoto = Object.values(CITY_PHOTO).length - avecPhoto;
console.log(
  // ⚠️ Les SIMULATIONS ne sont pas des photos réelles, et ce compteur
  // disait le contraire dès qu'on en a ajouté deux. C'est le genre de
  // ligne qu'on relit en diagonale et qui finit par servir de preuve.
  `✓ check-photos : ${Object.keys(PHOTOS).filter((k) => sousReel(PHOTOS[k].src)).length} photos réelles, ` +
  `${Object.keys(PHOTOS).filter((k) => PHOTOS[k].simulation).length} simulation(s) avant/après, ` +
  `${refs.size} image(s) littérale(s) vérifiée(s), ${avecPhoto} ville(s) illustrée(s), ` +
  `${sansPhoto} sans photo (générique), ${CLES_GENERIQUES.length} générique(s), ` +
  `${PHOTOS_MANQUANTES.length} photo(s) attendue(s).`);
// Les optionnelles ne bloquent pas, mais elles ne se cachent pas non plus :
// tant qu'elles manquent, la section correspondante ne s'affiche pas.
{
  const r = globalThis.__regle_photos;
  console.log(`  ↳ règle des photos (largeur ≥ ${r.min} px, rien du chantier à l'avant-plan) : ` +
    `${r.largeur} photo(s) trop étroite(s) et ${r.avantPlan} avec un véhicule, une échelle ou un bac ` +
    `EN ATTENTE de la décision de Yahir (§11).`);
}
if (optionnelles.length) {
  console.log(`  ↳ ${optionnelles.length} image(s) optionnelle(s) encore absente(s) — section masquée tant qu'elles manquent :`);
  optionnelles.forEach((o) => console.log(`     · ${o}`));
}
