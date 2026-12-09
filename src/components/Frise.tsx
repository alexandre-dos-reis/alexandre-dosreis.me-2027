import { type Etape, formatMois } from "@/data/parcours";

export const Pastille = (props: { children?: string }) => (
  <span class="rounded-xl bg-gray-700 px-2 py-1 text-sm font-semibold whitespace-nowrap text-gray-50">{props.children}</span>
);

/** Le tronc (une ligne verticale) et une branche par étape : à droite sur mobile, alternées sur grand écran. */
export function Frise(props: { etapes: Etape[] }) {
  return (
    <ol class="relative space-y-10 before:absolute before:inset-y-0 before:left-4 before:w-0.5 before:bg-gray-600 md:before:left-1/2 md:before:-translate-x-1/2">
      {props.etapes.map((e) => (
        <li class="group relative pl-12 md:w-1/2 md:odd:pr-10 md:odd:pl-0 md:even:ml-auto md:even:pl-10">
          {/* La branche : un trait du tronc jusqu'à la carte, terminé par un nœud sur le tronc. */}
          <span class="absolute top-10 left-4 h-0.5 w-8 bg-gray-600 md:w-10 md:group-odd:right-0 md:group-odd:left-auto md:group-even:left-0" />
          <span
            class={`absolute top-10 left-4 size-3 -translate-1/2 rounded-full ring-4 ring-gray-800 md:group-odd:right-0 md:group-odd:left-auto md:group-odd:translate-x-1/2 md:group-even:left-0 ${e.type === "Formation" ? "bg-sky-400" : "bg-yellow-400"}`}
          />
          <article class="group/carte relative overflow-hidden rounded-lg bg-linear-to-br from-slate-700 to-slate-900 p-4">
            {e.photo && (
              <img
                src={e.photo}
                alt=""
                loading="lazy"
                decoding="async"
                class="absolute inset-0 size-full object-cover opacity-30 transition-all group-hover/carte:scale-105 group-hover/carte:opacity-20"
              />
            )}
            <div class="relative">
              <p class="mb-1 text-xs tracking-widest text-gray-400 uppercase">
                {e.type} · {formatMois(e.debut)} – {formatMois(e.fin)}
              </p>
              <h3 class="mb-1">{e.titre}</h3>
              <p class="mb-3 text-sm">
                {e.lieux.map((l, i) => [i > 0 && " · ", l.href ? <a href={l.href}>{l.label}</a> : <strong class="text-gray-200">{l.label}</strong>])}
                <span class="text-gray-400"> — {e.localisation}</span>
              </p>
              {e.description && <p class="mb-2">{e.description}</p>}
              {e.details && (
                <ul class="mb-2 list-disc space-y-1 pl-5 text-sm">
                  {e.details.map((d) => (
                    <li>{d}</li>
                  ))}
                </ul>
              )}
              {e.technos && (
                <div class="mt-3 flex flex-wrap gap-2">
                  {e.technos.map((t) => (
                    <Pastille>{t}</Pastille>
                  ))}
                </div>
              )}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
