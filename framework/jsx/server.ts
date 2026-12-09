// Server side of the JSX runtime: HTML rendering of pages (and of the web components they use).
// Kept out of runtime.ts so the browser bundle doesn't ship it. Loaded by framework/nitro.ts.
import { webComponents } from "../generated.ts";
import { type Component, El, isDynamic, type Node, read, TAG_ATTRIBUTES } from "./runtime.ts";

const components: Record<string, Component> = webComponents;

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Server HTML of a node: signals and functions are read once, handler functions dropped, text escaped. */
export function toHTML(node: Node): string {
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(toHTML).join("");
  if (isDynamic(node)) return toHTML(read(node));
  if (typeof node !== "object") return escape(String(node));
  const C = components[node.tag];
  if (C) return renderWebComponent(node.tag, C, node.props);
  let attributes = "";
  for (const [key, value] of Object.entries(node.props)) {
    // Event handler functions only run in the browser; `onclick="…"` strings are kept.
    if (key === "children" || (key.startsWith("on") && typeof value === "function")) continue;
    const v = read(value);
    if (v == null || v === false) continue;
    attributes += v === true ? ` ${key}` : ` ${key}="${escape(String(v))}"`;
  }
  return VOID_TAGS.has(node.tag) ? `<${node.tag}${attributes}>` : `<${node.tag}${attributes}>${toHTML(node.props.children)}</${node.tag}>`;
}

/** Props → attributes of the tag (`{ myProp: 2 }` → ` my-prop="2"`); `class`/`id` stay plain. */
export function propsToAttributes(props: Record<string, unknown>): string {
  let attributes = "";
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined) continue;
    const v = TAG_ATTRIBUTES.has(key) ? String(value) : JSON.stringify(value);
    attributes += ` ${TAG_ATTRIBUTES.has(key) ? key : kebab(key)}="${escape(v)}"`;
  }
  return attributes;
}

/** Server HTML of `<tag>` in a page: the tag with its props as attributes, and the component rendered inside. */
export function renderWebComponent(tag: string, C: Component, props: Record<string, unknown>): string {
  if (props.children !== undefined) throw new Error(`<${tag}> ne prend pas de children, seulement des props.`);
  const { class: _class, id: _id, ...own } = props;
  return `<${tag}${propsToAttributes(props)}>${toHTML(C(own))}</${tag}>`;
}

// Kept on globalThis: framework/nitro.ts sets it once at startup, and in dev this module can be re-run afterwards.
const HEAD_TAGS = Symbol.for("framework.headTags");
const store = globalThis as { [HEAD_TAGS]?: string };
/** HTML appended to the <head> of every page (the client CSS/JS: set by framework/nitro.ts). */
export const setHeadTags = (html: string) => {
  store[HEAD_TAGS] = html;
};
const withHeadTags = (page: string) => {
  const headTags = store[HEAD_TAGS] ?? "";
  return page.includes("</head>") ? page.replace("</head>", headTags + "</head>") : page.replace(/^<html[^>]*>/, (m) => `${m}<head>${headTags}</head>`);
};

// A route can return JSX directly (`defineHandler(() => <Layout>…</Layout>)`): h3 sends any object
// marked with this symbol as a response, using its `body` and `headers`.
// configurable: in dev, Vite re-runs this module (e.g. when generated.ts changes) but not runtime.ts, so El is the same.
Object.defineProperties(El.prototype, {
  [Symbol.for("h3.HTTPResponse")]: { value: true, configurable: true },
  body: {
    configurable: true,
    get(this: El) {
      return this.tag === "html" ? "<!doctype html>" + withHeadTags(toHTML(this)) : toHTML(this);
    },
  },
  headers: {
    configurable: true,
    get: () => new Headers({ "content-type": "text/html; charset=utf-8" }),
  },
});
