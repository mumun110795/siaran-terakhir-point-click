// render.js — composes one frame: the painted workshop under a camera, then the HUD
// (signal chances + the radio's memory of tried frequencies), the hotspot markers,
// Pak Ranu's dialogue line, the inventory strip and any open panel, in screen space.

import { mulberry32 } from './random.js';
import { paintWorkshop, WORLD_W, WORLD_H } from './scene.js';
import { drawHotspotMarkers } from './hotspots.js';
import { drawInventory, drawLogbookPanel } from './inventory.js';
import { grainAndVignette } from './paint.js';
import { EXPECTED_ORDER } from './story.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;

// Cameras are named after what they look at; cover sees the whole bench.
export const CAMERAS = {
  cover: { x: 0, y: 0, scale: 1 },
  tube: { x: 620, y: 190, scale: 1.55 },
  tune: { x: 130, y: 190, scale: 1.55 },
  finale: { x: 0, y: 0, scale: 1 },
};

function drawHud(ctx, state) {
  // top-left: how much signal chance is left, and how many stations are caught
  ctx.save();
  ctx.fillStyle = 'rgba(10,12,26,0.88)';
  ctx.fillRect(24, 20, 470, 64);
  ctx.strokeStyle = '#c8a86a';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 20, 470, 64);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText(`STASIUN TERTANGKAP ${state.foundCount}/3`, 40, 48);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#b9c2e8';
  ctx.fillText('urutan: pasar → menara air → ladang', 40, 74);
  // top-right: signal chances as six pips
  ctx.fillStyle = 'rgba(10,12,26,0.88)';
  ctx.fillRect(906, 20, 350, 64);
  ctx.strokeStyle = '#c8a86a';
  ctx.strokeRect(906, 20, 350, 64);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('SEMPATAN SINYAL', 922, 48);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i < state.chances ? '#ffb84d' : 'rgba(120,120,140,0.35)';
    ctx.beginPath();
    ctx.arc(934 + i * 30, 68, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMemoryLog(ctx, state) {
  // the radio remembers: every tried frequency is written down, right or wrong;
  // on the finale frame it steps down so the banner can take the top
  if (state.tried.length === 0) return;
  const x = 906, y = state.caught ? 232 : 100;
  ctx.save();
  ctx.fillStyle = 'rgba(10,12,26,0.85)';
  ctx.fillRect(x, y, 350, 34 + state.tried.length * 26);
  ctx.strokeStyle = '#5a648f';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, 350, 34 + state.tried.length * 26);
  ctx.fillStyle = '#b9c2e8';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('SUDAH DICOBA RADIO:', x + 14, y + 24);
  ctx.font = '19px Georgia, serif';
  state.tried.forEach((t, i) => {
    ctx.fillStyle = t.ok ? '#9fe8a8' : '#ff9d8a';
    ctx.fillText(`${t.freq} MHz ${t.ok ? '✓ jernih' : '✗ statis'}`, x + 14, y + 52 + i * 26);
  });
  ctx.restore();
}

function drawDialogue(ctx, state) {
  const text = state.dialogue;
  ctx.save();
  ctx.fillStyle = 'rgba(8,10,22,0.92)';
  ctx.fillRect(608, 690, 648, 98);
  ctx.strokeStyle = '#c8a86a';
  ctx.lineWidth = 2;
  ctx.strokeRect(608, 690, 648, 98);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('PAK RANU:', 626, 718);
  ctx.fillStyle = '#f5efdc';
  ctx.font = '21px Georgia, serif';
  // wrap the line into at most three rows
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if (ctx.measureText(`${line} ${w}`).width > 596 && line) {
      lines.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) lines.push(line);
  lines.slice(0, 3).forEach((l, i) => ctx.fillText(l, 626, 746 + i * 24));
  ctx.restore();
}

function drawFinaleBanner(ctx, state) {
  if (!state.caught) return;
  ctx.save();
  ctx.fillStyle = 'rgba(14,34,20,0.92)';
  ctx.fillRect(240, 96, 800, 118);
  ctx.strokeStyle = '#9fe8a8';
  ctx.lineWidth = 3;
  ctx.strokeRect(240, 96, 800, 118);
  ctx.fillStyle = '#d8ffd8';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('SIARAN TERAKHIR TERTANGKAP', 322, 142);
  ctx.font = '21px Georgia, serif';
  ctx.fillText(
    state.morseSent ? 'Balasan morse terkirim — desa menjawab kota.' : 'Suara dari kota tembus pegunungan — balas pakai kunci morse!',
    292, 180,
  );
  ctx.restore();
}

export function renderFrame(ctx, state, cameraName = 'cover', activeId = null, pulse = 0) {
  const rng = mulberry32(1962);
  const cam = CAMERAS[cameraName] || CAMERAS.cover;
  ctx.save();
  ctx.clearRect(0, 0, VIEW_W, VIEW_H);
  ctx.translate(-cam.x * cam.scale, -cam.y * cam.scale);
  ctx.scale(cam.scale, cam.scale);
  paintWorkshop(ctx, rng, {
    amplifierOn: state.amplifierOn,
    tubeFitted: state.tubeFitted,
    tuned: state.tuned,
    caught: state.caught,
    morseSent: state.morseSent,
  });
  drawHotspotMarkers(ctx, activeId, pulse);
  ctx.restore();
  drawHud(ctx, state);
  drawMemoryLog(ctx, state);
  if (state.logOpen) drawLogbookPanel(ctx);
  drawFinaleBanner(ctx, state);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  grainAndVignette(ctx, mulberry32(77), VIEW_W, VIEW_H);
}
