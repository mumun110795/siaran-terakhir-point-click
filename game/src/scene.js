// scene.js — the painted workshop: a night radio-repair bench in a mountain village,
// drawn in gouache layers (indigo wall, moss-green bench, warm cream dial light).
// Everything is drawn in world coordinates 1280x800; render.js moves the camera.

import { wash, dab, dryBrush, glow } from './paint.js';

export const WORLD_W = 1280;
export const WORLD_H = 800;

// The three hotspots live at fixed places in the world; hotspots.js points here.
export const PLACES = {
  radio: { x: 330, y: 330, w: 330, h: 240 },
  amplifier: { x: 880, y: 350, w: 300, h: 190 },
  morse: { x: 168, y: 556, w: 158, h: 74 },
};

function wall(ctx, rng) {
  ctx.fillStyle = '#20264a';
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);
  wash(ctx, rng, 0, 0, WORLD_W, 560, ['#252c58', '#1b2142', '#2c3468', '#232a52'], 240, 0.15);
  // wainscot line where wall meets the bench shadow
  ctx.fillStyle = 'rgba(10,12,28,0.55)';
  ctx.fillRect(0, 540, WORLD_W, 26);
}

function windowWithMountains(ctx, rng) {
  const x = 56, y = 60, w = 300, h = 250;
  ctx.fillStyle = '#0d1330';
  ctx.fillRect(x, y, w, h);
  // stars
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.35 + rng() * 0.6;
    ctx.fillStyle = '#dfe8ff';
    ctx.fillRect(x + rng() * w, y + rng() * h * 0.55, 2, 2);
  }
  ctx.globalAlpha = 1;
  // moon
  ctx.fillStyle = '#f3ead0';
  ctx.beginPath();
  ctx.arc(x + 238, y + 52, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0d1330';
  ctx.beginPath();
  ctx.arc(x + 250, y + 44, 20, 0, Math.PI * 2);
  ctx.fill();
  // two mountain ridges and the village lights below
  ctx.fillStyle = '#182452';
  ctx.beginPath();
  ctx.moveTo(x, y + 168);
  ctx.lineTo(x + 84, y + 96);
  ctx.lineTo(x + 168, y + 150);
  ctx.lineTo(x + 236, y + 104);
  ctx.lineTo(x + w, y + 158);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#0a0f28';
  ctx.beginPath();
  ctx.moveTo(x, y + 205);
  ctx.lineTo(x + 120, y + 150);
  ctx.lineTo(x + 210, y + 196);
  ctx.lineTo(x + w, y + 168);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 16; i++) {
    ctx.globalAlpha = 0.5 + rng() * 0.5;
    ctx.fillStyle = '#ffca7a';
    ctx.fillRect(x + 14 + rng() * (w - 28), y + 208 + rng() * 30, 3, 2);
  }
  ctx.globalAlpha = 1;
  // frame and crossbars
  ctx.strokeStyle = '#4a3626';
  ctx.lineWidth = 12;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function shelf(ctx, rng) {
  ctx.fillStyle = '#3a2c1e';
  ctx.fillRect(430, 128, 560, 18);
  wash(ctx, rng, 430, 128, 560, 18, ['#4a3826', '#2e2115'], 30, 0.3);
  // jars, a spare-parts tin and a framed photo of a younger Ranu at a transmitter
  const jars = [470, 545, 620];
  for (const jx of jars) {
    ctx.fillStyle = 'rgba(168,196,178,0.5)';
    ctx.fillRect(jx, 78, 44, 50);
    ctx.fillStyle = '#6d543a';
    ctx.fillRect(jx + 4, 68, 36, 12);
    dab(ctx, rng, jx + 22, 100, 10, '#2c3a2e', 0.5);
  }
  ctx.fillStyle = '#7a4b32';
  ctx.fillRect(712, 84, 84, 44);
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('SUKU', 728, 104);
  ctx.fillText('CADANG', 720, 124);
  ctx.fillStyle = '#5d4a2f';
  ctx.fillRect(852, 66, 104, 62);
  ctx.fillStyle = '#cdbfa3';
  ctx.fillRect(858, 72, 92, 50);
  ctx.fillStyle = '#31456e';
  ctx.fillRect(884, 84, 40, 38);
  ctx.fillStyle = '#e8d9b0';
  ctx.beginPath();
  ctx.arc(904, 96, 8, 0, Math.PI * 2);
  ctx.fill();
  // hanging cable with a dead bulb
  ctx.strokeStyle = '#10131f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(1150, 0);
  ctx.quadraticCurveTo(1128, 90, 1152, 148);
  ctx.stroke();
  ctx.fillStyle = '#2c2c34';
  ctx.beginPath();
  ctx.arc(1153, 162, 13, 0, Math.PI * 2);
  ctx.fill();
}

