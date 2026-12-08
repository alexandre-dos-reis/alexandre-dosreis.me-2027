// Généré par framework/vite.ts : ne pas modifier.
import type { WebComponentTag } from "@jsx";
import XCounter from "@/web-components/x-counter.tsx";

export const webComponents = {
  "x-counter": XCounter,
};

declare module "@jsx" {
  namespace JSX {
    interface IntrinsicElements {
      "x-counter": WebComponentTag<typeof XCounter>;
    }
  }
}
