// =============================================================================
// LES SECTIONS DES PAGES INTÉRIEURES — un seul système, celui de l'accueil
// =============================================================================
// Avant (audit d'octobre 2026) : l'accueil était sombre, photographique et
// calme ; chaque page de service, de ville, ville × service et de blog
// basculait après le hero dans un DOCUMENT blanc ou crème — du texte, une
// ou deux photos, une liste de villes qui remplissait un écran de
// téléphone, et un formulaire de 8 à 11 champs. Un autre site, plus vieux.
//
// Ici, les blocs que toutes ces pages partagent. Une page les ASSEMBLE ;
// elle ne les restyle pas. Trois règles :
//
//   1. FOND MARINE PARTOUT (#0A1524, ou #060E18 pour alterner). Le crème
//      (#F0EADE) est pour le texte et le bouton principal ; l'ambre
//      (#F0BA54) pour la lumière et les petites étiquettes. Aucune section
//      blanche — scripts/check-theme-sombre.mjs le mesure page par page.
//   2. LES CLASSES DE L'ACCUEIL, PAS DES COPIES. `.hero-section`,
//      `.section-entete`, `.offre`, `.frise` : le mouvement (FestiveLayer)
//      et la respiration mobile s'y appliquent sans rien ajouter.
//   3. UNE PAGE DE VILLE NE MONTRE QUE SA VILLE. Les photos SITUÉES d'une
//      autre ville n'entrent jamais dans un gabarit de ville
//      (check-pages-locales le vérifie sur le rendu).
// =============================================================================
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { CTAButton, SectionTag, SectionTitle, FaqAccordion, Breadcrumb } from "@/components/ui";
import HeroVideo from "@/components/HeroVideo";
import { MEDIA_PORTRAIT, MEDIA_PAYSAGE, HERO_MONTAGES } from "@/lib/hero-media";
import QuoteForm from "@/components/QuoteForm";
import BandeConfiance from "@/components/BandeConfiance";
import Repliable from "@/components/Repliable";
import AmbiancesPermanent from "@/components/AmbiancesPermanent";
import HowItWorks from "@/components/HowItWorks";
import RevelationLumiere from "@/components/RevelationLumiere";
import { CadreAmpouleOffre } from "@/components/CadreAmpoule";
import { PHOTOS, paireAvantApres, carteServiceVille } from "@/components/photos";
import { flouDe } from "@/components/photos-flou";
import ApresChargement from "@/components/ApresChargement";
import PhotoCadree from "@/components/PhotoCadree";
import { company, cities, services, inCity, cleService, AMBIANCES_PERMANENT } from "@/components/data";

export const MARINE = "#0A1524";
export const MARINE_PROFOND = "#060E18";

