// paint.js — the gouache hand: layered translucent strokes, dry-brush edges and paper
// grain laid over flat shapes so the workshop reads as painted, not vector-drawn.
// Every stroke is driven by the seeded rng, so a frame repaints identically forever.

import { seededRange } from './random.js';

// Fill a rectangle with jittered horizontal brush strokes of one colour family.
export function wash(ctx, rng, x, y, w, h, colours, strokes = 90, alpha = 0.16) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  for (let i = 0; i < strokes; i++) {
    const sy = y + rng() * h;
    const sw = w * seededRange(rng, 0.25, 1.05);
    const sx = x + rng() * (w - sw * 0.4);
    ctx.globalAlpha = alpha * seededRange(rng, 0.5, 1.3);
    ctx.fillStyle = colours[Math.floor(rng() * colours.length) % colours.length];
    ctx.fillRect(sx, sy, sw, seededRange(rng, 2, 9));
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

// A soft round dab of paint, used for foliage-like texture, dust and worn spots.
export function dab(ctx, rng, cx, cy, r, colour, alpha = 0.2) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * seededRange(rng, 0.7, 1.25), r * seededRange(rng, 0.55, 0.95), rng() * Math.PI, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.globalAlpha = 1;
}

// Dry-brush edge: a broken line of short strokes along a segment, for wood and cloth.
export function dryBrush(ctx, rng, x1, y1, x2, y2, colour, alpha = 0.35, count = 26) {
  ctx.save();
  ctx.strokeStyle = colour;
  ctx.globalAlpha = alpha;
  for (let i = 0; i < count; i++) {
    const t = rng();
    const px = x1 + (x2 - x1) * t + seededRange(rng, -3, 3);
    const py = y1 + (y2 - y1) * t + seededRange(rng, -3, 3);
    ctx.lineWidth = seededRange(rng, 0.8, 2.2);
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + seededRange(rng, 6, 22), py + seededRange(rng, -1.5, 1.5));
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

// Warm light: concentric translucent discs, brightest at the centre.
export function glow(ctx, cx, cy, r, colour = '255,214,140') {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, `rgba(${colour},0.55)`);
  g.addColorStop(0.45, `rgba(${colour},0.22)`);
  g.addColorStop(1, `rgba(${colour},0)`);
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

// Paper grain over the whole frame plus a vignette, the last pass of every frame.
export function grainAndVignette(ctx, rng, w, h) {
  ctx.save();
  for (let i = 0; i < 5200; i++) {
    const x = rng() * w;
    const y = rng() * h;
    ctx.globalAlpha = seededRange(rng, 0.02, 0.075);
    ctx.fillStyle = rng() > 0.5 ? '#ffffff' : '#000000';
    ctx.fillRect(x, y, seededRange(rng, 0.6, 1.9), seededRange(rng, 0.6, 1.9));
  }
  ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.98);
  v.addColorStop(0, 'rgba(4,6,18,0)');
  v.addColorStop(1, 'rgba(4,6,18,0.5)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