function bench(ctx, rng) {
  // moss-green wooden bench across the lower room
  ctx.fillStyle = '#41563a';
  ctx.fillRect(30, 540, 1220, 46);
  wash(ctx, rng, 30, 540, 1220, 46, ['#4b6543', '#37492f', '#55704b'], 130, 0.22);
  ctx.fillStyle = '#2c3a26';
  ctx.fillRect(30, 586, 1220, 150);
  wash(ctx, rng, 30, 586, 1220, 150, ['#33452c', '#232f1e', '#3d5233'], 170, 0.2);
  dryBrush(ctx, rng, 40, 560, 1240, 560, '#6d8a5c', 0.3, 40);
  dryBrush(ctx, rng, 40, 640, 1240, 640, '#1c2617', 0.35, 40);
  // floor boards in front
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 736, WORLD_W, 64);
  wash(ctx, rng, 0, 736, WORLD_W, 64, ['#2e2115', '#1c130c'], 90, 0.3);
}

function oilLamp(ctx, rng) {
  const x = 118, y = 470;
  glow(ctx, x + 24, y + 6, 120);
  ctx.fillStyle = '#151312';
  ctx.fillRect(x, y + 34, 48, 10);
  ctx.fillStyle = 'rgba(255,196,96,0.9)';
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 12, 9, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,236,190,0.95)';
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 16, 4.5, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(210,200,180,0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + 36);
  ctx.quadraticCurveTo(x + 2, y - 8, x + 24, y - 16);
  ctx.quadraticCurveTo(x + 46, y - 8, x + 42, y + 36);
  ctx.stroke();
}

