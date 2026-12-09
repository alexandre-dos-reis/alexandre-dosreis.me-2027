import { defineHandler } from "nitro/h3";
import { Layout } from "@/components/Layout";

const contacts = [
  { href: "mailto:ajm.dosreis.daponte@gmail.com", label: "E-mail" },
  { href: "https://github.com/alexandre-dos-reis", label: "GitHub" },
  { href: "https://www.linkedin.com/in/a-dos-reis", label: "LinkedIn" },
];

export default defineHandler(() => (
  <Layout>
    <section class="flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
      <img src="/photo.jpg" alt="Alexandre Dos Reis" width="160" height="160" class="size-40 shrink-0 rounded-full object-cover" />
      <div>
        <h1>Alexandre Dos Reis</h1>
        <p class="text-xl text-gray-200">Développeur Fullstack</p>
      </div>
    </section>

    <section class="mt-12 space-y-3 text-lg leading-7">
      <p>
        Ingénieur du son pendant sept ans, je suis devenu développeur en 2019. Depuis, je construis des applications web de bout en
        bout, de la base PostgreSQL à l'interface, en TypeScript surtout.
      </p>
      <p>
        Je crée aujourd'hui everywhere-app, une société qui met en relation recruteurs et candidats, et je réalise des sites pour des
        clients en freelance.
      </p>
      <p>
        Mon <a href="/parcours">parcours</a> retrace ce chemin, et mes <a href="/projets">projets</a> montrent ce que je construis.
      </p>
    </section>

    <ul class="mt-10 flex flex-wrap justify-center gap-6 md:justify-start">
      {contacts.map((c) => (
        <li>
          <a class="text-yellow-400" href={c.href}>
            {c.label}
          </a>
        </li>
      ))}
    </ul>
  </Layout>
));
