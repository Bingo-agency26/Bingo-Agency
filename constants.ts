export const LINKS = {
  booking: "https://calendly.com/bingo-agency-fr/30min",
  facebook: "https://www.facebook.com/profile.php?id=61587929317052",
  linkedin: "https://www.linkedin.com/company/bingo-agencyy",
  instagram: "https://www.instagram.com/bingoagencytoulouse/",
  tiktok: "https://www.tiktok.com/@bingoagency",
  email: "contact@bingo-agency.fr",
  map: "https://www.google.com/maps/search/?api=1&query=Bingo+Agency+6+place+du+Pr%C3%A9sident+Thomas+Wilson+31000+Toulouse"
};

export const IMAGES = {
  portrait: "/uploads/portrait-bingo.webp",
  visibility: "/uploads/visuel-soyez-visible.webp",
  heroBg: "/assets/images/hero-bg.jpg",
  logoHeader: "https://img.mailinblue.com/10048989/images/content_library/original/698decc3f03c89654a2a2d01.png",
  logoAlt: "/assets/images/logo-black.png",
  logoFooter: "/assets/images/logo-footer.png",
  adsDashboard: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=500",
  socialMedia: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&q=80&w=500",
  print: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&q=80&w=500",
  branding: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&q=80&w=500",
  team: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=500",
  ecommerce: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=500",
  blogSEO: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?auto=format&fit=crop&q=80&w=500",
  blogSEOLocal: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=500",
  blogMarketing: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=500",
  blogDesign: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=500",
  blogAI: "https://user-gen-media-assets.s3.amazonaws.com/seedream_images/9286a175-58e3-49b0-b2b7-14f48f6fd7fc.png"
};

export const STATS = [
  { label: "Approche", value: "360°", suffix: " Globale" },
  { label: "Stratégie", value: "100%", suffix: " Sur-mesure" },
  { label: "Suivi", value: "Pro", suffix: " Actif" },
  { label: "Créativité", value: "∞", suffix: " Sans limite" }
];

export const PRICING = [
  {
    title: "Pub Digitale Starter",
    price: "À partir de 250",
    period: "€/mois",
    features: [
      "Budget pub optimisé",
      "Gestion Google/Bing Ads",
      "Mots-clés Search & Display",
      "Rapports Dashboard Anonymisés",
      "Optimisation ROI continue"
    ]
  },
  {
    title: "Réseaux Sociaux",
    price: "À partir de 150",
    period: "€/mois",
    features: [
      "Stratégie & Conseil",
      "Création de contenus (Reels, Posts)",
      "Community Management",
      "Facebook, Insta, LinkedIn, TikTok",
      "Suivi de l’engagement"
    ]
  },
  {
    title: "Print & Charte",
    price: "À partir de 70",
    period: "€",
    features: [
      "Identité Visuelle Complète",
      "Logo & Charte Graphique",
      "Flyers, Affiches, PLV",
      "Impression Qualité Offset",
      "Livraison & Distribution"
    ]
  },
  {
    title: "Full Com 360°",
    price: "Sur devis",
    period: "",
    features: [
      "Gestion Complète Digitale + Print",
      "Site Web & SEO inclus",
      "Campagnes Ads & Social illimitées",
      "Support Prioritaire 24/7",
      "Réunions mensuelles de stratégie"
    ],
    highlight: true
  }
];

export const TESTIMONIALS = [
  {
    text: "Depuis que Bingo gère nos campagnes Ads, notre ROI a été multiplié par 4. Une équipe réactive et transparente.",
    author: "Client E-commerce",
    role: "Secteur Mode"
  },
  {
    text: "Une refonte totale de notre identité visuelle qui nous a permis de toucher une clientèle beaucoup plus premium.",
    author: "Client B2B",
    role: "Cabinet de Conseil"
  },
  {
    text: "Leurs stratégies sur TikTok et Instagram ont fait exploser notre visibilité locale. +10k followers en 3 mois.",
    author: "Client Restauration",
    role: "Franchise"
  }
];

export const PORTFOLIO_CATEGORIES = [
  {
    id: 'branding',
    name: 'Branding & Identité Visuelle',
    description: 'Logos, chartes graphiques, refontes complètes',
    projects: [
      {
        id: 1,
        title: "DiagnoTest",
        description: "Identité visuelle complète — Logo, charte graphique, site web & supports print",
        image: "https://raw.githubusercontent.com/Bingo-agency26/Bingo-Agency/main/public/assets/images/Diagnotest.png",
        tags: ["Logo", "Charte Graphique", "Site Web", "Print"]
      }
    ]
  },
  {
    id: 'web',
    name: 'Sites Web & Applications',
    description: 'E-commerce, vitrines, landing pages, apps',
    projects: [
      {
        id: 1,
        title: "Site Atelier",
        description: "Création de site vitrine sur mesure — Design, développement & mise en ligne",
        image: "https://raw.githubusercontent.com/Bingo-agency26/Bingo-Agency/main/public/assets/images/Site%20atelier%20.png",
        tags: ["Site Vitrine", "Design", "Développement", "SEO"]
      }
    ]
  },
  {
    id: 'social',
    name: 'Social Media & Contenus',
    description: 'Campagnes Instagram, TikTok, LinkedIn, Facebook',
    projects: []
  },
  {
    id: 'ads',
    name: 'Publicité Digitale',
    description: 'Google Ads, Facebook Ads, campagnes performance',
    projects: []
  },
  {
    id: 'print',
    name: 'Print & Supports Physiques',
    description: 'Flyers, brochures, PLV, packaging',
    projects: []
  },
  {
    id: 'video',
    name: 'Vidéo & Motion Design',
    description: 'Spots pub, reels, animations, montage',
    projects: []
  }
];
