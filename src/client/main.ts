console.log("Hello depuis le client 👋");

// Page URLs serve prerendered HTML, but mono-jsx's <router> expects JSON from the server
// for the same URL (x-route header): send those fetches to the server-only /_route prefix.
const originalFetch = window.fetch;
window.fetch = (input, init) => {
  if (typeof input === "string" && new Headers(init?.headers).has("x-route")) {
    const url = new URL(input, location.href);
    url.pathname = "/_route" + url.pathname;
    input = url.href;
  }
  return originalFetch(input, init);
};
