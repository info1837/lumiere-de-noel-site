import { company, cities } from "@/components/data";
import { URL_FR, URL_EN, PERMANENT_FAITS as F } from "@/data/eclairage-permanent";

// /llms.txt (2026-12-09) : la fiche du site pour les assistants IA (format
// llmstxt.org). Tout vient de `company`, `cities` et des URL du permanent :
// téléphone, courriel, prix d'entrée et villes ne sont écrits nulle part ici.
// Aucune assurance, aucun avis, aucun chiffre qui n'est pas sur le site.
export const dynamic = "force-static";

export function GET() {
  const B = company.baseUrl;
  const villes = cities.map((c) => `- [${c.name}](${B}/secteur/${c.slug})`).join("\n");
  const texte = `# ${company.name}

> Installation de lumières de Noël (résidentiel et commercial) et d'éclairage architectural permanent DEL dans le Grand Montréal : Rive-Nord, Laval, Montréal et Rive-Sud. Service en français et en anglais. Christmas light installation and permanent LED lighting in the Greater Montreal area, in French and English.

- Téléphone / phone : ${company.phoneDisplay} (${company.phoneVanity})
- Courriel / email : ${company.email}
- Réserver / book : ${B}/soumission (formulaire en français ; English by phone)
- Parcours : un texto, puis un court appel (toiture mesurée sur Google Maps), puis un prix ferme, par écrit.

## Services

- [Lumières de Noël — résidentiel](${B}/services/lumieres-de-noel-residentiel) : conception, pose, entretien pendant la saison et retrait en janvier, matériel DEL de qualité commerciale fourni, travail en hauteur par notre propre équipe. À partir de ${company.priceFrom}, prix ferme écrit avant l'installation.
- [Lumières de Noël — commercial](${B}/services/lumieres-de-noel-commercial) : façades, vitrines, entrées et arbres de commerces, hôtels, restaurants et immeubles ; installation hors des heures d'ouverture, entretien inclus, retrait en janvier. Sur soumission.
- [Éclairage architectural permanent](${B}${URL_FR}) ([English](${B}${URL_EN})) : lumières permanentes — pastilles DEL fixées une seule fois sous les soffites et le long des corniches, discrètes le jour, réglées par une application (couleurs, animations, zones, minuteries, scènes pour Noël, l'Halloween, la Fête nationale…). Rail d'aluminium vissé sous le soffite, tout le filage caché ; système installé sous notre propre marque. Reste en place toute l'année. Pour la façade avant d'une maison typique, comptez environ ${F.prixTypique.fr} (un chiffre typique, pas un prix fixe) ; prix ferme par écrit après l'appel ; grandes façades, tour complet et bâtiments commerciaux sur soumission. Garantie ${F.garantiePiecesAns} ans sur les pièces, ${F.garantieMainOeuvreAns} an sur la main-d'œuvre. On installe toute l'année, l'hiver aussi, environ ${F.delaiJours} jours après la réservation. In English: about ${F.prixTypique.en} for a typical front façade, ${F.garantiePiecesAns} years on parts and ${F.garantieMainOeuvreAns} year on labour, about ${F.delaiJours} days from booking, installed all year round.

## Pages principales / Main pages

- [Accueil](${B}/)
- [Réalisations (photos de vrais chantiers)](${B}/realisations)
- [Vieux-Montréal : commerces](${B}/secteur/vieux-montreal)
- [Permanent outdoor lights (English)](${B}${URL_EN})
- [Blogue](${B}/blog)

## Secteurs desservis / Service area

${villes}
`;
  return new Response(texte, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
