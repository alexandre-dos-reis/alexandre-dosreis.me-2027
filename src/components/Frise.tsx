import { Pastille } from "@/components/Pastille";
import { type Etape, formatMois } from "@/data/parcours";

// Expérience en jaune (l'accent du site), Formation en turquoise : liseré, type, année et teinte de la carte.
const styles = {
  Expérience: {
    type: "text-accent",
    annee: "bg-accent text-fond",
    carte: "border-accent/80 bg-surface/60",
  },
  Formation: {
    type: "text-formation",
    annee: "bg-formation text-fond",
    carte:
      "border-formation/80 bg-linear-to-br from-formation/15 to-surface/60",
  },
};

/**
 * Le tronc et une branche par étape. Mobile : tronc à gauche, cartes à droite.
 * Grand écran : grille à 2 colonnes où chaque carte occupe 2 rangées décalées d'une (`--r`),
 * d'où un quinconce sans trou, quelle que soit la hauteur des cartes.
 */
export function Frise(props: { etapes: Etape[] }) {
  return (
    <>
      {/* Le haut du tronc : une bulle « Maintenant », hors de la liste pour ne pas décaler le odd/even des étapes. Mobile : son point est posé sur le tronc (left-3 + px-3 + demi-point = left-7). */}
      <div class="relative h-16 before:absolute before:inset-y-0 before:top-4 before:left-7 before:w-0.5 before:bg-accent/70 md:before:left-1/2 md:before:-translate-x-1/2">
        <span class="absolute top-0 left-3 inline-flex items-center md:-translate-x-1/2 gap-2 rounded-full bg-fond px-3 py-1 text-xs font-semibold tracking-wider whitespace-nowrap text-accent uppercase ring-1 ring-accent/70 md:left-1/2">
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75 motion-reduce:animate-none" />
            <span class="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Maintenant
        </span>
      </div>
      <ol class="relative space-y-8 before:absolute before:inset-y-0 before:left-7 before:w-0.5 before:bg-linear-to-b before:from-accent/70 before:via-trait before:to-formation/60 md:grid md:grid-cols-2 md:space-y-0 md:gap-y-6 md:before:left-1/2 md:before:-translate-x-1/2">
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
                class={`group/carte relative overflow-hidden rounded-xl border-t-2 p-5 ring-1 ring-white/5 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 ${c.carte}`}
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
                  <p
                    class={`mb-2 text-xs font-semibold tracking-wider uppercase ${c.type}`}
                  >
                    {e.type}{" "}
                    <span class="font-normal text-discret normal-case">
                      · {formatMois(e.debut)} – {formatMois(e.fin)}
                    </span>
                  </p>
                  <h3 class="mb-1 leading-snug">{e.titre}</h3>
                  <p class="mb-3 text-sm text-discret">
                    {e.lieux.map((l, i) => [
                      i > 0 && " · ",
                      l.href ? (
                        <a
                          class="font-medium text-titre underline decoration-discret underline-offset-4"
                          href={l.href}
                        >
                          {l.label}
                        </a>
                      ) : (
                        <span class="font-medium text-titre">{l.label}</span>
                      ),
                    ])}
                    {" — "}
                    {e.localisation}
                  </p>
                  {e.description && (
                    <p class="mb-2 text-sm leading-6">{e.description}</p>
                  )}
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
    </>
  );
}
