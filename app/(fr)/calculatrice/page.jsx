import CalculatriceToiture from "@/components/CalculatriceToiture";
import { SectionTag } from "@/components/ui";
import { company, navy, ivory } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { imageOG } from "@/lib/og";

export const metadata = {
  title: { absolute: "Calculatrice de prix des lumières de Noël" },
  description:
    "Tracez votre ligne de toit sur l'image satellite et obtenez votre fourchette de départ. Installation, entretien, retrait et entreposage inclus.",
  alternates: { canonical: "/calculatrice" },
  openGraph: {
    title: "Estimer mon projet | Solution Lumière de Noël",
    description: "Votre fourchette de départ, en deux minutes.",
    url: "/calculatrice",
    // Sans image ici, l'openGraph de la page remplaçait celui du site : aucun aperçu au partage.
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

export default function CalculatricePage() {
  return (
    <section className="snowy" style={{ background: navy, paddingTop: 140 }}>
      <div className="container grid-2" style={{ alignItems: "start" }}>
        <div>
          <SectionTag dark>Estimer mon projet</SectionTag>
          <h1 style={{ color: ivory, marginBottom: 18 }}>Estimez votre projet</h1>
          <p style={{ color: "var(--texte-2)", fontSize: "var(--t-4)", marginBottom: 22, maxWidth: 560 }}>
            Tracez votre ligne de toit sur l'image satellite. On vous donne la fourchette de
            départ — installation, entretien pendant la saison, retrait en janvier et
            entreposage compris.
          </p>
          <p style={{ color: "var(--texte-2)", fontSize: "var(--t-2)", marginBottom: 26, maxWidth: 560 }}>
            Yahir confirme votre prix exact après un court appel. Colonnes, arbres et
            arbustes s'évaluent sur place.
          </p>
          <div style={{ display: "grid", gap: 10, color: "var(--texte-2)", fontSize: "var(--t-3)" }}>
            <a href={company.phoneHref} aria-label={company.phoneAria} style={{ color: "var(--texte)", textDecoration: "none", fontWeight: 700 }}>
              {company.phoneVanity}
            </a>
            <div style={{ color: "var(--texte-2)" }}>{company.region}</div>
          </div>
        </div>
        <div style={{ paddingBottom: 24 }}>
          <CalculatriceToiture />
        </div>
      </div>
    </section>
  );
}