// ── 1 · Le hero ──────────────────────────────────────────────────────────
// Le hero de l'accueil, en plus court : photo réelle pleine largeur, un H1,
// une phrase, deux boutons. `.hero-section` lui donne la même
// guirlande que l'accueil, et le même premier écran sans animation.
// La ligne de preuve est la même : le prix et le
// territoire (plus d'avis d'une autre entreprise).
//
// `montage` : un hero vidéo, comme l'accueil. `true` = le montage drone de
// l'accueil (pages de secteur) ; sinon un montage de lib/hero-media.js
// (`MONTAGES.vieuxMontreal` : page commerciale et /secteur/vieux-montreal).
// Chaque format a son affiche (image LCP, <picture>) puis sa vidéo après
// `load` (HeroVideo.jsx) — une seule vidéo par visiteur. `photo` ne sert
// alors plus à l'écran (seulement à l'OG de la page).
// Sans `montage`, rien ne change (blog, ville × service, services sans vidéo)
// — sauf qu'une photo qui a ses recadrages (saison 2026) montre son 16:9 sur
// un écran large et son 4:5 sur un écran vertical (PhotoCadree).
// `prixDepart={false}` : la ligne de faits sans « À partir de 1 000 $ » (ce prix
// est celui des lumières SAISONNIÈRES ; le permanent est sur soumission).
// `ligne` : remplace toute la ligne de faits (version anglaise).
export function HeroPage({ photo, kicker, titre, phrase, filAriane = null, reserver = "#reserver", preuve = true, montage = false, videoSurDemande = false, boutons = null, confiance = true, ici = {}, prixDepart = true, ligne = null }) {
  let affiches = null;
  const m = montage === true ? HERO_MONTAGES : montage || null;
  if (m) {
    // Un seul alt pour les deux affiches : celui du montage.
    const commun = { alt: m.alt, fill: true, priority: true, sizes: "100vw" };
    const { props: { srcSet: srcSetPortrait } } = getImageProps({ ...commun, src: m.portrait.affiche });
    const { props: img } = getImageProps({ ...commun, src: m.paysage.affiche });
    affiches = (
      <>
        <picture>
          <source media={MEDIA_PORTRAIT} srcSet={srcSetPortrait} sizes="100vw" />
          <img {...img} style={{ ...img.style, objectFit: "cover" }} />
        </picture>
        <HeroVideo montages={m} surDemande={videoSurDemande} />
      </>
    );
  }
  return (
    <>
    <section className={`hero-section hero-section--page${m === HERO_MONTAGES ? " hero-section--maison" : ""}`} data-barre-ancre>
      {affiches}
      {photo && !affiches && (
        // Le hero est sous un voile sombre : qualité 65, et au téléphone
        // 85vw (un écran de 390 px à densité 3 reçoit la variante de
        // 1 080 px au lieu de 1 440) — l'image LCP pèse moins que celle
        // qu'elle remplace, sans différence visible sous le voile.
        <PhotoCadree photo={photo} priority sizes="100vw" quality={photo.portrait ? 65 : undefined}
          portraitSi={MEDIA_PORTRAIT} paysageSi={MEDIA_PAYSAGE} sizesPortrait="85vw" />
      )}
      <div className="hero-voile" aria-hidden="true" />
      <div className="hero-container" style={{ position: "relative", width: "100%" }}>
        <div className="hero-texte">
          {filAriane && <Breadcrumb items={filAriane} dark />}
          {kicker && <div className="hero-eyebrow">{kicker}</div>}
          <h1 className="hero-h1 hero-h1--page">{titre}</h1>
          {phrase && <p className="hero-phrase">{phrase}</p>}
          <div className="hero-boutons" data-gabarit>
            {/* `boutons` : une page pour les commerces n'envoie pas vers le
                simulateur de maison. Sans la prop, les deux portes du site. */}
            {boutons ?? (
              <>
                <CTAButton href={reserver} variant="creme">Réserver ma date</CTAButton>
                <CTAButton href="/simulateur" variant="outlineCreme" className="bouton--lien-mobile">Voir ma maison illuminée</CTAButton>
              </>
            )}
          </div>
          {preuve && (
            <p className="hero-ligne" data-gabarit>
              {ligne ? ligne.map((t, i) => <span key={t} className={i === 0 ? "masque-mobile" : undefined}>{t}</span>) : (
                <>
                  <span className="masque-mobile">Équipe locale · résidentiel et commercial</span>
                  {prixDepart && <span>À partir de {company.priceFrom}</span>}
                  <span>Rive-Nord · Montréal · Rive-Sud</span>
                </>
              )}
            </p>
          )}
        </div>
      </div>
    </section>
    {/* La bande de confiance, juste sous le hero (texte, aucun logo). */}
    {confiance && <BandeConfiance ici={ici} />}
    </>
  );
}

