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
    class="rounded-full bg-[oklch(70%_0.12_var(--h)/0.14)] px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-[oklch(85%_0.1_var(--h))] ring-1 ring-[oklch(70%_0.12_var(--h)/0.35)]"
  >
    {props.children}
  </span>
);
