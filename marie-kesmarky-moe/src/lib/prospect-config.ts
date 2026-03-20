// ============================================================
// Configuration centrale du prototype Marie Kesmarky
// Toute la data du site est définie ici.
// Pour personnaliser le site : modifier uniquement ce fichier
// (et éventuellement les URLs d'images Unsplash).
// ============================================================

export const prospect = {
  // ── Identité ──────────────────────────────────────────────
  name: "Marie Kesmarky",
  title: "Maître d'œuvre en rénovation TCE",

  // ── Hero ──────────────────────────────────────────────────
  tagline: "Votre projet de rénovation,\npiloté de A à Z.",
  subtitle: "Maître d'œuvre en rénovation TCE — Chambéry & Savoie",
  baseline: "Ingénieure bâtiment  •  Conception  •  Exécution  •  Suivi de chantier",

  // ── Coordonnées (placeholders à remplacer) ─────────────────
  phone: "06 XX XX XX XX",
  email: "marie.kesmarky@exemple.fr",
  zone: "Chambéry & Savoie, Auvergne-Rhône-Alpes",

  // ── Images Unsplash ───────────────────────────────────────
  // Hero : façade pierre avec échafaudage, rénovation en cours
  heroImage:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
  // Fond texturé section Process : béton brut / maçonnerie
  textureBg:
    "https://images.unsplash.com/photo-1590418606746-018840f9ced8?w=1600&q=80",

  // ── Section Positionnement ────────────────────────────────
  positionnement: {
    headline: "Des projets bien conçus, bien expliqués, bien réalisés.",
    body: "De la première visite à la réception des travaux, je suis votre interlocutrice unique. Je ne pilote pas les chantiers depuis un bureau — j'y suis présente, régulièrement, pour vérifier la conformité, anticiper les imprévus et tenir les délais. Ingénieure de formation, j'apporte la rigueur technique que ces projets exigent, sans jargon : vous savez toujours où en est votre chantier et pourquoi.",
  },

  // ── Domaines d'intervention ───────────────────────────────
  // Icônes disponibles dans lucide-react : Flame, BrickWall, Shield, Wrench
  domaines: [
    {
      icon: "Flame",
      title: "Rénovation énergétique copropriété",
      lines: [
        "Audit thermique, conception du programme de travaux, montage des dossiers de subventions.",
        "Consultation des entreprises, suivi de chantier TCE jusqu'à la réception.",
      ],
    },
    {
      icon: "BrickWall",
      title: "Renforcement structurel",
      lines: [
        "Diagnostic des désordres, études de reprises en sous-œuvre et de stabilisation.",
        "Suivi des interventions sur structures porteuses, planchers et fondations.",
      ],
    },
    {
      icon: "Shield",
      title: "Sécurisation centre ancien",
      lines: [
        "Diagnostic façades, planchers et mises aux normes de bâti existant.",
        "Coordination des travaux de mise en sécurité : clavages, confortements, ravalement.",
      ],
    },
    {
      icon: "Wrench",
      title: "Traitement balcons & façades",
      lines: [
        "Diagnostic béton et maçonnerie, conception du programme de réfection.",
        "Suivi de chantier : étanchéité, garde-corps, revêtements, finitions.",
      ],
    },
  ],

  // ── Process (4 étapes) ────────────────────────────────────
  process: [
    {
      step: "01",
      title: "Diagnostic",
      desc: "Visite du bâtiment, analyse des désordres et évaluation des contraintes techniques. Vous recevez un compte-rendu clair.",
    },
    {
      step: "02",
      title: "Conception & chiffrage",
      desc: "Programme de travaux détaillé, dossier de consultation des entreprises, estimation budgétaire et planning.",
    },
    {
      step: "03",
      title: "Pilotage chantier",
      desc: "Coordination des corps d'état, visites régulières, comptes-rendus de chantier et gestion des imprévus.",
    },
    {
      step: "04",
      title: "Réception & garanties",
      desc: "Réception contradictoire, levée des réserves, activation des garanties. Le chantier est terminé quand c'est conforme.",
    },
  ],

  // ── Différenciants (Pourquoi Marie) ───────────────────────
  differenciants: [
    {
      title: "Ingénieure bâtiment",
      icon: "GraduationCap",
      body: "Formation ingénieure structure et thermique. Je conçois les solutions, je dimensionne, je produis les pièces techniques — pas uniquement de la coordination.",
    },
    {
      title: "Présente sur le terrain",
      icon: "HardHat",
      body: "Je me déplace sur le chantier, je vois ce qui se passe. Les problèmes sont identifiés tôt, les décisions prises vite. Pas de surprises en fin de chantier.",
    },
    {
      title: "Communication directe",
      icon: "MessageSquare",
      body: "Vous comprenez ce qui se passe et pourquoi. Comptes-rendus hebdomadaires, disponibilité réelle, réponses claires sans jargon inutile.",
    },
  ],

  // ── CTA contact ───────────────────────────────────────────
  cta: {
    headline: "Parlons de votre projet",
    subline:
      "Premier échange gratuit et sans engagement — je vous dis rapidement si je peux vous aider et comment.",
    mailSubject: "Demande de contact — projet de rénovation",
  },

  // ── Footer / signature prototype ─────────────────────────
  footer: {
    credit: "Prototype réalisé par Julien Desbard — Développeur Web Freelance",
    creditEmail: "julien.desbard@gmail.com",
    creditPhone: "06 69 12 08 85",
  },
} as const;

// Types dérivés pour les composants
export type Domaine = (typeof prospect.domaines)[number];
export type ProcessStep = (typeof prospect.process)[number];
export type Differenciant = (typeof prospect.differenciants)[number];
