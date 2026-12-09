/**
 * Calcule le discriminant Δ = b² - 4ac.
 */
export function discriminant(a, b, c) {
  return b * b - 4 * a * c;
}

/** Évite d'afficher -0. */
const normalize = (n) => (n === 0 ? 0 : n);

/**
 * Résout ax² + bx + c = 0 pour a, b, c entiers.
 * @throws {Error} si a, b ou c ne sont pas des entiers, ou si a = 0.
 */
export function solveQuadratic(a, b, c) {
  if (![a, b, c].every(Number.isInteger)) {
    throw new Error("a, b et c doivent être des entiers.");
  }
  if (a === 0) {
    throw new Error("a doit être différent de 0 (équation du second degré).");
  }

  const delta = discriminant(a, b, c);

  if (delta > 0) {
    const racine = Math.sqrt(delta);
    return {
      delta,
      type: "two",
      x1: normalize((-b + racine) / (2 * a)),
      x2: normalize((-b - racine) / (2 * a)),
    };
  }

  if (delta === 0) {
    return { delta, type: "one", x1: normalize(-b / (2 * a)) };
  }

  return { delta, type: "none" };
}