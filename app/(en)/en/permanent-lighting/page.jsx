import { ServiceJsonLd, BreadcrumbJsonLd } from "@/components/jsonld";
import {
  HeroPage, CeQuiEstCompris, Parcours, FaqCourte, SectionAmbiances, MARINE,
} from "@/components/sections";
import { findService, cities, company } from "@/components/data";
import ContenuPermanent from "@/components/ContenuPermanent";
import { PERMANENT_EN, URL_FR, URL_EN } from "@/data/eclairage-permanent";
import { CTAButton, SectionTag, SectionTitle } from "@/components/ui";
import LienTelephone from "@/components/LienTelephone";
import { imageOG } from "@/lib/og";

// Version anglaise COMPLÈTE de /services/eclairage-architectural-permanent
// (2026-12-09). Même ordre de sections, mêmes photos, même FAQ (traduite) ;
// le texte vit dans data/eclairage-permanent.js (PERMANENT_EN). Le formulaire
// reste en français : on y mène par un bouton (/soumission), le téléphone en
// premier. hreflang fr-CA / en-CA sur les deux pages.
const SLUG = "eclairage-architectural-permanent";

export const metadata = {
  title: { absolute: PERMANENT_EN.titre },
  description: PERMANENT_EN.description,
  alternates: {
    canonical: URL_EN,
    languages: { "fr-CA": URL_FR, "en-CA": URL_EN, "x-default": URL_FR },
  },
  openGraph: {
    title: PERMANENT_EN.titre,
    description: PERMANENT_EN.description,
    url: URL_EN,
    locale: "en_CA",
    alternateLocale: ["fr_CA"],
    images: [imageOG(findService(SLUG).heroImage, PERMANENT_EN.heroAlt)],
  },
  // Sans ça, la carte Twitter garde la description du layout (« à partir de
  // 1 000 $ », le prix des lumières saisonnières).
  twitter: { card: "summary_large_image", title: PERMANENT_EN.titre, description: PERMANENT_EN.description, images: [imageOG(findService(SLUG).heroImage, PERMANENT_EN.heroAlt)] },
};

export default function PermanentLightingPage() {
  const s = findService(SLUG);
  const t = PERMANENT_EN;
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: t.h1, url: URL_EN }]} />
      <ServiceJsonLd service={s} areaServed={cities.map((c) => c.name)} urlPath={URL_EN} langue="en-CA"
        type="Permanent architectural lighting" nom={t.h1} description={t.description}
        autresTypes={["Permanent outdoor lights", "Permanent Christmas lights", "Permanent lights"]} />

      <HeroPage
        photo={{ src: s.heroImage, alt: t.heroAlt }}
        kicker={t.kicker}
        titre={t.h1}
        phrase={t.intro}
        filAriane={[{ name: "Home", href: "/" }, { name: t.h1 }]}
        confiance={false}
        prixDepart={false}
        ligne={t.ligne}
        boutons={(
          <>
            <CTAButton href="#reserver" variant="creme">{t.boutonReserver}</CTAButton>
            <CTAButton href="#how-it-works" variant="outlineCreme" className="bouton--lien-mobile">{t.boutonApp}</CTAButton>
          </>
        )}
      />

      {/* « At a glance » juste sous le hero, comme la version française. */}
      <ContenuPermanent contenu={t} toutSavoir="Learn more" colonnesLibelle="Criterion" />

      <SectionAmbiances traduction={t.ambiances} />

      {/* Pas la bande de deux photos de la version française : permanent-detail
          et permanent-03 sont déjà sur 8 pages (npm run check:usage). */}


      <CeQuiEstCompris compris={t.compris} titre={t.compris.titre} tag={t.compris.tag}
        bouton={{ href: "#reserver", texte: t.boutonReserver }} />

      <Parcours etapes={t.parcours.etapes} titre={t.parcours.titre} tag={t.parcours.tag} />

      <FaqCourte items={t.faq} max={12} visibles={4} tag={t.faqTag} titre={t.faqTitre}
        toutesLibelle="See all questions" />

      <section id="reserver" className="section-reserver" style={{ background: MARINE }}>
        <div className="container bloc-formulaire">
          <div className="section-entete">
            <SectionTag dark>{t.reservation.tag}</SectionTag>
            <SectionTitle light style={{ margin: "0 auto 14px" }}>{t.reservation.titre}</SectionTitle>
            <p className="section-phrase">{t.reservation.texte}</p>
          </div>
          <div className="hero-boutons" style={{ justifyContent: "center" }}>
            <CTAButton href={company.phoneHref} variant="creme" aria-label={company.phoneAria}>{company.phoneVanity}</CTAButton>
            <CTAButton href="/soumission" variant="outlineCreme">{t.reservation.formulaire}</CTAButton>
          </div>
          <p className="bloc-formulaire__pied bloc-formulaire__pied--sombre">
            {t.reservation.note} <LienTelephone />
          </p>
        </div>
      </section>
    </>
  );
}
