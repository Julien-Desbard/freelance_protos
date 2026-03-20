// ============================================================
// Configuration centrale du prototype ER Maçonnerie
// Toute la data du site est définie ici.
// Pour personnaliser : modifier uniquement ce fichier
// (et éventuellement les URLs d'images Unsplash).
// ============================================================

export const prospect = {
  // ── Identité ──────────────────────────────────────────────
  name: "ER Maçonnerie",
  tagline: "Maçonnerie depuis 30 ans —\nLe Pont-de-Beauvoisin",
  subtitle: "Construction • Rénovation • Extension • Terrassement",

  // ── Coordonnées ────────────────────────────────────────────
  phone: "06 16 84 94 75",
  phoneRaw: "+33616849475",
  email: "contact@ermaconnerie.fr",
  address: "939 avenue de la bergerie",
  city: "38480 Le Pont-de-Beauvoisin",
  zone: "Isère (38) et Savoie (73)",

  // ── Couleurs ───────────────────────────────────────────────
  colors: {
    forest: "#1E3A2F",      // vert foncé forêt — ancrage, solidité, terrain
    gold: "#D4A24C",        // ocre doré — bâti, pierre, chaleur artisanale
    cream: "#F5F0E8",       // fond principal crème sable
    creamDark: "#EDE7D9",   // fond alternatif légèrement plus sombre
    dark: "#111810",        // footer, fonds très sombres
    text: "#2A2A1E",        // texte principal
    textLight: "#5C5B52",   // texte secondaire
  },

  // ── Image hero ────────────────────────────────────────────
  // Photo réelle fournie par le client — dossier public/
  heroImage: "/hero.jpg",

  // ── Section Savoir-faire — 4 services ─────────────────────
  // Icônes disponibles dans lucide-react : Building2, Hammer, Mountain, Fence
  services: [
    {
      icon: "Building2",
      title: "Construction neuve",
      intro:
        "De la fondation à la toiture, nous réalisons votre maison individuelle dans les règles de l'art.",
      prestations: [
        "Béton, brique, agglo, béton banché",
        "Maisons individuelles et maisons de ville",
        "Respect des DTU et normes en vigueur",
        "Coordination avec les autres corps d'état",
      ],
    },
    {
      icon: "Hammer",
      title: "Rénovation & extension",
      intro:
        "Agrandissez votre habitat ou modernisez l'existant avec des solutions solides et durables.",
      prestations: [
        "Ouvertures en sous-œuvre (portes, baies)",
        "Planchers béton, dalle de compression",
        "Agrandissements et surélévations",
        "Réfection de façades et ravalement",
      ],
    },
    {
      icon: "Mountain",
      title: "Terrassement & VRD",
      intro:
        "Préparation du terrain, terrassement et viabilisation pour accueillir vos constructions.",
      prestations: [
        "Décaissement et nivellement",
        "Fouilles pour fondations",
        "Voirie, réseaux divers (VRD)",
        "Évacuation et gestion des terres",
      ],
    },
    {
      icon: "Fence",
      title: "Aménagement extérieur",
      intro:
        "Valorisez vos extérieurs avec des réalisations soignées qui durent dans le temps.",
      prestations: [
        "Terrasses, pavage et dallage pierre",
        "Murs de jardin et clôtures",
        "Escaliers extérieurs en béton ou pierre",
        "Murets de soutènement",
      ],
    },
  ],

  // ── Section Pourquoi ER Maçonnerie — 3 différenciants ────
  differenciants: [
    {
      icon: "Award",
      title: "30 ans de métier",
      body: "Fondée il y a trois décennies, ER Maçonnerie a livré des centaines de chantiers en Isère et en Savoie. L'expérience qui fait la différence, c'est celle qui anticipe les problèmes avant qu'ils n'arrivent.",
    },
    {
      icon: "Users",
      title: "Entreprise familiale",
      body: "Pas de standard, pas d'intermédiaire. Vous échangez directement avec l'artisan qui réalise vos travaux. Un suivi personnalisé, de la première visite à la réception du chantier.",
    },
    {
      icon: "MapPin",
      title: "Connaissance du terrain",
      body: "Le Pont-de-Beauvoisin, c'est notre territoire. Nous connaissons les sols, le climat alpin, les contraintes locales — et nous travaillons avec les bons artisans de la région.",
    },
  ],

  // ── Section Réalisations — photos réelles du client ───────
  // Fichiers dans public/ — nommés par type et localisation
  realisations: [
    {
      title: "Construction maison neuve",
      lieu: "Le Pont-de-Beauvoisin",
      image: "/maison_neuve_pont_de_beauvoisin.jpg",
    },
    {
      title: "Construction maison neuve",
      lieu: "Domessin",
      image: "/maison_neuve_domessin.jpg",
    },
    {
      title: "Gros œuvre",
      lieu: "Le Pont-de-Beauvoisin",
      image: "/gros_oeuvre_pont_de_beauvoisin.jpg",
    },
    {
      title: "Rénovation",
      lieu: "Les Abrets",
      image: "/rénovation_les_abrets.jpg",
    },
    {
      title: "Terrasse & aménagement extérieur",
      lieu: "Domessin",
      image: "/terrasse_domessin.jpg",
    },
    {
      title: "Aménagement intérieur",
      lieu: "Le Pont-de-Beauvoisin",
      image: "/amenagement_interieur_pont_de_beauvoisin.jpg",
    },
  ],

  // ── Zone d'intervention ───────────────────────────────────
  zoneIntro:
    "Nous intervenons dans un rayon de 30 km autour du Pont-de-Beauvoisin, en Isère et en Savoie.",
  communes: [
    { nom: "Le Pont-de-Beauvoisin", dept: "38 / 73" },
    { nom: "Domessin", dept: "73" },
    { nom: "Les Abrets-en-Dauphiné", dept: "38" },
    { nom: "Saint-Genix-sur-Guiers", dept: "73" },
    { nom: "Aoste", dept: "38" },
    { nom: "Les Échelles", dept: "73" },
    { nom: "Virieu", dept: "38" },
    { nom: "Saint-Béron", dept: "73" },
  ],

  // ── CTA ───────────────────────────────────────────────────
  cta: {
    headline: "Votre projet commence par un échange.",
    subline:
      "Appelez-nous ou envoyez-nous un message — devis gratuit sous 48h, sans engagement.",
    mailSubject: "Demande de devis — ER Maçonnerie",
  },

  // ── Footer / signature prototype ─────────────────────────
  footer: {
    credit: "Prototype réalisé par Julien Desbard — Développeur Web Freelance",
    creditEmail: "julien.desbard@gmail.com",
    creditPhone: "06 69 12 08 85",
  },
} as const;

// Types dérivés pour les composants
export type Service = (typeof prospect.services)[number];
export type Realisation = (typeof prospect.realisations)[number];
export type Differenciant = (typeof prospect.differenciants)[number];
export type Commune = (typeof prospect.communes)[number];
