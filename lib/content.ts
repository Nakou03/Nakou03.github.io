// Tout le texte du site, en français et en anglais.
// Pour modifier le portfolio, c'est en général ici qu'il faut aller.

export type Lang = "fr" | "en";

export const profile = {
  name: "Sacha Taupin",
  github: "https://github.com/Nakou03",
  githubHandle: "Nakou03",
  email: "sacha.taupin@epitech.eu",
  // Ajoute ton LinkedIn ici (laisse vide pour masquer le lien).
  linkedin: "",
};

type Project = {
  id: string;
  color: "coral" | "violet" | "mint" | "sun";
  title: string;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
  stack: string[];
  stats: { value: string; label: Record<Lang, string> }[];
  links: { label: Record<Lang, string>; href: string }[];
  images?: { src: string; alt: Record<Lang, string> }[];
};

export const projects: Project[] = [
  {
    id: "stopnum",
    color: "coral",
    title: "StopNum",
    tagline: {
      fr: "L'auto-stop, version appli : conducteurs et auto-stoppeurs mis en relation en temps réel.",
      en: "Hitchhiking, reinvented: drivers and hitchhikers matched in real time.",
    },
    description: {
      fr: "Application mobile conçue pour les zones rurales (pilote : Montluçon – Moulins – Vichy). Le conducteur publie un trajet, l'auto-stoppeur indique sur une carte où il attend, et l'app gère toute la rencontre, de la demande jusqu'à la notation. Je l'ai développé avec un assistant de code IA (Claude Code) : je pilotais le produit (fonctionnalités, priorités, tests de l'app, démo) et l'IA écrivait l'essentiel du code.",
      en: "A mobile app built for rural areas (pilot zone: Montluçon – Moulins – Vichy, France). Drivers post a trip, hitchhikers pin where they're waiting, and the app handles the whole meetup, from request to rating. I built it with an AI coding assistant (Claude Code): I drove the product (features, priorities, testing the app, demo) while the AI wrote most of the code.",
    },
    highlights: {
      fr: [
        "Recherche géographique de trajets avec PostGIS (distance, horaire, note, places)",
        "Sécurité de la rencontre : double code à 4 chiffres, suivi en direct partageable, appel du 112, signalement",
        "Vie privée pensée RGPD : position floutée à ~1 km pour les inconnus, export et suppression du compte",
        "Audit de sécurité de l'API, limiteur de débit, version web ouvrable sur iPhone",
      ],
      en: [
        "Geospatial trip search with PostGIS (distance, time, rating, seats)",
        "Meetup safety: two-way 4-digit codes, shareable live tracking, emergency call, reporting",
        "Privacy by design (GDPR): ~1 km fuzzed location for strangers, account export and deletion",
        "API security audit, rate limiting, web build that runs on iPhone Safari",
      ],
    },
    stack: ["Flutter", "Dart", "FastAPI", "Python", "PostgreSQL", "PostGIS", "SQLAlchemy", "Alembic", "Docker", "pytest"],
    stats: [
      { value: "120+", label: { fr: "commits", en: "commits" } },
      { value: "27", label: { fr: "étapes livrées", en: "milestones shipped" } },
      { value: "3", label: { fr: "plateformes", en: "platforms" } },
    ],
    links: [{ label: { fr: "Code source", en: "Source code" }, href: "https://github.com/Nakou03/stopnum" }],
    images: [
      { src: "/projets/01-accueil.png", alt: { fr: "Écran d'accueil avec la carte", en: "Home screen with map" } },
      { src: "/projets/03-recherche-carte.png", alt: { fr: "Recherche de trajets sur la carte", en: "Trip search on the map" } },
      { src: "/projets/06-rencontre-code.png", alt: { fr: "Codes de confirmation de la rencontre", en: "Meetup confirmation codes" } },
    ],
  },
  {
    id: "devsecops",
    color: "violet",
    title: "secgate · DevSecOps Platform",
    tagline: {
      fr: "Une porte de sécurité automatique dans la CI : 5 scanners, une seule décision.",
      en: "An automated security gate for CI: 5 scanners, one decision.",
    },
    description: {
      fr: "Plateforme qui analyse chaque push et pull request : code (SAST), dépendances (SCA), secrets, infrastructure as code et images Docker. Les résultats sont normalisés dans un modèle commun, puis une politique versionnée décide si le pipeline passe, avertit ou échoue. Un tableau de bord suit l'évolution des failles dans le temps.",
      en: "A platform that scans every push and pull request: code (SAST), dependencies (SCA), secrets, infrastructure as code and Docker images. Findings are normalized into a common model, then a versioned policy decides whether the pipeline passes, warns or fails. A dashboard tracks vulnerabilities over time.",
    },
    highlights: {
      fr: [
        "Workflow GitHub Actions réutilisable : Semgrep, Trivy, Gitleaks et Checkov en parallèle, conteneurs épinglés par digest",
        "Moteur secgate en Python sans dépendance : normalisation, politique, exceptions datées et justifiées",
        "SBOM CycloneDX pour chaque image, export SARIF vers l'onglet Security de GitHub",
        "API FastAPI + tableau de bord React : constats nouveaux, corrigés, persistants par branche",
      ],
      en: [
        "Reusable GitHub Actions workflow: Semgrep, Trivy, Gitleaks and Checkov in parallel, digest-pinned containers",
        "Zero-dependency Python engine (secgate): normalization, policy, dated and justified exceptions",
        "CycloneDX SBOM for every image, SARIF upload to GitHub's Security tab",
        "FastAPI backend + React dashboard: new, fixed and persistent findings per branch",
      ],
    },
    stack: ["Python", "GitHub Actions", "Semgrep", "Trivy", "Gitleaks", "Checkov", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
    stats: [
      { value: "176", label: { fr: "tests automatisés", en: "automated tests" } },
      { value: "~97 %", label: { fr: "couverture du moteur", en: "engine coverage" } },
      { value: "v1.0", label: { fr: "version publiée", en: "released" } },
    ],
    links: [
      { label: { fr: "Plateforme", en: "Platform" }, href: "https://github.com/Nakou03/devsecops-platform" },
      { label: { fr: "App de démo vulnérable", en: "Vulnerable demo app" }, href: "https://github.com/Nakou03/devsecops-demo-app" },
    ],
  },
];

// Projets plus petits (1re année…), affichés en cartes compactes sous les projets principaux.
export const otherProjects: {
  id: string;
  title: string;
  year: Record<Lang, string>;
  team: Record<Lang, string>;
  description: Record<Lang, string>;
  myPart: Record<Lang, string>;
  stack: string[];
  image?: { src: string; alt: Record<Lang, string> };
}[] = [
  {
    id: "ghostgunner",
    title: "GhostGunner",
    year: { fr: "Epitech · 1re année", en: "Epitech · 1st year" },
    team: { fr: "En binôme", en: "Team of 2" },
    description: {
      fr: "Jeu de tir en vue subjective façon années 90, avec un moteur de raycasting écrit de zéro en C : murs texturés, fantômes ennemis, tirs, barre de vie et de mana, cartes chargées depuis un fichier.",
      en: "A 90s-style first-person shooter with a raycasting engine written from scratch in C: textured walls, ghost enemies, shooting, health and mana bars, maps loaded from files.",
    },
    myPart: {
      fr: "Ma part : le menu à la souris, l'écran de réglages avec curseurs de volume et la musique, le HUD, la machine à états du jeu et l'adaptation à toutes les tailles de fenêtre.",
      en: "My part: mouse-driven menu, settings screen with volume sliders and music, the HUD, the game state machine and support for any window size.",
    },
    stack: ["C", "CSFML", "Raycasting", "Makefile"],
    image: { src: "/projets/ghostgunner-logo.png", alt: { fr: "Logo de GhostGunner", en: "GhostGunner logo" } },
  },
];

export const skills:{ title: Record<Lang, string>; color: Project["color"]; items: string[] }[] = [
  {
    title: { fr: "Mobile & front", en: "Mobile & front-end" },
    color: "coral",
    items: ["Flutter", "Dart", "React", "TypeScript", "Vite", "HTML / CSS", "C / CSFML"],
  },
  {
    title: { fr: "Back-end & données", en: "Back-end & data" },
    color: "violet",
    items: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "PostGIS", "Alembic"],
  },
  {
    title: { fr: "DevSecOps", en: "DevSecOps" },
    color: "mint",
    items: ["GitHub Actions", "Docker", "Semgrep", "Trivy", "Gitleaks", "Checkov", "SBOM / SARIF"],
  },
  {
    title: { fr: "Méthode", en: "Practices" },
    color: "sun",
    items: ["Développement assisté par IA (Claude Code)", "Pull requests", "Audit de sécurité", "RGPD"],
  },
];

