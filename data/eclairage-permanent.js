// =============================================================================
// Éclairage architectural permanent — le CONTENU de la page, en français et en
// anglais (2026-12-09)
// =============================================================================
// /services/eclairage-architectural-permanent (fr-CA) et /en/permanent-lighting
// (en-CA) lisent tous deux ce fichier : la version anglaise est une TRADUCTION
// complète, jamais un résumé — même sections, mêmes questions, même ordre.
//
// FAITS DU PROPRIÉTAIRE (Yahir, 2026-12-09) — la source de vérité, voir
// `PERMANENT_FAITS` plus bas : façade avant d'une maison typique ≈ 2 500 $
// (un chiffre TYPIQUE, ni un prix fixe ni un minimum ; prix ferme écrit après
// l'appel ; grandes façades, tour complet et commerces sur soumission) ;
// garantie 10 ans sur les pièces, 1 an sur la main-d'œuvre ; installation
// toute l'année, l'hiver aussi ; rail d'aluminium vissé sous le soffite, tout
// le filage caché ; système sous notre propre marque (aucun fabricant nommé),
// application mobile (jamais nommée) ; ≈ 10 jours de la réservation à la pose.
// Aucun Offer ni prix dans le JSON-LD : c'est un chiffre typique.
//
// RÈGLE : seulement des faits déjà vrais ailleurs dans le dépôt ou dans le CRM
// (pastilles DEL dans un rail sous les soffites et les corniches, discrètes le
// jour, application : couleurs, intensité, effets, scènes, minuteries, zones ;
// DEL basse consommation conçues pour l'hiver québécois ; la plupart des
// résidences en une journée ; garantie 10 ans ; sur soumission, prix ferme
// écrit ; notre propre équipe, harnais, échelles, nacelle au besoin ; hors des
// heures d'ouverture pour les commerces ; rien n'est retiré en janvier).
// Aucun autre prix, aucune marque installée, aucune fiche technique (watts,
// durée en heures, indice d'étanchéité), aucune assurance.
//
// Govee, Gemstone, Celebright : nommés SEULEMENT comme ce que les gens
// comparent (« kit à installer soi-même »). Aucune affirmation sur leurs
// produits, leur qualité ou leurs caractéristiques.
//
// Les blocs `details` sont des <details> natifs : leur texte est dans le HTML
// rendu par le serveur, même replié (robots, assistants IA).
// =============================================================================

export const URL_FR = "/services/eclairage-architectural-permanent";
export const URL_EN = "/en/permanent-lighting";

// Les faits chiffrés, UNE fois (repris par `company`, /llms.txt et le texte).
export const PERMANENT_FAITS = {
  prixTypique: { fr: "2 500 $", en: "$2,500" },
  delaiJours: 10,
  garantiePiecesAns: 10,
  garantieMainOeuvreAns: 1,
};
const P = PERMANENT_FAITS;

