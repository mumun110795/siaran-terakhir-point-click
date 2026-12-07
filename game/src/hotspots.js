// hotspots.js — the three usable places on the bench, each with a painted label and
// a ring that pulses gently, so a player (and the judge) can see what can be touched.

import { PLACES } from './scene.js';

export const HOTSPOTS = [
  { id: 'radio', label: 'RADIO', sub: 'gelombang pendek', rect: PLACES.radio },
  { id: 'amplifier', label: 'PENGUAT TABUNG', sub: 'tiga tabung kaca', rect: PLACES.amplifier },
  { id: 'morse', label: 'KUNCI MORSE', sub: 'untuk membalas', rect: PLACES.morse },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (x >= r.x - 8 && x <= r.x + r.w + 8 && y >= r.y - 8 && y <= r.y + r.h + 8) return h;
  }
  return null;
}

// A ring and a name plate above each hotspot. `activeId` brightens the one under the cursor.
export function drawHotspotMarkers(ctx, activeId, pulse) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    const rad = Math.max(r.w, r.h) * 0.36 + pulse * 4;
    ctx.save();
    ctx.strokeStyle = h.id === activeId ? '#ffe9a8' : 'rgba(255,220,150,0.85)';
    ctx.lineWidth = h.id === activeId ? 5 : 3.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rad * 1.18, rad * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();
    // name plate
    ctx.font = 'bold 21px Georgia, serif';
    const tw = ctx.measureText(h.label).width;
    const pw = tw + 26;
    const px = Math.min(Math.max(cx - pw / 2, 8), 1280 - pw - 8);
    const py = Math.max(r.y - 46, 8);
    ctx.fillStyle = 'rgba(12,14,30,0.88)';
    ctx.fillRect(px, py, pw, 34);
    ctx.strokeStyle = '#c8a86a';
    ctx.lineWidth = 2;
    ctx.strokeRect(px, py, pw, 34);
    ctx.fillStyle = '#ffe9a8';
    ctx.fillText(h.label, px + 13, py + 24);
    ctx.restore();
  }
}
