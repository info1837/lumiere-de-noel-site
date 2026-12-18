import Simulateur from "./Simulateur";
import { PHOTOS } from "@/components/photos";
import { imageOG } from "@/lib/og";

export const metadata = {
  title: { absolute: "Simulateur de lumières de Noël sur votre maison" },
  description:
    "Envoyez une photo de votre façade et voyez votre maison illuminée en moins d'une minute. Rive-Nord, Montréal, Rive-Sud.",
  alternates: { canonical: "/simulateur" },
  // Les simulations sont privées. La PAGE s'indexe (c'est une porte
  // d'entrée de campagne) ; les images, elles, sont servies par une route
  // qui pose X-Robots-Tag: noindex.
  openGraph: {
    title: { absolute: "Simulateur de lumières de Noël sur votre maison" },
    description: "Une photo, et vous voyez le résultat avant de décider.",
    url: "/simulateur",
    // Sans image ici, l'openGraph de la page remplaçait celui du site : aucun aperçu au partage.
    images: [imageOG(PHOTOS["blainville-01"].src)],
  },
};

export default function PageSimulateur() {
  return (
    <>
      <section className="section-y-moyen" style={{ background: "#0A1524" }}>
        <div className="container" style={{ maxWidth: 560 }}>
          <Simulateur />
        </div>
      </section>
    </>
  );
}
