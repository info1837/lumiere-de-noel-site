import Link from "next/link";
import Script from "next/script";
import { company, navy, ivory, gold, charcoal, offWhite, goldText, processSteps } from "@/components/data";

// Page de remerciement — atterrissage post-envoi de formulaire.
// - Sert d'événement de conversion mesurable (GA4/Meta Pixel : /merci PageView).
// - Donne au visiteur une promesse claire et VRAIE + les prochaines étapes.
//   ⚠️ Plus de « réponse sous 24 h » ni de « visite d'évaluation » : Sophie B
//   écrit en moins d'une minute (8 h–20 h 30) et fixe un APPEL avec Yahir.
//   Les étapes viennent de data.js (processSteps), comme partout ailleurs.
export const metadata = {
  title: "Merci — on vous écrit par texto",
  description:
    "Votre demande est bien reçue. On vous écrit par texto en moins d'une minute pour fixer un court appel.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/merci" },
};

const steps = [
  ...processSteps.slice(0, 3).map((e) => ({ n: e.num, title: e.title, body: e.desc })),
  {
    n: "04",
    title: "On réserve votre date",
    body: "Les dates de novembre partent en premier. Une fois votre date confirmée, on s'occupe de tout : matériel, installation, entretien, retrait et entreposage.",
  },
];

export default function MerciPage({ searchParams }) {
  return (
    <>
      {/* Événement conversion — capté par n'importe quel outil (GA4, Vercel, Pixel)
          via le PageView natif ; on ajoute aussi un événement custom explicite. */}
      <Script id="merci-conversion" strategy="afterInteractive">
        {`
          if (typeof window !== 'undefined') {
            try {
              // REJOUE le meme event_id que le formulaire, passe en ?eid=.
              // Sans lui, cette page comptait une DEUXIEME conversion pour
              // la meme soumission — et chaque rechargement de /merci en
              // ajoutait une autre. Avec le meme id, Meta deduplique.
              // Pas d'eid (visite directe, lien partage) : on ne compte
              // RIEN. Un Lead sans soumission est un chiffre invente.
              var eid = new URLSearchParams(window.location.search).get('eid');
              // Le pixel s'initialise en afterInteractive, comme ce
              // script : mesure le 2026-09-28, celui-ci partait AVANT que
              // window.fbq existe et la garde le sautait EN SILENCE.
              // On attend donc fbq, jusqu'a 5 s.
              if (eid) {
                var t0 = Date.now();
                var minuteur = setInterval(function () {
                  if (typeof window.fbq === 'function') {
                    clearInterval(minuteur);
                    window.fbq('track', 'Lead', {}, { eventID: eid });
                  } else if (Date.now() - t0 > 5000) {
                    clearInterval(minuteur);
                  }
                }, 100);
              }
              if (typeof window.gtag === 'function') { window.gtag('event', 'generate_lead'); }
              if (typeof window.va === 'function') { window.va('event', { name: 'lead_submitted' }); }
            } catch (e) { /* silent */ }
          }
        `}
      </Script>

      {searchParams?.src === "seasonal-en" ? (
        <section lang="en" className="snowy seasonal-project" style={{ background: navy, paddingTop: 140, paddingBottom: 100 }}>
          <div className="container">
            <h1>Thank you for your request</h1>
            <p>We’ll text you between 8 a.m. and 8:30 p.m. to arrange a short call with Yahir. You’ll receive a written price before you choose a date.</p>
            <Link className="lien-texte" href="/en/christmas-light-installation">Back to Christmas lights</Link>
          </div>
        </section>
      ) : <>
      <section className="snowy" style={{ background: navy, paddingTop: 140, paddingBottom: 100 }}>
        <div className="container" style={{ textAlign: "center", maxWidth: 780 }}>
          <div style={{
            width: 76, height: 76, borderRadius: "var(--r-pilule)",
            background: gold, color: charcoal,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            fontSize: "var(--t-6)", fontWeight: 700, marginBottom: 22,
            boxShadow: "0 10px 30px rgba(233,220,192,0.3)",
          }}>✓</div>
          <div style={{
            fontSize: "var(--t-1)", fontWeight: 700, letterSpacing: "0.2em",
            textTransform: "uppercase", color: "var(--texte)", marginBottom: 16,
          }}>
            Demande reçue
          </div>
          <h1 style={{ color: ivory, marginBottom: 20 }}>
            Merci — on vous écrit<br />par texto
          </h1>
          <p style={{ color: "var(--texte)", fontSize: "var(--t-4)", margin: "0 auto 34px", maxWidth: 620 }}>
            Votre demande est bien arrivée. Un membre de l'équipe Solution Lumière de Noël inc.
            On vous écrit par texto en moins d&apos;une minute (de 8 h à 20 h 30 ; le soir,
            dès le lendemain matin) pour confirmer votre adresse et fixer un court appel avec Yahir.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
            <a href={company.phoneHref} aria-label={`Ou appelez-nous au ${company.phoneDisplay}`} style={{
              display: "inline-flex", alignItems: "center", gap: 10,
              padding: "14px 26px", borderRadius: "var(--r-pilule)",
              background: gold, color: charcoal, textDecoration: "none",
              fontWeight: 700, fontSize: "var(--t-3)", letterSpacing: "0.03em",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1.02z" />
              </svg>
              Ou appelez-nous : {company.phoneVanity}
            </a>
          </div>
        </div>
      </section>

      <section style={{ background: "#060E18" }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <div style={{
            fontSize: "var(--t-1)", fontWeight: 700, letterSpacing: "0.2em",
            textTransform: "uppercase", color: gold, marginBottom: 10, textAlign: "center",
          }}>
            Ce qui se passe ensuite
          </div>
          <h2 style={{ color: ivory, textAlign: "center", marginBottom: 40 }}>
            4 étapes, une seule décision de votre part
          </h2>
          <ol style={{
            listStyle: "none", padding: 0, margin: 0,
            display: "grid", gap: 18,
          }}>
            {steps.map((s) => (
              <li key={s.n} style={{
                display: "grid", gridTemplateColumns: "auto 1fr", gap: 20,
                background: "#0F1E33", borderRadius: "var(--r-carte)", padding: "22px 24px",
                border: "1px solid rgba(240,234,222,0.12)",
              }}>
                <div style={{
                  width: 48, height: 48, borderRadius: "var(--r-pilule)",
                  background: gold, color: charcoal,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontFamily: "'Bebas Neue', 'Bebas Repli', sans-serif", fontSize: "var(--t-4)",
                  letterSpacing: "0.04em",
                }}>{s.n}</div>
                <div>
                  <h3 style={{ color: ivory, fontSize: "var(--t-4)", marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ color: "var(--texte-2)", margin: 0 }}>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/" style={{
              color: ivory, textDecoration: "underline", fontWeight: 600, fontSize: "var(--t-2)",
            }}>
              Retour à l'accueil
            </Link>
          </div>
        </div>
      </section>
      </>}
    </>
  );
}
