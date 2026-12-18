import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceJsonLd, BreadcrumbJsonLd } from "@/components/jsonld";
import AppDemo from "@/components/AppDemo";
import {
  HeroPage, BandePhotos, CeQuiEstCompris, AvantApres, Parcours, FaqCourte,
  Reservation, PucesVilles, SectionAmbiances, LienVieuxMontreal, MARINE, MARINE_PROFOND,
} from "@/components/sections";
import { services, findService, serviceArea, serviceOptions, cities } from "@/components/data";
import ContenuPermanent from "@/components/ContenuPermanent";
import { PERMANENT_FR, URL_FR, URL_EN } from "@/data/eclairage-permanent";
import { CTAButton } from "@/components/ui";
import { MONTAGES } from "@/lib/hero-media";
import SectionAvis from "@/components/AvisGoogle";
import { avisPar, AVIS_RESIDENTIEL } from "@/data/avis-google";
import GaleriePhotos from "@/components/GaleriePhotos";
import { PHOTOS } from "@/components/photos";
import {
  PartenaireVilleMontreal, ArbresBrancheParBranche, Coproprietes,
  ResidencesAines, LigneDeToitGlacons,
} from "@/components/PartenaireVille";
import { imageOG } from "@/lib/og";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = findService(params.slug);
  if (!s) return {};
  // Éclairage permanent (2026-12-09) : titre exact ≤ 60 c. (sans suffixe de
  // marque) et hreflang fr-CA / en-CA vers /en/permanent-lighting.
  const permanent = s.slug === "eclairage-architectural-permanent";
  return {
    title: s.titreAbsolu ? { absolute: s.titreAbsolu } : s.seoTitle || s.h1 || s.title,
    description: s.metaDescription,
    alternates: permanent
      ? { canonical: URL_FR, languages: { "fr-CA": URL_FR, "en-CA": URL_EN, "x-default": URL_FR } }
      : s.slug === "lumieres-de-noel-residentiel"
        ? { canonical: `/services/${s.slug}`, languages: {
            "fr-CA": `/services/${s.slug}`, "en-CA": "/en/christmas-light-installation", "x-default": `/services/${s.slug}`,
          } }
        : { canonical: `/services/${s.slug}` },
    openGraph: {
      title: s.titreAbsolu || `${s.seoTitle || s.h1 || s.title} | Solution Lumière de Noël`,
      ...(permanent ? { locale: "fr_CA", alternateLocale: ["en_CA"] } : {}),
      description: s.metaDescription,
      url: `/services/${s.slug}`,
      images: s.heroImage ? [imageOG(s.heroImage, s.heroImageAlt)] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: s.heroImage ? [imageOG(s.heroImage, s.heroImageAlt)] : undefined,
      title: s.titreAbsolu || `${s.seoTitle || s.h1 || s.title} | Solution Lumière de Noël`,
      description: s.metaDescription,
    },
  };
}

