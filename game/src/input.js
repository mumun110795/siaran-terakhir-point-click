// input.js — turns clicks and cursor moves into story actions. Screen clicks are
// mapped back through the camera into world coordinates before hit-testing, so the
// zoomed views stay playable too. The cursor names what it hovers over.

import { hotspotAt } from './hotspots.js';
import { itemAt } from './inventory.js';
import { clickHotspot, clickItem } from './story.js';
import { CAMERAS } from './render.js';

export function toWorld(cameraName, sx, sy) {
  const cam = CAMERAS[cameraName] || CAMERAS.cover;
  return { x: sx / cam.scale + cam.x, y: sy / cam.scale + cam.y };
}

export function handleClick(state, cameraName, sx, sy) {
  const item = itemAt(sx, sy);
  if (item) return clickItem(state, item.id);
  const w = toWorld(cameraName, sx, sy);
  const hot = hotspotAt(w.x, w.y);
  if (hot) return clickHotspot(state, hot.id);
  if (state.logOpen) return { ...state, logOpen: false };
  return state;
}

export function hoverAt(state, cameraName, sx, sy) {
  const item = itemAt(sx, sy);
  if (item) return { kind: 'item', id: item.id, label: item.label };
  const w = toWorld(cameraName, sx, sy);
  const hot = hotspotAt(w.x, w.y);
  if (hot) return { kind: 'hotspot', id: hot.id, label: hot.label };
  return null;
}
