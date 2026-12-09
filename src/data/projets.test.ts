import { expect, test } from "bun:test";
import { compterCommits } from "./projets";

test("compterCommits lit le numéro de la dernière page, sinon le nombre de commits de la page", () => {
  const link =
    '<https://api.github.com/repositories/1/commits?per_page=1&page=2>; rel="next", <https://api.github.com/repositories/1/commits?per_page=1&page=304>; rel="last"';
  expect(compterCommits(link, 1)).toBe(304);
  expect(compterCommits(null, 1)).toBe(1);
  expect(compterCommits(null, 0)).toBe(0);
});
