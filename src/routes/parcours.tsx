import { defineHandler } from "nitro/h3";
import { Frise, Pastille } from "@/components/Frise";
import { Layout } from "@/components/Layout";
import { etapes, langues, technos } from "@/data/parcours";

export default defineHandler(() => (
  <Layout title="Parcours">
    <h1>Parcours</h1>
    <p class="mb-12 text-gray-400">
      <span class="text-yellow-400">●</span> Expérience <span class="ml-4 text-sky-400">●</span> Formation
    </p>
    <Frise etapes={etapes} />

    <section class="mt-20">
      <h2>Technos</h2>
      <dl class="space-y-4">
        {technos.map((t) => (
          <div>
            <dt class="mb-2 font-semibold text-gray-200">{t.famille}</dt>
            <dd class="flex flex-wrap gap-2">
              {t.items.map((i) => (
                <Pastille>{i}</Pastille>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <section class="mt-16">
      <h2>Langues</h2>
      <ul class="space-y-1">
        {langues.map((l) => (
          <li>{l}</li>
        ))}
      </ul>
    </section>
  </Layout>
));
