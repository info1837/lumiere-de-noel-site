// Les dates qui restent — lues dans le CRM, jamais inventées.
//
// ⚠️ LECTURE CÔTÉ SERVEUR, obligatoirement.
//
// Deux raisons, et aucune n'est un choix de style :
//   1. La route du CRM n'autorise en CORS que le domaine d'Operatr. Un
//      fetch depuis le navigateur du visiteur serait bloqué, et le
//      bandeau ne s'afficherait jamais — sans erreur visible.
//   2. Un fetch serveur avec `revalidate` donne le rafraîchissement
//      horaire demandé sans frapper le CRM à chaque visiteur.
//
// ⚠️ SI LA ROUTE NE RÉPOND PAS, ON NE DEVINE PAS.
// Pas de nombre de repli, pas de « quelques dates ». On rend null, et le
// bandeau ne s'affiche pas du tout. Une promesse de rareté fausse se
// retourne contre le reste de la page, y compris contre le prix.

// L'adresse est surchargeable pour pouvoir VOIR le bandeau rendu dans un
// navigateur : en production la capacité n'est pas encore configurée, donc
// la route répond « rien à dire » et le bandeau n'existe pas. Sans cette
// variable, la seule chose vérifiable serait son absence.
const URL_DISPOS = process.env.CRM_DISPOS_URL
  || 'https://palencia-crm.vercel.app/api/public/lumiere/disponibilites';

/** Une heure, comme demandé. */
export const FRAICHEUR_SECONDES = 3600;

/**
 * Les disponibilités, ou null.
 *
 * Ne lève jamais : une page qui plante parce que le CRM tousse serait
 * pire que la même page sans bandeau.
 */
export async function lireDisponibilites() {
  try {
    const rep = await fetch(URL_DISPOS, {
      next: { revalidate: FRAICHEUR_SECONDES },
      // Le CRM peut être lent au réveil ; on ne bloque pas le rendu pour
      // un bandeau décoratif.
      signal: AbortSignal.timeout(4000),
    });
    if (!rep.ok) return null;
    const d = await rep.json();
    if (!d || d.ok !== true || !Array.isArray(d.mois)) return null;
    return d;
  } catch {
    return null;
  }
}

/**
 * Le rabais de réservation porté par le CRM (pourcentage), ou 0.
 *
 * ⚠️ PLUS DE BANDEAU NI DE PHRASE DE RARETÉ (Yahir, 2026-12-08) : le bandeau
 * du haut de page et sa phrase de fin de saison sont retirés partout. Le CRM
 * ne sert plus qu'à porter le rabais d'octobre (question de la FAQ de
 * l'accueil). scripts/check-sans-bandeau.mjs garde le retrait.
 */
export function rabaisReservation(dispos) {
  if (!dispos?.ok) return 0;
  return Number.isFinite(dispos.rabais_reservation) ? dispos.rabais_reservation : 0;
}
