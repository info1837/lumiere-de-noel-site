// 301 des anciennes pages /secteur/{ville}/{service} (fusionnées le 2026-12-01).
//
// Audit « scaled content » : ces 57 pages répétaient la page de leur ville
// (8 à 43 mots propres chacune, 74 à 87 % du texte identique à une page sœur).
// Chaque ancienne URL va vers la page forte la plus proche :
//   · résidentiel → la page de LA ville (/secteur/{ville}), qui garde ses
//     lignes locales, ses vraies photos et sa FAQ ;
//   · commercial  → la page de service commerciale, sauf Montréal → la page
//     du Vieux-Montréal (études de cas réelles) ;
//   · permanent   → la page de service du permanent.
// Une seule redirection par URL, vers une page qui répond 200 : aucune chaîne.
//
// Liste figée : ce sont les URLs qui existaient. Une nouvelle ville ne crée
// plus de pages ville × service, donc rien à ajouter ici.
// Module sans alias « @/ » : next.config.mjs l'importe directement.

export const VILLES_AVEC_PAGES_SERVICE = [
  "blainville", "terrebonne", "saint-jerome", "laval", "montreal", "rive-sud",
  "lorraine", "sainte-anne-des-plaines", "saint-valentin", "beaconsfield", "lery",
  "sainte-therese", "rosemere", "boisbriand", "mirabel", "saint-eustache",
  "longueuil", "brossard", "boucherville",
];

export function destinationVilleService(ville, service) {
  if (service === "lumieres-de-noel-residentiel") return `/secteur/${ville}`;
  if (service === "lumieres-de-noel-commercial") {
    return ville === "montreal" ? "/secteur/vieux-montreal" : "/services/lumieres-de-noel-commercial";
  }
  return "/services/eclairage-architectural-permanent";
}

const SERVICES = ["lumieres-de-noel-residentiel", "lumieres-de-noel-commercial", "eclairage-architectural-permanent"];

export const REDIRECTIONS_VILLE_SERVICE = VILLES_AVEC_PAGES_SERVICE.flatMap((ville) =>
  SERVICES.map((service) => ({
    source: `/secteur/${ville}/${service}`,
    destination: destinationVilleService(ville, service),
    statusCode: 301,
  })),
);
