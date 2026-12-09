import { useSignal } from "@jsx";
import { Mail } from "@/components/Icones";

// L'adresse n'est ni dans le code source ni dans le HTML : seulement chiffrée (XOR avec CLE, puis base64),
// et déchiffrée dans le navigateur. Contre les robots qui récoltent les adresses sans exécuter de JS ;
// la clé est dans ce fichier, ce n'est pas un secret. Chiffrer une nouvelle adresse :
//   bun -e 'import { chiffrer } from "./src/web-components/lien-mail.tsx"; console.log(chiffrer("moi@exemple.fr"))'
const CLE = "alexandre-dosreis.me";
const xor = (s: string) => [...s].map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ CLE.charCodeAt(i % CLE.length))).join("");
export const chiffrer = (adresse: string) => btoa(xor(adresse));
export const dechiffrer = (code: string) => xor(atob(code));

// Adresse e-mail chiffrée, déchiffrée dans le navigateur au clic.
export const MAIL = "AAYIVgUBFwAARBdBFxMVBh1aCCUGAQQRDUAHHQg=";

/** Bouton « E-mail » : l'adresse n'est déchiffrée qu'au clic, puis affichée à la place du libellé et ouverte. */
export default function LienMail(props: { lienClass: string }) {
  const libelle = useSignal("E-mail");
  const reveler = () => {
    const adresse = dechiffrer(MAIL);
    libelle.value = adresse;
    location.href = "mailto:" + adresse;
  };

  return (
    <button type="button" class={`cursor-pointer ${props.lienClass}`} onClick={reveler}>
      <Mail />
      {libelle}
    </button>
  );
}
