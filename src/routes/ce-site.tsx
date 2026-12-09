import { defineHandler } from "nitro/h3";
import { Layout } from "@/components/Layout";
import { Pastille } from "@/components/Pastille";

const DEPOT = "https://github.com/alexandre-dos-reis/alexandre-dosreis.me-2027";

const technos: { nom: string; role: string; href: string }[] = [
  { nom: "Nitro", role: "Serveur et prérendu : chaque page est générée une fois au build, puis servie en HTML statique.", href: "https://nitro.build" },
  { nom: "Vite", role: "Build et serveur de développement, avec un plugin maison pour les web components.", href: "https://vite.dev" },
  { nom: "Bun", role: "Runtime, gestionnaire de paquets et tests.", href: "https://bun.sh" },
  { nom: "TypeScript", role: "Tout le code, des pages au runtime JSX.", href: "https://www.typescriptlang.org" },
  { nom: "Tailwind CSS", role: "Les styles, avec une palette de quelques couleurs nommées dans le thème.", href: "https://tailwindcss.com" },
  { nom: "API GitHub", role: "Lue au build pour lister les projets open source et compter leurs commits.", href: "https://docs.github.com/rest" },
];

const choix: { titre: string; texte: string; adr?: string }[] = [
  {
    titre: "Un runtime JSX fait maison",
    texte:
      "Les pages et les composants interactifs s'écrivent en JSX, rendu en HTML sur le serveur et en DOM avec des signaux dans le navigateur. Aucune librairie existante ne tenait le budget de moins d'1 Ko de JavaScript.",
    adr: "docs/adr/0003-runtime-jsx-unique.md",
  },
  {
    titre: "Une navigation sans rechargement, sans framework",
    texte:
      "Un petit routeur basé sur la Navigation API récupère la page suivante, déjà prérendue, et remplace seulement le contenu principal, avec une transition animée (View Transition API). Sans ces API, le site fonctionne comme un site classique.",
    adr: "docs/adr/0002-routeur-navigation-api-main.md",
  },
  {
    titre: "Des web components seulement là où il faut",
    texte:
      "Une page n'envoie de JavaScript que pour les composants interactifs qu'elle contient. Les trois pages principales n'en ont aucun : la Frise du parcours est entièrement en HTML et CSS.",
  },
  {
    titre: "Des polices hébergées sur le site",
    texte: "Inter pour le texte et un sous-ensemble de Dancing Script pour le nom et la navigation, sans appel à un service tiers.",
  },
];

export default defineHandler(() => (
  <Layout title="Ce site">
    <h1>Ce site</h1>
    <p class="mb-16 text-lg text-discret">
      Des pages générées à l'avance, presque sans JavaScript dans le navigateur. Le <a href={DEPOT}>code source</a> est public.
    </p>

    <section>
      <h2>Les technos</h2>
      <ul class="grid gap-5 sm:grid-cols-2">
        {technos.map((t) => (
          <li class="rounded-xl bg-surface/60 p-5 ring-1 ring-white/5">
            <a href={t.href} class="mb-3 inline-block">
              <Pastille>{t.nom}</Pastille>
            </a>
            <p class="text-sm leading-6">{t.role}</p>
          </li>
        ))}
      </ul>
    </section>

    <section class="mt-20">
      <h2>Les choix</h2>
      <div class="space-y-8">
        {choix.map((c) => (
          <article class="border-l-2 border-accent/70 pl-5">
            <h3>{c.titre}</h3>
            <p class="leading-7">
              {c.texte}
              {c.adr && (
                <>
                  {" "}
                  <a href={`${DEPOT}/blob/main/${c.adr}`}>Lire la décision</a>.
                </>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>

    <section class="mt-20">
      <h2>Crédits</h2>
      <p class="leading-7">
        Polices <a href="https://rsms.me/inter/">Inter</a> et <a href="https://fonts.google.com/specimen/Dancing+Script">Dancing Script</a>{" "}
        (licence OFL), icônes <a href="https://lucide.dev">Lucide</a> (licence ISC).
      </p>
    </section>
  </Layout>
));
