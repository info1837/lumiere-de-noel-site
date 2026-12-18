import { SectionTag, SectionTitle, CTAButton } from "@/components/ui";
import GalerieRealisations from "@/components/GalerieRealisations";
import { noelPage as p, navy, ivory, cities, CHANTIERS, CATEGORIES_CHANTIERS } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { imageOG } from "@/lib/og";

// ⚠️ CETTE PAGE A SON PROPRE TITRE ET SON PROPRE H1.
// Elle portait ceux de l'accueil (« Installation de lumières de Noël | … »
// et « Installation de lumières de Noël au Québec ») : deux pages en
// concurrence sur la même requête, et un H1 qui ne disait pas ce que la
// page montre. Ici : des photos de vrais chantiers, et rien d'autre avant.
const TITRE = "Réalisations — vraies installations | Solution Lumière de Noël";

export const metadata = {
  title: { absolute: TITRE },
  description:
    "Saison 2026 en photos, par ville : Vieux-Montréal (Kyo, Modavie, Hôtel Place d'Armes), Blainville, Terrebonne, Lorraine, Beaconsfield, Léry et plus.",
  alternates: { canonical: "/realisations" },
  openGraph: {
    title: TITRE,
    description: "De vraies propriétés, de vraies installations — en photos.",
    url: "/realisations",
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

export default function Realisations() {
  return (
    <>
      <section className="page-entete" style={{ background: navy }}>
        <div className="container">
          <header style={{ maxWidth: 720, marginBottom: "var(--s-5)" }}>
            <SectionTag dark>Réalisations</SectionTag>
            <h1 style={{ color: ivory }}>De vraies propriétés, de vraies installations</h1>
            <p style={{ color: "var(--texte-2)", fontSize: "var(--t-3)", margin: "14px 0 0" }}>
              {p.intro}
            </p>
          </header>
          <GalerieRealisations chantiers={CHANTIERS} secteurs={{
            ...Object.fromEntries(cities.map((c) => [c.name, `/secteur/${c.slug}`])),
            "Vieux-Montréal": "/secteur/vieux-montreal",
            "Ville de Montréal, Ahuntsic-Cartierville": "/secteur/montreal#ville-de-montreal",
          }} />
        </div>
      </section>

      <section className="snowy" style={{ background: "#060E18" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <SectionTag dark>Prêt pour les Fêtes ?</SectionTag>
          <SectionTitle light style={{ margin: "0 auto 26px" }}>
            Réservez votre installation dès maintenant
          </SectionTitle>
          <p style={{ color: "var(--texte-2)", fontSize: "var(--t-3)", margin: "0 auto 30px", maxWidth: 560 }}>
            Les places de la saison sont limitées — les meilleures dates partent vite.
          </p>
          <CTAButton href="/soumission" variant="creme">Réserver ma date</CTAButton>
        </div>
      </section>
    </>
  );
}
