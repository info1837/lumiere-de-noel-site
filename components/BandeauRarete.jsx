"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import MesureBandeau from "@/components/MesureBandeau";
import { ligneSaison } from "@/lib/season";

// La valeur retenue pour la durée de la visite. `session` et non `local` :
// le chiffre change toutes les heures, et un onglet rouvert demain doit
// repartir de zéro plutôt que d'afficher la capacité d'hier.
const CLE_SESSION = "lumiere:dispos:v2"; // v2 : plus d'état « complet » en cache

// La ligne de saison — le premier fait que le visiteur lit.
//
// ⚠️ ELLE N'EXISTE QUE SI ELLE EST VRAIE.
//
// Quand le CRM ne répond pas, ou que la capacité n'est pas configurée, ce
// composant rend `null` : pas de barre, pas de squelette, pas de « quelques
// dates encore disponibles ». Une page sans barre ne dit rien ; une page
// avec un chiffre inventé dit quelque chose de faux, et le visiteur qui s'en
// aperçoit doute ensuite du prix.
//
// ⚠️ ELLE EST « use client » POUR UNE SEULE RAISON : LA COHÉRENCE.
//
// Le chiffre arrive du LAYOUT, qui l'a lu côté serveur — c'est ce rendu-là
// qui part dans l'HTML, donc le SEO et le sans-JavaScript voient la ligne.
// Mais le cache de PAGE de Next est par route : l'accueil pouvait porter
// « 26 places » pendant que /simulateur portait encore « 30 places », à une
// heure d'écart. Après hydratation, chaque page se resynchronise sur
// /api/disponibilites — la même réponse pour tout le monde.
//
// Le fond n'est plus ambre. L'ambre est la couleur de la LUMIÈRE sur ce
// site : elle sert aux points qui brillent et aux états actifs, pas aux
// aplats. Une bande jaune pleine largeur en haut de chaque page lisait
// comme un avertissement de navigateur.
// Téléphone (2026-12-02) : UNE ligne de 36 px au plus, coupée proprement
// (points de suspension), un bouton Fermer, et la barre se replie quand on
// quitte le haut de la page (elle revient tout en haut). Fermée, elle le reste pour
// la visite (sessionStorage). Le repli et la fermeture sont des classes sur
// <html> : `bandeau-replie`, `bandeau-ferme` (globals.css).
const CLE_FERME = "lumiere:bandeau-ferme";

export default function BandeauRarete({ rarete }) {
  const [msg, setMsg] = useState(rarete);
  const [ferme, setFerme] = useState(false);

  useEffect(() => {
    try { if (sessionStorage.getItem(CLE_FERME)) { setFerme(true); document.documentElement.classList.add("bandeau-ferme"); } } catch { /* rien */ }
    // Repliée dès qu'on a quitté le haut de la page (40 px), revenue au
    // retour en haut — dans les deux sens, pour que le chrome fixe ne
    // dépasse JAMAIS 120 px en cours de lecture (entête + barre du bas).
    const auDefilement = () => {
      document.documentElement.classList.toggle("bandeau-replie", window.scrollY > 40);
    };
    auDefilement();
    window.addEventListener("scroll", auDefilement, { passive: true });
    return () => window.removeEventListener("scroll", auDefilement);
  }, []);

  const fermer = () => {
    setFerme(true);
    document.documentElement.classList.add("bandeau-ferme");
    try { sessionStorage.setItem(CLE_FERME, "1"); } catch { /* rien */ }
  };

  useEffect(() => {
    // ⚠️ On ne resynchronise QUE si le serveur avait déjà quelque chose.
    //
    // Si le serveur a rendu `null`, le layout n'a pas posé `avec-bandeau`
    // sur le <body> : faire apparaître la barre ici la mettrait PAR-DESSUS
    // l'en-tête, sans le décalage qui lui fait sa place. Le cas qu'on
    // répare est la DÉRIVE entre deux pages, pas l'absence.
    if (!rarete) return;

    // ⚠️ UNE SEULE LECTURE PAR VISITE.
    //
    // Le but est que toutes les pages affichent le MÊME chiffre, pas que
    // chaque page aille le redemander. La première page de la visite lit,
    // les suivantes reprennent ce qu'elle a trouvé. Un visiteur qui
    // parcourt six pages faisait six appels pour une donnée qui change
    // une fois l'heure.
    let vivant = true;
    try {
      const garde = sessionStorage.getItem(CLE_SESSION);
      if (garde) { setMsg(JSON.parse(garde)); return; }
    } catch { /* navigation privée, stockage refusé : on lit, c'est tout */ }

    // ⚠️ PAS D'AbortController ICI, ET C'EST DÉLIBÉRÉ.
    //
    // La version précédente annulait la requête au démontage. Mesuré :
    // l'entrée annulée restait comptée comme « en vol » par le navigateur,
    // la page n'atteignait jamais `networkidle`, et
    // scripts/check-logo.mjs — qui enchaîne treize routes sur un même
    // onglet — expirait au bout de 30 s. Annuler ne faisait rien gagner
    // sur 2 Ko de JSON ; on laisse donc la requête finir et on se contente
    // d'ignorer le résultat si le composant est parti.
    fetch("/api/disponibilites")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !d.rarete) return;
        try { sessionStorage.setItem(CLE_SESSION, JSON.stringify(d.rarete)); } catch { /* tant pis */ }
        if (vivant) setMsg(d.rarete);
      })
      .catch(() => {});
    return () => { vivant = false; };
  }, [rarete]);

  if (!msg || ferme) return null;

  const segments = ligneSaison(msg);
  if (!segments) return null;

  return (
    <div className="bandeau-rarete" role="status" aria-live="polite">
      {/* La hauteur réelle, posée sur --bandeau-h. C'est elle qui décale
          l'en-tête flottant — un chiffre écrit en dur se trompait de 24 px
          sur téléphone, et la pilule recouvrait la barre. */}
      <MesureBandeau />
      <div className="bandeau-rarete__contenu">
        {/* Le point ambre : la seule lumière de la barre. Il respire, il ne
            clignote pas — un point qui bat vite ressemble à une alarme. */}
        <span className="bandeau-rarete__pastille" aria-hidden="true" />
        {/* UNE phrase, composée par lib/season.js. Elle est le lien : au
            téléphone, la ligne entière mène à la réservation. */}
        <Link href="/soumission" className="bandeau-rarete__texte">
          {segments.map((seg, i) => (
            <span
              key={seg}
              className={`bandeau-rarete__seg${i === 0 ? " bandeau-rarete__seg--marque" : ""}`}
            >
              {seg}
            </span>
          ))}
        </Link>
        <Link href="/soumission" className="bandeau-rarete__lien">
          Réservez votre date
        </Link>
        <button type="button" className="bandeau-rarete__fermer" onClick={fermer} aria-label="Fermer l'annonce">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>
  );
}
