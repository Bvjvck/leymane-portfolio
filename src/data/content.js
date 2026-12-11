// ─────────────────────────────────────────────────────────────
// Tout le contenu du portfolio est ici.
// Les valeurs entre [CROCHETS] sont à compléter avant la mise en ligne.
// Images : dépose-les dans /public (ex. /public/projects/xaalis.webp)
// puis renseigne le chemin ("/projects/xaalis.webp"). Laisse null sinon.
// ─────────────────────────────────────────────────────────────

export const profile = {
  firstName: "Souleymane",
  lastName: "SECK",
  nickname: "Leymane",
  role: "Ingénieur logiciel full-stack",
  tagline: "Applications web & mobiles · Systèmes & Réseaux · IA appliquée",
  location: "Dakar, Sénégal & Abidjan, Côte d'Ivoire",
  available: true,
  email: "Souleymaneseck35@gmail.com",
  photo: "/Photo_Professionnel.png", // ex. "/photo-leymane.jpg"
  cvUrl: "/cv-souleymane-seck.pdf", // ex. "/cv-souleymane-seck.pdf" — le bouton s'affiche une fois renseigné
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Bvjvck" },
  { label: "LinkedIn", href: null }, // [LIEN LINKEDIN]
  { label: "Instagram", href: "https://instagram.com/ley_mvne" },
  { label: "WhatsApp", href: null }, // ex. "https://wa.me/221XXXXXXXXX"
];

export const about = {
  lead: "Ingénieur en Génie Logiciel, Systèmes et Réseaux, je conçois des produits numériques complets — de la base de données à l'interface.",
  paragraphs: [
    "Je développe des applications web et mobiles pensées pour l'Afrique de l'Ouest : paiement mobile (Wave, Orange Money), montants en FCFA, usage réel sur smartphone. Mon master m'a mené vers l'IA appliquée, avec un assistant conversationnel LLM/RAG auto-hébergé.",
    "Rigoureux et autonome, je gère seul un projet du brief client à la mise en production : conception, code, design et déploiement.",
  ],
  stats: [
    { value: "6", label: "projets présentés" },
    { value: "Master", label: "ESTM · Dakar" },
    { value: "2", label: "villes : Dakar & Abidjan" },
    { value: "48h", label: "réponse à un devis" },
  ],
  now: [
    {
      color: "bg-mint",
      title: "Soutenance du master — ESTM",
      text: "Assistant conversationnel LLM pour l'accueil des usagers",
    },
    {
      color: "bg-accent-soft",
      title: "MauriGP — application mobile en cours",
      text: "La version web est en ligne",
    },
    {
      color: "bg-coral",
      title: "Ouvert aux opportunités",
      text: "CDI · missions freelance · à distance ou sur site",
    },
  ],
};

export const services = [
  {
    icon: "web",
    title: "Développement web full-stack",
    text: "Sites vitrines, e-commerce et plateformes métier : React, Node.js, MongoDB, back-office d'administration et API REST sécurisées (JWT, RBAC).",
  },
  {
    icon: "mobile",
    title: "Applications mobiles",
    text: "Android natif (Java, SQLite) et multiplateforme (React Native / Expo), avec paiement mobile Wave et Orange Money.",
  },
  {
    icon: "ai",
    title: "Assistants IA sur mesure",
    text: "Chatbots basés sur un LLM auto-hébergé (Ollama) et un RAG branché sur vos propres documents : FAQ, brochures, grilles tarifaires.",
  },
  {
    icon: "shield",
    title: "Systèmes, réseaux & branding",
    text: "Déploiement (Vercel, Render, Linux), administration réseau, et identité visuelle : logo et supports de marque pour lancer votre produit.",
  },
];

export const featured = {
  title: "Assistant conversationnel ESTM",
  badges: ["Projet phare", "IA · Mémoire de master · 2026"],
  description:
    "Un assistant basé sur un LLM pour l'accueil et l'information des usagers de l'ESTM : coût des formations, mensualités, durée de l'année selon le niveau. Le modèle tourne en local via Ollama (Qwen3: 4B) et répond à partir de la FAQ et des brochures officielles grâce à un RAG.",
  points: [
    "Base hybride : MongoDB pour les données structurées, Chroma pour les documents",
    "LLM et embeddings auto-hébergés, sans API payante",
    "Widget de chat React intégrable au site de l'école",
  ],
  stack: ["Ollama", "Qwen3: 4B", "RAG · Chroma", "React", "Node.js", "MongoDB"],
  link: null, // démo ou dépôt GitHub, si public
  chat: {
    question: "Combien coûte la Licence 1 en informatique ?",
    answer:
      "La Licence 1 coûte [MONTANT] FCFA de frais d'inscription, puis [MENSUALITÉ] FCFA par mois sur [N] mois.",
    source: "Source : brochure officielle ESTM",
  },
};

