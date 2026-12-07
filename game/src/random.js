// random.js — a tiny seeded random source so every painted frame is byte-stable.
// The same seed always paints the same workshop: screenshots and re-renders never drift.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRange(rng, min, max) {
  return min + rng() * (max - min);
}

export function seededPick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}
