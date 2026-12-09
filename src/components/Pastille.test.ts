import { expect, test } from "bun:test";
import { teinte } from "./Pastille";

test("teinte est stable, dans [0, 360[, et distingue des technos voisines", () => {
  expect(teinte("React")).toBe(teinte("react"));
  for (const t of ["React", "React-Admin", "Next.js", "Node.js", "PostgreSQL", "Docker"]) {
    expect(teinte(t)).toBeGreaterThanOrEqual(0);
    expect(teinte(t)).toBeLessThan(360);
  }
  expect(teinte("React")).not.toBe(teinte("React-Admin"));
});