export const projects = [
  {
    id: "xaalis",
    title: "Xaalis",
    tag: "Gestion financière · 2026",
    description:
      "Gestion financière personnelle pensée pour l'Afrique de l'Ouest : comptes espèces, banque et mobile money, budgets avec alertes, épargne et rapports mensuels en FCFA. API, web, back-office et apps mobiles.",
    stack: ["React", "Node.js", "MongoDB", "React Native", "Android"],
    link: "https://xaalis-front.vercel.app/",
    image: "/projects/xaalis.png",
    tint: "bg-[#ECE8F6]",
  },
  {
    id: "maurigp",
    title: "MauriGP",
    tag: "Marketplace · Transport de colis · 2026",
    description:
      "Met en relation voyageurs (GP) et expéditeurs entre la Mauritanie, l'Afrique et l'Europe : recherche de trajets, profils vérifiés, avis, contact WhatsApp et achats à l'étranger livrés par un GP.",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    link: "https://mauri-gp.vercel.app",
    image: "/projects/maurigp.jpg",
    tint: "bg-[#E9EEF6]",
  },
  {
    id: "glamshop",
    title: "GlamShop",
    tag: "E-commerce · 2025 · En production",
    description:
      "Boutique en ligne de cosmétiques : catalogue, panier, authentification JWT et paiement mobile intégré avec Wave et Orange Money.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Tailwind"],
    link: "https://glamshop.vercel.app/",
    image: "/projects/glamshop.jpg",
    tint: "bg-[#F6ECEE]",
  },
  {
    id: "nahfik",
    title: "NAHFIK GROUP",
    tag: "Site vitrine & branding · 2026",
    description:
      "Site vitrine d'un groupe multisectoriel avec back-office, gestion des rôles (RBAC) et upload d'images, plus l'identité de marque conçue en parallèle : logo et supports visuels.",
    stack: ["React", "Vite", "Tailwind", "Node.js", "Express", "MongoDB"],
    link: "https://nahfik.vercel.app/",
    image: "/projects/nahfik.jpg",
    tint: "bg-[#F4F0E6]",
  },
];

export const smallProjects = [
  {
    id: "cahier",
    title: "Cahier de Texte Électronique",
    tag: "Application mobile · 2025",
    description:
      "Application Android pour digitaliser le suivi pédagogique : séances, persistance locale, usage quotidien. Java · SQLite.",
  },
];

// Tuiles de la mosaïque du hero (12 au total, la dernière est « Le vôtre ? »).
export const heroTiles = [
  { label: "Xaalis", image: "/projects/xaalis.png" },
  { label: "MauriGP", image: "/projects/maurigp.jpg" },
  { label: "NAHFIK GROUP", image: "/projects/nahfik.jpg" },
  { label: "GlamShop", image: "/projects/glamshop.jpg" },
  { label: "Assistant ESTM", image: null },
  { label: "Xaalis mobile", image: null },
  { label: "Cahier de Texte", image: null },
  { label: "Back-office NAHFIK", image: null },
  { label: "MauriGP — trajets", image: null },
  { label: "GlamShop — panier", image: null },
  { label: "Branding NAHFIK", image: null },
];

export const method = [
  {
    title: "Découverte",
    text: "On cadre le besoin, le budget et le délai. Vous recevez une estimation sous 48h.",
  },
  {
    title: "Conception",
    text: "Maquettes Figma, architecture et modèle de données validés avant d'écrire le code.",
  },
  {
    title: "Développement",
    text: "Livraisons régulières que vous testez au fur et à mesure, versionnées sur GitHub.",
  },
  {
    title: "Mise en ligne",
    text: "Déploiement, nom de domaine, prise en main et suivi après la livraison.",
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
      "HTML/CSS",
    ],
  },
  { label: "Backend", items: ["Node.js", "Express", "API REST", "JWT & RBAC"] },
  {
    label: "Mobile",
    items: ["Java / Android", "React Native", "Expo", "Flutter"],
  },
  {
    label: "IA & données",
    items: ["Ollama", "RAG", "Chroma", "MongoDB", "MySQL", "SQLite"],
  },
  {
    label: "Systèmes & déploiement",
    items: ["Linux / Ubuntu", "Git & GitHub", "Vercel", "Render", "Réseaux"],
  },
  { label: "Design", items: ["Figma", "Canva", "Identité visuelle"] },
];

export const experience = [
  {
    period: "2025 — aujourd'hui",
    title: "Développeur full-stack indépendant",
    text: "Projets clients web, mobile et branding entre Dakar et Abidjan, dont NAHFIK GROUP.",
  },
  {
    period: "2025 - 2026",
    title: "Conseiller client — Majorel, Dakar",
    text: "Prospection et suivi clients par téléphone, présentation et vente de produits",
  },
  {
    period: "2022",
    title: "Stagiaire — ESTM, Dakar",
    text: "Maintenance et installation du réseau informatique de l'école, Support technique aux utilisateurs",
  },
];

export const education = [
  {
    period: "2025 · soutenance en cours",
    title: "Master énie Logiciel et Administration Réseaux — ESTM, Dakar",
    text: "Mémoire : « Conception et développement d'un assistant conversationnel basé sur un LLM pour l'accueil et l'information des usagers : cas de l'ESTM »",
  },
  {
    period: "2021 - 2024",
    title: "Licence Génie Logiciel, Systèmes et Réseaux — ESTM, Dakar",
    text: null,
  },
];

export const languages = [
  "Français — courant",
  "Anglais — intermédiaire",
  "Wolof — intermédiaire",
];

export const quote = {
  projectTypes: [
    "Site vitrine",
    "E-commerce",
    "Application mobile",
    "Assistant IA",
    "Branding & identité visuelle",
    "Autre",
  ],
  budgets: [
    "Moins de 200 000 FCFA",
    "200 000 – 500 000 FCFA",
    "500 000 – 1 000 000 FCFA",
    "Plus de 1 000 000 FCFA",
  ],
  timelines: [
    "Moins de 2 semaines",
    "2 à 4 semaines",
    "1 à 3 mois",
    "Pas de contrainte particulière",
  ],
};
