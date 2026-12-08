// =============================================================================
// AVIS GOOGLE — la source unique (relevés sur la fiche Google Business le
// 2026-12-08 par Yahir : 5,0 étoiles, 15 avis ; 10 textes fournis).
// =============================================================================
// Règles (Yahir, 2026-12-02) :
//   · les textes sont COPIÉS tels qu'écrits, fautes comprises. On peut
//     raccourcir (`extrait`) seulement en retirant des PHRASES ENTIÈRES,
//     jamais en reformulant. Aucune étoile en émoji dans le texte : la carte
//     affiche déjà les étoiles ;
//   · jamais inventer, traduire ni fusionner un avis ;
//   · le nom : prénom + initiale du nom de famille (tel qu'affiché sur Google) ;
//   · AUCUNE donnée structurée (ni AggregateRating ni Review) : Google
//     n'accepte pas les avis « autoproclamés » d'une entreprise locale.
//     Contenu visible seulement. scripts/check-avis.mjs le vérifie.
// Mettre à jour : changer `note`, `total`, `releve` et la liste ici, rien
// d'autre. `total` compte TOUS les avis de la fiche (15) ; la liste n'en
// contient que ceux dont on a le texte.
export const AVIS_GOOGLE = {
  note: "5,0",
  total: 15,
  releve: "2026-12-08",
  url: "https://www.google.com/maps?cid=3327085805956900720",
  avis: [
    {
      id: "marie-eve",
      nom: "Marie Eve",
      texte: "Un service vraiment exceptionnel! Très courtois, professionnel et à l'écoute de ses clients. L'équipe prend vraiment le temps de s'assurer que tout est à notre goût et que nous sommes pleinement satisfaits. Même avec quelques petits problèmes causés par les écureuils, tout a été ajusté avec beaucoup de soin. C'est notre troisième année avec eux et nous sommes toujours aussi satisfaits! Un service attentionné et impeccable, nous recommandons sans hésitation!",
      // Phrases entières, dans l'ordre, rien de reformulé.
      extrait: "Un service vraiment exceptionnel! Très courtois, professionnel et à l'écoute de ses clients. C'est notre troisième année avec eux et nous sommes toujours aussi satisfaits!",
    },
    {
      id: "karine-b",
      nom: "Karine B.",
      texte: "Pour la première fois, nous avons décidé de faire affaires avec une entreprise pour nos lumières de Noël cette année. Nous avons eu un super service! Nous sommes très satisfaits et avons eu des commentaires positifs de nos voisins!",
      extrait: "Nous avons eu un super service! Nous sommes très satisfaits et avons eu des commentaires positifs de nos voisins!",
    },
    {
      id: "camille-l",
      nom: "Camille L.",
      texte: "Super service pour l'installation fait en novembre 2026! Des décos de Noël parfaitement droite comme jamais on aurait pu les poser nous-mêmes!",
    },
    {
      id: "sam-f",
      nom: "Sam F.",
      texte: "Un immense merci à Lumière de Noël Inc pour l'installation des lumières de Noël chez nous! Le résultat est magnifique et le service a été impeccable. Une belle expérience du début à la fin, et une maison prête à briller pour les Fêtes! Je recommande!",
      extrait: "Un immense merci à Lumière de Noël Inc pour l'installation des lumières de Noël chez nous! Le résultat est magnifique et le service a été impeccable. Je recommande!",
    },
    {
      id: "lily-rose-s",
      nom: "Lily-Rose S.",
      texte: "J'ai eu un service très courtois. Un installation avec un délai très rapide. Je recommande cette entreprise, et je leur donne un 10/10",
    },
    { id: "francis-b", nom: "Francis B.", texte: "Travail rapide et professionnel! Je recommande vivement!" },
    { id: "isabelle-s", nom: "Isabelle S.", texte: "Excellent service! Très professionnel!" },
    { id: "francois-t", nom: "François T.", texte: "Très bonne installation ! Ça fait vraiment une différence!!!" },
    { id: "nareg-m", nom: "Nareg M.", texte: "Excellent service et resultats incroyables!" },
    // 2026-12-08 : « Dr » gardé, nom écrit tel quel (Francois, sans cédille).
    { id: "jean-francois-t", nom: "Dr Jean-Francois T.", texte: "Très bon service et belles décorations. Je recommande. Merci" },
  ],
};

// Choix par page. Une page de ville reçoit trois avis DIFFÉRENTS de ceux des
// autres villes voisines (rotation), jamais un avis attribué à SA ville :
// aucun avis ne dit où il a été écrit.
const parId = Object.fromEntries(AVIS_GOOGLE.avis.map((a) => [a.id, a]));
export const avisPar = (ids) => ids.map((i) => parId[i]).filter(Boolean);

export const AVIS_ACCUEIL = AVIS_GOOGLE.avis.map((a) => a.id);
export const AVIS_RESIDENTIEL = ["karine-b", "camille-l", "sam-f"];
export const AVIS_SOUMISSION = ["francis-b", "lily-rose-s"];
// Les six villes d'origine (Blainville, Terrebonne, Saint-Jérôme, Laval,
// Montréal, Rive-Sud), trois avis consécutifs chacune, en rotation sur la
// liste. Avec 10 avis : {0,1,2} {3,4,5} {6,7,8} {9,0,1} {2,3,4} {5,6,7} —
// six trios différents (scripts/check-avis-villes.mjs le vérifie pour toute
// longueur de liste).
export const VILLES_AVIS = ["blainville", "terrebonne", "saint-jerome", "laval", "montreal", "rive-sud"];
export function avisVille(slug) {
  const i = VILLES_AVIS.indexOf(slug);
  if (i < 0) return [];
  const n = AVIS_GOOGLE.avis.length;
  return [0, 1, 2].map((k) => AVIS_GOOGLE.avis[(i * 3 + k) % n]);
}
