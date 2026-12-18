// La bande de confiance, juste sous le hero (2026-12-02) : du TEXTE, aucun
// logo. Chaque élément mène à sa section. Seulement des noms déjà sur le
// site (Ville de Montréal : lot 3 ; hôtels : page Vieux-Montréal) et la
// note Google relevée (data/avis-google.js).
import { AVIS_GOOGLE } from "@/data/avis-google";

export const ELEMENTS_CONFIANCE = [
  { texte: `${AVIS_GOOGLE.note} ★ sur Google · ${AVIS_GOOGLE.total} avis`, href: "/#avis", ancre: "avis", fort: true },
  { texte: "Fier partenaire de la Ville de Montréal", href: "/services/lumieres-de-noel-commercial#ville-de-montreal", ancre: "ville-de-montreal" },
  { texte: "Hôtel Nelligan", href: "/secteur/vieux-montreal#galerie-vieux-montreal" },
  { texte: "Hôtel Place d'Armes", href: "/secteur/vieux-montreal#cas-hotel-place-d-armes" },
  { texte: "Notre équipe", href: "/#qui-on-est", ancre: "qui-on-est" },
];

// `ici` : les sections présentes sur la page — le lien reste alors sur place.
export default function BandeConfiance({ ici = {} }) {
  return (
    <nav className="bande-confiance" aria-label="Ce qui nous distingue" data-sans-apparition data-gabarit>
      <ul>
        {ELEMENTS_CONFIANCE.map((e, i) => (
          <li key={e.texte}>
            <a href={ici[e.ancre] ? `#${e.ancre}` : e.href} className={e.fort ? "fort" : undefined}>{e.texte}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