export const PERMANENT_FR = {
  lang: "fr-CA",
  // ≤ 60 caractères, sans le suffixe de marque (title.absolute).
  titre: "Éclairage permanent, lumières permanentes | Grand Montréal",
  description:
    "Éclairage permanent DEL : lumières permanentes sous les soffites, installées une fois, réglées par application. Grand Montréal, Rive-Nord, Rive-Sud.",
  intro:
    "Des pastilles DEL fixées sous les soffites et les corniches, discrètes le jour : vos lumières de Noël permanentes, et un éclairage pour chaque soir de l'année — blanc chaud au quotidien, couleurs pour chaque fête.",
  autreLangue: { href: URL_EN, texte: "This page in English", lang: "en" },
  boutonApp: "Voir l'application",
  // Ligne de faits du hero (la première est cachée au téléphone).
  ligne: ["Garantie 10 ans sur les pièces", `Façade typique : environ ${P.prixTypique.fr}`, "Rive-Nord · Montréal · Rive-Sud"],

  essentiel: {
    tag: "Lumières permanentes",
    titre: "En bref",
    // Les faits que les gens cherchent, dans le HTML servi (2026-12-09).
    bref: [
      ["Prix", `Façade avant d'une maison typique : environ ${P.prixTypique.fr}. Prix ferme écrit après l'appel.`],
      ["Garantie", `${P.garantiePiecesAns} ans sur les pièces, ${P.garantieMainOeuvreAns} an sur la main-d'œuvre.`],
      ["Délai", `Environ ${P.delaiJours} jours après la réservation.`],
      ["Hiver", "On installe toute l'année."],
      ["Fixation", "Rail d'aluminium vissé sous le soffite, filage caché."],
    ],
  },

  details: [
    {
      id: "fonctionnement",
      titre: "Comment ça fonctionne",
      points: [
        ["Où vont les lumières", "Sous les soffites et le long des corniches, là où la ligne de toit dessine la maison. Les pastilles s'alignent dans un rail et suivent chaque palier du toit ; sur un plex, elles suivent la corniche du toit plat."],
        ["Comment elles tiennent", "Un rail d'aluminium vissé sous le soffite tient les pastilles ; tout le filage est caché."],
        ["Qui les installe", `Notre propre équipe, en hauteur, avec harnais, échelles et nacelle au besoin, toute l'année, l'hiver aussi. Comptez environ ${P.delaiJours} jours entre la réservation et l'installation ; la plupart des résidences se font en une seule journée.`],
        ["Ce qu'on voit le jour", "Très peu : les pastilles épousent la couleur du soffite et restent à l'abri sous le toit, et on ne voit aucun fil. On remarque l'éclairage seulement une fois allumé."],
        ["Ce que fait l'application", "Des millions de couleurs, l'intensité, des effets animés (scintillement, poursuite, fondu), des scènes prêtes pour chaque fête, des minuteries et des zones : chaque partie de la façade se règle séparément, sans jamais ressortir l'échelle."],
        ["L'hiver", "Des DEL basse consommation, des composantes conçues pour l'extérieur et pour les écarts de température du Québec. Et on installe aussi en hiver."],
        ["La garantie", `${P.garantiePiecesAns} ans sur les pièces, ${P.garantieMainOeuvreAns} an sur la main-d'œuvre : après la première année, d'autres corps de métier peuvent travailler sur le toit, les gouttières ou les soffites et déranger l'installation.`],
      ],
    },
    {
      id: "usages",
      titre: "Toute l'année : à quoi ça sert",
      intro: "Une seule installation, et votre façade change avec le calendrier :",
      liste: [
        ["Tous les soirs", "un blanc chaud qui souligne l'architecture, allumé à heure fixe par minuterie."],
        ["Noël", "vos lumières de Noël permanentes, sans échelle en novembre ni retrait en janvier."],
        ["Halloween", "orange et violet, ou une animation qui s'allume à la noirceur."],
        ["Saint-Valentin", "rose et rouge pour la soirée."],
        ["Saint-Jean", "le bleu et le blanc de la Fête nationale."],
        ["Soirs de match", "les couleurs de votre équipe sur toute la façade."],
        ["Fêtes et anniversaires", "la scène que vous choisissez, le temps d'une soirée."],
        ["Éclairage de sécurité", "la façade et l'entrée éclairées dès la tombée du jour, par minuterie, même quand vous n'êtes pas là."],
      ],
    },
    {
      id: "kit-ou-pro",
      titre: "Kit à installer soi-même ou installation professionnelle ?",
      intro:
        "Beaucoup de gens comparent les kits vendus en magasin ou en ligne — Govee, Gemstone, Celebright et d'autres — avec une installation faite par une équipe. On ne commente pas ces produits ; voici plutôt ce qui change d'une façon de faire à l'autre.",
      colonnes: ["", "Kit à installer soi-même", "Installation par notre équipe"],
      rangees: [
        ["Qui installe", "Vous, ou la personne que vous engagez", "Notre propre équipe"],
        ["Le travail en hauteur", "Vous, dans l'échelle, le long de la toiture", "Notre équipe, avec harnais, échelles et nacelle au besoin"],
        ["Les fils et la fixation", "À vous de décider où passent les fils et comment tout tient", "Rail d'aluminium vissé sous le soffite, tout le filage caché"],
        ["Le prix", "Le prix du kit, plus votre temps et votre matériel", `Environ ${P.prixTypique.fr} pour la façade avant d'une maison typique ; prix ferme, écrit, après l'appel`],
        ["Après la pose", "Selon le vendeur du kit", `Garantie ${P.garantiePiecesAns} ans sur les pièces, ${P.garantieMainOeuvreAns} an sur la main-d'œuvre`],
      ],
      conclusion:
        "Un kit peut très bien convenir à qui aime bricoler et monter dans l'échelle. Si vous préférez ne jamais monter sur le toit, c'est notre métier.",
    },
    {
      id: "pour-qui",
      titre: "Pour qui",
      liste: [
        ["Maisons", "bungalows, cottages, maisons de ville, duplex et plex : partout où il y a un soffite ou une corniche."],
        ["Commerces et vitrines", "une façade éclairée toute l'année, aux couleurs de votre image ou de la saison ; la pose se planifie hors des heures d'ouverture."],
        ["Restaurants", "une ambiance pour chaque soirée spéciale, réglée depuis le téléphone."],
        ["Immeubles en copropriété", "une soumission selon le bâtiment ; le travail en hauteur est fait par notre équipe, nacelle au besoin."],
      ],
    },
    {
      id: "architectural-paysager",
      titre: "Éclairage architectural et paysager",
      paragraphes: [
        ["Ce qu'on fait", "l'éclairage architectural permanent de la ligne de toit — soffites, corniches, paliers du toit — avec des pastilles DEL programmables. Pour les Fêtes, notre service saisonnier illumine aussi les arbres, les arbustes, l'entrée et la façade, puis retire tout en janvier."],
        ["Ce qu'on n'annonce pas", "l'éclairage paysager au sol (projecteurs de jardin, bornes d'allée, éclairage de terrasse) ne fait pas partie de nos services. Si c'est votre projet, appelez-nous : on vous dira franchement si on peut vous aider."],
      ],
    },
  ],

  // Le parcours d'une installation PERMANENTE (pas de retrait ni d'entreposage).
  parcours: {
    tag: "Le parcours",
    titre: "De l'appel à l'application, c'est nous.",
    etapes: [
      { num: "1", court: "Appel", when: "Votre façade, vos idées" },
      { num: "2", court: "Conception", when: "Prix ferme, écrit" },
      { num: "3", court: "Installation", when: `Environ ${P.delaiJours} jours après la réservation` },
      { num: "4", court: "Application", when: "À vous les commandes" },
      { num: "5", court: "Suivi", when: "Garantie 10 ans, pièces" },
    ],
  },

  faqTitre: "Vos questions sur l'éclairage permanent",
  faq: [
    { q: "Combien coûte l'éclairage permanent ?", a: `Pour la façade avant d'une maison typique, comptez environ ${P.prixTypique.fr}. Le prix dépend surtout de la longueur de la ligne de toit et de la hauteur : on mesure votre toiture sur Google Maps pendant un court appel, puis vous recevez un prix ferme, par écrit. Les grandes façades, le tour complet de la maison et les bâtiments commerciaux sont sur soumission.` },
    { q: "Combien de temps durent les lumières permanentes ?", a: `L'installation reste en place d'une année à l'autre — rien n'est retiré en janvier — et les pièces sont garanties ${P.garantiePiecesAns} ans.` },
    { q: "Est-ce que le système résiste à l'hiver québécois ?", a: "Oui. Les composantes sont conçues pour l'extérieur et pour les écarts de température du Québec, et les pastilles restent à l'abri sous le soffite. On installe d'ailleurs toute l'année, l'hiver aussi." },
    { q: "Est-ce qu'on voit les lumières et les fils le jour ?", a: "Très peu. Les pastilles sont dans un rail d'aluminium vissé sous le soffite, elles en épousent la couleur, et tout le filage est caché ; on remarque l'éclairage seulement une fois allumé." },
    { q: "Est-ce que ça consomme beaucoup d'électricité ?", a: "Ce sont des DEL basse consommation. Et avec les minuteries de l'application, l'éclairage ne s'allume qu'aux heures que vous choisissez." },
    { q: "Quelle est la garantie ?", a: `${P.garantiePiecesAns} ans sur les pièces et ${P.garantieMainOeuvreAns} an sur la main-d'œuvre. Pourquoi un an pour la main-d'œuvre : après la première année, d'autres corps de métier peuvent travailler sur le toit, les gouttières ou les soffites et déranger l'installation. En cas de bris, un appel et on repasse.` },
    { q: "Combien de temps avant l'installation ?", a: `Comptez environ ${P.delaiJours} jours entre la réservation et l'installation, en toute saison, l'hiver compris. Sur place, la plupart des résidences se font en une seule journée.` },
    { q: "Peut-on garder des lumières de Noël en plus ?", a: "Oui. Les pastilles permanentes soulignent la ligne de toit ; pour les arbres, les arbustes et l'entrée, notre service de lumières de Noël s'ajoute pour la saison, avec retrait en janvier." },
    { q: "Puis-je changer les couleurs moi-même ?", a: "Oui. Tout se contrôle depuis une application : couleurs, intensité, zones, animations, minuteries et scènes pour chaque fête." },
    { q: "Est-ce possible sur un immeuble en copropriété ?", a: "Oui. On soumissionne selon le bâtiment, avec un prix ferme écrit, et le travail en hauteur est fait par notre propre équipe, nacelle au besoin." },
    { q: "Et pour un commerce ou un restaurant ?", a: "Oui : façades, vitrines et entrées. La pose se planifie hors des heures d'ouverture, et le prix est sur soumission." },
    { q: "Faut-il retirer l'installation en janvier ?", a: "Non. Contrairement aux lumières de Noël saisonnières, l'éclairage permanent reste en place toute l'année : vous l'éteignez ou changez ses couleurs depuis l'application." },
  ],
};

