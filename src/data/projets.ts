// Projets : les professionnels (dépôts privés, décrits à la main) et les open source (dépôts publics, lus sur GitHub).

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
    nom: "everywhere-jobs",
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
  fork: boolean;
  archived: boolean;
};

const API = "https://api.github.com";
/** Seuil sous lequel un dépôt est un essai (tuto, TP, test) et n'est pas montré. */
export const COMMITS_MIN = 20;

// Sans token : 60 requêtes par heure, trop peu pour compter les commits. Avec un token : 5000.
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
  // 409 : dépôt vide, sans commit.
  if (!res.ok && res.status !== 409) {
    const conseil = res.status === 403 || res.status === 429 ? " (limite atteinte : se connecter avec `gh auth login` ou définir GITHUB_TOKEN)" : "";
    throw new Error(`GitHub a répondu ${res.status} pour ${path}${conseil} : ${await res.text()}`);
  }
  return res;
}

/** Nombre de commits de la branche par défaut : avec une page d'1 commit, le numéro de la dernière page. */
export function compterCommits(link: string | null, nbSurLaPage: number): number {
  return Number(link?.match(/[?&]page=(\d+)>; rel="last"/)?.[1] ?? nbSurLaPage);
}

/** Dépôts publics sans forks ni archivés, avec au moins COMMITS_MIN commits, du plus récemment actif au plus ancien. Échoue si GitHub ne répond pas. */
export async function fetchProjetsOpenSource(): Promise<ProjetOpenSource[]> {
  const repos: ProjetOpenSource[] = [];
  for (let page = 1; ; page++) {
    const batch: ProjetOpenSource[] = await (await github(`/users/alexandre-dos-reis/repos?type=owner&sort=pushed&per_page=100&page=${page}`)).json();
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  const candidats = repos.filter((r) => !r.fork && !r.archived);
  const commits = await Promise.all(
    candidats.map(async (r) => {
      const res = await github(`/repos/alexandre-dos-reis/${r.name}/commits?per_page=1`);
      return res.status === 409 ? 0 : compterCommits(res.headers.get("link"), (await res.json()).length);
    }),
  );
  return candidats.filter((_, i) => commits[i]! >= COMMITS_MIN);
}

// Une seule série d'appels par processus (rechargements en dev).
let cache: Promise<ProjetOpenSource[]> | undefined;
export const projetsOpenSource = () =>
  (cache ??= fetchProjetsOpenSource().catch((e) => {
    cache = undefined;
    throw e;
  }));

