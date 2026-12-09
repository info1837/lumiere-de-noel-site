import Link from "next/link";
import { SectionTag, SectionTitle } from "@/components/ui";

// =============================================================================
// Éclairage permanent : l'essentiel + « Tout savoir » (2026-12-09)
// =============================================================================
// Composant SERVEUR, partagé par la page française et /en/permanent-lighting
// (contenu : data/eclairage-permanent.js). Les blocs sont des <details>
// natifs : repliés à l'écran (règle des 8 écrans au téléphone), mais leur
// texte est dans le HTML envoyé par le serveur — Google et les assistants IA
// le lisent sans JavaScript. Aucun état React, aucune animation.
// =============================================================================

function Bloc({ d, colonnesLibelle }) {
  return (
    <details className="permanent-bloc" id={d.id}>
      <summary><h3 className="permanent-bloc__titre">{d.titre}</h3></summary>
      <div className="permanent-bloc__corps">
        {d.intro && <p>{d.intro}</p>}
        {d.points && d.points.map(([t, x]) => (
          <p key={t}><strong>{t}.</strong> {x}</p>
        ))}
        {d.liste && (
          <ul className="permanent-liste">
            {d.liste.map(([t, x]) => <li key={t}><strong>{t}</strong> : {x}</li>)}
          </ul>
        )}
        {d.rangees && (
          <table className="permanent-comparaison">
            <caption className="visuellement-cache">{d.titre}</caption>
            <thead>
              <tr>{d.colonnes.map((c, i) => <th key={i} scope="col">{c || colonnesLibelle}</th>)}</tr>
            </thead>
            <tbody>
              {d.rangees.map(([t, a, b]) => (
                <tr key={t}>
                  <th scope="row">{t}</th>
                  <td data-colonne={d.colonnes[1]}>{a}</td>
                  <td data-colonne={d.colonnes[2]}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {d.paragraphes && d.paragraphes.map(([t, x]) => (
          <p key={t}><strong>{t}</strong> : {x}</p>
        ))}
        {d.conclusion && <p>{d.conclusion}</p>}
      </div>
    </details>
  );
}

export default function ContenuPermanent({ contenu, fond = "#060E18", toutSavoir = "Tout savoir", colonnesLibelle = "" }) {
  const { essentiel, details, autreLangue } = contenu;
  return (
    <section className="permanent-contenu" style={{ background: fond }} aria-labelledby="permanent-essentiel">
      <div className="container">
        <div className="section-entete">
          <SectionTag dark>{essentiel.tag}</SectionTag>
          <SectionTitle light id="permanent-essentiel" style={{ margin: "0 auto 14px" }}>{essentiel.titre}</SectionTitle>
          {essentiel.texte && <p className="section-phrase" style={{ margin: "0 auto" }}>{essentiel.texte}</p>}
          {/* « En bref » / « At a glance » (2026-12-09) : les faits du
              propriétaire (prix typique, garantie, délai, hiver, fixation),
              dans le HTML servi. */}
          {essentiel.bref && (
            <dl className="permanent-bref">
              {essentiel.bref.map(([dt, dd]) => (
                <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>
              ))}
            </dl>
          )}
          {autreLangue && (
            <p className="section-lien permanent-langue">
              <Link href={autreLangue.href} hrefLang={autreLangue.lang} lang={autreLangue.lang}>{autreLangue.texte} →</Link>
            </p>
          )}
        </div>
        <div className="permanent-blocs" aria-label={toutSavoir}>
          {details.map((d) => <Bloc key={d.id} d={d} colonnesLibelle={colonnesLibelle} />)}
        </div>
      </div>
    </section>
  );
}