function radio(ctx, rng, state) {
  const { x, y, w, h } = PLACES.radio;
  glow(ctx, x + 118, y + 92, state.amplifierOn ? 150 : 92);
  // cabinet
  ctx.fillStyle = '#5d3d24';
  ctx.fillRect(x, y, w, h);
  wash(ctx, rng, x, y, w, h, ['#6d4a2c', '#4c3018', '#7a5533'], 170, 0.22);
  dryBrush(ctx, rng, x + 8, y + 18, x + w - 10, y + 18, '#8a6238', 0.4, 30);
  ctx.strokeStyle = '#33200f';
  ctx.lineWidth = 6;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  // speaker grille, left
  ctx.fillStyle = '#2a1a0c';
  ctx.fillRect(x + 22, y + 30, 108, 150);
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(x + 76, y + 105, 14 + i * 7.5, 0, Math.PI * 2);
    ctx.stroke();
  }
  // the cream dial, centre-right: frequency scale 6..14 MHz and the needle
  ctx.fillStyle = '#f2e3bb';
  ctx.fillRect(x + 148, y + 34, 162, 96);
  ctx.strokeStyle = '#7a5a28';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 148, y + 34, 162, 96);
  ctx.fillStyle = '#4c3a14';
  ctx.font = 'bold 14px Georgia, serif';
  // the scale runs 6..14 MHz across the dial; labels sit on the same linear map as the needle
  const dialX = (mhz) => x + 158 + ((mhz - 6) / 8) * 138;
  for (const f of [6, 7.1, 9.4, 11.8, 14]) {
    const fx = dialX(f);
    ctx.fillText(String(f), fx - 6, y + 56);
    ctx.fillRect(fx, y + 62, 2.5, 11);
  }
  // needle sits on the tuned frequency (parked at 7.1 while the set is silent)
  const nx = dialX(state.tuned ? parseFloat(state.tuned) : 7.1);
  ctx.strokeStyle = '#b32318';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(nx, y + 60);
  ctx.lineTo(nx, y + 122);
  ctx.stroke();
  // dial caption: what the needle hears right now
  ctx.fillStyle = state.caught ? '#1e5c2e' : '#6b5518';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(state.caught ? 'SIARAN JERNIH' : state.tuned ? `jarum di ${state.tuned}` : 'statis…', x + 158, y + 122 - 4);
  // two knobs under the dial
  for (const kx of [x + 176, x + 262]) {
    ctx.fillStyle = '#2a1a0c';
    ctx.beginPath();
    ctx.arc(kx, y + 168, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c8a86a';
    ctx.beginPath();
    ctx.arc(kx, y + 168, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a1a0c';
    ctx.fillRect(kx - 2, y + 156, 4, 12);
  }
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('GELOMBANG', x + 30, y + 216);
  ctx.fillText('PENDEK', x + 30, y + 236 - 6);
}

function amplifier(ctx, rng, state) {
  const { x, y, w, h } = PLACES.amplifier;
  if (state.amplifierOn) glow(ctx, x + w / 2, y + 62, 165);
  ctx.fillStyle = '#3c4148';
  ctx.fillRect(x, y, w, h);
  wash(ctx, rng, x, y, w, h, ['#484e57', '#31363d', '#565e68'], 130, 0.2);
  ctx.strokeStyle = '#191c20';
  ctx.lineWidth = 5;
  ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  // three tube sockets; the middle one is empty until the spare tube is fitted
  const sockets = [x + 62, x + 150, x + 238];
  sockets.forEach((sx, i) => {
    const present = i !== 1 || state.tubeFitted;
    ctx.fillStyle = '#191c20';
    ctx.fillRect(sx - 26, y + 108, 52, 16);
    if (!present) {
      ctx.strokeStyle = '#c8b98a';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(sx - 19, y + 26, 38, 82);
      ctx.setLineDash([]);
      ctx.fillStyle = '#c8b98a';
      ctx.font = 'bold 14px Georgia, serif';
      ctx.fillText('KOSONG', sx - 24, y + 70);
      return;
    }
    const lit = state.amplifierOn;
    ctx.fillStyle = lit ? 'rgba(255,196,110,0.85)' : 'rgba(170,180,190,0.35)';
    ctx.beginPath();
    ctx.ellipse(sx, y + 62, 19, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = lit ? '#ffdf9e' : '#8b95a0';
    ctx.beginPath();
    ctx.ellipse(sx, y + 74, 7, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220,228,238,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(sx, y + 62, 19, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  // pilot light and name plate
  ctx.fillStyle = state.amplifierOn ? '#ffb84d' : '#4c2f1a';
  ctx.beginPath();
  ctx.arc(x + 30, y + 152, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('PENGUAT TABUNG', x + 52, y + 160);
}

function morseKey(ctx, rng, state) {
  const { x, y, w, h } = PLACES.morse;
  ctx.fillStyle = '#4c3018';
  ctx.fillRect(x, y + 44, w, 26);
  wash(ctx, rng, x, y + 44, w, 26, ['#5d3d24', '#3a2412'], 40, 0.3);
  ctx.fillStyle = '#c8a86a';
  ctx.fillRect(x + 18, y + 30, w - 60, 9);
  ctx.save();
  ctx.translate(x + 26, y + 34);
  ctx.rotate(state.morseSent ? 0.1 : -0.04);
  ctx.fillStyle = '#e3c078';
  ctx.fillRect(0, -6, w - 74, 8);
  ctx.restore();
  ctx.fillStyle = '#2a1a0c';
  ctx.beginPath();
  ctx.arc(x + w - 34, y + 22, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d9b0';
  ctx.beginPath();
  ctx.arc(x + w - 34, y + 22, 10, 0, Math.PI * 2);
  ctx.fill();
}

function pakRanu(ctx, rng) {
  // Pak Ranu, seated at the bench facing the radio: a large readable silhouette,
  // grey hair, glasses catching the dial light, one hand resting by the dial.
  const baseY = 700;
  // sarong and stool
  ctx.fillStyle = '#5c2e2e';
  ctx.fillRect(716, baseY - 60, 150, 96);
  wash(ctx, rng, 716, baseY - 60, 150, 96, ['#6d3838', '#4a2424', '#7a4242'], 60, 0.25);
  ctx.fillStyle = '#241a12';
  ctx.fillRect(700, baseY + 30, 180, 12);
  // torso, dark teal shirt leaning toward the radio
  ctx.fillStyle = '#274b4f';
  ctx.beginPath();
  ctx.moveTo(730, baseY - 52);
  ctx.quadraticCurveTo(706, baseY - 190, 748, baseY - 252);
  ctx.quadraticCurveTo(800, baseY - 292, 852, baseY - 258);
  ctx.quadraticCurveTo(892, baseY - 196, 884, baseY - 60);
  ctx.closePath();
  ctx.fill();
  wash(ctx, rng, 716, baseY - 280, 170, 220, ['#2f585d', '#1d3a3e', '#38646a'], 120, 0.18);
  // arm reaching left toward the dial
  ctx.strokeStyle = '#274b4f';
  ctx.lineWidth = 34;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(756, baseY - 226);
  ctx.quadraticCurveTo(690, baseY - 210, 640, baseY - 168);
  ctx.stroke();
  ctx.fillStyle = '#c9a184';
  ctx.beginPath();
  ctx.arc(632, baseY - 164, 16, 0, Math.PI * 2);
  ctx.fill();
  // head in profile, grey hair, glasses
  ctx.fillStyle = '#c9a184';
  ctx.beginPath();
  ctx.arc(806, baseY - 316, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d8d2';
  ctx.beginPath();
  ctx.arc(800, baseY - 336, 40, Math.PI * 0.95, Math.PI * 1.95);
  ctx.lineTo(842, baseY - 300);
  ctx.quadraticCurveTo(806, baseY - 322, 766, baseY - 306);
  ctx.closePath();
  ctx.fill();
  wash(ctx, rng, 762, baseY - 356, 84, 52, ['#e6e6e0', '#b9b9b2'], 40, 0.3);
  // ear and nose profile
  ctx.fillStyle = '#c9a184';
  ctx.beginPath();
  ctx.moveTo(766, baseY - 316);
  ctx.lineTo(752, baseY - 300);
  ctx.lineTo(768, baseY - 294);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e8e2cc';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(782, baseY - 314, 13, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(795, baseY - 314);
  ctx.lineTo(822, baseY - 320);
  ctx.stroke();
  glow(ctx, 782, baseY - 314, 26, '255,230,170');
}

// The whole workshop for a given story state.
export function paintWorkshop(ctx, rng, state) {
  wall(ctx, rng);
  windowWithMountains(ctx, rng);
  shelf(ctx, rng);
  bench(ctx, rng);
  oilLamp(ctx, rng);
  radio(ctx, rng, state);
  amplifier(ctx, rng, state);
  morseKey(ctx, rng, state);
  pakRanu(ctx, rng);
}
