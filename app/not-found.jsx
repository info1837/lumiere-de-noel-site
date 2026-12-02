import Link from "next/link";
import LienTelephone from "@/components/LienTelephone";
import { CTAButton } from "@/components/ui";
import { company, navy, ivory, gold } from "@/components/data";

// Un 404 ne déclare PAS de canonical : il n'a pas de version officielle.
// Il en héritait un — « / » — du layout racine ; il a été retiré de là.
// Gardé par la vérification SEO du 404 (aucun <link rel="canonical">).
export const metadata = {
  title: "Page introuvable",
  description: "Cette page n'existe pas. Réservez votre installation de lumières de Noël ou revenez à l'accueil.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section style={{
      background: navy, minHeight: "78vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px",
    }}>
      <div style={{
        fontFamily: "'Bebas Neue', 'Bebas Repli', sans-serif", fontSize: "clamp(4rem, 14vw, 9rem)",
        color: gold, lineHeight: 1, letterSpacing: "0.04em",
      }}>
        Oups !
      </div>
      <h1 style={{ color: ivory, marginTop: 14 }}>Cette page n'existe pas</h1>
      <p style={{ color: "var(--texte-2)", fontSize: "var(--t-3)", margin: "16px auto 30px", maxWidth: 460 }}>
        Mais on peut quand même illuminer votre propriété. 🎄
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
        <CTAButton href="/soumission" variant="gold">Réserver ma date</CTAButton>
        <CTAButton href="/" variant="outlineLight">Retour à l'accueil</CTAButton>
      </div>
      <p style={{ marginTop: 28 }}>
        <LienTelephone libelle={`Ou appelez-nous au ${company.phoneDisplay}`} style={{ color: gold, textDecoration: "none", fontWeight: 700 }}>
          Ou appelez-nous : {company.phoneVanity}
        </LienTelephone>
      </p>
    </section>
  );
}
