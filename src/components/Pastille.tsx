/** Teinte stable d'un nom (0-359) : même techno, même couleur sur toutes les pages. */
export function teinte(nom: string): number {
  let h = 0;
  for (const c of nom.toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  // Angle d'or : des noms voisins tombent sur des teintes éloignées.
  return Math.round((h * 137.508) % 360);
}

export const Pastille = (props: { children?: string }) => (
  <span
    style={`--h: ${teinte(props.children ?? "")}`}
    class="rounded-full bg-pastille/14 px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-pastille-texte ring-1 ring-pastille/35"
  >
    {props.children}
  </span>
);
