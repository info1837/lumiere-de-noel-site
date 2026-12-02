"use client";
import { useState } from "react";

// Les villes du pied de page (2026-12-02). Téléphone : repliées derrière
// « Villes desservies » (19 liens en une colonne faisaient un écran). Les
// liens restent dans le HTML, repliés par CSS seulement : robots et maillage
// interne n'y perdent rien. Bureau : toujours ouvertes, le bouton est un
// simple titre.
export default function PiedVilles({ titre, children }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="pied-villes" data-ouvert={ouvert ? "1" : undefined}>
      <h2 className="pied-titre">
        <button type="button" className="pied-villes__bouton" aria-expanded={ouvert} aria-controls="pied-villes-liste" onClick={() => setOuvert((o) => !o)}>
          {titre}
          <svg className="pied-villes__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </h2>
      <div id="pied-villes-liste" className="pied-villes__liste">{children}</div>
    </div>
  );
}
