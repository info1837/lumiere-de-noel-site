import { REDIRECTIONS_VILLE_SERVICE } from "./lib/redirections-secteur.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // AVIF/WebP automatiques — la migration vers next/image est faite pour le
  // hero, la vitrine et le curseur de l'accueil.
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 jours

    // ⚠️ LA LISTE DES LARGEURS EST BORNÉE, ET CE N'EST PAS COSMÉTIQUE.
    //
    // Par défaut, Next propose jusqu'à 3840 px. Nos sources font 1 080 à
    // 2 080 px de large : au-delà, l'optimiseur AGRANDIT une photo, encode
    // un AVIF de la taille d'une affiche, et le sert à personne — aucune
    // mise en page du site ne demande cette largeur.
    //
    // Mesuré ici : la génération locale d'une variante 3840 depuis un JPEG
    // de 2 080 px prenait plus de douze secondes et saturait le CPU. Sur
    // Vercel c'est le même travail, facturé à la transformation.
    //
    // Les valeurs retenues couvrent ce que les `sizes` du site demandent
    // vraiment : pleine largeur sur téléphone (390/640), demi-colonne de
    // vitrine (828), et le hero plein écran sur un portable ou un écran
    // de bureau (1080/1440/1920).
    deviceSizes: [390, 640, 828, 1080, 1440, 1920],
    imageSizes: [256, 384],
  },
  // Redirige les anciens slugs Squarespace s'ils sont encore indexés.
  async redirects() {
    return [
      // 2026-12-01 — les 57 pages /secteur/{ville}/{service} sont fusionnées
      // (audit « scaled content » : 8 à 43 mots propres par page, 74 à 87 %
      // identiques à une page sœur). Chaque URL va vers la page forte la plus
      // proche : le résidentiel vers la page de LA ville, le commercial et le
      // permanent vers leur page de service (Montréal commercial → Vieux-Montréal).
      // Source unique : REDIRECTIONS_VILLE_SERVICE (lib/redirections-secteur.mjs).
      ...REDIRECTIONS_VILLE_SERVICE,
      { source: "/home", destination: "/", permanent: true },
      // Liens courts du parrainage et de l'avis Google (CRM, palencia-crm
      // lib/parrainage-lumiere.js). La page et le suivi du clic vivent sur
      // soumission.lumieredenoelinc.com ; 302 pour que le CRM reste maître.
      { source: "/r/:code", destination: "https://soumission.lumieredenoelinc.com/r/:code", permanent: false },
      { source: "/go/avis/:code", destination: "https://soumission.lumieredenoelinc.com/go/avis/:code", permanent: false },
      // Le portfolio s'appelait /lumiere-de-noel — une URL qui ne dit pas ce
      // qu'elle contient, et que le pied de page appelait « Portfolio lumières »
      // pendant que la nav disait « Réalisations ». Un seul nom, une seule URL,
      // et un 301 pour ne rien perdre de l'ancienne.
      { source: "/lumiere-de-noel", destination: "/realisations", permanent: true },
      // Volet municipal retiré pour la saison 2026 : aucun chantier municipal,
      // donc aucune photo, aucune étude de cas — la page ne pouvait
      // qu'affirmer une expérience inexistante. Le 301 garde l'URL vivante.
      // CONDITION POUR RETIRER CETTE REDIRECTION ET REMETTRE LA PAGE :
      // un vrai contrat municipal livré, ET une photographie du chantier.
      // Pas l'un sans l'autre.
      // `statusCode: 301` et non `permanent: true` : ce dernier émet un 308.
      // Les deux sont permanents et Google les traite pareil, mais un 301
      // est ce qui a été demandé, et c'est le code que tout le monde
      // reconnaît dans un journal d'accès.
      { source: "/services/lumieres-de-noel-municipal", destination: "/services/lumieres-de-noel-commercial", statusCode: 301 },
      { source: "/index", destination: "/", permanent: true },
      // Deux pages se disputaient l'éclairage permanent, avec le même
      // titre. Fusionnées dans la page de service (partie 2, octobre
      // 2026) : la démo de l'application, le gros plan des pastilles et la
      // FAQ y vivent maintenant. 308 (`permanent: true`) : rien ne se perd.
      { source: "/eclairage-architectural", destination: "/services/eclairage-architectural-permanent", permanent: true },
      // /permanent : l'adresse COURTE de l'éclairage permanent (accueil,
      // formulaire, lookbook, pubs). Une redirection et pas une deuxième
      // page — c'est exactement le doublon que la ligne précédente a réglé.
      { source: "/permanent", destination: "/services/eclairage-architectural-permanent", permanent: true },

      // .ca -> .com. Le .ca est l'ancien domaine : les pubs Meta de la
      // saison passée pointent dessus, et il rend actuellement un 404
      // Squarespace « No Such Website ». On redirige en 308 en gardant le
      // chemin, pour ne perdre ni le trafic ni le jus SEO.
      //
      // Le filtre est sur l'hôte, pas sur le chemin : les deux domaines
      // arrivent sur le MÊME déploiement Vercel, donc sans cette condition
      // on créerait une boucle sur le .com.
      //
      // ⚠️ Inerte tant que le DNS du .ca pointe sur Squarespace
      // (NS = ns-cloud-*.googledomains.com, A = 198.49.23.x / 198.185.159.x).
      // Rien n'atteint Vercel, donc rien ne peut être redirigé. Voir le
      // README / la note de session pour les enregistrements à changer.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(www\\.)?lumieredenoelinc\\.ca" }],
        destination: "https://lumieredenoelinc.com/:path*",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
