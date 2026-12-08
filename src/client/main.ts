console.log("Hello depuis le client 👋");

// Client-side routing with the Navigation API: fetch the (prerendered) page and swap <main>.
// Browsers without the Navigation API keep regular full page loads.
if ("navigation" in window) {
  navigation.addEventListener("navigate", (event) => {
    const url = new URL(event.destination.url);
    if (!event.canIntercept || event.hashChange || event.downloadRequest || event.formData || url.origin !== location.origin) return;

    event.intercept({
      async handler() {
        const res = await fetch(url, { signal: event.signal });
        const doc = new DOMParser().parseFromString(await res.text(), "text/html");
        runMonoJsx(doc.querySelector("script[data-mono-jsx]")?.textContent);
        document.querySelector("main")!.replaceWith(doc.querySelector("main")!);
        document.title = doc.title;
      },
    });
  });
}

// mono-jsx page script = "<runtime>/*!*/<page data: $F, $S, $E…>". The runtime is already loaded
// (complete on every page, see MonoRuntime) and can't run twice, so only run the new page's data,
// before <main> is swapped so it's there when the new elements connect.
// Relies on mono-jsx internals: mono-jsx is pinned exactly in package.json, re-test navigation before upgrading.
function runMonoJsx(code: string | undefined) {
  if (!code) return;
  const script = document.createElement("script");
  script.textContent = code.slice(code.indexOf("/*!*/") + 5);
  document.body.append(script);
  script.remove();
}
