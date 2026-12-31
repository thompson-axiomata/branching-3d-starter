// Thompson Axiomata LLC — Brent Alexander Thompson
// Splits a line again and again. Returns plain data, so you can draw it with any library.
import { Vector3 } from "three";

export function branch({ up = 1, generations = 7, children = 2, length = 1, shrink = 0.78, spread = 0.6, random = Math.random } = {}) {
  const segments = [];
  (function split(start, direction, size, generation) {
    const end = start.clone().addScaledVector(direction, size);
    segments.push({ start, end, generation });
    if (generation === generations) return;
    for (let i = 0; i < children; i++) {
      const nudge = new Vector3(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(2 * spread);
      split(end, direction.clone().add(nudge).normalize(), size * shrink, generation + 1);
    }
  })(new Vector3(), new Vector3(0, up, 0), length, 1);
  return segments;
}
// Thompson Axiomata LLC — Brent Alexander Thompson
