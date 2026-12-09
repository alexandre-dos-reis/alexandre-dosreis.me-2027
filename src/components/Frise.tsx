import { type Etape, formatMois } from "@/data/parcours";

export const Pastille = (props: { children?: string }) => (
  <span class="rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-titre ring-1 ring-white/10">
    {props.children}
  </span>
);

// Une seule couleur d'accent : pleine pour une Expérience, en contour pour une Formation.
const styles = {
  Expérience: { type: "text-accent", annee: "bg-accent text-fond", bord: "border-accent/70" },
  Formation: { type: "text-titre", annee: "bg-fond text-accent border border-accent", bord: "border-trait" },
};

/**
 * Le tronc et une branche par étape. Mobile : tronc à gauche, cartes à droite.
 * Grand écran : grille à 2 colonnes où chaque carte occupe 2 rangées décalées d'une (`--r`),
 * d'où un quinconce sans trou, quelle que soit la hauteur des cartes.
 */
export function Frise(props: { etapes: Etape[] }) {
  return (
    <ol class="relative space-y-8 before:absolute before:inset-y-0 before:left-7 before:w-0.5 before:bg-linear-to-b before:from-accent/70 before:via-trait before:to-trait/0 md:grid md:grid-cols-2 md:space-y-0 md:gap-y-6 md:before:left-1/2 md:before:-translate-x-1/2">
      {props.etapes.map((e, i) => {
        const c = styles[e.type];
        return (
          <li
            style={`--r: ${i + 1}`}
            class="group relative pl-16 md:[grid-row:var(--r)/span_2] md:odd:col-start-1 md:odd:pr-14 md:odd:pl-0 md:even:col-start-2 md:even:pl-14"
          >
            {/* La branche, puis l'année de début posée sur le tronc. */}
            <span class="absolute top-6 left-7 h-0.5 w-9 bg-trait md:w-14 md:group-odd:right-0 md:group-odd:left-auto md:group-even:left-0" />
            <span
              class={`absolute top-6 left-7 -translate-1/2 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ring-4 ring-fond md:group-odd:right-0 md:group-odd:left-auto md:group-odd:translate-x-1/2 md:group-even:left-0 ${c.annee}`}
            >
              {e.debut.slice(0, 4)}
            </span>
            <article
              class={`group/carte relative overflow-hidden rounded-xl border-t-2 bg-surface/60 p-5 ring-1 ring-white/5 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 ${c.bord}`}
            >
              {e.photo && (
                <img
                  src={e.photo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  class="absolute inset-0 size-full object-cover opacity-25 transition-all group-hover/carte:scale-105 group-hover/carte:opacity-15"
                />
              )}
              <div class="relative">
                <p class={`mb-2 text-xs font-semibold tracking-wider uppercase ${c.type}`}>
                  {e.type} <span class="font-normal text-discret normal-case">· {formatMois(e.debut)} – {formatMois(e.fin)}</span>
                </p>
                <h3 class="mb-1 leading-snug">{e.titre}</h3>
                <p class="mb-3 text-sm text-discret">
                  {e.lieux.map((l, i) => [
                    i > 0 && " · ",
                    l.href ? (
                      <a class="font-medium text-titre underline decoration-discret underline-offset-4" href={l.href}>
                        {l.label}
                      </a>
                    ) : (
                      <span class="font-medium text-titre">{l.label}</span>
                    ),
                  ])}
                  {" — "}
                  {e.localisation}
                </p>
                {e.description && <p class="mb-2 text-sm leading-6">{e.description}</p>}
                {e.details && (
                  <ul class="mb-2 list-disc space-y-1 pl-5 text-sm text-discret marker:text-trait">
                    {e.details.map((d) => (
                      <li>{d}</li>
                    ))}
                  </ul>
                )}
                {e.technos && (
                  <div class="mt-4 flex flex-wrap gap-1.5">
                    {e.technos.map((t) => (
                      <Pastille>{t}</Pastille>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
