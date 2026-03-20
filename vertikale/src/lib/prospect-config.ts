// ============================================================
// Configuration centrale du prototype VertiKALE
// Toute la data du site est définie ici.
// Pour personnaliser : modifier uniquement ce fichier.
// ============================================================

export const prospect = {
  // ── Identité ──────────────────────────────────────────────
  name: "VertiKALE",
  tagline: "Entretien d'espaces verts\nen Savoie",
  subtitle:
    "Tonte, débroussaillage, taille de haies — interventions soignées dans l'Avant-Pays savoyard et autour de Chambéry.",

  // ── Coordonnées ────────────────────────────────────────────
  phone: "06 26 04 30 51",
  phoneRaw: "+33626043051",
  // Pas d'email fourni dans le brief
  address: "Vérel-de-Montbel",
  city: "73330 Vérel-de-Montbel",
  zone: "Avant-Pays savoyard et 30 min autour de Chambéry",

  // ── Image hero ────────────────────────────────────────────
  // Photo VertiKALE : vue d'un espace vert entretenu
  heroImage: "/hero.jpg",

  // ── Logo ──────────────────────────────────────────────────
  logo: "/logo.jpg",

  // ── Section Services — 4 prestations ─────────────────────
  // Icônes Lucide : Shovel, Leaf, Scissors, RefreshCw
  services: [
    {
      icon: "Shovel",
      title: "Débroussaillage",
      description:
        "Terrains, talus et zones en pente. Matériel adapté : autoportée, robot de pente, intervention manuelle pour les zones inaccessibles.",
      image: "/entretien_espace_vert.jpg",
    },
    {
      icon: "Leaf",
      title: "Tonte de pelouse",
      description:
        "Tonte régulière ou ponctuelle, pour des pelouses nettes toute l'année.",
      image: "/hero.jpg",
    },
    {
      icon: "Scissors",
      title: "Taille de haies et arbustes",
      description:
        "Taille de formation et d'entretien, haies et arbustes de toutes tailles.",
      image: "/taille_de_haie.jpg",
    },
    {
      icon: "RefreshCw",
      title: "Entretien régulier ou remise en état",
      description:
        "Contrats d'entretien ou interventions ponctuelles pour remettre un espace vert en ordre.",
      image: "/elagage.jpg",
    },
  ],

  // ── Section À propos ──────────────────────────────────────
  apropos: {
    titre: "Précision et exigence, quel que soit le terrain",
    texte:
      "VertiKALE, c'est un travail réalisé avec précision et souci du détail. Chaque intervention — chez un particulier, un professionnel ou une collectivité — est menée avec le même niveau d'exigence.\n\nNotre spécialité : les terrains difficiles. Pentes, talus, zones inaccessibles — nous avons le matériel et le savoir-faire pour intervenir là où d'autres ne vont pas.",
    image: "/entretien_espace_vert.jpg",
    imageAlt:
      "Équipe VertiKALE en intervention sur un espace vert en Savoie",
  },

  // ── Points forts À propos ─────────────────────────────────
  // Icônes Lucide : Mountain, Truck, Users
  pointsForts: [
    {
      icon: "Mountain",
      titre: "Terrains en pente",
      description: "Talus et zones difficiles d'accès",
    },
    {
      icon: "Truck",
      titre: "Matériel adapté",
      description: "Autoportée, robot de pente, intervention manuelle",
    },
    {
      icon: "Users",
      titre: "Tous profils",
      description: "Particuliers, professionnels, collectivités",
    },
  ],

  // ── Zone d'intervention ───────────────────────────────────
  zoneCommunes: [
    "Vérel-de-Montbel",
    "Yenne",
    "Chambéry",
    "Saint-Genix-sur-Guiers",
    "Belley",
    "Rumilly",
    "Aix-les-Bains",
  ],

  // ── CTA ───────────────────────────────────────────────────
  cta: {
    mailSubject: "Demande de devis — VertiKALE",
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
export type PointFort = (typeof prospect.pointsForts)[number];
