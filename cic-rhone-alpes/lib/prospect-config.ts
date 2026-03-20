// ============================================================
// prospect-config.ts — données CIC Rhône-Alpes
// Source : brief de prospection Mars 2026
// ============================================================

export const prospect = {
  // Identité
  name: "CIC Rhône-Alpes",
  owner: "M. Bloyon",
  founded: "1999",
  tagline: "Étanchéité, traitement\nde l'humidité et sols\nen résine depuis 1999",
  subtitle:
    "Diagnostic gratuit — Intervention en Isère, Savoie, Rhône, Ain, Haute-Savoie et Drôme",
  phone: "04 76 05 29 18",
  phoneRaw: "+33476052918",
  mobile: "06 08 52 32 68",
  mobileRaw: "+33608523268",
  address: "185 route du Charmay",
  city: "38490 Charancieu",
  email: "contact@cic-rhone-alpes.com",
  website: "cic-rhone-alpes.com",

  // Image hero (Unsplash — chantier industriel/toiture)
  heroImage:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85&fit=crop",

  // Certifications
  certifications: [
    { label: "Qualibat 3211", detail: "Étanchéité bitumineuse" },
    { label: "Qualibat 6232", detail: "Revêtements résine" },
    { label: "RGE", detail: "Reconnu Garant Environnement" },
    { label: "Décennale", detail: "Garantie 10 ans" },
    { label: "Depuis 1999", detail: "25 ans d'expérience" },
  ],

  // 6 pôles de services
  services: [
    {
      id: "humidite",
      icon: "droplets",
      title: "Traitement de l'humidité",
      description:
        "Remontées capillaires, condensation, infiltrations latérales. Injection de barrière étanche en 72h. Diagnostic gratuit par nos spécialistes.",
      color: "#1E3A5F",
    },
    {
      id: "etancheite",
      icon: "building",
      title: "Étanchéité toitures-terrasses",
      description:
        "Membrane bitumineuse, diagnostic complet, rapport de visite photographique. Contrat d'entretien annuel proposé.",
      color: "#1E3A5F",
    },
    {
      id: "resine-ext",
      icon: "palette",
      title: "Résine extérieure CICOLOR",
      description:
        "L'art du sol — terrasses, bords de piscine, balcons. Sans joints, imperméable, décoratif. Garantie décennale d'étanchéité.",
      color: "#1E3A5F",
    },
    {
      id: "resine-int",
      icon: "home",
      title: "Résine intérieure",
      description:
        "Habitations, garages, sous-sols. Compatible plancher chauffant. Faible épaisseur, applicable sur carrelage existant.",
      color: "#1E3A5F",
    },
    {
      id: "industriel",
      icon: "factory",
      title: "Sols industriels",
      description:
        "Époxy, polyuréthane, autolissants, antidérapants. Signalisation au sol, résistance chimique. Pour professionnels et particuliers.",
      color: "#1E3A5F",
    },
    {
      id: "garde-corps",
      icon: "shield",
      title: "Garde-corps",
      description:
        "Partenariat fabricants français. Certifiés NF P01-013. Pose en nez de dalle, sur dalle, en rampant. Clés en main.",
      color: "#1E3A5F",
    },
  ],

  // Galerie réalisations
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop",
      alt: "Sol en résine époxy brillant",
      category: "resine",
      categoryLabel: "Résine",
    },
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80&fit=crop",
      alt: "Toiture-terrasse avec étanchéité bitumineuse",
      category: "etancheite",
      categoryLabel: "Étanchéité",
    },
    {
      src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80&fit=crop",
      alt: "Plage de piscine en résine antidérapante",
      category: "resine",
      categoryLabel: "Résine",
    },
    {
      src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80&fit=crop",
      alt: "Traitement d'humidité intérieure",
      category: "humidite",
      categoryLabel: "Humidité",
    },
    {
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&fit=crop",
      alt: "Sol industriel époxy avec marquage",
      category: "industriel",
      categoryLabel: "Industriel",
    },
    {
      src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop",
      alt: "Réfection étanchéité toiture plate",
      category: "etancheite",
      categoryLabel: "Étanchéité",
    },
    {
      src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80&fit=crop",
      alt: "Résine décorative intérieure habitation",
      category: "resine",
      categoryLabel: "Résine",
    },
    {
      src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80&fit=crop",
      alt: "Mur traité humidité rénovation",
      category: "humidite",
      categoryLabel: "Humidité",
    },
    {
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&fit=crop",
      alt: "Sol résine industriel atelier",
      category: "industriel",
      categoryLabel: "Industriel",
    },
    {
      src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80&fit=crop",
      alt: "Entrepôt avec sol époxy marquage au sol",
      category: "industriel",
      categoryLabel: "Industriel",
    },
    {
      src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80&fit=crop",
      alt: "Terrasse résine extérieure contemporaine",
      category: "resine",
      categoryLabel: "Résine",
    },
    {
      src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&fit=crop",
      alt: "Membrane d'étanchéité toiture terrasse",
      category: "etancheite",
      categoryLabel: "Étanchéité",
    },
  ],

  // Atouts différenciants
  whyCIC: [
    {
      number: "25",
      unit: "ans",
      label: "d'expérience",
      detail:
        "Fondée en 1999, CIC Rhône-Alpes s'est imposée sous la même enseigne comme une référence régionale.",
    },
    {
      number: "100",
      unit: "%",
      label: "diagnostic gratuit",
      detail:
        "Chaque projet commence par une étude terrain sans engagement. Nos experts identifient et expliquent le problème avant toute intervention.",
    },
    {
      number: "10",
      unit: "ans",
      label: "de garantie décennale",
      detail:
        "Toutes nos réalisations sont couvertes par notre assurance décennale et accréditées par les compagnies d'assurances.",
    },
    {
      number: "6",
      unit: "dép.",
      label: "couverts",
      detail:
        "Isère, Savoie, Rhône, Ain, Haute-Savoie, Drôme — nous intervenons dans toute la région Auvergne-Rhône-Alpes.",
    },
  ],

  // Témoignages
  testimonials: [
    {
      name: "Philippe M.",
      location: "Grenoble",
      role: "Particulier",
      text: "Très satisfait de l'intervention pour les remontées capillaires de ma cave. Diagnostic précis, travaux propres, résultat parfait. Je recommande vivement.",
      stars: 5,
      real: true,
    },
    {
      name: "Sandrine K.",
      location: "Voiron",
      role: "Propriétaire",
      text: "CIC a refait la terrasse en résine CICOLOR autour de ma piscine. Résultat impeccable, antidérapant et superbe. Toute la famille est ravie.",
      stars: 5,
      real: false,
    },
    {
      name: "Groupe Merlin",
      location: "Bourgoin-Jallieu",
      role: "Responsable maintenance",
      text: "Partenaire de confiance pour l'entretien annuel de nos toitures-terrasses. Rapport de visite détaillé, réactivité exemplaire. Contrat renouvelé chaque année.",
      stars: 5,
      real: false,
    },
  ],

  // Zone d'intervention
  zones: [
    { dept: "38", name: "Isère", cities: ["Grenoble", "Voiron", "Bourgoin-Jallieu", "Vienne"] },
    { dept: "73", name: "Savoie", cities: ["Chambéry", "Albertville", "Aix-les-Bains"] },
    { dept: "69", name: "Rhône", cities: ["Lyon", "Givors", "Condrieu"] },
    { dept: "01", name: "Ain", cities: ["Bourg-en-Bresse", "Ambérieu", "Oyonnax"] },
    { dept: "74", name: "Haute-Savoie", cities: ["Annecy", "Annemasse", "Thonon"] },
    { dept: "26", name: "Drôme", cities: ["Valence", "Romans-sur-Isère", "Montélimar"] },
  ],

  // CTA
  cta: {
    headline: "Obtenez votre diagnostic gratuit",
    subline: "Réponse sous 24h — Intervention dans tout le département",
    buttonText: "Demander un devis gratuit",
    phoneLabel: "Ou appelez directement",
    mailSubject: "Demande de devis — CIC Rhône-Alpes",
  },
} as const;
