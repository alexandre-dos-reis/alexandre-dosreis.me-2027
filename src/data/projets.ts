// Projets : les professionnels (dépôts privés, décrits à la main) et les open source (dépôts publics choisis, lus sur GitHub).

export type ProjetPro = {
  nom: string;
  description: string;
  technos: string[];
  site?: string;
  /** Capture d'écran 1280×720 dans public/projets/ ; absente : bandeau au nom du projet. */
  image?: string;
};

// Dans l'ordre d'affichage.
export const projetsPro: ProjetPro[] = [
  {
    nom: "Everywhere Jobs",
    description: "Plateforme qui met en relation recruteurs et candidats : le cœur de la société que je crée.",
    technos: ["TypeScript", "PostgreSQL", "Docker"],
    site: "https://front-jobs.tight-sun-128e.workers.dev/fr", // shortcut: URL de préproduction, à remplacer par le domaine final
    image: "/projets/everywhere-jobs.jpg",
  },
  {
    nom: "Boudous et compagnie",
    description: "Boutique en ligne de vêtements pour jeunes enfants cousus main : storefront, back-office et travaux de fond dans un monorepo.",
    technos: ["Astro", "React", "Bun", "PostgreSQL", "graphile-worker", "Better-Auth", "Turborepo"],
    site: "https://boudous-et-cie.fr",
    image: "/projets/boudous.jpg",
  },
  {
    nom: "Le Goff & Gille",
    description: "Site vitrine et back-office d'un concessionnaire de matériel agricole, avec la migration du CMS de Directus vers Payload.",
    technos: ["Next.js", "Payload", "Directus", "PostgreSQL", "Docker"],
    site: "https://gille-agri.fr",
    image: "/projets/legoff-et-gille.jpg",
  },
  {
    nom: "Reconature",
    description: "Application d'identification des végétaux pour les apprenants du Lycée Nature.",
    technos: ["React", "Elysia", "PostgreSQL", "PostgREST", "Docker"],
    site: "https://reconature.fr",
    image: "/projets/reconature.jpg",
  },
];

export type ProjetOpenSource = {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  pushed_at: string;
};

const API = "https://api.github.com";
/** Dépôts publics montrés sur la page Projets, choisis à la main. */
export const DEPOTS = ["wt", "tspg", "nix", "dr-cluster", "delest"];

// Sans token : 60 requêtes par heure par IP (vite atteint en dev). Avec un token : 5000.
// GITHUB_TOKEN (CI), sinon le token de la CLI gh si elle est installée et connectée (en local).
function token(): string | undefined {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    const gh = Bun.spawnSync(["gh", "auth", "token"]);
    return gh.success ? gh.stdout.toString().trim() || undefined : undefined;
  } catch {
    return undefined; // gh absent
  }
}
const headers: Record<string, string> = { accept: "application/vnd.github+json" };
const t = token();
if (t) headers.authorization = `Bearer ${t}`;

async function github(path: string): Promise<Response> {
  const res = await fetch(API + path, { headers });
  if (!res.ok) {
    const conseil = res.status === 403 || res.status === 429 ? " (limite atteinte : se connecter avec `gh auth login` ou définir GITHUB_TOKEN)" : "";
    throw new Error(`GitHub a répondu ${res.status} pour ${path}${conseil} : ${await res.text()}`);
  }
  return res;
}

/** Les DEPOTS, du plus récemment actif au plus ancien. Échoue si GitHub ne répond pas. */
export async function fetchProjetsOpenSource(): Promise<ProjetOpenSource[]> {
  const repos: ProjetOpenSource[] = await Promise.all(DEPOTS.map(async (nom) => (await github(`/repos/alexandre-dos-reis/${nom}`)).json()));
  return repos.sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));
}

// Une seule série d'appels par processus (rechargements en dev).
let cache: Promise<ProjetOpenSource[]> | undefined;
export const projetsOpenSource = () =>
(cache ??= fetchProjetsOpenSource().catch((e) => {
  cache = undefined;
  throw e;
}));

