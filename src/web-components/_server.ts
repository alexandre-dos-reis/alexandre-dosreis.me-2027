// Server side of web components: HTML rendering (pages, prerender). Kept out of _runtime.ts
// so the browser bundle doesn't ship it.
import { type Component, isDynamic, type Node, read, TAG_ATTRIBUTES } from "./_runtime.ts";

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Server HTML of a node: signals and functions are read once, event handlers dropped. */
export function toHTML(node: Node): string {
  if (node == null || typeof node === "boolean") return "";
  if (Array.isArray(node)) return node.map(toHTML).join("");
  if (isDynamic(node)) return toHTML(read(node));
  if (typeof node !== "object") return escape(String(node));
  let attributes = "";
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children" || key.startsWith("on")) continue;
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
