// The JSX runtime of the whole site (`@jsx`): JSX builds neutral nodes, rendered to HTML on the
// server (pages, see server.ts) and to DOM + signals in the browser (web components).
// Why a custom one: docs/adr/0003-runtime-jsx-unique.md

// ---------------------------------------------------------------- Reactivity

type Run = (() => void) & { deps: Set<Set<Run>> };
let tracking: Run | undefined;

/** Anything with a reactive `.value`: in JSX it is a live binding (`{count}`), unlike `{count.value}`. */
export abstract class Reactive<T> {
  abstract get value(): T;
}

class Signal<T> extends Reactive<T> {
  #value: T;
  #subs = new Set<Run>();
  constructor(value: T) {
    super();
    this.#value = value;
  }
  get value() {
    if (tracking) {
      this.#subs.add(tracking);
      tracking.deps.add(this.#subs);
    }
    return this.#value;
  }
  set value(value: T) {
    if (Object.is(value, this.#value)) return;
    this.#value = value;
    for (const run of [...this.#subs]) run();
  }
}

class Computed<T> extends Reactive<T> {
  #fn: () => T;
  constructor(fn: () => T) {
    super();
    this.#fn = fn;
  }
  // Recomputed on each read (no cache): reads inside an effect track the underlying signals.
  get value() {
    return this.#fn();
  }
}

/** Runs `fn` now and again whenever a signal it read changes. Returns a dispose function. */
function effect(fn: () => void | (() => void)): () => void {
  let cleanup: void | (() => void);
  const stop = () => {
    for (const subs of run.deps) subs.delete(run);
    run.deps.clear();
    if (typeof cleanup === "function") cleanup();
  };
  const run = (() => {
    stop();
    const prev = tracking;
    tracking = run;
    try {
      cleanup = fn();
    } finally {
      tracking = prev;
    }
  }) as Run;
  run.deps = new Set();
  run();
  return stop;
}

// Disposers of the web component being rendered, and its effects to run once mounted.
let disposers: (() => void)[] | undefined;
let pending: (() => void | (() => void))[] | undefined;

export const useSignal = <T>(value: T): { value: T } & Reactive<T> => new Signal(value);
export const useComputed = <T>(fn: () => T): Reactive<T> => new Computed(fn);

/** Browser only: runs after mount and whenever the signals it reads change; its return value is a cleanup. */
export function useEffect(fn: () => void | (() => void)) {
  pending?.push(fn);
}

// ---------------------------------------------------------------- JSX

/** A JSX element. On the server, server.ts also makes it an HTTP response (its HTML). */
export class El {
  tag: string;
  props: Record<string, any>;
  constructor(tag: string, props: Record<string, any>) {
    this.tag = tag;
    this.props = props;
  }
}
export type Node = null | undefined | boolean | string | number | Reactive<unknown> | (() => unknown) | El | Node[];
export type Component = (props: any) => Node;

export function jsx(tag: string | Component, props: Record<string, any>): Node {
  return typeof tag === "function" ? tag(props) : new El(tag, props);
}
export { jsx as jsxs, jsx as jsxDEV };
export const Fragment = (props: { children?: Node }) => props.children;

// Known HTML/SVG tags only (a typo like <x-countr> is an error); web component tags are added by
// framework/generated.ts. Attributes are not typed per element.
type Tags = { [K in keyof HTMLElementTagNameMap | keyof SVGElementTagNameMap]: Record<string, any> };

export namespace JSX {
  export type Element = Node;
  export interface IntrinsicElements extends Tags {}
  export interface ElementChildrenAttribute {
    children: {};
  }
}

/** Props accepted by a web component tag in pages: its own props, plus `class` and `id` for the tag itself. */
export type WebComponentTag<C> = (C extends (props: infer P) => any ? P : {}) & { class?: string; id?: string };

export const isDynamic = (v: unknown): v is Reactive<unknown> | (() => unknown) => v instanceof Reactive || typeof v === "function";
export const read = (v: unknown): any => (v instanceof Reactive ? v.value : typeof v === "function" ? v() : v);

// ---------------------------------------------------------------- Browser

function bind(value: unknown, apply: (v: any) => void) {
  if (isDynamic(value)) disposers?.push(effect(() => apply(read(value))));
  else apply(value);
}

function setAttribute(el: HTMLElement, key: string, v: unknown) {
  if (key === "value" || key === "checked") (el as any)[key] = v;
  else if (v == null || v === false) el.removeAttribute(key);
  else el.setAttribute(key, v === true ? "" : String(v));
}

// A reactive child: nodes before an end marker, rebuilt (with their own bindings) on each change.
function dynamicNode(value: Reactive<unknown> | (() => unknown)): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const end = fragment.appendChild(document.createComment(""));
  let nodes: ChildNode[] = [];
  let inner: (() => void)[] = [];
  disposers?.push(() => inner.forEach((d) => d()));
  bind(value, (v) => {
    inner.forEach((d) => d());
    inner = [];
    const prev = disposers;
    disposers = inner;
    let next: globalThis.Node;
    try {
      next = toDOM(v);
    } finally {
      disposers = prev;
    }
    for (const n of nodes) n.remove();
    nodes = next instanceof DocumentFragment ? [...next.childNodes] : [next as ChildNode];
    end.before(...nodes);
  });
  return fragment;
}

const SVG_NS = "http://www.w3.org/2000/svg";

/** `svg`: inside an <svg>, elements are created in the SVG namespace (otherwise the browser doesn't draw them). */
export function toDOM(node: Node, svg = false): globalThis.Node {
  if (node == null || typeof node === "boolean") return document.createTextNode("");
  if (Array.isArray(node)) {
    const fragment = document.createDocumentFragment();
    for (const child of node) fragment.append(toDOM(child, svg));
    return fragment;
  }
  if (isDynamic(node)) return dynamicNode(node);
  if (typeof node !== "object") return document.createTextNode(String(node));
  svg ||= node.tag === "svg";
  const el = svg ? (document.createElementNS(SVG_NS, node.tag) as unknown as HTMLElement) : document.createElement(node.tag);
  for (const [key, value] of Object.entries(node.props)) {
    if (key === "children") el.append(toDOM(value, svg));
    else if (key.startsWith("on") && typeof value === "function") el.addEventListener(key.slice(2).toLowerCase(), value);
    else bind(value, (v) => setAttribute(el, key, v));
  }
  return el;
}

/** Renders `C` into `el` (replacing the server HTML), runs its effects; returns the cleanup. */
export function mount(el: HTMLElement, C: Component, props: Record<string, unknown>): () => void {
  const own: (() => void)[] = [];
  const effects: (() => void | (() => void))[] = [];
  const prev = [disposers, pending] as const;
  [disposers, pending] = [own, effects];
  try {
    el.replaceChildren(toDOM(C(props)));
  } finally {
    [disposers, pending] = prev;
  }
  for (const fn of effects) own.push(effect(fn));
  return () => own.forEach((d) => d());
}

const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
export const TAG_ATTRIBUTES = new Set(["class", "id"]);

/** Reads the props a page serialized on the tag (`my-prop="2"` → `{ myProp: 2 }`). */
export function attributesToProps(el: HTMLElement): Record<string, unknown> {
  const props: Record<string, unknown> = {};
  for (const { name, value } of el.attributes) {
    if (!TAG_ATTRIBUTES.has(name)) props[camel(name)] = JSON.parse(value);
  }
  return props;
}

export function defineWebComponent(tag: string, C: Component) {
  if (customElements.get(tag)) return;
  customElements.define(
    tag,
    class extends HTMLElement {
      #unmount?: () => void;
      connectedCallback() {
        this.#unmount = mount(this, C, attributesToProps(this));
      }
      // The router removes it when swapping <main>: stop its effects and bindings.
      disconnectedCallback() {
        this.#unmount?.();
      }
    },
  );
}
