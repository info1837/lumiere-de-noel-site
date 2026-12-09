// La crédibilité haut de gamme — la preuve avant l'argument.
//
//   node scripts/check-credibilite.mjs

import fs from 'fs';
import path from 'path';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
let pass = 0, fail = 0;
const t = (nom, ok, d = '') => { console.log(`  ${ok ? '✅' : '❌'} ${nom}${d ? ` — ${d}` : ''}`); ok ? pass++ : fail++; };
const lire = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const sansCommentaires = (x) => x
  .replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

const page = lire('app/(fr)/page.jsx');
const pageCode = sansCommentaires(page);

console.log('\n--- 1. 🚨 La galerie monte AVANT les arguments ---');
{
  const iGalerie = pageCode.indexOf('<SectionTag dark>Réalisations</SectionTag>');
  const iParcours = pageCode.indexOf('<HowItWorks');
  const iInclus = pageCode.indexOf('id="inclus"');
  const iHero = pageCode.indexOf('<Hero ');
  t('la galerie est là', iGalerie > 0);
  t('🚨 elle passe AVANT le parcours', iGalerie < iParcours, `galerie@${iGalerie} parcours@${iParcours}`);
  t('🚨 et AVANT la section « tout inclus »', iGalerie < iInclus, `inclus@${iInclus}`);
  t('elle reste après le hero', iGalerie > iHero);
  t('une seule galerie sur la page',
    (pageCode.match(/<SectionTag dark>Réalisations<\/SectionTag>/g) || []).length === 1);
}

