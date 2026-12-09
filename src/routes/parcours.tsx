import { defineHandler } from "nitro/h3";
import { Frise } from "@/components/Frise";
import { Pastille } from "@/components/Pastille";
import { Layout } from "@/components/Layout";
import { etapes, langues, technos } from "@/data/parcours";

export default defineHandler(() => (
  <Layout title="Parcours">
    <h1>Parcours</h1>
    <p class="mb-6 text-lg text-discret">D'ingénieur du son à développeur et fondateur : une branche par étape, la plus récente en haut.</p>
    <p class="mb-14 flex gap-5 text-sm">
      <span class="inline-flex items-center gap-2"><span class="size-2.5 rounded-full bg-accent" /> Expérience</span>
      <span class="inline-flex items-center gap-2"><span class="size-2.5 rounded-full bg-formation" /> Formation</span>
    </p>
    <Frise etapes={etapes} />

    <section class="mt-20">
      <h2>Technos</h2>
      <dl class="grid gap-5 sm:grid-cols-2">
        {technos.map((t) => (
          <div class="rounded-xl bg-surface/60 p-5 ring-1 ring-voile/5">
            <dt class="mb-3 font-semibold text-titre">{t.famille}</dt>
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
