import { defineHandler } from "nitro/h3";
import { Pastille } from "@/components/Frise";
import { Layout } from "@/components/Layout";
import { projetsOpenSource, projetsPro } from "@/data/projets";

const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
const carte = "rounded-lg bg-gray-900/60 p-4";

export default defineHandler(async () => {
  const openSource = await projetsOpenSource();
  return (
    <Layout title="Projets">
      <h1>Projets</h1>

      <section class="mt-12">
        <h2>Projets professionnels</h2>
        <ul class="grid gap-4 sm:grid-cols-2">
          {projetsPro.map((p) => (
            <li class={carte}>
              <h3>{p.site ? <a href={p.site}>{p.nom}</a> : p.nom}</h3>
              <p class="mb-3">{p.description}</p>
              <div class="flex flex-wrap gap-2">
                {p.technos.map((t) => (
                  <Pastille>{t}</Pastille>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section class="mt-16">
        <h2>Projets open source</h2>
        <ul class="grid gap-4 sm:grid-cols-2">
          {openSource.map((r) => (
            <li class={carte}>
              <h3 class="break-words">
                <a href={r.html_url}>{r.name}</a>
              </h3>
              {r.description && <p class="mb-3 text-sm">{r.description}</p>}
              <p class="text-xs text-gray-400">
                {r.language && <span class="mr-3">{r.language}</span>}
                <time datetime={r.pushed_at}>{date.format(new Date(r.pushed_at))}</time>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
});
