console.log("Hello depuis le client 👋");

// Client-side routing with the Navigation API: fetch the (prerendered) page and swap <body>.
// Browsers without the Navigation API keep regular full page loads.
if ("navigation" in window) {
  navigation.addEventListener("navigate", (event) => {
    const url = new URL(event.destination.url);
    if (!event.canIntercept || event.hashChange || event.downloadRequest || event.formData || url.origin !== location.origin) return;

    event.intercept({
      async handler() {
        const res = await fetch(url, { signal: event.signal });
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        document.body.replaceWith(doc.body);
        document.title = doc.title;
        // Scripts parsed by DOMParser are inert: recreate them so mono-jsx onClick handlers get registered.
        for (const old of document.body.querySelectorAll("script")) {
          const script = document.createElement("script");
          for (const attr of old.attributes) script.setAttribute(attr.name, attr.value);
          script.textContent = old.textContent;
          old.replaceWith(script);
        }
      },
    });
  });
}
