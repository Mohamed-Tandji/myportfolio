export type Project = {
  title: string;
  type: string;
  status: string;
  description: string;
  tech: string[];
  category: "client" | "academic";
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "TSD Systems",
    category: "client",
    type: "Site institutionnel bilingue + administration",
    status: "Projet client en ligne",
    description:
      "Site FR/EN avec espace d’administration pour gérer le contenu, l’équipe et les messages de contact. Conteneurisé avec Docker et déployé sur un VPS OVHcloud.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "next-intl", "Prisma", "PostgreSQL", "Docker", "OVHcloud"],
    link: "https://tsdsystems.net",
    repo: "https://github.com/Mohamed-Tandji/tsd-site",
  },
  {
    title: "PureSahel",
    category: "client",
    type: "Site vitrine & import-export",
    status: "Projet en ligne",
    description:
      "Site web d’une marque de beurre de karité importé du Mali, avec formulaire de contact. Déployé en continu via GitHub et Netlify.",
    tech: ["React", "Vite", "Tailwind CSS", "Netlify Forms", "GitHub"],
    link: "https://puresahel.com",
    repo: "https://github.com/Mohamed-Tandji/puresahel",
  },
  {
    title: "Éclat Suprême MM",
    category: "client",
    type: "Site web d’entreprise de nettoyage",
    status: "Projet client",
    description:
      "Site vitrine pour une compagnie de nettoyage : présentation des services et prise de contact.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    link: "https://eclat-supreme-mm.vercel.app",
    repo: "https://github.com/Mohamed-Tandji/eclat-supreme-mm",
  },
  {
    title: "Prototype de télémédecine",
    category: "academic",
    type: "Intelligence artificielle",
    status: "Institut Teccart",
    description:
      "Prototype web et mobile qui exploite des descriptions de symptômes et des images grâce à l’API OpenAI.",
    tech: ["Python", "FastAPI", "React", "React Native", "OpenAI API"],
  },
  {
    title: "Reconnaissance faciale",
    category: "academic",
    type: "Vision par ordinateur",
    status: "Institut Teccart",
    description:
      "Application de reconnaissance de visages avec base de données et API REST, incluant la recherche d’images par visage.",
    tech: ["Python", "OpenCV", "face_recognition", "dlib", "API REST"],
  },
  {
    title: "Classification d’images COVID",
    category: "academic",
    type: "Apprentissage automatique",
    status: "Institut Teccart",
    description:
      "Traitement et classification d’images radiographiques pour détecter des cas de COVID-19.",
    tech: ["Python", "OpenCV", "NumPy", "scikit-learn"],
  },
];

export const otherClientWork = [
  { title: "Make Your Exam", detail: "fonctionnalités de formulaires et de facturation" },
  { title: "TD Garage", detail: "inscription et connexion des utilisateurs" },
];
