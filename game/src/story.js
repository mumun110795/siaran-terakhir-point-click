// story.js — the puzzle of the last broadcast, as a small state machine.
// Pak Ranu's amplifier is dead until the spare tube is fitted. The frequency log book
// names three stations in a story order; the radio remembers every frequency already
// tried, so a wrong guess is never wasted twice. Catch all three in order, then answer
// on the Morse key before the signal chance runs out.

export const FREQUENCIES = ['7.1', '9.4', '11.8', '13.3'];
// The order hidden in the log book: pasar (market) first, then the water tower, then the fields.
export const EXPECTED_ORDER = ['9.4', '7.1', '11.8'];
export const SIGNAL_CHANCES = 6;

export function newStory() {
  return {
    tubeFitted: false,
    amplifierOn: false,
    tuned: null,
    tried: [], // [{freq, ok}] — the radio's memory, shown in the HUD log
    foundCount: 0,
    chances: SIGNAL_CHANCES,
    caught: false,
    morseSent: false,
    lost: false,
    selectedItem: null,
    dialogue: 'Satu siaran terakhir sebelum sinyal hilang selamanya… dengarkan baik-baik, Ranu.',
    logOpen: false,
  };
}

// The line Pak Ranu speaks after each event; the radio's memory does the teaching.
const LINES = {
  deadAmp: 'Penguatnya mati. Tabung tengahnya pecah semalam — ganti dulu, baru radio ini mau bicara.',
  needTubeSelected: 'Klik tabung vakum di tas dulu, lalu pasang ke penguat.',
  tubeIn: 'Tabung terpasang. Penguat berdengung lagi… sekarang putar jarumnya pelan-pelan.',
  ampOnNoBook: 'Buku catatan frekuensi di tasku menulis urutannya. Jangan asal tebak — radio ini mengingat.',
  wrong: (f) => `${f} MHz hanya statis dan jauh. Radio menandainya — tidak akan kuulangi.`,
  right: (f, n) => `${f} MHz — jernih! Itu stasiun ke-${n} dari tiga. Lanjut, sesuai catatan.`,
  outOfOrder: (f) => `${f} MHz memang ada suaranya, tapi bukan gilirannya. Catatan menulis urutan lain.`,
  caughtLine: 'Itu dia! Siaran terakhir dari kota — suara mereka tembus pegunungan. Cepat, balas pakai kunci morse!',
  morseEarly: 'Belum ada yang perlu dibalas. Tangkap dulu siarannya.',
  sentLine: 'Balasan terkirim: "DITERIMA, KAMI BERTAHAN." Siaran terakhir tidak hilang begitu saja.',
  lostLine: 'Sinyalnya putus… pegunungan kembali sunyi. Klik di mana saja untuk mencoba malam berikutnya.',
  alreadyTried: (f) => `${f} MHz sudah pernah dicoba — lihat tanda di buku jarum. Pilih yang belum.`,
};

export function tuneTo(state, freq) {
  if (state.lost || state.caught) return state;
  if (!state.amplifierOn) {
    return { ...state, dialogue: LINES.deadAmp };
  }
  if (state.tried.some((t) => t.freq === freq)) {
    return { ...state, tuned: freq, dialogue: LINES.alreadyTried(freq) };
  }
  const expected = EXPECTED_ORDER[state.foundCount];
  if (freq === expected) {
    const foundCount = state.foundCount + 1;
    const caught = foundCount === EXPECTED_ORDER.length;
    return {
      ...state,
      tuned: freq,
      tried: [...state.tried, { freq, ok: true }],
      foundCount,
      caught,
      dialogue: caught ? LINES.caughtLine : LINES.right(freq, foundCount),
    };
  }
  const chances = state.chances - 1;
  const isRealStation = EXPECTED_ORDER.includes(freq);
  return {
    ...state,
    tuned: freq,
    tried: [...state.tried, { freq, ok: false }],
    chances,
    lost: chances <= 0,
    dialogue: chances <= 0 ? LINES.lostLine : isRealStation ? LINES.outOfOrder(freq) : LINES.wrong(freq),
  };
}

export function clickHotspot(state, hotspotId) {
  if (state.lost) return newStory();
  if (hotspotId === 'amplifier') {
    if (!state.tubeFitted) {
      if (state.selectedItem === 'tube') {
        return { ...state, tubeFitted: true, amplifierOn: true, selectedItem: null, dialogue: LINES.tubeIn };
      }
      return { ...state, dialogue: LINES.needTubeSelected };
    }
    return { ...state, dialogue: state.caught ? LINES.caughtLine : LINES.ampOnNoBook };
  }
  if (hotspotId === 'radio') {
    if (!state.amplifierOn) return { ...state, dialogue: LINES.deadAmp };
    // one click turns the needle to the next untried frequency
    const untried = FREQUENCIES.filter((f) => !state.tried.some((t) => t.freq === f));
    if (untried.length === 0) return state;
    const next = untried[(untried.indexOf(state.tuned) + 1 + untried.length) % untried.length] || untried[0];
    return tuneTo(state, next);
  }
  if (hotspotId === 'morse') {
    if (!state.caught) return { ...state, dialogue: LINES.morseEarly };
    if (state.morseSent) return state;
    return { ...state, morseSent: true, dialogue: LINES.sentLine };
  }
  return state;
}

export function clickItem(state, itemId) {
  if (itemId === 'logbook') {
    return { ...state, logOpen: !state.logOpen, selectedItem: null };
  }
  return { ...state, selectedItem: state.selectedItem === itemId ? null : itemId };
}
