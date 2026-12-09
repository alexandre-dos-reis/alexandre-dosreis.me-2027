import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { expect, test } from "bun:test";
import { mount } from "@jsx";
import { toHTML } from "../../framework/jsx/server.ts";
import LienMail, { chiffrer, dechiffrer, MAIL } from "./lien-mail.tsx";

if (!globalThis.document) GlobalRegistrator.register();

test("l'adresse chiffrée ne la contient pas en clair et se déchiffre à l'identique", () => {
  const adresse = "prenom.nom@exemple.fr";
  const code = chiffrer(adresse);
  expect(code).not.toContain("@");
  expect(code).not.toContain("exemple");
  expect(dechiffrer(code)).toBe(adresse);
});

test("l'adresse n'est ni dans le HTML serveur ni dans la page montée, seulement ouverte au clic", () => {
  const adresse = dechiffrer(MAIL);
  expect(adresse).toContain("@");
  const props = { lienClass: "lien" };
  expect(toHTML(LienMail(props))).not.toContain(adresse);

  const el = document.createElement("lien-mail");
  mount(el, LienMail, props);
  expect(el.innerHTML).not.toContain(adresse);

  let ouvert = "";
  const location = globalThis.location;
  // happy-dom navigue vraiment : on intercepte l'affectation de location.href.
  Object.defineProperty(globalThis, "location", { configurable: true, value: { set href(v: string) { ouvert = v; } } });
  try {
    el.querySelector("button")!.click();
  } finally {
    Object.defineProperty(globalThis, "location", { configurable: true, value: location });
  }
  expect(ouvert).toBe("mailto:" + adresse);
  expect(el.textContent).toContain(adresse);
});
