import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { describe, expect, test } from "bun:test";
import { attributesToProps, mount, useComputed, useEffect, useSignal } from "./runtime.ts";
import { propsToAttributes, renderWebComponent, setHeadTags, toHTML } from "./server.ts";

GlobalRegistrator.register();

describe("signals", () => {
  test("bindings follow signals and computed values", () => {
    const el = document.createElement("div");
    let count!: { value: number };
    mount(el, () => {
      count = useSignal(2);
      const double = useComputed(() => count.value * 2);
      return (
        <p class={() => (count.value > 1 ? "big" : "small")}>
          {count} / {double} / {count.value}
        </p>
      );
    }, {});
    expect(el.innerHTML).toBe('<p class="big">2<!----> / 4<!----> / 2</p>');
    count.value = 0;
    // `{count.value}` was read once at render time: it stays frozen.
    expect(el.innerHTML).toBe('<p class="small">0<!----> / 0<!----> / 2</p>');
  });

  test("conditions are rebuilt and the old branch stops updating", () => {
    const el = document.createElement("div");
    let open!: { value: boolean };
    let n!: { value: number };
    mount(el, () => {
      open = useSignal(true);
      n = useSignal(0);
      return <div>{() => (open.value ? <b>{n}</b> : <i>closed</i>)}</div>;
    }, {});
    expect(el.textContent).toBe("0");
    open.value = false;
    expect(el.innerHTML).toBe("<div><i>closed</i><!----></div>");
    n.value = 5;
    open.value = true;
    expect(el.textContent).toBe("5");
  });

  test("effects run after mount, re-run on change, and clean up on unmount", () => {
    const el = document.createElement("div");
    const log: string[] = [];
    let count!: { value: number };
    const unmount = mount(el, () => {
      count = useSignal(0);
      useEffect(() => {
        log.push(`run ${count.value} ${el.textContent}`);
        return () => log.push("cleanup");
      });
      return <span>{count}</span>;
    }, {});
    count.value = 1;
    unmount();
    count.value = 2;
    expect(log).toEqual(["run 0 0", "cleanup", "run 1 1", "cleanup"]);
  });

  test("onClick handlers update the DOM", () => {
    const el = document.createElement("div");
    mount(el, () => {
      const count = useSignal(0);
      return <button onClick={() => count.value++}>{count}</button>;
    }, {});
    el.querySelector("button")!.click();
    el.querySelector("button")!.click();
    expect(el.textContent).toBe("2");
  });

  test("<svg> and its children are created in the SVG namespace, not the HTML ones around", () => {
    const el = document.createElement("div");
    mount(el, () => (
      <a>
        <svg viewBox="0 0 24 24">
          <path d="M5 12h14" />
        </svg>
      </a>
    ), {});
    const svg = "http://www.w3.org/2000/svg";
    expect(el.querySelector("a")!.namespaceURI).toBe("http://www.w3.org/1999/xhtml");
    expect(el.querySelector("svg")!.namespaceURI).toBe(svg);
    expect(el.querySelector("path")!.namespaceURI).toBe(svg);
  });
});

describe("server rendering", () => {
  test("toHTML reads signals once, drops handlers, escapes text", () => {
    const html = toHTML(
      <div class={() => "a"} hidden={false} data-x={true} onClick={() => {}}>
        {useSignal("<b>")}
        <br />
      </div>,
    );
    expect(html).toBe('<div class="a" data-x>&#60;b&#62;<br></div>');
  });

  test("pages: web component tags are rendered inside, onclick strings are kept", () => {
    const html = toHTML(
      <main>
        <button onclick="go()">go</button>
        <x-counter start={2} class="block" />
      </main>,
    );
    expect(html).toStartWith('<main><button onclick="go()">go</button><x-counter start="2" class="block"><div');
    expect(html).toContain('<output class="font-mono">2</output>');
  });

  test("a JSX element returned by a route is an HTML response (doctype for <html>)", () => {
    const page = (<html><p>hi</p></html>) as any;
    expect(page[Symbol.for("h3.HTTPResponse")]).toBe(true);
    expect(page.body).toBe("<!doctype html><html><head></head><p>hi</p></html>");
    expect(page.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect((<p>hi</p> as any).body).toBe("<p>hi</p>");
  });

  test("head tags (client CSS/JS) are added to every page", () => {
    setHeadTags('<script src="/c.js"></script>');
    expect((<html lang="fr"><p /></html> as any).body).toBe('<!doctype html><html lang="fr"><head><script src="/c.js"></script></head><p></p></html>');
    expect((<html><head><title>t</title></head></html> as any).body).toBe(
      '<!doctype html><html><head><title>t</title><script src="/c.js"></script></head></html>',
    );
    setHeadTags("");
  });

  test("renderWebComponent writes props as attributes and the component inside", () => {
    const Greet = (props: { name: string }) => <p>Hi {props.name}</p>;
    expect(renderWebComponent("x-greet", Greet, { name: "Ana", class: "block" })).toBe(
      '<x-greet name="&#34;Ana&#34;" class="block"><p>Hi Ana</p></x-greet>',
    );
    expect(() => renderWebComponent("x-greet", Greet, { name: "a", children: "nope" })).toThrow();
  });
});

describe("props ↔ attributes", () => {
  test("round trip through the tag, camelCase ↔ kebab-case, class/id untouched", () => {
    const props = { myProp: 2, title: "a \"quoted\" <b>", list: [1, { ok: true }], class: "mt-4", id: "c" };
    const host = document.createElement("div");
    host.innerHTML = `<x-test${propsToAttributes(props)}></x-test>`;
    const tag = host.firstElementChild as HTMLElement;
    expect(tag.getAttribute("my-prop")).toBe("2");
    expect(tag.getAttribute("class")).toBe("mt-4");
    expect(attributesToProps(tag)).toEqual({ myProp: 2, title: 'a "quoted" <b>', list: [1, { ok: true }] });
  });
});
