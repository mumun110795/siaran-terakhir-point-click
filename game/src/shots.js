// shots.js — the four photographed moments of the story, named by shots.json.
// Each shot is a scripted story state plus the camera that frames it, so the
// screenshots always show the game exactly as a player would reach it.

import { newStory } from './story.js';

function coverState() {
  return { ...newStory(), dialogue: 'Satu siaran terakhir sebelum sinyal hilang selamanya… dengarkan baik-baik, Ranu.' };
}

function tubeState() {
  return {
    ...newStory(),
    tubeFitted: true,
    amplifierOn: true,
    dialogue: 'Tabung terpasang. Penguat berdengung lagi… sekarang putar jarumnya pelan-pelan.',
  };
}

function tuneState() {
  return {
    ...newStory(),
    tubeFitted: true,
    amplifierOn: true,
    tuned: '9.4',
    tried: [
      { freq: '13.3', ok: false },
      { freq: '9.4', ok: true },
    ],
    foundCount: 1,
    chances: 5,
    dialogue: '9.4 MHz — jernih! Itu stasiun ke-1 dari tiga. Lanjut, sesuai catatan.',
  };
}

function finaleState() {
  return {
    ...newStory(),
    tubeFitted: true,
    amplifierOn: true,
    tuned: '11.8',
    tried: [
      { freq: '13.3', ok: false },
      { freq: '9.4', ok: true },
      { freq: '7.1', ok: true },
      { freq: '11.8', ok: true },
    ],
    foundCount: 3,
    chances: 5,
    caught: true,
    morseSent: true,
    dialogue: 'Balasan terkirim: "DITERIMA, KAMI BERTAHAN." Siaran terakhir tidak hilang begitu saja.',
  };
}

export const SHOTS = {
  cover: { state: coverState, camera: 'cover' },
  tube: { state: tubeState, camera: 'tube' },
  tune: { state: tuneState, camera: 'tune' },
  finale: { state: finaleState, camera: 'finale' },
};

export function shotFromQuery(search) {
  const q = new URLSearchParams(search);
  const name = q.get('shot');
  return SHOTS[name] || null;
}
