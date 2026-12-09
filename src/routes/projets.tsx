import { defineHandler } from "nitro/h3";
import { Pastille } from "@/components/Pastille";
import { Layout } from "@/components/Layout";
import { type ProjetOpenSource, projetsOpenSource, projetsPro } from "@/data/projets";

const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" });
const EN_AVANT = 6;

const Langage = (props: { r: ProjetOpenSource }) => <span>{props.r.language ?? "—"}</span>;

export default defineHandler(async () => {
  const tous = await projetsOpenSource();
  // Les plus récents qui ont une description en grandes cartes, tous les autres en liste compacte.
  const enAvant = tous.filter((r) => r.description).slice(0, EN_AVANT);
  const autres = tous.filter((r) => !enAvant.includes(r));

  return (
    <Layout title="Projets">
      <h1>Projets</h1>
      <p class="mb-16 text-lg text-discret">Ce que je construis pour des clients, pour ma société, et pour le plaisir.</p>

      <section>
        <h2>Projets professionnels</h2>
        <ul class="grid gap-5 sm:grid-cols-2">
          {projetsPro.map((p) => (
            <li class="overflow-hidden rounded-xl bg-surface/60 ring-1 ring-white/5">
              {p.image ? (
                p.site ? (
                  // Doublon du lien du titre : retiré du clavier et des lecteurs d'écran.
                  <a href={p.site} tabindex="-1" aria-hidden="true" class="group/image block overflow-hidden hover:opacity-100">
                    <img src={p.image} alt="" loading="lazy" decoding="async" class="aspect-video w-full object-cover transition duration-300 group-hover/image:scale-105" />
                  </a>
                ) : (
                  <img src={p.image} alt="" loading="lazy" decoding="async" class="aspect-video w-full object-cover" />
                )
              ) : (
                <div class="flex aspect-video items-center justify-center bg-linear-to-br from-accent/15 via-surface to-surface px-4 text-center text-3xl font-bold tracking-tight text-titre">
                  {p.site ? <a href={p.site}>{p.nom}</a> : p.nom}
                </div>
              )}
              <div class="p-5">
                {p.image && <h3>{p.site ? <a href={p.site}>{p.nom}</a> : p.nom}</h3>}
                <p class="mb-4 text-sm leading-6">{p.description}</p>
                <div class="flex flex-wrap gap-1.5">
                  {p.technos.map((t) => (
                    <Pastille>{t}</Pastille>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section class="mt-20">
        <h2>Projets open source</h2>
        <ul class="grid gap-5 sm:grid-cols-2">
          {enAvant.map((r) => (
            <li>
              <a
                href={r.html_url}
                class="flex h-full flex-col rounded-xl bg-surface/60 p-5 ring-1 ring-white/5 transition hover:opacity-100 hover:ring-accent/40"
              >
                <h3 class="break-words">{r.name}</h3>
                <p class="mb-4 flex-1 text-sm leading-6">{r.description}</p>
                <p class="flex gap-4 text-xs text-discret">
                  <Langage r={r} />
                  <time datetime={r.pushed_at}>{date.format(new Date(r.pushed_at))}</time>
                </p>
              </a>
            </li>
          ))}
        </ul>

        <ul class="mt-8 divide-y divide-white/5 rounded-xl bg-surface/40 ring-1 ring-white/5">
          {autres.map((r) => (
            <li>
              <a href={r.html_url} class="flex items-baseline gap-4 px-5 py-2.5 text-sm transition hover:bg-white/5 hover:opacity-100">
                <span class="min-w-0 flex-1 truncate font-medium text-titre">{r.name}</span>
                <span class="hidden w-28 text-xs text-discret sm:inline">
                  <Langage r={r} />
                </span>
                <time class="w-24 text-right text-xs text-discret tabular-nums" datetime={r.pushed_at}>
                  {date.format(new Date(r.pushed_at))}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
});