export const t = {
  fr: {
    nav: { about: "À propos", projects: "Projets", skills: "Compétences", contact: "Contact" },
    hello: "Salut, moi c'est",
    role: "Développeur full-stack · DevSecOps",
    intro:
      "Étudiant à Epitech, j'aime construire des produits de bout en bout : une appli mobile, l'API qui la fait tourner, et la chaîne qui vérifie que tout ça reste sûr.",
    ctaProjects: "Voir mes projets",
    ctaContact: "Me contacter",
    available: "Ouvert aux stages",
    aboutTitle: "À propos",
    about: [
      "Je suis étudiant à Epitech. Ce qui me motive, c'est de partir d'un vrai problème et d'aller jusqu'à un produit qui marche. Sur mes projets, je travaille avec des assistants de code IA : je définis ce qu'il faut construire, je teste et je fais avancer le projet étape par étape.",
      "La sécurité fait partie de ma façon de travailler, pas d'une étape à la fin : audit de mes propres API, gestion des secrets, contrôles automatisés dans la CI, respect de la vie privée des utilisateurs.",
    ],
    projectsTitle: "Projets",
    projectsSub: "Deux projets menés de l'idée jusqu'à une démo qui marche, développés avec l'aide de l'IA.",
    stackLabel: "Technos",
    otherTitle: "Autres projets",
    skillsTitle: "Compétences",
    contactTitle: "On travaille ensemble ?",
    contactText: "Je cherche un stage. Si mon profil t'intéresse, écris-moi, je réponds vite.",
    footer: "Fait avec Next.js",
  },
  en: {
    nav: { about: "About", projects: "Projects", skills: "Skills", contact: "Contact" },
    hello: "Hi, I'm",
    role: "Full-stack developer · DevSecOps",
    intro:
      "Student at Epitech. I love building products end to end: a mobile app, the API behind it, and the pipeline that keeps it all secure.",
    ctaProjects: "See my work",
    ctaContact: "Get in touch",
    available: "Open to internships",
    aboutTitle: "About",
    about: [
      "I'm a student at Epitech (France). What drives me is starting from a real problem and taking it all the way to a working product. On my projects I work with AI coding assistants: I decide what to build, test it and move the project forward step by step.",
      "Security is part of how I work, not a final step: auditing my own APIs, handling secrets properly, automated checks in CI, and respecting users' privacy.",
    ],
    projectsTitle: "Projects",
    projectsSub: "Two projects taken from idea to working demo, built with the help of AI.",
    stackLabel: "Stack",
    otherTitle: "Other projects",
    skillsTitle: "Skills",
    contactTitle: "Let's work together",
    contactText: "I'm looking for an internship. If my profile fits, drop me a line, I reply quickly.",
    footer: "Built with Next.js",
  },
} as const;
