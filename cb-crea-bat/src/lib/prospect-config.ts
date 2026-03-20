// ============================================================
// Configuration centrale du prototype CB Crea-Bat
// Toute la data du site est définie ici.
// Pour personnaliser : modifier uniquement ce fichier.
// ============================================================

export const prospect = {
  // ── Identité ──────────────────────────────────────────────
  name: "CB Crea-Bat",
  owner: "Clément Ballester",
  tagline: "Aménagement extérieur\net terrassement en Savoie",
  subtitle:
    "CB Crea-Bat conçoit et réalise vos extérieurs de A à Z — cours, terrasses, clôtures, engazonnement — à Saint-Genix-les-Villages et dans toute la Savoie.",

  // ── Coordonnées ────────────────────────────────────────────
  phone: "06 68 00 14 64",
  phoneRaw: "+33668001464",
  email: "cbcreabat@yahoo.com",
  address: "115 Chemin de la Tailla",
  city: "73240 Saint-Genix-les-Villages",
  zone: "Toute la Savoie (73)",

  // ── Couleurs ───────────────────────────────────────────────
  // (Définies dans globals.css via @theme — rappel ici pour référence)
  // terre: #2D4A35 | pierre: #8B7355 | sable: #F3EEE6 | accent: #B8621A

  // ── Image hero ────────────────────────────────────────────
  // Photo réelle CB Crea-Bat : terrasse bois + muret pierre + jardin
  heroImage: "/cb-crea/hero1.jpg",

  // ── Avis Google affiché dans le hero ─────────────────────
  // Source : avis Google CB Crea-Bat (travail soigné, délais, écoute)
  avisGoogle: {
    citation:
      "Travail soigné, délais respectés et très à l'écoute. Je recommande sans hésiter.",
    auteur: "Kevin B.",
    note: 5, // sur 5
  },

  // ── Section Services — 6 prestations ─────────────────────
  // Icônes Lucide : Mountain, Layers, Landmark, Fence, Leaf, LayoutGrid
  services: [
    {
      icon: "Mountain",
      title: "Terrassement & VRD",
      description:
        "Préparation de terrain pour construction, rénovation ou piscine. Fondations, chemins d'accès, viabilisation.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80&fit=crop",
    },
    {
      icon: "Layers",
      title: "Cours & enrobé",
      description:
        "Création de cours, allées et parkings en enrobé à chaud. Finition durable et esthétique.",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80&fit=crop",
    },
    {
      icon: "Landmark",
      title: "Maçonnerie paysagère",
      description:
        "Murets, murs de soutènement, terrasses en béton, bois ou pierre. Du petit ouvrage au projet complet.",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80&fit=crop",
    },
    {
      icon: "Fence",
      title: "Clôtures & portails",
      description:
        "Pose de tous types de clôtures et portails. Solutions adaptées à votre terrain, votre style et votre budget.",
      image:
        "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80&fit=crop",
    },
    {
      icon: "Leaf",
      title: "Engazonnement",
      description:
        "Préparation du sol, enfouissage de pierres, semis. Des pelouses solides et durables pour jardins familiaux ou espaces professionnels.",
      image:
        "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80&fit=crop",
    },
    {
      icon: "LayoutGrid",
      title: "Terrasses",
      description:
        "Conception et réalisation de terrasses en bois, béton ou pierre. Des espaces extérieurs fonctionnels et harmonieux.",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80&fit=crop",
    },
  ],

  // ── Section Réalisations — 4 projets ─────────────────────
  // Photos réelles CB Crea-Bat (dossier public/cb-crea/)
  realisations: [
    {
      title: "Création de cour en enrobé",
      lieu: "Saint-Genix-les-Villages",
      image: "/cb-crea/enrobé.jpg",
    },
    {
      title: "Aménagement extérieur complet",
      lieu: "Savoie",
      image: "/cb-crea/entrée.jpg",
    },
    {
      title: "Maçonnerie paysagère",
      lieu: "Savoie",
      image: "/cb-crea/maconnerie.jpg",
    },
    {
      title: "Clôture et portail",
      lieu: "Savoie",
      image: "/cb-crea/cloture.jpg",
    },
  ],

  // ── Section À propos ──────────────────────────────────────
  apropos: {
    titre: "Une passion familiale depuis trois générations",
    texte:
      "CB Crea-Bat, c'est un savoir-faire transmis de génération en génération. Clément Ballester a grandi dans l'univers de la maçonnerie — son grand-père a lancé l'aventure. Formé en aménagement paysager et aguerri par plusieurs années en travaux publics, il a fondé CB Crea-Bat en 2020 à Saint-Genix-les-Villages. Aujourd'hui, l'entreprise prend en charge vos projets d'extérieur de bout en bout, du terrassement à la finition.",
    // Photo réelle : chantier de terrassement en Savoie avec engin
    image: "/cb-crea/terrassement.jpg",
    imageAlt:
      "Chantier de terrassement CB Crea-Bat en Savoie — engin et paysage montagnard",
  },

  // ── CTA ───────────────────────────────────────────────────
  cta: {
    mailSubject: "Demande de devis — CB Crea-Bat",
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
