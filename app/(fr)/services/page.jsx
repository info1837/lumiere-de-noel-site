import Image from "next/image";
import { flouDe } from "@/components/photos-flou";
import Link from "next/link";
import { Parcours } from "@/components/sections";
import { SectionTag, SectionTitle, CTAButton, Breadcrumb } from "@/components/ui";
import { BreadcrumbJsonLd } from "@/components/jsonld";
import { services, navy, offWhite, ivory, gold, charcoal, goldText } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { carteService, cadre } from "@/components/photos";
import { imageOG } from "@/lib/og";

export const metadata = {
  title: "Nos services",
  description:
    "Lumières de Noël résidentielles et commerciales, et éclairage architectural permanent DEL. Pose, entretien et retrait inclus. Projets à partir de 1 000 $.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Nos services | Solution Lumière de Noël inc.",
    description:
      "Lumières de Noël résidentielles et commerciales + éclairage architectural permanent. Service clé en main, retrait inclus.",
    url: "/services",
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

export default function ServicesIndex() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "/" },
          { name: "Services", url: "/services" },
        ]}
      />

      <section className="snowy" style={{ background: navy, paddingTop: 140 }}>
        <div className="container">
          <Breadcrumb dark items={[{ name: "Accueil", href: "/" }, { name: "Services" }]} />
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <SectionTag dark>Nos services</SectionTag>
            <h1 style={{ color: ivory, marginBottom: 18 }}>Un seul fournisseur pour tout</h1>
            <p style={{ color: "var(--texte-2)", fontSize: "var(--t-4)", margin: "0 auto", maxWidth: 700 }}>
              Lumières de Noël (résidentiel, commercial) et éclairage architectural permanent —
              tout est conçu, installé, entretenu et retiré par notre équipe.
            </p>
          </div>

          <div className="grid-2" style={{ gap: 24 }}>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="glow-card" style={{
                display: "block", textDecoration: "none",
                background: "#10202f", borderRadius: "var(--r-carte)", overflow: "hidden",
                border: "1px solid rgba(233,220,192,0.16)",
              }}>
                <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#0b1b2b" }}>
                  {(() => { const ph = cadre(carteService(s.slug)); return ph && (
                    <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 900px) 100vw, 580px"
                      placeholder="blur" blurDataURL={flouDe(ph.src)} style={{ objectFit: "cover" }} />); })()}
                </div>
                <div style={{ padding: 26 }}>
                  <div style={{ color: gold, fontSize: "var(--t-1)", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 6 }}>
                    {s.kicker}
                  </div>
                  <h2 style={{ color: ivory, marginBottom: 10, fontSize: "var(--t-5)" }}>{s.title}</h2>
                  <p style={{ color: "var(--texte-2)", fontSize: "var(--t-2)", marginBottom: 14 }}>{s.intro}</p>
                  <div style={{ color: gold, fontSize: "var(--t-1)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    Voir le service →
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <CTAButton href="/soumission" variant="gold">Réserver ma date</CTAButton>
          </div>
        </div>
      </section>

      {/* Le parcours en cinq points, comme partout (partie 3) — la version
          claire en cartes blanches faisait la seule section blanche de la page. */}
      <Parcours />
    </>
  );
}