// ── 2 · La bande de photos ───────────────────────────────────────────────
// Trois VRAIES photos du service. Une légende de ville seulement si la
// photo est située (elle seule a le droit de nommer un lieu) ; une photo
// générique peut porter sa `legende` — ce qu'on y a installé, jamais un lieu.
export function BandePhotos({ cles, legende = true, fond = MARINE }) {
  const photos = cles.map((k) => ({ cle: k, ...PHOTOS[k] })).filter((p) => p.src);
  if (!photos.length) return null;
  return (
    <section className="section-bande" style={{ background: fond }}>
      <div className="container">
        <div className={`bande-photos bande-photos--${photos.length}`}>
          {photos.map((p, i) => (
            <figure key={p.cle} className="bande-photo">
              {/* Téléphone : la première en pleine largeur, les suivantes
                  côte à côte (50vw) — elles demandaient 100vw elles aussi. */}
              {/* Après `load` : la bande est sous le hero, elle ne doit pas
                  disputer la bande passante à l'image LCP (ApresChargement). */}
              <ApresChargement reserve={<noscript><img src={p.paysage || p.src} alt={p.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></noscript>}>
                <PhotoCadree photo={p} sizes={`(max-width: 640px) ${i === 0 ? "100vw" : "50vw"}, (max-width: 1100px) 50vw, 400px`} />
              </ApresChargement>
              {legende && (p.ville || p.legende) && <figcaption>{p.ville || p.legende}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 3 · Ce qui est compris ───────────────────────────────────────────────
// Le bloc de l'offre de l'accueil (`.offre`) : le texte à gauche, la liste
// et le prix à droite, au bas de ce qu'il achète.
// `cadre` : clé d'une photo de PHOTOS à montrer dans le cadre « ampoule »
// (components/CadreAmpoule.jsx) — la page commerciale seulement, pour l'instant.
// `suite` : { href, avant, texte } — une ligne de lien sous le bouton (service
// résidentiel → éclairage permanent, « gardez-les toute l'année », 2026-12-09).
export function CeQuiEstCompris({ compris, titre = "Ce qui est compris", tag = "Forfait tout inclus", fond = MARINE_PROFOND, cadre = null, bouton = { href: "#reserver", texte: "Réserver ma date" }, suite = null }) {
  if (!compris) return null;
  const photoCadre = cadre ? PHOTOS[cadre] : null;
  return (
    <section style={{ background: fond }}>
      {/* Téléphone : ici le bloc prix (« Sur soumission » + bouton) est plus
          court que sur l'accueil ; une ampoule à 47 % monterait à côté des
          lignes de la liste et toucherait leur texte (mesuré à 390 et 430).
          46 % plafonnés à 180 px : la plus grande taille sans chevauchement. */}
      <div
        className={`container offre${photoCadre ? " offre--cadre offre--cadre-bas" : ""}`}
        style={photoCadre ? { "--ampoule-mobile": "min(46vw, 180px)" } : undefined}
      >
        <div className="offre-intro">
          <SectionTag dark>{tag}</SectionTag>
          <SectionTitle light style={{ margin: "0 0 20px" }}>{titre}</SectionTitle>
          {compris.texte && <p className="offre-texte">{compris.texte}</p>}
        </div>
        {photoCadre && (
          <div className="offre-cadre">
            <CadreAmpouleOffre photo={photoCadre} fond={fond} />
          </div>
        )}
        <div className="offre-colonne">
          <ul className="offre-liste">
            {compris.items.map((t) => (
              <li key={t}><span className="bulb" aria-hidden="true" />{t}</li>
            ))}
          </ul>
          <p className="offre-prix">
            <strong>{compris.prix}</strong>
            <span>{compris.prixNote}</span>
          </p>
          <CTAButton href={bouton.href} variant="creme">{bouton.texte}</CTAButton>
          {suite && (
            <p className="offre-renouvellement offre-suite-lien">
              {suite.avant}<Link href={suite.href}>{suite.texte}&nbsp;→</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// ── 4 · Le comparateur ───────────────────────────────────────────────────
// Seulement sur une VRAIE paire (la vraie photo + sa simulation sans
// lumières), et seulement là où elle est pertinente : aucun gabarit ne
// montre un avant/après qui n'existe pas.
export function AvantApres({ cle, fond = MARINE }) {
  const paire = cle ? paireAvantApres(cle) : null;
  // La ville vient de la photo RÉELLE de la paire, jamais d'un texte écrit
  // à côté : c'est elle qui porte l'affirmation « installation réelle ».
  const ville = paire?.apres?.ville;
  if (!paire || !ville) return null;
  return (
    <section style={{ background: fond }}>
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>Avant / après</SectionTag>
          <SectionTitle light style={{ margin: 0 }}>Glissez pour voir la différence</SectionTitle>
          <p className="section-phrase">Un vrai chantier. Le côté gauche est une simulation, le côté droit la photo de l&apos;installation.</p>
        </div>
        <RevelationLumiere
          photo={paire.apres}
          photoAvant={paire.avant}
          etiquetteAvant="Avant (simulation)"
          etiquetteApres={`Après — installation réelle, ${ville}`}
          altAvant="La même résidence, sans aucune lumière de Noël — simulation"
          altApres={`La même résidence avec l'installation réelle de lumières de Noël, à ${ville}`}
          legende={`${ville} — glissez pour voir la différence`}
        />
      </div>
    </section>
  );
}

// ── 5 · Le parcours ──────────────────────────────────────────────────────
// `data-gabarit` : de l'INTERFACE répétée à dessein (boutons, ligne de
// preuve, frise, en-tête de réservation). check-pages-locales l'exclut de sa
// mesure de texte commun — et seulement elle : les blocs rédigés (ce qui est
// compris, À propos, FAQ) restent comptés.
// `etapes` / `titre` / `tag` : un autre parcours (éclairage permanent : appel,
// conception, installation, application, suivi — aucun retrait).
export function Parcours({ etapes = null, titre = null, tag = null }) {
  return <div data-gabarit><HowItWorks variant="trois" etapes={etapes} titre={titre} tag={tag} /></div>;
}

// ── 6 · La FAQ ───────────────────────────────────────────────────────────
// Cinq questions au plus : au-delà, on ne répond plus, on remplit. Le
// JSON-LD FAQPage reprend exactement les questions affichées.
export const FAQ_MAX = 5;
// `max` / `visibles` (éclairage permanent, 2026-12-09) : 12 questions, 5
// montrées puis « Voir toutes les questions » — les 12 sont dans le HTML et
// dans le JSON-LD, qui reprend exactement les questions de la page.
export function FaqCourte({ items, titre = "Vos questions", tag = "Questions fréquentes", fond = MARINE_PROFOND, max = FAQ_MAX, visibles = null, toutesLibelle }) {
  if (!items?.length) return null;
  const q = items.slice(0, max);
  return (
    <section style={{ background: fond }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: q.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>{tag}</SectionTag>
          <SectionTitle light style={{ margin: 0 }}>{titre}</SectionTitle>
        </div>
        <FaqAccordion items={q} dark visibles={visibles} toutesLibelle={toutesLibelle} />
      </div>
    </section>
  );
}

// ── 7 · La réservation — LE formulaire court ─────────────────────────────
// La même `QuoteForm` que l'accueil, en variante sombre. `source` dit à
// Yahir de quelle page vient la fiche.
export function Reservation({ source, redirectSrc, serviceInitial = null, titre = "Réservez votre date", fond = MARINE }) {
  return (
    <section id="reserver" className="section-reserver" style={{ background: fond }}>
      <div className="container bloc-formulaire">
        <div className="section-entete" data-gabarit>
          <SectionTag dark>Réservation</SectionTag>
          <SectionTitle light style={{ margin: "0 auto 14px" }}>{titre}</SectionTitle>
          <p className="section-phrase">
            Nous confirmons votre place et votre prix après un court appel.
          </p>
        </div>
        <QuoteForm source={source} redirectSrc={redirectSrc} serviceInitial={serviceInitial} variante="sombre" />
        <p className="bloc-formulaire__pied bloc-formulaire__pied--sombre" data-gabarit>
          Vous préférez parler à quelqu&apos;un ? <a href={company.phoneHref} aria-label={company.phoneAria}>{company.phoneVanity}</a>
        </p>
      </div>
    </section>
  );
}

// ── 8 · Les villes, en une rangée ────────────────────────────────────────
// Remplace la liste « Zones desservies » qui prenait un écran entier sur
// téléphone. Une ligne qui défile de côté sur téléphone ; chaque pastille
// mène à la page de la ville.
export function PucesVilles({ exclure = null, titre = "Aussi dans votre secteur", fond = MARINE }) {
  const villes = cities.filter((c) => c.slug !== exclure);
  return (
    <section className="section-puces" style={{ background: fond }}>
      <div className="container">
        <p className="puces-titre">{titre}</p>
        <ul className="puces-villes">
          {villes.map((c) => (
            <li key={c.slug}>
              {/* Toujours la page de la ville : les pages ville × service n'existent
                  plus (301 depuis le 2026-12-01). */}
              <Link href={`/secteur/${c.slug}`}>{c.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── 9 · À propos de la ville ─────────────────────────────────────────────
// Les lignes locales (data.js) et le visuel de la zone : sa vraie photo, ou
// une photo d'une ville DE la zone, ou une générique sans légende.
export function AProposVille({ ville, fond = MARINE }) {
  const ph = ville.image ? { src: ville.image, alt: ville.imageAlt } : null;
  return (
    <section style={{ background: fond }}>
      <div className={`container apropos${ph ? "" : " apropos--sans-photo"}`}>
        <div>
          <SectionTag dark>{ville.regionLabel}</SectionTag>
          <SectionTitle light style={{ margin: "0 0 20px" }}>À propos de {ville.name}</SectionTitle>
          {/* Téléphone : le premier paragraphe, puis « Lire la suite » — le
              reste du texte local reste dans le HTML (Repliable.jsx). */}
          <Repliable
            debut={<p className="offre-texte">{ville.local[0]}</p>}
            suite={<>
              {ville.local.slice(1).map((l, i) => <p key={i} className="offre-texte">{l}</p>)}
              <p className="offre-texte">{ville.slug === "rive-sud" ? (
                <>
                  À <Link href="/secteur/brossard">Brossard</Link>, on planifie la pose sur les vitrines du boulevard Taschereau en dehors des heures d’ouverture.
                  À <Link href="/secteur/longueuil">Longueuil</Link> et à <Link href="/secteur/boucherville">Boucherville</Link>, on adapte le tracé aux corniches des maisons anciennes comme aux façades plus récentes.
                </>
              ) : ville.body}</p>
              {ville.langues && <p className="offre-texte service-langues" lang="fr"><Link href="/en/christmas-light-installation">{company.serviceLangues} →</Link></p>}
            </>}
          />
        </div>
        {ph && (
          <figure className="apropos-photo">
            <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 900px) 100vw, 520px"
              placeholder={flouDe(ph.src) ? "blur" : "empty"} blurDataURL={flouDe(ph.src)}
              style={{ objectFit: "cover" }} />
            {/* La légende ne nomme que le lieu VRAI de la photo — « Mercier —
                Rive-Sud » ; rien du tout sous une générique (Laval). */}
            {ville.legende && <figcaption>{ville.legende}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}

// ── 10 · Les trois services d'une ville, en cartes compactes ─────────────
// Remplace « Nos services à {ville} » en grande liste empilée. Les photos
// sont des GÉNÉRIQUES : la photo de la ville est déjà dans « À propos », et
// celle d'une autre ville n'a rien à faire ici. Elles CHANGENT d'une ville à
// l'autre (components/photos.js → carteServiceVille) : les six pages
// montraient les trois mêmes.
// L'alt décrit la photo : le texte de la carte parle du service dans la
// ville, pas de la maison qu'on voit.
// Téléphone : la photo est une colonne étroite et haute à gauche du texte —
// c'est le 4:5 qui s'y loge, à 34 % de la largeur.
export function CartesServices({ ville, fond = MARINE_PROFOND }) {
  return (
    <section style={{ background: fond }}>
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>Nos services {inCity(ville.name)}</SectionTag>
          <SectionTitle light style={{ margin: 0 }}>Pour chaque type de propriété</SectionTitle>
        </div>
        <ul className="cartes-services">
          {services.map((s) => {
            const cle = cleService(s.slug);
            const ph = carteServiceVille(cle, ville.slug);
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="carte-service">
                  <span className="carte-service__photo">
                    <PhotoCadree photo={ph} portraitSi="(min-width: 768px) and (max-width: 900px)"
                      sizes="(max-width: 767px) 74vw, (max-width: 900px) 34vw, 380px" />
                  </span>
                  <span className="carte-service__corps">
                    <span className="carte-service__titre">{(cle === "permanent" && ville.ancrePermanent) || s.seoTitle || s.title}</span>
                    <span className="carte-service__note">{ville.parService[cle]}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// ── 11 · Une maison, toutes les ambiances (éclairage permanent) ──────────
// La carte animée de /realisations, en tête de la page du permanent : la
// même façade passe d'une couleur à l'autre (deux ambiances depuis le
// 2026-12-09). Plus prioritaires : « En bref » passe maintenant juste sous le
// hero, la carte n'est plus au premier écran.
// `traduction` (version anglaise) : { phrase, libelleChoix, photos: { cle: { alt, couleur } } }.
export function SectionAmbiances({ fond = MARINE, traduction = null }) {
  const photos = traduction
    ? AMBIANCES_PERMANENT.map((p) => ({ ...p, ...(traduction.photos[p.cle] || {}) }))
    : AMBIANCES_PERMANENT;
  return (
    <section className="section-bande" style={{ background: fond }}>
      <div className="container">
        <div className="carte-ambiances">
          <AmbiancesPermanent photos={photos} libelleChoix={traduction?.libelleChoix}
            sizes="(max-width: 1180px) 100vw, 1132px" />
        </div>
        <p className="section-phrase" style={{ textAlign: "center" }}>
          {traduction ? traduction.phrase : <>Une maison, deux ambiances : la même façade, deux réglages de l&apos;application.</>}
        </p>
      </div>
    </section>
  );
}

// ── 12 · Lien vers /secteur/vieux-montreal ───────────────────────────────
// Une étiquette, une phrase, un lien. Page commerciale (avec la ligne de
// positionnement, une seule fois sur cette page) et page de Montréal.
export function LienVieuxMontreal({ tag, phrase, fond = MARINE }) {
  return (
    <section style={{ background: fond }}>
      <div className="container bloc-etroit">
        <SectionTag dark>{tag}</SectionTag>
        <p className="section-phrase" style={{ margin: "0 auto 18px" }}>{phrase}</p>
        <p className="section-lien" style={{ margin: 0 }}>
          <Link href="/secteur/vieux-montreal">Voir nos installations du Vieux-Montréal →</Link>
        </p>
      </div>
    </section>
  );
}
