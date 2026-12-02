// La page respire : rythme vertical mobile, cartes moins serrées, une idée
// par section, et un champ qui arrive AVEC son étiquette.
//
//   node scripts/check-respiration.mjs
//
// Mesuré à 390 px avant : nos sections tenaient sur 56 px de marge haut/bas,
// celles de palenciaservicesexterieur.com sur 80. Le ×1,5 tombe à 84.

import fs from 'fs';
import path from 'path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
let pass = 0, fail = 0;
const t = (nom, ok, d = '') => { console.log(`  ${ok ? '✅' : '❌'} ${nom}${d ? ` — ${d}` : ''}`); ok ? pass++ : fail++; };
const lire = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

const css = lire('app/globals.css');
const page = lire('app/page.jsx');
const hero = lire('components/Hero.jsx');
// Mes propres commentaires citent les valeurs d'avant : les lire ferait passer
// des assertions sur du texte explicatif. (Déjà arrivé trois fois.)
const cssNu = css.replace(/\/\*[\s\S]*?\*\//g, '');

console.log('\n--- 1. 🚨 Le rythme vertical : un seul jeton (finition mobile, 2026-12-02) ---');
{
  // Avant : 84 px au téléphone (×1,5 de 56). L'accueil faisait 12 écrans.
  // Maintenant : --section-y, 48 px au téléphone, 84 au bureau.
  t('🚨 --section-y : 48 px au téléphone', /--section-y: 48px;/.test(cssNu));
  t('🚨 --section-y : 84 px au bureau', /@media \(min-width: 768px\) \{\s*:root \{[^}]*--section-y: 84px;/.test(cssNu));
  t('🚨 toutes les sections le prennent au téléphone', /@media \(max-width: 767\.98px\) \{\s*section \{ padding-top: var\(--section-y\); padding-bottom: var\(--section-y\); \}/.test(cssNu));
  t('🚨 plus aucun 84 / 128 / 108 px de section au téléphone',
    !/@media \(max-width: 767\.98px\) \{[^@]*(padding-top|padding-bottom): (84|128|108)px/.test(cssNu));
}

console.log('\n--- 2. 🚨 Les cartes : 24 px de marge (--s-5) ---');
{
  const mq = cssNu.slice(cssNu.indexOf('section { padding-top: var(--section-y); padding-bottom: var(--section-y); }'));
  t('🚨 .trust-card, .hero-card, .carte-corps : --s-5', /\.trust-card\s+\{ padding: var\(--s-5\); \}/.test(mq) && /\.carte-corps \{ padding: var\(--s-5\); \}/.test(mq));
  t('🚨 .hero-card garde une marge de base (le inline est parti)',
    /\.hero-card \{ max-width: 440px; padding: 24px; \}/.test(cssNu));
  t('…et le style inline ne la court-circuite plus', !/borderRadius: 16, padding: 24,/.test(hero));
}

console.log('\n--- 3. 🚨 Une idée par section ---');
{
  // Trois cartes de service portaient le MÊME bouton vers le MÊME endroit.
  t('🚨 plus de bouton par carte de service',
    !/variant="outlineLight" style=\{\{ padding: "13px 24px", fontSize: 13, alignSelf: "flex-start" \}\}/.test(page));
  // ⚠️ LA GRILLE DE CARTES DE SERVICE N'EST PLUS SUR L'ACCUEIL.
  // Elle demandait au visiteur de choisir un rayon avant d'avoir vu une
  // maison illuminée. Les trois pages existent toujours (nav + pied de
  // page), et /services garde ses cartes. Ce qui est vérifié ici, c'est
  // qu'elle n'est pas revenue — et que « Réserver ma date » ne dépasse pas
  // trois occurrences sur la page.
  t('🚨 plus de grille de cartes de service sur l\'accueil',
    !/serviceCards\.map/.test(page));
  const portes = (page.match(/Réserver ma date/g) || []).length;
  t('🚨 « Réserver ma date » au plus 3 fois dans la page', portes <= 3, `${portes}`);
  t('les paddings inline sont devenus des classes',
    !/paddingTop: 72, paddingBottom: 72/.test(page) &&
    !/paddingTop: 56, paddingBottom: 56/.test(page) &&
    !/paddingTop: 40, paddingBottom: 40/.test(page));
  // ⚠️ Les classes `section-y-*` ne sont plus POSÉES sur l'accueil : chaque
  // section utilise le rythme de base de `section { padding: clamp(...) }`,
  // qui vaut maintenant 72→128 px. Les classes restent définies et servent
  // aux pages internes (/soumission, /simulateur, /calculatrice) ; les
  // vérifier ici reviendrait à exiger un réglage fin là où le réglage par
  // défaut est devenu le bon.
  t('🚨 le rythme de base porte la page',
    /section \{ padding: clamp\(72px, 9vw, 128px\) 24px; \}/.test(cssNu));
  t('🚨 aucune carte bordée sur l\'accueil — sauf le formulaire',
    !/className="glow-card"/.test(page) && !/className="carte-corps"/.test(page));
}

console.log('\n--- 4. 🚨 Un champ arrive avec son étiquette ---');
{
  t('🚨 les champs de formulaire ont leur propre marge d\'ancrage',
    /form :is\(input, select, textarea, button\)\[id\]/.test(cssNu));
  t('🚨 elle dégage 72 px de plus que l\'entête',
    /scroll-margin-top: calc\(var\(--bandeau-h, 0px\) \+ var\(--entete-h\) \+ 72px\)/.test(cssNu));
  // ⚠️ body.avec-bandeau [id] pèse (0,2,1). Un sélecteur qui ne compte que des
  // éléments perd, silencieusement : la règle existe et ne s'applique jamais.
  t('🚨 le [id] final lui donne le poids de battre la règle d\'ancre',
    /body\.avec-bandeau form :is\(input, select, textarea, button\)\[id\] \{/.test(cssNu));
  t('🚨 les Select sur mesure sont couverts (ce sont des <button>)',
    /:is\(input, select, textarea, button\)/.test(cssNu));
  t('la règle d\'ancre générale est intacte',
    /body\.avec-bandeau \[id\] \{ scroll-margin-top: calc\(var\(--bandeau-h\) \+ var\(--entete-h\) \+ 12px\); \}/.test(cssNu));
}

console.log('\n--- 5. Ce à quoi on ne touche pas ---');
{
  t('🚨 le pixel est intact', /eventID/.test(lire('lib/meta-lead-event.js')));
  t('🚨 l\'envoi vers /api/lead est intact', /fetch\("\/api\/lead"/.test(lire('components/data.js')));
  t('🚨 le bandeau de rareté est intact', /<BandeauRarete/.test(lire('app/layout.jsx')));
  t('🚨 la barre du bas reste conditionnelle (bloc 2)',
    /mobile-bottom-bar\$\{visible \? " est-visible" : ""\}/.test(lire('app/ClientLayout.jsx')));
  // Deux, depuis la refonte : « Réserver ma date » et « Voir ma maison
  // illuminée ». Voir scripts/check-moins-de-boutons.mjs, qui porte le
  // raisonnement complet.
  t('🚨 deux boutons dans le hero, pas trois',
    (hero.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').match(/<CTAButton[^>]*href=/g) || []).length === 2);
}

console.log(`\n${pass}/${pass + fail} vérifications passées.`);
process.exit(fail ? 1 : 0);
