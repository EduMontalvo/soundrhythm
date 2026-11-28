import { expect, test } from "vitest";
import { normalizeString } from "../utils/normalizeString";

test("search is accent‑insensitive", () => {
  const radios = [
    { name: "Oxígeno", stationuuid: "1" },
    { name: "Mágica", stationuuid: "2" },
    { name: "Radio Feliz", stationuuid: "3" },
  ];
  const query = "magica";
  const normalizedQuery = normalizeString(query);
  const results = radios.filter((r) =>
    normalizeString(r.name).includes(normalizedQuery)
  );
  expect(results).toHaveLength(1);
  expect(results[0].name).toBe("Mágica");
});
