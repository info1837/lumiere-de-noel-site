// Les avis Google — contenu visible SEULEMENT (aucun JSON-LD Review ni
// AggregateRating : Google refuse les avis autoproclamés d'une entreprise
// locale). Source unique : data/avis-google.js.
//
// Téléphone : une rangée qu'on fait glisser (scroll-snap, la carte suivante
// dépasse) ; bureau : trois colonnes. Les textes sont ceux de Google, tels
// qu'écrits ; `extrait` = des phrases entières retirées, rien de reformulé.
import { AVIS_GOOGLE } from "@/data/avis-google";
import { SectionTag, SectionTitle } from "@/components/ui";

function Etoiles() {
  return (
    <span className="avis-etoiles" role="img" aria-label="5 étoiles sur 5">
      {"★★★★★"}
    </span>
  );
}

export function CarteAvis({ avis, court = false }) {
  return (
    <figure className="avis-carte">
      <Etoiles />
      <blockquote className="avis-texte">
        <p>{court && avis.extrait ? avis.extrait : avis.texte}</p>
      </blockquote>
      <figcaption className="avis-auteur">
        <span className="avis-nom">{avis.nom}</span>
        <span className="avis-source">Avis Google</span>
      </figcaption>
    </figure>
  );
}

export function ListeAvis({ avis, court = true }) {
  return (
    <ul className={`avis-liste avis-liste--${avis.length}`} aria-label="Avis Google">
      {avis.map((a) => (
        <li key={a.id}><CarteAvis avis={a} court={court} /></li>
      ))}
    </ul>
  );
}

export function LienTousLesAvis() {
  return (
    <p className="section-lien avis-lien">
      <a href={AVIS_GOOGLE.url} target="_blank" rel="noopener noreferrer">
        Voir tous les avis sur Google <span aria-hidden="true">↗</span>
      </a>
    </p>
  );
}

// La section entière : en-tête, la note, les cartes, le lien.
export default function SectionAvis({ avis, fond = "#060E18", titre = "Ce que nos clients disent", id = "avis", court = true }) {
  if (!avis?.length) return null;
  return (
    <section id={id} className="section-avis" style={{ background: fond }} aria-labelledby={`${id}-titre`}>
      <div className="container">
        <div className="section-entete">
          <SectionTag>Avis Google</SectionTag>
          <SectionTitle light id={`${id}-titre`} style={{ margin: "0 auto" }}>{titre}</SectionTitle>
          <p className="section-phrase avis-note">
            <span className="avis-etoiles" aria-hidden="true">★★★★★</span>{" "}
            {AVIS_GOOGLE.note} sur Google · {AVIS_GOOGLE.total} avis
          </p>
        </div>
        <ListeAvis avis={avis} court={court} />
        <LienTousLesAvis />
      </div>
    </section>
  );
}
