export const prospect = {
  name: "Anfray & Macqueron Avocats",
  nameShort: "Anfray & Macqueron",
  founders: "Pierre Anfray & Marc Macqueron",
  tagline: "Une vision commune du droit social",
  subtitle: "Conseil employeur · Relations collectives · Contentieux prud'homal — Paris",
  phone: "01 44 32 18 90",
  email: "contact@anfray-macqueron.fr",
  address: "24 avenue de l'Opéra, 75001 Paris",

  colors: {
    primary: "#1B2A4A",
    accent: "#C9A96E",
    background: "#FAFAF8",
  },

  heroImage:
    "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1920&q=85",

  positionnementImage:
    "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=900&q=80",

  stats: [
    { value: "2", label: "avocats associés" },
    { value: "Paris 1er", label: "avenue de l'Opéra" },
    { value: "< 48h", label: "délai de réponse" },
  ],

  services: [
    {
      icon: "Briefcase",
      title: "Conseil employeur",
      description:
        "Accompagnement stratégique au quotidien : contrats, règlement intérieur, procédures disciplinaires.",
    },
    {
      icon: "Users",
      title: "Relations collectives",
      description:
        "Négociation d'accords collectifs, relations avec les syndicats, gestion du CSE et des IRP.",
    },
    {
      icon: "Scale",
      title: "Contentieux prud'homal",
      description:
        "Défense des employeurs devant le Conseil de prud'hommes et les juridictions d'appel.",
    },
    {
      icon: "Shield",
      title: "Restructurations",
      description:
        "Accompagnement des PSE, plans de sauvegarde de l'emploi, gestion des suppressions de postes.",
    },
  ],

  equipe: [
    {
      name: "Maître Pierre Anfray",
      role: "Associé fondateur",
      parcours: "Spécialiste en droit social, ancien avocat en cabinet parisien, intervenant en entreprise",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Maître Marc Macqueron",
      role: "Associé fondateur",
      parcours: "Expert en relations collectives et contentieux, auteur d'une chronique dans le Village de la Justice",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
  ],

  approche: [
    {
      step: "01",
      title: "Premier échange gratuit",
      description:
        "30 minutes pour comprendre votre situation, identifier les enjeux et vous orienter clairement.",
    },
    {
      step: "02",
      title: "Stratégie sur-mesure",
      description:
        "Une analyse approfondie de votre dossier, des options concrètes et un plan d'action adapté.",
    },
    {
      step: "03",
      title: "Suivi et résultat",
      description:
        "Un interlocuteur unique, joignable, qui suit votre dossier jusqu'à son dénouement.",
    },
  ],

  cta: {
    headline: "Prenez rendez-vous pour un premier échange",
    subline:
      "Premier entretien gratuit et sans engagement — Cabinet situé avenue de l'Opéra, Paris 1er",
    emailSubject: "Demande de premier entretien",
    action: "mailto:contact@anfray-macqueron.fr?subject=Demande%20de%20premier%20entretien",
  },
} as const;