console.log('\n--- 2. 🚨 Elle est plus GRANDE ---');
{
  // ⚠️ LA GALERIE DEVIENT UNE VITRINE.
  //
  // `gallery-grid--large` passait les SIX vignettes à deux colonnes. Six
  // photos en 4/3 sur 1180 px font encore 380 px chacune — à cette taille
  // une maison illuminée n'est plus une preuve, c'est une texture. Quatre
  // photos en 3/2 font 580 px : on voit la ligne de toit, et c'est elle
  // qu'on vend.
  const css = lire('app/globals.css');
  // ⚠️ LA VITRINE EST DEVENUE UNE BANDE QUI DÉFILE (passe « vie »).
  // Mêmes quatre photos, mêmes villes : c'est le mouvement qui change,
  // pas le contenu — donc ce qu'on garde, c'est « quatre vraies photos,
  // chacune nommant sa ville », pas la forme de la grille.
  t('🚨 la bande défilante remplace la grille de vignettes',
    /<VitrineDefilante items=\{homeVitrine\}/.test(pageCode) && !/gallery-grid--large/.test(pageCode));
  t('🚨 deux colonnes', /\.vitrine \{[\s\S]{0,120}grid-template-columns: 1fr 1fr;/.test(css));
  t('une seule colonne sur téléphone',
    /max-width: 640px[\s\S]{0,400}\.vitrine \{ grid-template-columns: 1fr/.test(css));
  // 2026-11-23 : la maison à l'escalier (saison 2026) ouvre la bande, en
  // vedette ; les QUATRE photos situées restent, dans le même ordre.
  // 2026-12-09 (Yahir) : l'épinette géante (15) en DEUXIÈME carte, sans
  // retirer aucune des quatre photos situées ni changer leur ordre.
  t('🚨 vedette + épinette géante + les QUATRE photos situées, dans l\'ordre', /HOME_VITRINE_INDICES = \[14, 15, 0, 2, 10, 9\]/.test(lire('components/data.js')));
  t('🚨 l\'épinette prend une case haute à côté de la vedette',
    /\.defile-item--haute \{ grid-row: span 2;/.test(css) && /haute: true/.test(lire('components/data.js')));
  t('🚨 la vedette ne casse pas la grille (2 colonnes × 2 rangées à côté du carré)',
    /\.defile-piste--vedette > :first-child \{ grid-column: span 2; grid-row: span 2;/.test(css)
    && /vedette: true \}/.test(lire('components/data.js')));
  // Passe « effets sobres » (2026-10-26) : la bande ne boucle plus, il n'y
  // a donc plus de clones — chaque photo apparaît une fois, avec son alt.
  t('🚨 chacune nomme sa ville',
    /<figcaption>\{p\.caption\}<\/figcaption>/.test(lire('components/VitrineDefilante.jsx')));
  t('🚨 plus de clones de bouclage (chaque photo une seule fois, avec son alt)',
    /alt=\{p\.alt\}/.test(lire('components/VitrineDefilante.jsx'))
      && !/clone/.test(lire('components/VitrineDefilante.jsx').replace(/^\s*\/\/.*$/gm, '')));
  t('la grille générique à 3 colonnes existe toujours pour /realisations',
    /\.gallery-grid \{ display: grid; grid-template-columns: repeat\(3, 1fr\)/.test(css));
}

console.log('\n--- 3. 🚨 « Nos clients reviennent chaque année » ---');
{
  const c = lire('components/ClientsFideles.jsx');
  t('🚨 le titre exact', /Nos clients reviennent chaque année/.test(c));
  t('🚨 elle parle d\'entreposage chez nous', /Entreposées chez nous/.test(c));
  t('🚨 elle parle de renouvellement', /<SectionTag>Renouvellement<\/SectionTag>/.test(c));
  t('elle mène à /renouvellement', /href="\/renouvellement"/.test(c));
  // ⚠️ LE COMPOSANT N'EST PLUS MONTÉ SUR L'ACCUEIL.
  //
  // Il disait, en trois cartes, ce que la section 6 dit maintenant en deux
  // phrases : le matériel est chez nous, la date de l'an dernier est
  // gardée, et /renouvellement détaille. Le fichier reste — sa copie est
  // soignée et /renouvellement peut la reprendre — mais l'accueil ne le
  // rend plus. L'idée, elle, doit survivre : c'est ce qu'on vérifie.
  t('🚨 l\'idée de renouvellement survit sur l\'accueil',
    /Déjà client/.test(pageCode) && /Votre matériel est déjà chez nous/.test(pageCode));
  t('🚨 …et elle mène à /renouvellement', /href="\/renouvellement"/.test(pageCode));
  // 2026-12-02 : plus une section — une ligne sous le prix, dans « ce qui
  // est inclus » (ordre de vente de la passe de finition mobile).
  t('une ligne dans « ce qui est inclus », pas une section', pageCode.indexOf('Déjà client') > pageCode.indexOf('id="inclus"') && pageCode.indexOf('Déjà client') < pageCode.indexOf('<SectionAvis'));

  // ⚠️ Aucun pourcentage : l'historique est d'une seule saison, le
  // dénominateur serait de 21 clients, et le chiffre bougerait de cinq
  // points à chaque renouvellement. Une statistique fragile sur une page
  // de crédibilité coûte plus qu'elle ne rapporte.
  const chiffres = sansCommentaires(c).match(/\d+\s?%/g) || [];
  t('🚨 aucun pourcentage inventé', chiffres.length === 0, chiffres.join(' '));
  // ⚠️ On cherche une AFFIRMATION, pas un nombre. Ma première version
  // attrapait `fontSize: 17` et `borderRadius: 14` — elle ne savait pas
  // distinguer un nombre de clients d'une taille de police, et échouait
  // sur du style parfaitement innocent.
  const affirmations = sansCommentaires(c)
    .match(/\b\d+\s*(clients?|propriétés?|installations?|maisons?|ans?\b|sur\s+\d+)|plus de \d+/gi) || [];
  t('🚨 aucune affirmation chiffrée sur nos clients', affirmations.length === 0, affirmations.join(' | '));
}

console.log('\n--- 4. Le parcours est renommé ---');
{
  const h = lire('components/HowItWorks.jsx');
  const hCode = sansCommentaires(h);
  t('🚨 « Texto → Appel → Prix ferme → Installation → Retrait »',
    /Texto → Appel → Prix ferme → Installation → Retrait/.test(hCode));
  t('🚨 plus de « De la soumission à l\'entreposage »', !/De la soumission à l'entreposage/.test(hCode));
  t('l\'étiquette dit « Le parcours »', /<SectionTag dark>Le parcours<\/SectionTag>/.test(hCode));
  t('les étapes existent toujours', /processSteps/.test(h));
  const etapes = lire('components/data.js');
  t('la première étape est le texto, la deuxième l\'appel', /title: "Réponse par texto"/.test(etapes) && /title: "Appel avec Yahir"/.test(etapes));
  t('🚨 aucune visite promise', !/Visite|Sous 3–5 jours/.test(etapes.match(/processSteps = \[[\s\S]*?\];/)?.[0] || ''));
}

console.log('\n--- 5. Ce à quoi on ne touche pas ---');
{
  // Avant : zéro QuoteForm ici, le hero portant sa propre carte. Depuis la
  // refonte, le hero n'a plus de formulaire et c'est QuoteForm qui le rend,
  // une seule fois, en bas de page.
  t('🚨 un seul formulaire sur l\'accueil (en bas, après la preuve)',
    (pageCode.match(/<QuoteForm/g) || []).length === 1);
  t('🚨 le pixel est intact', /eventID/.test(lire('lib/meta-lead-event.js')));
  t('l\'envoi vers /api/lead est intact', /fetch\("\/api\/lead"/.test(lire('components/data.js')));
  // Le bandeau et la phrase de saison sont retirés (Yahir, 2026-12-08).
  t('🚨 le bandeau d\'annonce est retiré (2026-12-08)', !/BandeauRarete|bandeau-rarete/.test(lire('app/RacineSite.jsx')));
  t('la page ne porte plus de phrase de saison', !/rarete/.test(lire('app/(fr)/page.jsx')));
}

console.log(`\n${pass}/${pass + fail} vérifications passées.`);
process.exit(fail ? 1 : 0);
