// Projets : les professionnels (dépôts privés, décrits à la main) et les open source (dépôts publics, lus sur GitHub).

export type ProjetPro = {
  nom: string;
  description: string;
  technos: string[];
  site?: string;
  /** Capture d'écran dans public/ ; absente : bandeau au nom du projet. */
  image?: string;
};

// Dans l'ordre d'affichage.
export const projetsPro: ProjetPro[] = [
  {
    nom: "everywhere-app",
    description: "Plateforme qui met en relation recruteurs et candidats : le cœur de la société que je crée.",
    technos: ["TypeScript", "PostgreSQL", "Docker"],
  },
  {
    nom: "Boudous et compagnie",
    description: "Boutique en ligne de vêtements pour jeunes enfants cousus main : storefront, back-office et travaux de fond dans un monorepo.",
    technos: ["Astro", "React", "Bun", "PostgreSQL", "Better-Auth", "Turborepo"],
  },
  {
    nom: "Le Goff & Gille",
    description: "Site vitrine et back-office, avec la migration du CMS de Directus vers Payload.",
    technos: ["Next.js", "Payload", "Directus", "PostgreSQL", "Docker"],
  },
  {
    nom: "Reconature",
    description: "Application d'identification des végétaux pour les apprenants du Lycée Nature.",
    technos: ["React", "Elysia", "PostgreSQL", "PostgREST", "Docker"],
  },
];

export type ProjetOpenSource = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

const API = "https://api.github.com/users/alexandre-dos-reis/repos?type=owner&sort=pushed&per_page=100";

/** Dépôts publics sans forks ni archivés, du plus récemment actif au plus ancien. Échoue si GitHub ne répond pas. */
export async function fetchProjetsOpenSource(): Promise<ProjetOpenSource[]> {
  const repos: ProjetOpenSource[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${API}&page=${page}`, { headers: { accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`GitHub a répondu ${res.status} pour la liste des dépôts : ${await res.text()}`);
    const batch: ProjetOpenSource[] = await res.json();
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos.filter((r) => !r.fork && !r.archived);
}

// Un appel par processus : l'API sans token est limitée à 60 requêtes par heure (rechargements en dev).
let cache: Promise<ProjetOpenSource[]> | undefined;
export const projetsOpenSource = () =>
  (cache ??= fetchProjetsOpenSource().catch((e) => {
    cache = undefined;
    throw e;
  }));

// Couleurs de langage de GitHub (linguist) pour les langages présents ; les autres en gris.
export const couleurLangage: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Zig: "#ec915c",
  Go: "#00add8",
  Shell: "#89e051",
  Lua: "#000080",
  Astro: "#ff5a03",
  "C#": "#178600",
  Java: "#b07219",
  HTML: "#e34c26",
  PHP: "#4f5d95",
  C: "#555555",
  MDX: "#fcb32c",
};
