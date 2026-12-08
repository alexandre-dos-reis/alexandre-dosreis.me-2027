// JSX runtime of pages and server components: Kita, plus the server rendering of
// web component tags (`<x-counter start={2} />`, see src/web-components).
import { Fragment, jsx as kitaJsx, jsxs as kitaJsxs } from "@kitajs/html/jsx-runtime";
import { webComponents } from "./web-components/_generated.ts";
import type { Component } from "./web-components/_runtime.ts";
import { renderWebComponent } from "./web-components/_server.ts";

const components: Record<string, Component> = webComponents;

export function jsx(name: string | Function, props: Record<string, any>): JSX.Element {
  const C = typeof name === "string" ? components[name] : undefined;
  return C ? renderWebComponent(name as string, C, props) : kitaJsx(name, props);
}

export function jsxs(name: string | Function, props: Record<string, any>): JSX.Element {
  const C = typeof name === "string" ? components[name] : undefined;
  return C ? renderWebComponent(name as string, C, props) : kitaJsxs(name, props as any);
}

export { Fragment, jsx as jsxDEV };
