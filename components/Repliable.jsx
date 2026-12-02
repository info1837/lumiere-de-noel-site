"use client";
import { useState } from "react";

// « Lire la suite » (2026-12-02) — téléphone seulement. Le texte replié reste
// dans le HTML (display: none au téléphone, rien de caché au bureau) : le
// texte local des pages de ville compte pour le référencement.
export default function Repliable({ debut, suite, libelle = "Lire la suite" }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="repliable" data-replie={ouvert ? undefined : "1"}>
      {debut}
      <div className="repliable__suite">{suite}</div>
      {!ouvert && (
        <button type="button" className="lien-texte repliable__bouton" onClick={() => setOuvert(true)} aria-expanded="false">
          {libelle} <span aria-hidden="true">↓</span>
        </button>
      )}
    </div>
  );
}
