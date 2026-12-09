"use client";
import Link from "next/link";
import Image from "next/image";
import { flouDe } from "@/components/photos-flou";
import { useState } from "react";
import { charcoal, offWhite, gold, goldText, navy, ivory, line, creme, marine } from "@/components/data";

// --- Boutons : UN primaire, UN secondaire, UN lien texte (jetons, 2026-12-02)
// Les styles vivent dans globals.css (.bouton, .bouton--primaire,
// .bouton--secondaire, .lien-texte) : même hauteur (--bouton-h), même
// espacement des lettres (--bouton-espacement) partout. Les anciens noms de
// variante restent acceptés et retombent sur l'un des deux styles :
//   primaire   ← creme, gold, light, primary (sur fond clair : même crème,
//                 bordé d'encre — .bouton--sur-clair)
//   secondaire ← outlineCreme, outlineLight, outlineDark
const PRIMAIRES = new Set(["creme", "gold", "light", "primary", "primaire"]);
export function CTAButton({ children, href, onClick, variant = "primaire", type, style, className = "", ...reste }) {
  const genre = PRIMAIRES.has(variant) ? "primaire" : variant === "texte" ? "texte" : "secondaire";
  const cls = genre === "texte" ? `lien-texte ${className}` : `bouton bouton--${genre}${variant === "outlineDark" || variant === "primary" ? " bouton--sur-clair" : ""} ${className}`;
  const props = { className: cls.trim(), style, ...reste };
  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) return <a href={href} {...props}>{children}</a>;
    return <Link href={href} {...props}>{children}</Link>;
  }
  return <button type={type || "button"} onClick={onClick} {...props}>{children}</button>;
}

// --- Fil d'Ariane (sur pages profondes : services, villes, blog) ------------
// Pour parité visuelle avec le SEO JSON-LD <BreadcrumbList>.
export function Breadcrumb({ items, dark }) {
  const c = dark ? "var(--texte-2)" : "var(--encre)";
  const cActive = dark ? ivory : charcoal;
  const sep = dark ? "var(--texte-2)" : "var(--encre)";
  return (
    <nav aria-label="Fil d'Ariane" style={{ fontSize: "var(--t-1)", marginBottom: 16 }}>
      <ol style={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: 6, padding: 0, margin: 0 }}>
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              {last || !it.href ? (
                <span style={{ color: cActive, fontWeight: 600 }} aria-current={last ? "page" : undefined}>{it.name}</span>
              ) : (
                <Link href={it.href} style={{ color: c, textDecoration: "none" }}>{it.name}</Link>
              )}
              {!last && <span aria-hidden="true" style={{ color: sep }}>›</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// --- Sur-titre (le petit label ambre en capitales) — UN style : .sur-titre
// `dark` ne change plus rien à la couleur : sur fond clair, l'encre (voir
// globals.css .section-claire .sur-titre).
export function SectionTag({ children }) {
  return <div className="sur-titre">{children}</div>;
}

// --- Titre de section (Bebas) ------------------------------------------------
export function SectionTitle({ children, light, style = {}, id }) {
  return (
    <h2 id={id} style={{ color: light ? ivory : charcoal, marginBottom: 20, maxWidth: 720, ...style }}>
      {children}
    </h2>
  );
}



// --- Accordéon FAQ -----------------------------------------------------------
// `visibles` (2026-12-02) : les N premières questions, puis « Voir toutes les
// questions ». Les autres restent dans le HTML (attribut `hidden` jusqu'au
// clic) : robots et JSON-LD FAQPage voient toujours tout.
export function FaqAccordion({ items, dark, visibles = null, toutesLibelle = "Voir toutes les questions" }) {
  const [open, setOpen] = useState(null);
  const [toutes, setToutes] = useState(false);
  const cache = (i) => visibles != null && !toutes && i >= visibles;
  const txt = dark ? ivory : charcoal;
  const border = dark ? line : "#e5dfd0";
  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="faq-item" hidden={cache(i)} style={{ borderBottom: `1px solid ${border}` }}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              style={{
                width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                gap: 16, padding: "22px 4px", background: "transparent", border: "none",
                cursor: "pointer", textAlign: "left", color: txt,
                fontFamily: "'Nunito Sans', 'Nunito Repli', sans-serif", fontSize: "var(--t-3)", fontWeight: 700,
              }}
            >
              <span>{it.q}</span>
              <span aria-hidden="true" style={{ fontSize: "var(--t-5)", lineHeight: 1, color: dark ? gold : goldText, flexShrink: 0 }}>
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {/* ⚠️ LA RÉPONSE EST TOUJOURS DANS LE DOM, repliée à zéro.
                Avant, elle n'était montée qu'à l'ouverture : impossible
                d'animer une hauteur depuis « rien », et le panneau
                apparaissait d'un coup. `grid-template-rows: 0fr → 1fr`
                est la seule façon d'animer vers une hauteur AUTO sans
                la mesurer en JavaScript.
                Effet de bord heureux : les réponses deviennent lisibles
                par un robot d'indexation même repliées — c'est la même
                information que le JSON-LD FAQPage de la page affirme
                déjà. */}
            <div className="faq-panneau" data-ouvert={isOpen ? "1" : "0"} aria-hidden={!isOpen}>
              <div>
                <p style={{
                  padding: "0 4px 24px", color: dark ? "var(--texte-2)" : "var(--encre)",
                  fontSize: "var(--t-3)", maxWidth: "none",
                }}>
                  {it.a}
                  {/* `lien` (2026-12-09) : un lien interne après la réponse —
                      hors de la tabulation tant que la réponse est repliée.
                      Le JSON-LD ne reprend que `a`. */}
                  {it.lien && <>{" "}<Link href={it.lien.href} tabIndex={isOpen ? undefined : -1} style={{ color: "var(--accent)" }}>{it.lien.texte}&nbsp;→</Link></>}
                </p>
              </div>
            </div>
          </div>
        );
      })}
      {visibles != null && !toutes && items.length > visibles && (
        <p className="section-lien faq-toutes">
          <button type="button" className="lien-texte" onClick={() => setToutes(true)} aria-expanded="false">
            {toutesLibelle} ({items.length})
          </button>
        </p>
      )}
    </div>
  );
}

