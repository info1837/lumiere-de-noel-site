import Image from "next/image";
import { flouDe } from "@/components/photos-flou";
import ApresChargement from "@/components/ApresChargement";

// =============================================================================
// Galerie au format NATUREL (2026-11-24) — pages de ville et études de cas
// =============================================================================
// Les images de la saison 2026 viennent de tournages drone VERTICAUX, de
// photos d'appareil et de plans larges du Vieux-Port : un cadrage unique
// (le 4:3 de `Gallery`) en couperait la moitié. Ici chaque image garde ses
// proportions (largeur / hauteur du registre, donc aucun décalage de mise en
// page), dans une grille en colonnes. Toutes en chargement différé (next/image,
// pas de `priority`) : ces galeries sont toujours sous le premier écran.
// L'alt vient du registre (components/medias-2026.js) : ce qu'on a installé,
// et la ville quand la photo est située.
// =============================================================================
// `legendes` (2026-11-26) : une légende sous chaque image, `p.legende`
// (la page commerciale y met le nom du commerce).
// `differe` : les images ne partent qu'après `load` (galerie juste sous le
// hero de la page commerciale) — voir components/ApresChargement.jsx.
// `defile` (2026-12-02) : au téléphone, une rangée qu'on fait glisser
// (scroll-snap) au lieu de photos empilées pleine largeur. Hauteur fixe,
// largeur naturelle : la photo reste entière. Bureau : la grille, inchangée.
export default function GaleriePhotos({ photos, colonnes = 3, legendes = false, differe = false, defile = false }) {
  if (!photos?.length) return null;
  return (
    <>
    <ul className={`galerie-photos${defile ? " galerie-photos--defile" : ""}`} style={{ "--colonnes": colonnes }}>
      {photos.map((p) => (
        <li key={p.src} style={defile ? { "--ratio": (p.hauteur / p.largeur).toFixed(4), "--format": `${p.largeur} / ${p.hauteur}` } : undefined}>
          {differe ? (
            <ApresChargement reserve={
              <div style={{ aspectRatio: `${p.largeur} / ${p.hauteur}` }}>
                <noscript><img src={p.src} alt={p.alt} loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} /></noscript>
              </div>
            }>
            <Image
              src={p.src}
              alt={p.alt}
              width={p.largeur}
              height={p.hauteur}
              sizes={`(max-width: 640px) ${defile ? "84vw" : "100vw"}, (max-width: 1100px) 50vw, ${Math.round(1180 / colonnes)}px`}
              placeholder={flouDe(p.src) ? "blur" : "empty"}
              blurDataURL={flouDe(p.src)}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            </ApresChargement>
          ) : (
            <Image
              src={p.src}
              alt={p.alt}
              width={p.largeur}
              height={p.hauteur}
              sizes={`(max-width: 640px) ${defile ? "84vw" : "100vw"}, (max-width: 1100px) 50vw, ${Math.round(1180 / colonnes)}px`}
              placeholder={flouDe(p.src) ? "blur" : "empty"}
              blurDataURL={flouDe(p.src)}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          )}
          {legendes && p.legende && <p className="galerie-photos__legende">{p.legende}</p>}
        </li>
      ))}
    </ul>
    {defile && photos.length > 1 && <p className="galerie-compte" aria-hidden="true">{photos.length} photos — glissez pour les voir</p>}
    </>
  );
}
