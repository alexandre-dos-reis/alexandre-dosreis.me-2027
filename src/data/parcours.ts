// Contenu du Parcours (repris de cv-intl, désormais la référence). Dates au format "AAAA-MM".

export type Lien = { label: string; href?: string };

export type Etape = {
  type: "Expérience" | "Formation";
  titre: string;
  lieux: Lien[];
  localisation: string;
  debut: string;
  /** Absente : en cours. */
  fin?: string;
  description?: string;
  details?: string[];
  technos?: string[];
  /** Chemin d'une image dans public/ ; absente : fond neutre. */
  photo?: string;
};

// Du plus récent au plus ancien.
export const etapes: Etape[] = [
  {
    type: "Expérience",
    titre: "Fondateur",
    lieux: [{ label: "everywhere-jobs" }],
    localisation: "Alençon",
    debut: "2026-01", // TODO: date de création réelle
    description: "Création d'une société qui met en relation recruteurs et candidats.",
  },
  {
    type: "Expérience",
    titre: "Développeur Fullstack freelance",
    lieux: [{ label: "Indépendant" }],
    localisation: "Alençon - Télétravail",
    debut: "2025-12", // TODO: date de début réelle
    description: "Sites et applications sur mesure pour des clients.",
    details: ["Boudous et compagnie : boutique en ligne de vêtements pour enfants", "Le Goff & Gille : site vitrine et migration de CMS"],
  },
  {
    type: "Expérience",
    titre: "Développeur Fullstack",
    lieux: [{ label: "Lycée Nature", href: "https://www.lyceenature.com" }],
    localisation: "La Roche-sur-Yon - Télétravail",
    debut: "2025-09",
    fin: "2025-11",
    description: "Développement d'une application d'identification des végétaux.",
    details: [
      "RBAC et logique métier intégrés dans PostgreSQL avec PostgREST et RLS",
      "Authentification avec Better-Auth",
      "SSO avec le guichet d'authentification Educagri via SAML2 / Shibboleth",
    ],
    technos: ["Bun", "Vite", "React", "React-Admin", "Elysia", "PostgreSQL", "Minio", "Docker"],
  },
  {
    type: "Expérience",
    titre: "Développeur Fullstack",
    lieux: [{ label: "Finishers", href: "https://www.finishers.com" }],
    localisation: "Lyon - Télétravail",
    debut: "2022-12",
    fin: "2025-06",
    description: "Développement et maintenance des services associés à la marque.",
    details: [
      "Application de vente de dossards et back-office sur Next.js",
      "Développement d'une plateforme organisateurs sur React",
      "Internationalisation avec Lingui et Poeditor",
      "Carte interactive avec Mapbox",
      "Synchronisation des différents services et partenaires",
    ],
    technos: ["Next.js", "React", "Node.js", "Mapbox", "Lingui"],
  },
  {
    type: "Expérience",
    titre: "Développeur Digital & IT",
    lieux: [
      { label: "Volvo Trucks", href: "https://www.volvogroup.com/fr" },
      { label: "Renault Trucks", href: "https://www.renault-trucks.fr" },
    ],
    localisation: "Blainville-sur-Orne",
    debut: "2021-09", // TODO: mois réel
    fin: "2022-08", // TODO: mois réel
    description: "Digitalisation du site de production de véhicules industriels.",
    details: ["Application ASP.NET Core 5 et JavaScript ES6", "Animation d'ateliers de formation"],
    technos: ["ASP.NET Core", "JavaScript", "Azure DevOps", "Power Apps"],
  },
  {
    type: "Formation",
    titre: "Licence Développement d'applications web et mobile",
    lieux: [
      { label: "CNAM", href: "https://www.cnam.fr" },
      { label: "CaenSup Sainte-Ursule", href: "https://www.caensup.fr" },
    ],
    localisation: "Caen",
    debut: "2021-09", // TODO: mois réel
    fin: "2022-06", // TODO: mois réel
  },
  {
    type: "Expérience",
    titre: "Technicien d'exploitation",
    lieux: [
      { label: "Univers Paie", href: "https://www.universpaie.com" },
      { label: "HR-Path", href: "https://hr-path.com/fr" },
    ],
    localisation: "Ifs",
    debut: "2019-09", // TODO: mois réel
    fin: "2021-08", // TODO: mois réel
    description: "Exploitation des applicatifs métiers, supervision et gestion des serveurs de production.",
    details: ["Scripts et automatisation PowerShell", "Gestion de bases de données MSSQL"],
    technos: ["Windows Server", "PowerShell", "SQL Server"],
  },
  {
    type: "Formation",
    titre: "BTS Services Informatiques aux Organisations, option SISR",
    lieux: [{ label: "ADEN AIFCC", href: "https://aden-formations.fr" }],
    localisation: "Caen",
    debut: "2019-09", // TODO: mois réel
    fin: "2021-06", // TODO: mois réel
  },
  {
    type: "Expérience",
    titre: "Ingénieur du son",
    lieux: [
      { label: "GUM", href: "https://www.gum.paris" },
      { label: "BETC General Pop", href: "https://prod.generalpop.com/fr" },
    ],
    localisation: "Paris - Pantin",
    debut: "2012-01", // TODO: mois réel
    fin: "2019-08", // TODO: mois réel
    description: "Design sonore, enregistrement, mixage et mise aux normes de programmes publicitaires pour la télévision, le cinéma et le web.",
  },
  {
    type: "Formation",
    titre: "Licence Diplôme d'Études Supérieures des Techniques du Son",
    lieux: [
      { label: "ESRA", href: "https://www.esra.edu" },
      { label: "ISTS", href: "https://www.esra.edu/formations/son/ists-bac-3-ecole-ingenieur-du-son" },
    ],
    localisation: "Paris",
    debut: "2008-09", // TODO: mois réel
    fin: "2011-06", // TODO: mois réel
  },
];

export const technos: { famille: string; items: string[] }[] = [
  { famille: "Web", items: ["HTML", "CSS", "Sass", "Tailwind", "Markdown"] },
  { famille: "Frontend", items: ["JavaScript", "TypeScript", "React", "Three.js", "Qwik", "Angular", "htmx"] },
  { famille: "Backend", items: ["Node.js", "Bun", ".NET", "Symfony", "MySQL", "PostgreSQL", "graphile-worker", "Directus"] },
  { famille: "Fullstack", items: ["Next.js", "TanStack Start", "Astro"] },
  { famille: "DevOps & système", items: ["Linux", "Nix", "Lua", "Kubernetes", "Ansible", "Docker", "Vagrant", "GitHub Actions"] },
];

export const langues = ["🇫🇷 Français courant", "🇵🇹 Portugais courant", "🇬🇧 Anglais B2+", "🇪🇸 Espagnol B2-"];

const mois = new Intl.DateTimeFormat("fr-FR", { month: "short", year: "numeric", timeZone: "UTC" });
/** "2022-12" → "déc. 2022" ; absente → "aujourd'hui". */
export const formatMois = (d?: string) => (d ? mois.format(new Date(d + "-01T00:00:00Z")) : "aujourd'hui");
