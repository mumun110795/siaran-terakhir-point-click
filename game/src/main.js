// main.js — boots the game: a live bench the player can click through, or, when the
// page is opened with ?shot=<name>, the still frame that shots.json photographs.

import { newStory } from './story.js';
import { renderFrame } from './render.js';
import { handleClick, hoverAt } from './input.js';
import { shotFromQuery } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const shot = shotFromQuery(window.location.search);
let state = shot ? shot.state() : newStory();
let camera = shot ? shot.camera : 'cover';
let hover = null;
let pulse = 0;

function draw() {
  renderFrame(ctx, state, camera, hover ? hover.id : null, pulse);
}

canvas.addEventListener('click', (ev) => {
  if (shot) return;
  const rect = canvas.getBoundingClientRect();
  const sx = (ev.clientX - rect.left) * (canvas.width / rect.width);
  const sy = (ev.clientY - rect.top) * (canvas.height / rect.height);
  state = handleClick(state, camera, sx, sy);
  // after the broadcast is caught the camera pulls back to take in the whole bench
  if (state.caught) camera = 'finale';
  draw();
});

canvas.addEventListener('mousemove', (ev) => {
  if (shot) return;
  const rect = canvas.getBoundingClientRect();
  const sx = (ev.clientX - rect.left) * (canvas.width / rect.width);
  const sy = (ev.clientY - rect.top) * (canvas.height / rect.height);
  hover = hoverAt(state, camera, sx, sy);
  canvas.style.cursor = hover ? 'pointer' : 'default';
  canvas.title = hover ? hover.label : '';
  draw();
});

function tick() {
  pulse = (pulse + 0.04) % 1;
  if (!shot) draw();
  requestAnimationFrame(tick);
}

draw();
if (shot) {
  // stills repaint a few times so fonts and gradients settle before the photograph
  let n = 0;
  const settle = setInterval(() => {
    draw();
    if (++n > 4) clearInterval(settle);
  }, 90);
} else {
  requestAnimationFrame(tick);
}
