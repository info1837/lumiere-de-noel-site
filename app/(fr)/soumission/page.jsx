import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import Testimonials from "@/components/Testimonials";
import { ListeAvis } from "@/components/AvisGoogle";
import { AVIS_GOOGLE, avisPar, AVIS_SOUMISSION } from "@/data/avis-google";
import { SectionTag } from "@/components/ui";
import { company, navy, ivory, serviceOptions, processSteps } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { imageOG } from "@/lib/og";

export const metadata = {
  title: "Réserver ma date",
  description:
    "Réservez votre date pour vos lumières de Noël ou votre éclairage architectural permanent. Un nombre limité de propriétés chaque saison.",
  alternates: { canonical: "/soumission" },
  openGraph: {
    title: { absolute: "Réserver ma date | Solution Lumière de Noël" },
    description: "Réservez votre date pour vos lumières de Noël ou votre éclairage permanent. Un nombre limité de propriétés chaque saison.",
    url: "/soumission",
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

// Colonne de gauche — mini-étapes après l'envoi (réduit le doute).
// Le MÊME parcours que Sophie et que la frise de l'accueil (data.js →
// processSteps) : texto, appel, prix ferme. Aucune visite.
const nextSteps = processSteps.slice(0, 3).map((e) => ({ n: e.num, title: e.title, body: e.desc }));

export default function Soumission({ searchParams }) {
  // La liste d'attente n'existe plus (2026-11-08) : la saison n'était pas
  // complète. Un vieux lien ?liste-attente=1 retombe sur le formulaire normal.
  const sourceFormulaire = "Formulaire de soumission (complet)";

  // ?service=commercial — présélectionne l'option du menu déroulant. La
  // valeur vient de serviceOptions, pas d'une chaîne écrite ici : si
  // l'option est renommée, elle bouge d'un seul endroit.
  const serviceDemande = String(searchParams?.service || "");
  const serviceInitial = serviceDemande === "commercial"
    ? serviceOptions.find((o) => /commercial/i.test(o)) || null
    : null;
  // ── Ce qui arrive du simulateur ────────────────────────────────────
  //
  // /simulateur envoie ?nom=&tel=&adresse=&style= après la révélation. Le
  // visiteur vient de taper tout ça pour débloquer son image : le
  // formulaire doit arriver rempli, sinon le bouton « Réserver ma date »
  // le fait recommencer au moment précis où il est le plus décidé.
  //
  // Les valeurs sont BORNÉES ici : ce sont des paramètres d'URL, donc du
  // texte fourni par qui veut. Elles finissent dans un champ de
  // formulaire, puis dans le CRM. Même traitement que dans
  // app/api/lead/route.js, où `clean()` borne déjà tout.
  const borne = (v, max) => String(v ?? "").slice(0, max);
  const styleSim = borne(searchParams?.style, 60);
  const prerempli = (searchParams?.nom || searchParams?.tel || searchParams?.adresse)
    ? {
      nom: borne(searchParams?.nom, 120),
      telephone: borne(searchParams?.tel, 40),
      adresse: borne(searchParams?.adresse, 240),
      message: styleSim ? `Style choisi au simulateur : ${styleSim}` : "",
    }
    : null;
  // La source dit d'où vient la fiche : Yahir voit dans le CRM que
  // celle-ci a vu sa maison illuminée avant d'écrire.
  const sourceFinale = prerempli ? "Simulateur — réservation" : sourceFormulaire;

  // 2 photos représentatives (Rive-Nord + Rive-Sud) pour la colonne de gauche.
  // ⚠️ LE FORMULAIRE D'ABORD (partie 3). Il était à 1,5 écran de haut sur
  // téléphone, derrière un bloc d'étapes et deux photos : quelqu'un qui
  // arrive sur « Réserver ma date » a déjà décidé. Le H1, une phrase, le
  // formulaire — puis ce qui rassure, pour qui hésite encore.
  return (
    <>
      <section className="page-entete" style={{ background: navy }}>
        <div className="container bloc-formulaire">
          <div style={{ marginBottom: 14 }}>
            <Link href="/renouvellement" className="lien-pastille">
              Vous étiez client l&apos;an dernier ? Réservez votre date →
            </Link>
          </div>
          <SectionTag dark>Réservation</SectionTag>
          <h1 style={{ color: ivory, marginBottom: 14 }}>
            {serviceDemande === "commercial" ? "Soumission commerciale" : "Obtenir mon prix"}
          </h1>
          <p style={{ color: "var(--texte-2)", fontSize: "var(--t-3)", marginBottom: 26 }}>
            Nous confirmons votre place et votre prix après un court appel.
          </p>
          {/* Note au-dessus du formulaire, avis détaillés après (data/avis-google.js). */}
          <div className="soumission-avis">
            <p className="avis-note avis-note--gauche">
              <span className="avis-etoiles" aria-hidden="true">★★★★★</span>{" "}
              {AVIS_GOOGLE.note} sur Google · {AVIS_GOOGLE.total} avis
            </p>
          </div>
          <QuoteForm source={sourceFinale} serviceInitial={serviceInitial} prerempli={prerempli} variante="sombre" />
          <div className="soumission-avis section-soumission-avis">
            <ListeAvis avis={avisPar(AVIS_SOUMISSION)} />
          </div>
        </div>
      </section>

      <section style={{ background: "#060E18" }}>
        <div className="container apaisement">
          <div>
            <SectionTag dark>Ce qui se passe ensuite</SectionTag>
            <ol className="apaisement-etapes">
              {nextSteps.map((st) => (
                <li key={st.n}>
                  <span className="apaisement-num" aria-hidden="true">{st.n}</span>
                  <span>
                    <strong>{st.title}</strong>
                    {st.body}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="apaisement-rappels">
              <span aria-hidden="true">✓</span>
              Ampoule brûlée ou section tombée ? On repasse sans frais, autant de fois qu&apos;il le faut — de la pose au retrait.
            </p>
            <p className="apaisement-contact">
              <a href={company.phoneHref} aria-label={company.phoneAria} className="apaisement-tel">{company.phoneVanity}</a>
              <a href={company.emailHref}>{company.email}</a>
              <span>{company.region}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Témoignages — invisible tant que REVIEWS_PENDING = true dans reviews.js */}
      <Testimonials limit={6} variant="dark" />
    </>
  );
}
