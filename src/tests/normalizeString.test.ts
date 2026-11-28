// Unit tests for the accent‑insensitive normalizeString helper
import { expect, test } from "vitest";
import { normalizeString } from "../utils/normalizeString";

test("removes diacritics and lower‑cases", () => {
  expect(normalizeString("Oxígeno")).toBe("oxigeno");
  expect(normalizeString("MÁGICA")).toBe("magica");
  expect(normalizeString("  Café ")).toBe("cafe");
});

test("leaves already normalized strings unchanged", () => {
  expect(normalizeString("radio")).toBe("radio");
});
