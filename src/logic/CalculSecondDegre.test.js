import { describe, it, expect } from "vitest";
import { discriminant, solveQuadratic } from "./CalculSecondDegre";

describe("discriminant", () => {
  it("calcule b² - 4ac", () => {
    expect(discriminant(1, -3, 2)).toBe(1);
  });
});

describe("solveQuadratic", () => {
  it("Δ > 0 : deux racines réelles (exemple du sujet)", () => {
    expect(solveQuadratic(1, -3, 2)).toEqual({ delta: 1, type: "two", x1: 2, x2: 1 });
  });

  it("Δ > 0 : racines négatives", () => {
    expect(solveQuadratic(1, 2, -3)).toEqual({ delta: 16, type: "two", x1: 1, x2: -3 });
  });

  it("Δ > 0 : racines non entières", () => {
    const r = solveQuadratic(1, 0, -2);
    expect(r.x1).toBeCloseTo(Math.SQRT2);
    expect(r.x2).toBeCloseTo(-Math.SQRT2);
  });

  it("Δ = 0 : une seule racine", () => {
    expect(solveQuadratic(1, -2, 1)).toEqual({ delta: 0, type: "one", x1: 1 });
  });

  it("Δ < 0 : pas de solution réelle", () => {
    expect(solveQuadratic(1, 0, 1)).toEqual({ delta: -4, type: "none" });
  });

  it("a = 0 : erreur", () => {
    expect(() => solveQuadratic(0, 2, 1)).toThrow("a doit être différent de 0");
  });

  it("non-entier : erreur", () => {
    expect(() => solveQuadratic(1.5, 2, 1)).toThrow("entiers");
  });

  it("NaN : erreur", () => {
    expect(() => solveQuadratic(NaN, 2, 1)).toThrow();
  });
});