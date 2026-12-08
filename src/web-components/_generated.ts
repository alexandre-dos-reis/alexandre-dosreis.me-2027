// Généré par plugins/web-components.ts : ne pas modifier.
import type { WebComponentTag } from "./_runtime.ts";
import XCounter from "./x-counter.tsx";

export const webComponents = {
  "x-counter": XCounter,
};

declare module "./_runtime.ts" {
  namespace JSX {
    interface IntrinsicElements {
      "x-counter": WebComponentTag<typeof XCounter>;
    }
  }
}