// --- Galerie de projets ------------------------------------------------------
// --- Étoiles ----------------------------------------------------------------
export function Stars({ size = 18, color = "#F0BA54" }) {
  return (
    <span aria-label="5 étoiles sur 5" role="img" style={{ display: "inline-flex", gap: 2 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </span>
  );
}

// ⚠️ next/image, AVEC aperçu flou, et les deux premières cartes préchargées.
// Avant : un <img loading="lazy"> nu. Les cartes défilaient en rectangles
// marine VIDES le temps que le fichier arrive, et le téléphone recevait le
// JPEG d'origine (noel-blainville-01 : 647 Ko) pour une vignette de 340 px.
// `sizes` suit .gallery-grid : 1 colonne ≤ 600 px, 2 jusqu'à 960, 3 au-delà
// (≈ 380 px dans le conteneur de 1 180).
export const TAILLES_GALERIE = "(max-width: 600px) calc(100vw - 48px), (max-width: 960px) 50vw, 390px";

export function Gallery({ items, prechargees = 2, defile = false }) {
  // `defile` : au téléphone, une rangée qu'on fait glisser (globals.css).
  return (
    <div className={`gallery-grid${defile ? " gallery-grid--defile" : ""}`}>
      {items.map((it, i) => (
        <figure key={i} className="glow-card gallery-item" style={{
          position: "relative", borderRadius: "var(--r-carte)", overflow: "hidden",
          aspectRatio: "4 / 3", background: "#11202f",
          border: "1px solid rgba(233,220,192,0.12)",
        }}>
          <Image
            src={it.image}
            alt={it.alt}
            fill
            sizes={TAILLES_GALERIE}
            priority={i < prechargees}
            placeholder={flouDe(it.image) ? "blur" : "empty"}
            blurDataURL={flouDe(it.image)}
            style={{ objectFit: "cover" }}
          />
          {it.caption && (
            <figcaption style={{
              position: "absolute", left: 0, right: 0, bottom: 0,
              padding: "28px 16px 12px",
              background: "linear-gradient(to top, rgba(6,18,31,0.85), transparent)",
              color: ivory, fontFamily: "'Bebas Neue', 'Bebas Repli', sans-serif",
              fontSize: "var(--t-3)", letterSpacing: "0.05em",
            }}>
              {it.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

// --- Carte de section sombre réutilisable (hero secondaire) -----------------
export function PageHero({ kicker, title, subtitle, image, imageAlt, ctaHref = "/soumission", ctaLabel = "Réserver ma date" }) {
  return (
    <section style={{ position: "relative", padding: 0, minHeight: "62vh", display: "flex", alignItems: "flex-end", background: navy }}>
      {/* Pas de photo réelle pour cet endroit ? On n'en met AUCUNE : le
          dégradé sur fond marine suffit. Mettre la photo d'une autre ville
          serait présenter un chantier pour un autre. */}
      {image && (
        <img
          src={image}
          alt={imageAlt}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(5,10,20,0.92), rgba(5,10,20,0.45))" }} />
      {/* Padding HAUT obligatoire : l'en-tête est fixe. Sans lui, chaque page
          sauf l'accueil rendait son surtitre et son h1 SOUS l'en-tête. */}
      <div className="container" style={{ position: "relative", padding: "clamp(124px, 20vh, 168px) 24px 72px", width: "100%" }}>
        {kicker && <SectionTag dark>{kicker}</SectionTag>}
        <h1 style={{ color: ivory, maxWidth: 900 }}>{title}</h1>
        {subtitle && (
          <p style={{ color: "var(--texte-2)", fontSize: "var(--t-4)", margin: "18px 0 28px", maxWidth: 620 }}>
            {subtitle}
          </p>
        )}
        <CTAButton href={ctaHref} variant="gold">{ctaLabel}</CTAButton>
      </div>
    </section>
  );
}
