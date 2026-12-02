import Link from "next/link";
import LienTelephone from "@/components/LienTelephone";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import QuoteForm from "@/components/QuoteForm";
import RevelationLumiere from "@/components/RevelationLumiere";
import VitrineDefilante from "@/components/VitrineDefilante";
import VideoParlee from "@/components/VideoParlee";
import { PucesVilles } from "@/components/sections";
import { lireDisponibilites, messageRarete } from "@/lib/disponibilites";
import { CTAButton, SectionTag, SectionTitle, FaqAccordion } from "@/components/ui";
import { PHOTOS, paireAvantApres } from "@/components/photos";
import { CadreAmpouleOffre } from "@/components/CadreAmpoule";
import { PartenaireVilleMontreal } from "@/components/PartenaireVille";
import BandeConfiance from "@/components/BandeConfiance";
import SectionAvis from "@/components/AvisGoogle";
import { avisPar, AVIS_ACCUEIL } from "@/data/avis-google";
import { faqHome, faqRabaisOctobre, company, homeVitrine, navy, creme } from "@/components/data";

// Le canonical de l'accueil vit ICI, pas dans le layout racine (voir le
// commentaire de app/layout.jsx) : sinon le 404 l'héritait.
export const metadata = {
  alternates: { canonical: "/", languages: { "fr-CA": "/" } },
};

// =============================================================================
// L'ACCUEIL — HUIT SECTIONS, PAS QUATORZE
// =============================================================================
// Ce qui a été RETIRÉ, et pourquoi. Le détail compte : chacun de ces blocs
// a été ajouté pour une bonne raison, et c'est l'ACCUMULATION qui a fini
// par coûter plus que chaque ajout ne rapportait.
//
//   · ObjectionBar (4 cartes sur le bas du hero) — leurs faits sont
//     maintenant dans la ligne sobre du hero (le prix, les avis, le
//     territoire) et dans la liste de la section « ce qui est inclus »
//     (les rappels illimités, le retrait, l'entreposage). Rien n'est perdu ;
//     c'est dit une fois au lieu de deux.
//   · « Nos services » (3 cartes) — les trois pages existent toujours et
//     vivent dans la nav et le pied de page. Sur l'accueil, elles
//     demandaient au visiteur de choisir un rayon avant d'avoir vu une
//     maison.
//   · « Pourquoi nous choisir » (4 cartes) — fusionnée dans la section de
//     l'offre. Elle répétait le forfait en le reformulant.
//   · « Tarifs » (4 cartes + grand chiffre) — le prix est passé dans la
//     section de l'offre, à côté de ce qu'il achète. Un prix seul dans sa
//     section est un prix qu'on compare ; à côté de la liste, c'est un prix
//     qui s'explique.
//   · Bandeau ambre « les agendas se remplissent vite » — la ligne de
//     saison en haut de page le dit déjà, avec un vrai chiffre.
//   · « Zone de service » (pastilles de villes) — descend au pied de page,
//     où les liens /secteur/* gardent toute leur valeur SEO.
//   · ClientsFideles, Testimonials, trust-edge — le premier répétait le
//     renouvellement (section 6), le deuxième ne rend rien tant que
//     REVIEWS_PENDING est vrai, le troisième était une arête décorative.
//
// Et ce qui est ARRIVÉ : une seule section pour le simulateur, parce que
// c'est la seule chose de cette page qu'aucun concurrent du coin n'a.
// =============================================================================

