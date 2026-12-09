// Généré par framework/vite.ts : ne pas modifier.
import type { WebComponentTag } from "@jsx";
import LienMail from "@/web-components/lien-mail.tsx";
import XCounter from "@/web-components/x-counter.tsx";

export const webComponents = {
  "lien-mail": LienMail,
  "x-counter": XCounter,
};

declare module "@jsx" {
  namespace JSX {
    interface IntrinsicElements {
      "lien-mail": WebComponentTag<typeof LienMail>;
      "x-counter": WebComponentTag<typeof XCounter>;
    }
  }
}
