import SectionAvis from "@/components/AvisGoogle";
import { avisVille } from "@/data/avis-google";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/jsonld";
import {
  HeroPage, AProposVille, CartesServices, CeQuiEstCompris, Parcours, FaqCourte,
  Reservation, PucesVilles, LienVieuxMontreal,
} from "@/components/sections";
import { PHOTOS, cityHeroPhoto, photosDeVille } from "@/components/photos";
import GaleriePhotos from "@/components/GaleriePhotos";
import { PartenaireVilleMontreal, ArbresBrancheParBranche, RestaurantVieuxTerrebonne } from "@/components/PartenaireVille";
import { SectionTag, SectionTitle } from "@/components/ui";
import { MARINE, MARINE_PROFOND } from "@/components/sections";
import { cities, findCity, inCity, findService } from "@/components/data";
import { imageOG } from "@/lib/og";

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }) {
  const c = findCity(params.city);
  if (!c) return {};
  return {
    title: `Lumières de Noël ${inCity(c.name)}`,
    description: c.metaDescription,
    alternates: { canonical: `/secteur/${c.slug}` },
    openGraph: {
      title: `Installation de lumières de Noël ${inCity(c.name)} | Solution Lumière de Noël inc.`,
      description: c.metaDescription,
      url: `/secteur/${c.slug}`,
      images: [imageOG(cityHeroPhoto(c.slug).src)],
    },
  };
}

// =============================================================================
// LE GABARIT DE VILLE (partie 3)
// =============================================================================
// Le gabarit de service, plus « À propos de {ville} » (les lignes locales
// et la VRAIE photo de la ville) et les trois services en cartes compactes.
//
// ⚠️ LE HERO PORTE UNE PHOTO GÉNÉRIQUE, ET C'EST VOULU. La photo de la
// ville vit dans « À propos » : la mettre aussi en haut montrerait la même
// maison deux fois sur une page. Et la bande de photos du service n'est pas
// reprise ici : elle nomme d'autres villes, et une page de ville ne montre
// jamais la maison d'ailleurs (check-photos, check-pages-locales).
// =============================================================================
export default function CityPage({ params }) {
  const c = findCity(params.city);
  if (!c) return notFound();
  const residentiel = findService("lumieres-de-noel-residentiel");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "/" },
          { name: "Zones desservies", url: "/secteur" },
          { name: c.name, url: `/secteur/${c.slug}` },
        ]}
      />

      <HeroPage
        photo={PHOTOS["arbre-enrubanne"]}
        kicker={c.regionLabel}
        titre={`Lumières de Noël ${inCity(c.name)}`}
        phrase={c.intro}
        filAriane={[{ name: "Accueil", href: "/" }, { name: "Secteurs", href: "/secteur" }, { name: c.name }]}
        montage
        ici={{ avis: avisVille(c.slug).length > 0, "ville-de-montreal": c.slug === "montreal" }}
      />

      {/* Terrebonne, lot 5 (2026-12-06) : un vrai chantier commercial de la
          ville, haut dans la page — le Restaurant Le Vieux Terrebonne (photos
          SITUÉES ; t01 est aussi la carte commerciale de la page). */}
      {c.slug === "terrebonne" && <RestaurantVieuxTerrebonne />}


      {/* Saison 2026 (2026-11-24) : les vraies images tournées DANS cette
          ville (drone et appareil photo), au format naturel. Rien quand on n'a
          rien tourné ici — jamais les images d'une autre ville. */}
      {photosDeVille(c.slug).length > 0 && (
        <section style={{ background: MARINE_PROFOND }} aria-labelledby="saison-ville">
          <div className="container">
            <div className="section-entete">
              <SectionTag dark>Saison 2026 — {c.name}</SectionTag>
              <SectionTitle light id="saison-ville" style={{ margin: "0 auto 14px" }}>Nos installations {inCity(c.name)}</SectionTitle>
              <p className="section-phrase" style={{ margin: "0 auto" }}>
                Images tournées à l’automne 2026, au drone et à l&apos;appareil photo, sur des propriétés que nous avons décorées {inCity(c.name)}.
              </p>
            </div>
            <GaleriePhotos photos={photosDeVille(c.slug)} colonnes={4} defile />
          </div>
        </section>
      )}

      {/* Montréal, lot 3 (2026-12-02) : les arbres de la Ville de Montréal
          (Ahuntsic-Cartierville), puis le résidentiel — l'arbre de Westmount,
          une ville de l'île (photos SITUÉES, zone « montreal »). */}
      {c.slug === "montreal" && <PartenaireVilleMontreal />}
      {c.slug === "montreal" && <ArbresBrancheParBranche tag="Résidentiel à Montréal" />}

      <AProposVille ville={c} />

      {/* Montréal : les commerces du Vieux-Montréal ont leur page. */}
      {c.slug === "montreal" && (
        <LienVieuxMontreal
          tag="Commerces du Vieux-Montréal"
          phrase="Hôtels, restaurants et boutiques du Vieux-Montréal et du Vieux-Port : décors des Fêtes posés hors de vos heures d'ouverture."
        />
      )}

      <CartesServices ville={c} />

      <CeQuiEstCompris compris={residentiel.compris} />

      {/* Trois avis Google (les six villes d'origine, en rotation : deux
          pages voisines ne montrent pas les mêmes). Aucun ne dit venir de
          cette ville — data/avis-google.js. */}
      <SectionAvis avis={avisVille(c.slug)} fond={MARINE} />

      <Parcours />

      <FaqCourte items={c.faq} titre={`Vos questions sur ${c.name}`} tag={`FAQ — ${c.name}`} />

      <PucesVilles exclure={c.slug} titre="Autres zones desservies" />

      {/* La ville de la page voyage dans la source : Yahir voit d'où vient
          la fiche sans avoir à deviner. */}
      <Reservation source={`Page ville — ${c.name}`} redirectSrc="ville" />
    </>
  );
}