// =============================================================================
// LE GABARIT DE SERVICE — résidentiel, commercial, permanent (partie 3)
// =============================================================================
// L'ordre, et rien d'autre :
//   1. hero — vraie photo, H1, une phrase, deux boutons
//   2. la bande de trois vraies photos du service
//   3. ce qui est compris (le bloc de l'offre de l'accueil)
//   4. le comparateur sur un vrai chantier — quand une VRAIE paire existe
//      pour ce service (le résidentiel). Le permanent montre à cette place
//      la démo de l'application.
//   5. le parcours en cinq points
//   6. la FAQ, cinq questions au plus
//   7. une rangée de villes, puis le formulaire court
// La longue liste « Zones desservies » est partie : une rangée de pastilles
// porte les MÊMES liens ville × service.
// =============================================================================
export default function ServicePage({ params }) {
  const s = findService(params.slug);
  if (!s) return notFound();

  // Le formulaire arrive avec LE service de cette page déjà choisi. La
  // valeur sort de `serviceOptions`, jamais d'une chaîne écrite ici.
  const motCle = s.slug.includes("commercial") ? /commercial/i
    : s.slug.includes("permanent") ? /permanent|architectural/i
    : /résidentiel|residentiel/i;
  const serviceInitial = serviceOptions.find((o) => motCle.test(o)) || null;
  // Page commerciale : le hero vidéo du Vieux-Montréal (lib/hero-media.js),
  // et la ligne de positionnement, une seule fois, vers /secteur/vieux-montreal.
  const commercial = s.slug === "lumieres-de-noel-commercial";
  const residentiel = s.slug === "lumieres-de-noel-residentiel";
  const permanent = s.slug === "eclairage-architectural-permanent";

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "/" },
          { name: "Services", url: "/services" },
          { name: s.title, url: `/services/${s.slug}` },
        ]}
      />
      {permanent ? (
        // Les villes qui ont une page (/secteur/<ville>), le type exact du
        // service et le même `provider` que le LocalBusiness du layout.
        <ServiceJsonLd service={s} areaServed={cities.map((c) => c.name)} urlPath={URL_FR} langue="fr-CA"
          type="Éclairage architectural permanent"
          autresTypes={["Éclairage permanent", "Lumières permanentes", "Lumières de Noël permanentes"]} />
      ) : (
        <ServiceJsonLd service={s} areaServed={serviceArea} urlPath={`/services/${s.slug}`} />
      )}

      <HeroPage
        photo={s.heroPhoto || { src: s.heroImage, alt: s.heroImageAlt }}
        kicker={s.kicker}
        titre={s.h1 || s.title}
        phrase={s.intro}
        filAriane={[{ name: "Accueil", href: "/" }, { name: "Services", href: "/services" }, { name: s.title }]}
        montage={commercial ? MONTAGES.vieuxMontreal : false}
        ici={{ avis: residentiel, "ville-de-montreal": commercial }}
        // Le permanent est sur soumission : pas de « À partir de 1 000 $ »
        // (le prix des lumières saisonnières), et pas le simulateur de Noël.
        prixDepart={residentiel}
        videoSurDemande={commercial}
        ligne={permanent ? PERMANENT_FR.ligne : commercial ? ["Commerces et hôtels", "Sur soumission", "Grand Montréal"] : null}
        boutons={commercial ? (
          <>
            <CTAButton href="/soumission?service=commercial" variant="creme">Demander une soumission</CTAButton>
            <CTAButton href="#ville-de-montreal" variant="outlineCreme" className="bouton--lien-mobile">Voir nos installations</CTAButton>
          </>
        ) : permanent ? (
          <>
            <CTAButton href="#reserver" variant="creme">Réserver ma date</CTAButton>
            <CTAButton href="#application" variant="outlineCreme" className="bouton--lien-mobile">{PERMANENT_FR.boutonApp}</CTAButton>
          </>
        ) : null}
      />

      {residentiel && (
        <p className="version-anglaise" lang="en">
          <Link href="/en/christmas-light-installation">English version →</Link>
        </p>
      )}

      {/* Éclairage permanent : « En bref » (prix typique, garantie, délai,
          hiver, fixation) juste sous le hero (2026-12-09), puis « Tout savoir »
          en <details> (texte dans le HTML, replié à l'écran). */}
      {permanent && <ContenuPermanent contenu={PERMANENT_FR} colonnesLibelle="Critère" />}

      {s.ambiances && <SectionAmbiances />}

      {/* Lot 3 (2026-12-02) : haut de la page commerciale, juste après l'intro
          du hero. Images après `load` (components/PartenaireVille.jsx). */}
      {commercial && <PartenaireVilleMontreal fond={MARINE_PROFOND} />}

      <BandePhotos cles={s.bande || []} />


      {/* Galerie au format naturel sous la bande (page commerciale, 2026-11-26) :
          chaque image légendée du nom du commerce, chargement différé.
          Le lieu de la légende : `lieu` au registre (lot 5 : Terrebonne),
          sinon le Vieux-Montréal (lot 2). */}
      {s.galerie?.length > 0 && (
        <section className="section-bande section-galerie-service" style={{ background: MARINE }}>
          <div className="container">
            <GaleriePhotos legendes differe defile colonnes={3}
              photos={s.galerie.map((k) => PHOTOS[k]).filter(Boolean).map((p) => ({ ...p, legende: p.nom ? `${p.nom} — ${p.lieu || "Vieux-Montréal"}` : p.legende }))} />
          </div>
        </section>
      )}

      {/* Lot 3 : copropriétés (k01). */}
      {commercial && <Coproprietes />}

      {/* Lot 5 (2026-12-06) : résidence pour aînés (j02, puis j01 et j03). */}
      {commercial && <ResidencesAines />}

      {/* Lot 5 (2026-12-06) : la ligne de toit en glaçons (h01), juste après
          la bande. Les arbres passent au marine pour alterner les fonds. */}
      {residentiel && <LigneDeToitGlacons fond={MARINE_PROFOND} />}

      {/* Lot 3 : l'arbre de Westmount, branche par branche (w02, w01) ;
          lot 6 (2026-12-09) : l'épinette géante en photo principale. */}
      {residentiel && <ArbresBrancheParBranche fond={MARINE} epinette />}

      {commercial && (
        <LienVieuxMontreal
          tag="Fier partenaire des commerces du Vieux-Montréal"
          phrase="Hôtels, restaurants et boutiques du Vieux-Montréal nous confient leurs entrées et leurs vitrines pour les Fêtes."
        />
      )}

      <CeQuiEstCompris compris={s.compris} cadre={s.cadre}
        suite={residentiel ? { href: URL_FR, avant: "Vous aimeriez les garder toute l'année ? ", texte: "Gardez-les toute l'année avec l'éclairage permanent" } : null} />

      {/* Résidentiel : trois avis Google (data/avis-google.js). */}
      {residentiel && <SectionAvis avis={avisPar(AVIS_RESIDENTIEL)} fond={MARINE} />}

      <AvantApres cle={s.paire} />

      {s.appDemo && <div id="application"><AppDemo /></div>}

      {permanent
        ? <Parcours etapes={PERMANENT_FR.parcours.etapes} titre={PERMANENT_FR.parcours.titre} tag={PERMANENT_FR.parcours.tag} />
        : <Parcours />}

      <FaqCourte items={s.faq} max={s.faqMax} visibles={s.faqVisibles}
        titre={permanent ? PERMANENT_FR.faqTitre : `Vos questions — ${s.seoTitle || s.title}`} />

      <PucesVilles titre="Dans votre ville" fond={MARINE_PROFOND} />

      <Reservation source={`Page service — ${s.title}`} redirectSrc="service" serviceInitial={serviceInitial} />
    </>
  );
}
