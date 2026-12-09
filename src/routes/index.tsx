import { defineHandler } from "nitro/h3";
import { Fleche, GitHub, LinkedIn, Mail } from "@/components/Icones";
import { Layout } from "@/components/Layout";
import { projetsOpenSource } from "@/data/projets";

const contacts = [
  { href: "mailto:ajm.dosreis.daponte@gmail.com", label: "E-mail", Icone: Mail },
  { href: "https://github.com/alexandre-dos-reis", label: "GitHub", Icone: GitHub },
  { href: "https://www.linkedin.com/in/a-dos-reis", label: "LinkedIn", Icone: LinkedIn },
];

export default defineHandler(async () => {
  const dernier = (await projetsOpenSource()).find((r) => r.description);
  const enCeMoment = [
    { titre: "everywhere-app", texte: "Je crée une société qui met en relation recruteurs et candidats.", href: "/projets", lien: "Voir les projets" },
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
          class="size-44 shrink-0 rounded-full object-cover shadow-2xl ring-4 shadow-yellow-400/10 ring-yellow-400/70 ring-offset-4 ring-offset-gray-800"
        />
        <div>
          <p class="mb-3 font-semibold tracking-wider text-yellow-400 uppercase">Développeur Fullstack</p>
          <h1>Je construis des applications web de bout en bout.</h1>
          <p class="text-lg leading-8 text-gray-400">
            De la base PostgreSQL à l'interface, en TypeScript surtout. Ingénieur du son pendant sept ans, je suis devenu développeur en
            2019.
          </p>
        </div>
      </section>

      <ul class="mt-10 flex flex-wrap justify-center gap-3 md:justify-start">
        {contacts.map(({ href, label, Icone }) => (
          <li>
            <a
              href={href}
              class="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 font-medium text-gray-100 ring-1 ring-white/10 transition hover:bg-yellow-400 hover:text-gray-900 hover:opacity-100"
            >
              <Icone />
              {label}
            </a>
          </li>
        ))}
      </ul>

      <section class="mt-24">
        <h2>En ce moment</h2>
        <ul class="grid gap-5 sm:grid-cols-3">
          {enCeMoment.map((c) => (
            <li>
              <a
                href={c.href}
                class="group flex h-full flex-col rounded-xl bg-gray-900/60 p-5 ring-1 ring-white/5 transition hover:opacity-100 hover:ring-yellow-400/40"
              >
                <h3 class="break-words">{c.titre}</h3>
                <p class="mb-4 flex-1 text-sm leading-6">{c.texte}</p>
                <span class="inline-flex items-center gap-2 text-sm font-medium text-yellow-400">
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