export const PERMANENT_EN = {
  lang: "en-CA",
  titre: "Permanent Outdoor Lights | Permanent Christmas Lights",
  description:
    "Permanent outdoor lights installed once under your soffits: permanent Christmas lights and year-round colours from an app. Greater Montreal area.",
  h1: "Permanent architectural lighting (LED)",
  kicker: "Installed once — lit all year",
  intro:
    "LED pixels mounted under your soffits and cornices, discreet by day: your permanent Christmas lights, and lighting for every evening of the year — warm white every day, colours for every holiday.",
  autreLangue: { href: URL_FR, texte: "Version française", lang: "fr" },
  boutonReserver: "Book a call",
  boutonApp: "How it works",
  heroAlt: "House with permanent architectural lighting: LED pixels under the soffits and the pediment, set to blue, white and red",
  // Ligne de faits du hero (la première est cachée au téléphone).
  ligne: ["10-year warranty on parts", `Typical front façade: about ${P.prixTypique.en}`, "Greater Montreal · North Shore · South Shore"],

  essentiel: {
    tag: "Permanent lights",
    titre: "At a glance",
    bref: [
      ["Price", `Typical front façade: about ${P.prixTypique.en}. Firm, written price after the call.`],
      ["Warranty", `${P.garantiePiecesAns} years on parts, ${P.garantieMainOeuvreAns} year on labour.`],
      ["Lead time", `About ${P.delaiJours} days after booking.`],
      ["Winter", "We install all year round."],
      ["Mounting", "Aluminium track screwed under the soffit, wiring hidden."],
    ],
  },

  details: [
    {
      id: "how-it-works",
      titre: "How it works",
      points: [
        ["Where the lights go", "Under the soffits and along the cornices, where the roofline draws the house. The pixels line up in a track and follow every level of the roof; on a plex, they follow the cornice of the flat roof."],
        ["How they're mounted", "An aluminium track screwed under the soffit holds the pixels; all the wiring is hidden."],
        ["Who installs them", `Our own team, working at height with harnesses, ladders and a lift when needed, all year round, winter included. Expect about ${P.delaiJours} days from booking to installation; most homes are done in a single day.`],
        ["What you see in daytime", "Very little: the pixels blend with the colour of the soffit and stay sheltered under the roof, and no wires show. You notice the lighting only once it is on."],
        ["What the app does", "Millions of colours, brightness, animated effects (twinkle, chase, fade), ready-made scenes for every holiday, timers and zones: each part of the façade is set separately, without ever taking the ladder out again."],
        ["Winter", "Low-energy LEDs and components designed for outdoor use and for Quebec's temperature swings. And we install in winter too."],
        ["The warranty", `${P.garantiePiecesAns} years on parts, ${P.garantieMainOeuvreAns} year on labour: after the first year, other trades working on the roof, gutters or soffits can disturb the installation.`],
      ],
    },
    {
      id: "uses",
      titre: "All year long: what it's for",
      intro: "One installation, and your façade changes with the calendar:",
      liste: [
        ["Every evening", "a warm white that highlights the architecture, switched on at a set time by timer."],
        ["Christmas", "your permanent Christmas lights, with no ladder in November and no take-down in January."],
        ["Halloween", "orange and purple, or an animation that comes on at dusk."],
        ["Valentine's Day", "pink and red for the evening."],
        ["Saint-Jean-Baptiste Day", "the blue and white of Quebec's Fête nationale."],
        ["Game nights", "your team's colours across the whole façade."],
        ["Parties and birthdays", "the scene you choose, for one evening."],
        ["Security lighting", "the façade and the entrance lit from dusk, on a timer, even when you are away."],
      ],
    },
    {
      id: "diy-or-pro",
      titre: "DIY kit or professional installation?",
      intro:
        "Many people compare kits sold in stores or online — Govee, Gemstone, Celebright and others — with an installation done by a crew. We don't comment on those products; here is what changes from one approach to the other.",
      colonnes: ["", "DIY kit", "Installation by our team"],
      rangees: [
        ["Who installs", "You, or the person you hire", "Our own team"],
        ["Work at height", "You, on a ladder along the roofline", "Our team, with harnesses, ladders and a lift when needed"],
        ["Wiring and mounting", "You decide where the wires run and how everything holds", "Aluminium track screwed under the soffit, all wiring hidden"],
        ["Price", "The price of the kit, plus your time and your tools", `About ${P.prixTypique.en} for the front façade of a typical house; firm, written price after the call`],
        ["After installation", "Depends on the kit's seller", `${P.garantiePiecesAns}-year warranty on parts, ${P.garantieMainOeuvreAns} year on labour`],
      ],
      conclusion:
        "A kit can be a fine choice if you like DIY and climbing ladders. If you would rather never go up on the roof, that's our job.",
    },
    {
      id: "who-its-for",
      titre: "Who it's for",
      liste: [
        ["Houses", "bungalows, cottages, townhouses, duplexes and plexes: anywhere there is a soffit or a cornice."],
        ["Storefronts", "a façade lit all year, in your brand's colours or the season's; installation is scheduled outside business hours."],
        ["Restaurants", "a different mood for every special evening, set from your phone."],
        ["Condo buildings", "a quote based on the building; work at height is done by our team, with a lift when needed."],
      ],
    },
    {
      id: "architectural-landscape",
      titre: "Architectural and landscape lighting",
      paragraphes: [
        ["What we do", "permanent architectural lighting of the roofline — soffits, cornices, roof levels — with programmable LED pixels. For the holidays, our seasonal service also lights trees, shrubs, the entrance and the façade, then takes everything down in January."],
        ["What we don't advertise", "ground-level landscape lighting (garden spotlights, path lights, deck lighting) is not one of our services. If that's your project, give us a call: we'll tell you honestly whether we can help."],
      ],
    },
  ],

  parcours: {
    tag: "How it goes",
    titre: "From the first call to the app, it's us.",
    etapes: [
      { num: "1", court: "Call", when: "Your façade, your ideas" },
      { num: "2", court: "Design", when: "Firm, written price" },
      { num: "3", court: "Installation", when: `About ${P.delaiJours} days after booking` },
      { num: "4", court: "App", when: "You're in control" },
      { num: "5", court: "Follow-up", when: "10-year warranty, parts" },
    ],
  },

  compris: {
    tag: "What's included",
    titre: "What's included",
    texte: null,
    items: ["LED pixels, discreet by day", "Aluminium track, wiring hidden", "Colours and scenes from the app", "Lit all year", "10 years parts, 1 year labour"],
    prix: `About ${P.prixTypique.en}`,
    prixNote: "typical front façade · firm, written price",
  },

  ambiances: {
    phrase: "One house, two moods: the same façade, two settings from the app.",
    libelleChoix: "Choose a lighting scene",
    // Mêmes photos que la version française (AMBIANCES_PERMANENT), alt et
    // étiquette traduits, dans le même ordre.
    photos: {
      "permanent-hero": { couleur: "Blue, white, red", alt: "House with permanent architectural lighting: LED pixels under the soffits and the pediment, set to blue, white and red" },
      "permanent-01": { couleur: "Pink and red", alt: "The same house, permanent LED pixels set to pink and red" },
    },
  },

  faqTag: "Frequently asked questions",
  faqTitre: "Your questions about permanent lighting",
  faq: [
    { q: "How much does permanent lighting cost?", a: `For the front façade of a typical house, expect about ${P.prixTypique.en}. The price depends mainly on the length of the roofline and the height: we measure your roof on Google Maps during a short call, then you receive a firm price, in writing. Larger façades, full perimeters and commercial buildings are quoted.` },
    { q: "How long do permanent lights last?", a: `The installation stays in place from one year to the next — nothing comes down in January — and the parts carry a ${P.garantiePiecesAns}-year warranty.` },
    { q: "Does the system hold up to Quebec winters?", a: "Yes. The components are designed for outdoor use and for Quebec's temperature swings, and the pixels stay sheltered under the soffit. We also install all year round, winter included." },
    { q: "Can you see the lights and wires during the day?", a: "Very little. The pixels sit in an aluminium track screwed under the soffit, they blend with its colour, and all the wiring is hidden; you notice the lighting only once it is on." },
    { q: "Do they use a lot of electricity?", a: "They are low-energy LEDs. And with the app's timers, the lights only come on at the times you choose." },
    { q: "What is the warranty?", a: `${P.garantiePiecesAns} years on parts and ${P.garantieMainOeuvreAns} year on labour. Why one year on labour: after the first year, other trades working on the roof, gutters or soffits can disturb the installation. If something breaks, one call and we come back.` },
    { q: "How soon can you install?", a: `Expect about ${P.delaiJours} days from booking to installation, in any season, winter included. On site, most homes are done in a single day.` },
    { q: "Can we still have Christmas lights as well?", a: "Yes. The permanent pixels highlight the roofline; for trees, shrubs and the entrance, our Christmas lights service is added for the season, with take-down in January." },
    { q: "Can I change the colours myself?", a: "Yes. Everything is controlled from an app: colours, brightness, zones, animations, timers and scenes for every holiday." },
    { q: "Is it possible on a condo building?", a: "Yes. We quote based on the building, with a firm written price, and work at height is done by our own team, with a lift when needed." },
    { q: "What about a store or a restaurant?", a: "Yes: façades, storefronts and entrances. Installation is scheduled outside business hours, and pricing is by quote." },
    { q: "Do you take the installation down in January?", lien: { href: "/en/christmas-light-installation", texte: "Explore seasonal Christmas light installation" }, a: "No. Unlike seasonal Christmas lights, permanent lighting stays in place all year: you switch it off or change its colours from the app." },
  ],

  reservation: {
    tag: "Booking",
    titre: "Book a call",
    texte: `Tell us about your façade: we reply by text, set up a short call and send you a firm, written price. Installation about ${P.delaiJours} days after booking. Service available in English.`,
    formulaire: "Open the booking form (in French)",
    note: "The booking form is in French. Prefer English? Call us — we'll take it from there.",
  },
};
