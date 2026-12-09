import { defineHandler } from "nitro/h3";
import { Fleche, GitHub, LinkedIn } from "@/components/Icones";
import { Layout } from "@/components/Layout";
import { projetsOpenSource } from "@/data/projets";

const lienContact =
  "inline-flex items-center gap-2 rounded-full bg-voile/5 px-4 py-2 font-medium text-titre ring-1 ring-voile/10 transition hover:bg-accent hover:text-surface hover:opacity-100";

const contacts = [
  { href: "https://github.com/alexandre-dos-reis", label: "GitHub", Icone: GitHub },
  { href: "https://www.linkedin.com/in/a-dos-reis", label: "LinkedIn", Icone: LinkedIn },
];

export default defineHandler(async () => {
  const dernier = (await projetsOpenSource()).find((r) => r.description);
  const enCeMoment = [
    { titre: "everywhere-jobs", texte: "Je crée une société qui met en relation recruteurs et candidats.", href: "/projets", lien: "Voir les projets" },
    { titre: "Freelance", texte: "Je réalise des sites et des applications sur mesure pour des clients.", href: "/parcours", lien: "Voir le parcours" },
    ...(dernier ? [{ titre: dernier.name, texte: dernier.description!, href: dernier.html_url, lien: "Dernier projet open source" }] : []),
  ];

  return (
    <Layout>
      <section class="flex flex-col items-center gap-10 text-center md:flex-row md:items-center md:text-left">
        <img
          src="/photo.jpg"
          alt="Alexandre Dos Reis"
          width="176"
          height="176"
          class="size-44 shrink-0 rounded-full object-cover shadow-2xl ring-1 shadow-accent/10 ring-accent/70 ring-offset-1 ring-offset-fond"
        />
        <div>
          <p class="mb-3 font-semibold tracking-wider text-accent uppercase">Développeur Fullstack</p>
          <h1>
            Je construis des applications web <span class="text-accent">de bout en bout</span>.
          </h1>
          <p class="text-lg leading-8 text-discret">
            De la base PostgreSQL à l'interface, en TypeScript surtout. Ingénieur du son pendant sept ans, je suis devenu développeur en
            2019.
          </p>
        </div>
      </section>

      <ul class="mt-10 flex flex-wrap justify-center gap-3 md:justify-start">
        <li>
          <lien-mail lienClass={lienContact} />
        </li>
        {contacts.map(({ href, label, Icone }) => (
          <li>
            <a href={href} class={lienContact}>
              <Icone />
              {label}
            </a>
          </li>
        ))}
      </ul>

      <p class="mt-10 leading-7 text-discret">
        Quand un outil ne me convient pas, j'écris le mien : mon webmail tourne sur notmuch, ce site sur un framework maison. En dehors du
        travail, je bricole en Rust, Zig et Nix, j'entretiens un homelab sous Kubernetes et je programme le firmware de mes claviers.
      </p>

      <section class="mt-24">
        <h2>En ce moment</h2>
        <ul class="grid gap-5 sm:grid-cols-3">
          {enCeMoment.map((c) => (
            <li>
              <a
                href={c.href}
                class="group flex h-full flex-col rounded-xl bg-surface/60 p-5 ring-1 ring-voile/5 transition hover:opacity-100 hover:ring-accent/40"
              >
                <h3 class="wrap-break-word">{c.titre}</h3>
                <p class="mb-4 flex-1 text-sm leading-6">{c.texte}</p>
                <span class="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  {c.lien}
                  <span class="transition group-hover:translate-x-1">
                    <Fleche />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
});
