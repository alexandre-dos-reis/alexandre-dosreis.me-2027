import { defineHandler } from "nitro/h3";
import { Frise, Pastille } from "@/components/Frise";
import { Layout } from "@/components/Layout";
import { etapes, langues, technos } from "@/data/parcours";

export default defineHandler(() => (
  <Layout title="Parcours">
    <h1>Parcours</h1>
    <p class="mb-6 text-lg text-gray-400">D'ingénieur du son à développeur et fondateur : une branche par étape, la plus récente en haut.</p>
    <p class="mb-14 flex gap-5 text-sm">
      <span class="inline-flex items-center gap-2"><span class="size-2.5 rounded-full bg-yellow-400" /> Expérience</span>
      <span class="inline-flex items-center gap-2"><span class="size-2.5 rounded-full bg-sky-400" /> Formation</span>
    </p>
    <Frise etapes={etapes} />

    <section class="mt-20">
      <h2>Technos</h2>
      <dl class="grid gap-5 sm:grid-cols-2">
        {technos.map((t) => (
          <div class="rounded-xl bg-gray-900/60 p-5 ring-1 ring-white/5">
            <dt class="mb-3 font-semibold text-gray-100">{t.famille}</dt>
            <dd class="flex flex-wrap gap-1.5">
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
