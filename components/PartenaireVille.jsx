import Link from "next/link";
import { SectionTag, SectionTitle } from "@/components/ui";
import PhotoCadree from "@/components/PhotoCadree";
import ApresChargement from "@/components/ApresChargement";
import { PHOTOS } from "@/components/photos";

// =============================================================================
// Lot 3 (2026-12-02) : trois blocs photo réutilisables
// =============================================================================
//   · <PartenaireVilleMontreal />          — page commerciale (haut de page),
//     /secteur/montreal ; `compact` : la bande de confiance de l'accueil (une
//     ligne, une photo, un lien vers la page commerciale) ;
//   · <ArbresBrancheParBranche />           — service résidentiel, /secteur/montreal ;
//   · <Coproprietes />                      — page commerciale.
//   · lot 5 (2026-12-06), en fin de fichier : <RestaurantVieuxTerrebonne />,
//     <ResidencesAines />, <LigneDeToitGlacons />.
//
// Ville de Montréal : on dit SEULEMENT qu'on illumine des arbres pour la Ville
// de Montréal dans Ahuntsic-Cartierville. Texte seulement : aucun logo, aucun
// blason, aucun chiffre, aucune date, aucune citation.
// m03 (parc de Mésy) est floue : toujours en VIGNETTE (`petite` au registre).
//
// Toutes les images partent après `load` (ApresChargement) : ces blocs sont
// sous un hero et ne doivent pas disputer la bande passante à l'image LCP
// (CLAUDE.md, « Images juste sous le hero : après load »). La place est
// réservée par la boîte ; un <noscript><img> garde l'image dans le HTML.
// =============================================================================

export const TITRE_VILLE_MONTREAL = "Fier partenaire de la Ville de Montréal";
const LIGNE_VILLE_MONTREAL = "Illumination des espaces publics d'Ahuntsic-Cartierville : Aréna Ahuntsic et parc de Mésy.";

