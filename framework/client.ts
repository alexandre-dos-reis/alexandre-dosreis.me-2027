import webComponents from "virtual:web-components";

/** Loads the web components used in `root`, only those present: each chunk defines its tag. */
function loadWebComponents(root: ParentNode) {
  for (const [tag, url] of Object.entries(webComponents)) {
    // Plain native import (not analyzed by Vite, so no preload helper in this bundle).
    if (!customElements.get(tag) && root.querySelector(tag)) import(/* @vite-ignore */ url);
  }
}
loadWebComponents(document);

// Client-side routing with the Navigation API: fetch the (prerendered) page and swap <main>.
// See docs/adr/0002-routeur-navigation-api-main.md. Without the Navigation API: regular page loads.
if ("navigation" in window) {
  navigation.addEventListener("navigate", (event) => {
    const url = new URL(event.destination.url);
    if (!event.canIntercept || event.hashChange || event.downloadRequest || event.formData || url.origin !== location.origin) return;

    event.intercept({
      // Scroll inside the swap, so the view transition captures the new page already scrolled.
      scroll: "manual",
      async handler() {
        const res = await fetch(url, { signal: event.signal });
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        const main = doc.querySelector("main")!;
        const swap = () => {
          document.querySelector("main")!.replaceWith(main);
          document.title = doc.title;
          event.scroll();
        };
        // Animated by the ::view-transition rules of src/styles.css; plain swap without the View Transition API.
        if (document.startViewTransition) await document.startViewTransition(swap).updateCallbackDone;
        else swap();
        loadWebComponents(main);
      },
    });
  });
}
