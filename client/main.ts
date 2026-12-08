console.log("Hello depuis le client 👋");

// Client-side routing: swap <main> with the one from the fetched (prerendered) page.
// Browsers without the Navigation API keep regular full page loads.
if ("navigation" in window) {
  navigation.addEventListener("navigate", (event) => {
    const url = new URL(event.destination.url);
    if (!event.canIntercept || event.hashChange || event.downloadRequest || event.formData || url.origin !== location.origin) return;

    event.intercept({
      async handler() {
        console.log("Navigation API →", url.pathname);
        const res = await fetch(url, { signal: event.signal });
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        document.querySelector("main")!.replaceWith(doc.querySelector("main")!);
        document.title = doc.title;
      },
    });
  });
}