/** Une photo du registre dans une boîte à taille fixée par le CSS, après `load`. */
function Photo({ cle, sizes, portraitSi = null, format = "paysage", legende = true, texte = null, className = "" }) {
  const p = PHOTOS[cle];
  if (!p) return null;
  const repli = (format === "portrait" ? p.portrait : p.paysage) || p.src;
  return (
    <figure className={`lot3-photo ${className}`}>
      <ApresChargement reserve={
        <noscript><img src={repli} alt={p.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></noscript>
      }>
        <PhotoCadree photo={p} format={format} portraitSi={portraitSi} sizes={sizes} />
      </ApresChargement>
      {legende && (texte || p.legende) && <figcaption>{texte || p.legende}</figcaption>}
    </figure>
  );
}

export function PartenaireVilleMontreal({ fond = "#0A1524", compact = false }) {
  if (compact) {
    return (
      <section id="ville-de-montreal" className="bande-accueil lot3-ville lot3-ville--compact" style={{ background: fond }} aria-labelledby="partenaire-vdm">
        <div className="container lot3-ville__compact">
          <Photo cle="s26-vdm-arena-nacelle" legende={false} className="lot3-ville__photo-compacte"
            sizes="(max-width: 760px) 100vw, 560px" />
          <div>
            <SectionTag dark>Espaces publics</SectionTag>
            <SectionTitle light id="partenaire-vdm" style={{ margin: "0 0 14px" }}>{TITRE_VILLE_MONTREAL}</SectionTitle>
            <p className="section-phrase" style={{ margin: "0 0 18px", textAlign: "left" }}>{LIGNE_VILLE_MONTREAL}</p>
            <p className="section-lien" style={{ margin: 0, textAlign: "left" }}>
              <Link href="/services/lumieres-de-noel-commercial">Voir nos installations commerciales et municipales →</Link>
            </p>
          </div>
        </div>
      </section>
    );
  }
  const mesy = PHOTOS["s26-vdm-parc-de-mesy"];
  return (
    <section id="ville-de-montreal" className="lot3-ville" style={{ background: fond }} aria-labelledby="partenaire-vdm">
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>Ville de Montréal · Ahuntsic-Cartierville</SectionTag>
          <SectionTitle light id="partenaire-vdm" style={{ margin: "0 auto 14px" }}>{TITRE_VILLE_MONTREAL}</SectionTitle>
          <p className="section-phrase" style={{ margin: "0 auto" }}>{LIGNE_VILLE_MONTREAL}</p>
        </div>
        <div className="lot3-ville__grille">
          {/* La nacelle d'abord : c'est elle qui montre la hauteur. */}
          <Photo cle="s26-vdm-arena-nacelle" className="lot3-ville__nacelle"
            sizes="(max-width: 760px) 100vw, 760px" />
          {/* Les épinettes : 4:5 dans la colonne haute de l'ordinateur, 16:9 au téléphone. */}
          <Photo cle="s26-vdm-arena-epinettes" className="lot3-ville__epinettes"
            portraitSi="(min-width: 761px)" sizes="(max-width: 760px) 50vw, 380px" />
          {/* La vignette du parc de Mésy : dans la grille (pleine rangée au
              bureau, à côté des épinettes au téléphone). Floue : jamais en grand. */}
          {mesy && (
            <div className="lot3-ville__vignette">
              <Photo cle="s26-vdm-parc-de-mesy" legende={false} className="lot3-ville__mesy" sizes="200px" />
              <p>{mesy.legende} : épinettes illuminées pour la Ville de Montréal.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// `epinette` (2026-12-09, service résidentiel seulement) : l'épinette géante
// illuminée du pied à la cime (lot 6, a01) devient la photo PRINCIPALE du bloc,
// devant l'arbre de Westmount — le bloc était revenu à deux photos au retrait
// du lot 4 (2026-12-07). /secteur/montreal garde ses deux photos de Westmount.
export function ArbresBrancheParBranche({ fond = "#060E18", tag = "Arbres", epinette = false }) {
  return (
    <section className="lot3-arbres" style={{ background: fond }} aria-labelledby="branche-par-branche">
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>{tag}</SectionTag>
          <SectionTitle light id="branche-par-branche" style={{ margin: "0 auto 14px" }}>Arbres illuminés branche par branche</SectionTitle>
          <p className="section-phrase" style={{ margin: "0 auto" }}>
            Le tronc et chaque branche maîtresse enrubannés un à un : l&apos;arbre se dessine dans la nuit, même sans ses feuilles.
          </p>
        </div>
        <div className={`lot3-arbres__grille${epinette ? " lot3-arbres__grille--epinette" : ""}`}>
          {epinette && (
            <Photo cle="s26-epinette-geante" format="portrait" className="lot3-arbres__epinette"
              sizes="(max-width: 767px) 50vw, 440px" />
          )}
          <Photo cle="s26-westmount-arbre" format="portrait" className="lot3-arbres__principale"
            sizes="(max-width: 760px) 100vw, 560px" />
          <Photo cle="s26-westmount-arbre-large" format="portrait" className="lot3-arbres__large"
            sizes="(max-width: 760px) 100vw, 560px" />
        </div>
      </div>
    </section>
  );
}

export function Coproprietes({ fond = "#060E18" }) {
  const p = PHOTOS["s26-condos-sapin"];
  if (!p) return null;
  return (
    <section className="lot3-copros" style={{ background: fond }} aria-labelledby="coproprietes">
      <div className="container lot3-copros__corps">
        <Photo cle="s26-condos-sapin" format="portrait" className="lot3-copros__photo"
          sizes="(max-width: 760px) 100vw, 420px" />
        <div>
          <SectionTag dark>Immeubles</SectionTag>
          <SectionTitle light id="coproprietes" style={{ margin: "0 0 14px" }}>Copropriétés et gestionnaires immobiliers</SectionTitle>
          <p className="section-phrase" style={{ margin: 0, textAlign: "left" }}>
            Sapins des espaces communs, entrées et façades d&apos;immeubles : on conçoit, on installe, on entretient pendant la saison et on retire en janvier, avec un seul interlocuteur.
          </p>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// Lot 5 (2026-12-06) : trois blocs — un par page
// =============================================================================
//   · <RestaurantVieuxTerrebonne /> — /secteur/terrebonne, juste sous le hero :
//     un vrai chantier commercial DE la ville. t01 en grand (l'entière : toute
//     la ligne de toit), t02 à côté (le coin, le balcon, l'enseigne) ;
//   · <ResidencesAines />          — page commerciale, après les copropriétés :
//     j02 en grand (4:5 : les cèdres, la clôture, notre pancarte), j01 et j03
//     en galerie. Section À PART de `.lot3-copros` (le robot QA y compte une
//     seule image, k01) ;
//   · <LigneDeToitGlacons />       — service résidentiel, après la bande : h01,
//     légendée « Lumières en glaçons ». Section à part de `.bande-photos` et
//     de `.lot3-arbres` (le robot QA compte leurs images).
// On ne dit que ce qui se voit sur les photos : aucun chiffre, aucune date,
// aucune citation ; aucune ville pour la résidence ni pour la maison.
// Images après `load` (ApresChargement), comme tous les blocs sous un hero.
export function RestaurantVieuxTerrebonne({ fond = "#060E18" }) {
  if (!PHOTOS["s26-vieux-terrebonne-toiture"]) return null;
  return (
    <section id="restaurant-vieux-terrebonne" className="lot5-resto" style={{ background: fond }} aria-labelledby="vieux-terrebonne">
      <div className="container lot5-resto__grille">
        <div className="lot5-resto__texte">
          <SectionTag dark>Commercial à Terrebonne</SectionTag>
          <SectionTitle light id="vieux-terrebonne" style={{ margin: "0 0 14px" }}>Restaurant Le Vieux Terrebonne, toiture et balcon illuminés</SectionTitle>
          <p className="section-phrase" style={{ margin: 0, textAlign: "left" }}>
            Un chantier d&apos;ici : toute la ligne de toit du restaurant, parapets arrondis compris, soulignée d&apos;ampoules blanc chaud, et la balustrade du balcon garnie de mini-lumières.
          </p>
          <p className="section-lien" style={{ margin: "18px 0 0", textAlign: "left" }}>
            <Link href="/services/lumieres-de-noel-commercial">Voir le service commercial →</Link>
          </p>
        </div>
        {/* Téléphone : les deux photos en UNE rangée qu'on glisse (hauteur fixe,
            photo entière), pour tenir la page en 8 écrans. Ordinateur : la
            rangée s'efface (`display: contents`), la grille place les photos. */}
        <div className="lot5-rangee">
          <Photo cle="s26-vieux-terrebonne-toiture" format="entiere" className="lot5-resto__principale"
            sizes="(max-width: 760px) 82vw, 680px" />
          <Photo cle="s26-vieux-terrebonne-coin" format="entiere" className="lot5-resto__coin"
            sizes="(max-width: 760px) 100vw, 450px" />
        </div>
      </div>
    </section>
  );
}

// Même fond que « Copropriétés », sans marge du haut : les deux blocs
// « immeubles » se lisent comme une seule bande.
export function ResidencesAines({ fond = "#060E18" }) {
  const p = PHOTOS["s26-residence-cedres"];
  if (!p) return null;
  return (
    <section className="lot5-residences" style={{ background: fond }} aria-labelledby="residences-aines">
      <div className="container lot5-residences__corps">
        <div className="lot5-residences__texte">
          <SectionTag dark>Milieux de vie</SectionTag>
          <SectionTitle light id="residences-aines" style={{ margin: "0 0 14px" }}>Résidences pour aînés et immeubles</SectionTitle>
          <p className="section-phrase" style={{ margin: 0, textAlign: "left" }}>
            Aux Résidences Le Jour &amp; la Nuit, Pavillon Sainte-Marie : grands cèdres enrubannés, toiture et clôture illuminées.
          </p>
        </div>
        {/* 4:5 : presque l'entière — les cèdres, la clôture et notre pancarte. */}
        {/* Téléphone : j02, j01 et j03 en UNE rangée qu'on glisse (la page
            commerciale doit tenir en 8 écrans). */}
        <div className="lot5-rangee">
          <Photo cle="s26-residence-cedres" format="portrait" className="lot5-residences__principale"
            sizes="(max-width: 760px) 45vw, 460px" />
          <div className="lot5-residences__galerie">
            <Photo cle="s26-residence-enseigne" className="lot5-residences__vignette" sizes="(max-width: 760px) 90vw, 300px" />
            <Photo cle="s26-residence-entree" className="lot5-residences__vignette" sizes="(max-width: 760px) 90vw, 300px" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function LigneDeToitGlacons({ fond = "#060E18" }) {
  if (!PHOTOS["s26-glacons-portique"]) return null;
  return (
    <section className="lot5-glacons" style={{ background: fond }} aria-labelledby="ligne-de-toit-glacons">
      <div className="container lot5-glacons__corps">
        <Photo cle="s26-glacons-portique" className="lot5-glacons__photo"
          sizes="(max-width: 760px) 100vw, 640px" />
        <div>
          <SectionTag dark>Styles de ligne de toit</SectionTag>
          <SectionTitle light id="ligne-de-toit-glacons" style={{ margin: "0 0 14px" }}>Ampoules alignées ou lumières en glaçons</SectionTitle>
          <p className="section-phrase" style={{ margin: 0, textAlign: "left" }}>
            La ligne de toit se souligne d&apos;ampoules alignées, comme sur la maison du haut de la page, ou de lumières en glaçons, comme ici, où elles bordent aussi le portique.
          </p>
        </div>
      </div>
    </section>
  );
}
