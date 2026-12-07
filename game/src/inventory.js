// inventory.js — Pak Ranu's bag: exactly two objects, drawn as painted icons on a
// strip at the bottom of the screen. The vacuum tube repairs the amplifier; the
// frequency log book holds the order the stations must be caught in.

export const ITEMS = [
  { id: 'tube', label: 'TABUNG VAKUM' },
  { id: 'logbook', label: 'BUKU FREKUENSI' },
];

export const STRIP = { x: 24, y: 706, w: 560, h: 82 };
const SLOT_W = 268;

export function itemAt(x, y) {
  if (y < STRIP.y || y > STRIP.y + STRIP.h) return null;
  for (let i = 0; i < ITEMS.length; i++) {
    const sx = STRIP.x + i * (SLOT_W + 16);
    if (x >= sx && x <= sx + SLOT_W) return ITEMS[i];
  }
  return null;
}

function drawTube(ctx, cx, cy, used) {
  ctx.save();
  ctx.globalAlpha = used ? 0.35 : 1;
  ctx.fillStyle = 'rgba(190,205,220,0.5)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, 15, 27, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8b25e';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 6, 5.5, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a3f46';
  ctx.fillRect(cx - 11, cy + 26, 22, 7);
  ctx.restore();
}

function drawLogbook(ctx, cx, cy) {
  ctx.save();
  ctx.fillStyle = '#6d2f28';
  ctx.fillRect(cx - 21, cy - 26, 42, 52);
  ctx.fillStyle = '#f0e4c4';
  ctx.fillRect(cx - 15, cy - 20, 32, 40);
  ctx.strokeStyle = '#8a6f3c';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(cx - 11, cy - 10 + i * 10);
    ctx.lineTo(cx + 13, cy - 10 + i * 10);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawInventory(ctx, state) {
  const { x, y, h } = STRIP;
  ctx.save();
  ctx.fillStyle = 'rgba(10,12,26,0.9)';
  ctx.fillRect(x - 8, y - 8, STRIP.w + 16, h + 16);
  ctx.strokeStyle = '#c8a86a';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 8, y - 8, STRIP.w + 16, h + 16);
  ctx.fillStyle = 'rgba(10,12,26,0.9)';
  ctx.fillRect(x - 8, y - 40, 190, 28);
  ctx.strokeStyle = '#c8a86a';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 8, y - 40, 190, 28);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('TAS PAK RANU', x + 2, y - 19);
  ITEMS.forEach((item, i) => {
    const sx = x + i * (SLOT_W + 16);
    const selected = state.selectedItem === item.id;
    ctx.fillStyle = selected ? 'rgba(255,214,140,0.22)' : 'rgba(38,44,80,0.85)';
    ctx.fillRect(sx, y, SLOT_W, h);
    ctx.strokeStyle = selected ? '#ffe9a8' : '#5a648f';
    ctx.lineWidth = selected ? 3.5 : 2;
    ctx.strokeRect(sx, y, SLOT_W, h);
    if (item.id === 'tube') drawTube(ctx, sx + 40, y + h / 2 - 4, state.tubeFitted);
    else drawLogbook(ctx, sx + 40, y + h / 2 - 4);
    ctx.fillStyle = '#f2e3bb';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText(item.label, sx + 74, y + h / 2 - 2);
    ctx.font = '16px Georgia, serif';
    ctx.fillStyle = '#b9c2e8';
    ctx.fillText(item.id === 'tube' ? (state.tubeFitted ? 'sudah terpasang' : 'untuk penguat') : 'klik: baca urutan', sx + 74, y + h / 2 + 24);
  });
  ctx.restore();
}

// The open log book: a panel that names the three stations in their story order.
export function drawLogbookPanel(ctx) {
  const x = 356, y = 120, w = 568, h = 218;
  ctx.save();
  ctx.fillStyle = '#f0e4c4';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#6d2f28';
  ctx.lineWidth = 6;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#4c2c14';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('CATATAN FREKUENSI — 1962', x + 28, y + 44);
  ctx.font = '21px Georgia, serif';
  ctx.fillText('Dengarkan sesuai urutan cerita, jangan loncat:', x + 28, y + 84);
  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText('1. PASAR      9.4 MHz', x + 28, y + 126);
  ctx.fillText('2. MENARA AIR  7.1 MHz', x + 28, y + 162);
  ctx.fillText('3. LADANG     11.8 MHz', x + 28, y + 198);
  ctx.restore();
}
