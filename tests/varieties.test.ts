import { describe, it, expect } from "vitest";
import { varieties } from "../src/lib/varieties";

describe("Catalogue historique", () => {
  it("contient exactement 21 références", () => {
    expect(varieties).toHaveLength(21);
  });

  it("toutes les références ont un slug unique", () => {
    const slugs = varieties.map((v) => v.slug);
    expect(new Set(slugs).size).toBe(21);
  });

  it("les 4 références en rupture sont correctement marquées", () => {
    const outOfStock = varieties.filter((v) => v.status === "out_of_stock");
    expect(outOfStock.map((v) => v.slug).sort()).toEqual([
      "ben-obiwan-reg",
      "go-fast-auto-reg",
      "kif-mandarine-auto-reg",
      "rif-kafrine-reg",
    ]);
  });

  it("chaque référence a un fichier vignette", () => {
    for (const v of varieties) {
      expect(v.file).toMatch(/\.jpg$/);
    }
  });
});
