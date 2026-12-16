import Image from "next/image";
import { flouDe } from "@/components/photos-flou";
import Link from "next/link";
import { CTAButton } from "@/components/ui";
import { HeroPage } from "@/components/sections";
import { BreadcrumbJsonLd } from "@/components/jsonld";
import { cities, inCity, navy, ivory, gold } from "@/components/data";
import { PHOTOS } from "@/components/photos";
import { GALERIE_VIEUX_MONTREAL } from "@/components/vieux-montreal";
import { imageOG } from "@/lib/og";

export const metadata = {
  title: "Zones desservies — Grand Montréal",
  description:
    "Installation de lumières de Noël et d'éclairage architectural dans le Grand Montréal — Blainville, Terrebonne, Saint-Jérôme, Laval, Montréal et Rive-Sud.",
  alternates: { canonical: "/secteur" },
  openGraph: {
    title: "Zones desservies | Solution Lumière de Noël inc.",
    description: "Service complet dans le Grand Montréal — couronne nord, Laval, Montréal et Rive-Sud.",
    url: "/secteur",
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

export default function SecteurIndex() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "/" },
          { name: "Zones desservies", url: "/secteur" },
        ]}
      />

      {/* Le même hero que les pages de ville (HeroPage + montage drone sur
          téléphone, photo sur desktop) : la page n'avait pas de zone d'image. */}
      <HeroPage
        photo={PHOTOS["arbre-enrubanne"]}
        kicker="Zones desservies"
        titre="Du Grand Montréal aux Laurentides"
        phrase="Couronne nord, Laval, Île de Montréal, Rive-Sud — notre territoire couvre la grande région de Montréal. Votre ville n'est pas listée ? Appelez-nous, on dessert un large territoire."
        filAriane={[{ name: "Accueil", href: "/" }, { name: "Zones desservies" }]}
        reserver="/soumission"
        montage
      />

      <section className="snowy" style={{ background: navy }}>
        <div className="container">

          {/* Grille compacte de cartes (2026-12-02) : deux colonnes au
              téléphone au lieu d'un grand bloc par ville. */}
          <ul className="cartes-villes">
            {cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/secteur/${c.slug}`} className="carte-ville">
                  <span className="carte-ville__photo">
                    {c.image && <Image src={c.image} alt={c.imageAlt} fill sizes="(max-width: 767px) 46vw, (max-width: 960px) 50vw, 380px"
                      placeholder="blur" blurDataURL={flouDe(c.image)} style={{ objectFit: "cover" }} />}
                  </span>
                  <span className="carte-ville__corps">
                    <span className="carte-ville__region">{c.regionLabel}</span>
                    <h2 className="carte-ville__nom">Lumières de Noël {inCity(c.name)}</h2>
                  </span>
                </Link>
              </li>
            ))}
            {/* Page de secteur à part, pour les commerces (pas une ville de `cities`). */}
            <li>
              <Link href="/secteur/vieux-montreal" className="carte-ville">
                <span className="carte-ville__photo">
                  <Image src={GALERIE_VIEUX_MONTREAL[0].image} alt={GALERIE_VIEUX_MONTREAL[0].alt} fill
                    sizes="(max-width: 767px) 46vw, (max-width: 960px) 50vw, 380px" style={{ objectFit: "cover" }} />
                </span>
                <span className="carte-ville__corps">
                  <span className="carte-ville__region">Commerces</span>
                  <h2 className="carte-ville__nom">Commerces du Vieux-Montréal</h2>
                </span>
              </Link>
            </li>
          </ul>

          <div className="section-lien" style={{ marginTop: "var(--s-6)" }}>
            <CTAButton href="/soumission" variant="gold">Réserver ma date</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