export default async function Home() {
  // La page lit le CRM (serveur). Null quand le CRM se tait : aucune
  // mention de place ni de date, plutôt qu'un chiffre inventé.
  const rarete = messageRarete(await lireDisponibilites());
  // La question du rabais n'existe que pendant qu'il existe (le CRM le dit).
  const faq = rarete?.rabaisOctobre > 0
    ? [faqHome[0], faqRabaisOctobre(rarete.rabaisOctobre), ...faqHome.slice(1)]
    : faqHome;

  // ⚠️ LE COMPARATEUR MONTRE MAINTENANT UN VRAI AVANT/APRÈS.
  //
  // Il montrait la MÊME photo des deux côtés, l'une assombrie au filtre :
  // honnête — les étiquettes le disaient — mais ce n'était pas un
  // avant/après, et c'est pourtant ce que la section promet.
  //
  // Le « avant » de Léry est une simulation (la vraie photo, lumières
  // retirées), calée au pixel sur la vraie photo par
  // scripts/preparer-avant-apres.mjs. Les étiquettes disent lequel est
  // lequel : « Avant (simulation) » à gauche, « installation réelle » à
  // droite. C'est le côté DROIT qui porte l'affirmation, et c'est le seul
  // qui soit une photographie.
  const paireAccueil = paireAvantApres("avant-lery");

  return (
    <>
      {/* SEO : rich results FAQ — inchangé. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ── 1 · Le hero ───────────────────────────────────────────────── */}
      <Hero />

      {/* ── 2 · La bande de confiance (texte, aucun logo) ─────────────── */}
      <BandeConfiance ici={{ avis: true, "ville-de-montreal": true, "qui-on-est": true }} />

      {/* ═══════════════════════════════════════════════════════════════
          L'ORDRE DE VENTE (2026-12-02, passe de finition mobile) :
          hero → confiance → réalisations → ce qui est inclus + prix →
          avis Google → simulateur → Ville de Montréal → parcours en trois
          temps → fondateur → FAQ (4, puis toutes) → villes → réservation.
          Cible : 8 écrans au plus à 390 px (scripts/check-finition-mobile.mjs).
          ═══════════════════════════════════════════════════════════════ */}

      {/* ── 3 · Réalisations : une bande qu'on fait glisser ─────────── */}
      <section className="bande-accueil" style={{ background: navy }}>
        <div className="container">
          <div className="section-entete">
            <SectionTag dark>Réalisations</SectionTag>
            <SectionTitle light style={{ margin: 0 }}>
              De vraies propriétés, de vraies installations
            </SectionTitle>
          </div>
          {/* Cartes de même hauteur, la suivante dépasse, aimantation au
              doigt (scroll-snap, seule exception à la règle, 2026-12-02). */}
          <VitrineDefilante items={homeVitrine} />
          <p className="section-lien">
            <Link href="/realisations">Voir toutes les réalisations →</Link>
          </p>
        </div>
      </section>

      {/* ── 4 · Ce qui est inclus + le prix ─────────────────────────────
          « Votre matériel est déjà chez nous » (renouvellement) n'est plus
          une section : c'est une ligne, ici. */}
      <section id="inclus" className="bande-accueil" style={{ background: "#060E18", scrollMarginTop: 84 }}>
        <div className="container offre offre--cadre offre--cadre-bas">
          <div className="offre-intro">
            <SectionTag dark>Lumières de Noël — forfait tout inclus</SectionTag>
            <SectionTitle light style={{ margin: "0 0 20px" }}>
              Votre propriété, illuminée — sans le tracas
            </SectionTitle>
            <p className="offre-texte">
              On fournit le matériel professionnel, on l&apos;installe en sécurité,
              on l&apos;entretient pendant la saison et on le retire après les Fêtes.
            </p>
            <p className="offre-texte masque-mobile">
              Vous, vous profitez du spectacle. Nous, on s&apos;occupe de tout le reste.
            </p>
          </div>
          {/* Le cadre « ampoule » : l'équipe au travail, dans l'ampoule du
              logo (components/CadreAmpoule.jsx). */}
          <div className="offre-cadre">
            <CadreAmpouleOffre photo={PHOTOS["installateur-vieux-montreal"]} fond="#060E18" />
          </div>
          <div className="offre-colonne">
            <ul className="offre-liste">
              {[
                "Conception sur mesure",
                "Installation par notre équipe",
                "Rappels illimités pendant la saison",
                "Retrait + entreposage inclus",
              ].map((t) => (
                <li key={t}>
                  <span className="bulb" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="offre-prix">
              À partir de <strong>{company.priceFrom}</strong>
              <span>prix ferme, écrit</span>
            </p>
            <CTAButton href="/soumission" variant="creme">Réserver ma date</CTAButton>
            {/* L'ancienne section « Votre matériel est déjà chez nous », en
                une ligne ; puis la porte du permanent. Au téléphone, ce bloc
                occupe la case vide à gauche de l'ampoule (.offre-suite). */}
            <div className="offre-suite">
              <p className="offre-renouvellement">
                Déjà client ? Votre matériel est déjà chez nous.{" "}
                <Link href="/renouvellement">Renouveler mon installation →</Link>
              </p>
              {/* Le forfait ci-dessus est SAISONNIER (retrait, entreposage). Le
                  permanent est l'inverse — installé une fois, jamais retiré —
                  et il a sa propre porte. */}
              <p className="section-lien offre-permanent">
                <Link href="/services/eclairage-architectural-permanent">Éclairage permanent, allumé toute l&apos;année&nbsp;→</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5 · Les avis Google (vrais, data/avis-google.js) ──────────── */}
      <SectionAvis avis={avisPar(AVIS_ACCUEIL)} fond={navy} />

      {/* ── 6 · Le simulateur ─────────────────────────────────────────── */}
      <section className="bande-accueil section-simulateur" style={{ background: "#060E18" }}>
        <div className="container">
          <div className="section-entete">
            <SectionTag dark>Le simulateur</SectionTag>
            <SectionTitle light style={{ margin: 0 }}>
              Voyez votre maison illuminée avant de réserver
            </SectionTitle>
            <p className="section-phrase">
              Une photo de votre façade, un style, et vous voyez le résultat —
              avant de nous confier quoi que ce soit.
            </p>
          </div>
          <RevelationLumiere
            photo={paireAccueil.apres}
            photoAvant={paireAccueil.avant}
            etiquetteAvant="Avant (simulation)"
            etiquetteApres="Après — installation réelle, Léry"
            altAvant="La même maison, sans aucune lumière de Noël — simulation"
            altApres="La même maison avec l'installation réelle de lumières de Noël, à Léry"
            legende="Léry — glissez pour voir la différence"
          />
          <p className="section-lien">
            <CTAButton href="/simulateur" variant="creme">Voir ma maison illuminée</CTAButton>
          </p>
        </div>
      </section>

      {/* ── 7 · Ville de Montréal / commercial, en bande compacte ───────
          Une ligne, une photo, un lien vers la page commerciale. */}
      <PartenaireVilleMontreal compact fond={navy} />

      {/* ── 8 · Le parcours, en trois temps ──────────────────────────── */}
      <HowItWorks variant="trois" fond="#060E18" />

      {/* ── 9 · Qui on est — Yahir raconte le départ (VIDEO 17) ─────────
          Affiche en 4:5, lancée d'un toucher (VideoParlee court). */}
      <section id="qui-on-est" className="bande-accueil" style={{ background: navy }}>
        <div className="container bloc-video">
          <VideoParlee
            court
            src="/videos/fondateur.mp4"
            affiche="/videos/fondateur.jpg"
            titre="Pourquoi j'ai lancé Solution Lumière de Noël — Yahir, fondateur"
          />
          <div>
            <SectionTag dark>Qui on est</SectionTag>
            <SectionTitle light style={{ margin: "0 0 18px" }}>
              Un service qu&apos;on ne trouvait pas au Québec
            </SectionTitle>
            <p className="section-phrase" style={{ margin: "0 0 14px", textAlign: "left" }}>
              L&apos;hiver, mon équipe n&apos;avait rien à faire. J&apos;ai vu ce
              service aux États-Unis, je l&apos;ai essayé ici, et ça a marché.
            </p>
            <p className="section-phrase" style={{ margin: 0, textAlign: "left" }}>
              — Yahir, fondateur
            </p>
          </div>
        </div>
      </section>

      {/* ── 10 · FAQ : les quatre plus demandées, puis toutes ────────── */}
      <section className="bande-accueil" style={{ background: "#060E18" }}>
        <div className="container">
          <div className="section-entete">
            <SectionTag dark>Questions fréquentes</SectionTag>
            <SectionTitle light style={{ margin: 0 }}>
              Ce qu&apos;on nous demande le plus
            </SectionTitle>
          </div>
          {/* La garantie, dite par Yahir (VIDEO 12) : elle répond en
              13 secondes à « que se passe-t-il si une lumière brûle ». */}
          <div className="bloc-video bloc-video--faq">
            <VideoParlee
              court
              src="/videos/garantie.mp4"
              affiche="/videos/garantie.jpg"
              titre="La garantie de lumière, expliquée par Yahir"
              legende="Une lumière brûle ? On revient la réparer, tout le mandat."
            />
            <FaqAccordion items={faq} dark visibles={4} />
          </div>
        </div>
      </section>

      {/* La FAQ dit « la liste des villes desservies est juste sous ces
          questions » : la voici, une rangée qu'on fait glisser. */}
      <PucesVilles titre="Villes desservies" fond="#060E18" />

      {/* ── 11 · Réservation — LE formulaire, une seule fois ──────────── */}
      <section id="soumission" className="section-reserver" style={{ background: navy }}>
        <div className="container bloc-formulaire">
          <div className="section-entete">
            <SectionTag dark>Réservation</SectionTag>
            <SectionTitle light style={{ margin: "0 auto 14px" }}>Réservez votre date</SectionTitle>
            <p className="section-phrase">
              Nous confirmons votre place et votre prix après un court appel.
            </p>
          </div>
          <QuoteForm source="Formulaire d'accueil (réservation)" redirectSrc="accueil" variante="sombre" />
          <p className="bloc-formulaire__pied bloc-formulaire__pied--sombre">
            Vous préférez parler à quelqu&apos;un ?{" "}
            <LienTelephone />
            {/* La dernière date est ICI, à l'endroit exact où quelqu'un
                hésite à remplir le formulaire. Aucun compteur (2026-11-08). */}
            {rarete?.texte && <><br />{rarete.texte}. Réservez votre date.</>}
          </p>
        </div>
      </section>
    </>
  );
}
