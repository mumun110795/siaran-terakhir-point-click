# Siaran Terakhir

A painted point-and-click game for [make.fun — Best Point and Click Game](https://make.fun/bounty/best-point-and-click-game-20261206-2000?ref=vdsf53gd).

![competition](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)
![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mumun110795/siaran-terakhir-point-click/rank.svg)
![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mumun110795/siaran-terakhir-point-click/reward.svg)

Pak Ranu, the last radio technician in a mountain village, has one night to catch a
final broadcast before the signal disappears forever. His tube amplifier is dead, the
spare vacuum tube is in his bag, and his 1962 frequency log book names three stations
that must be caught in a story order — the market, the water tower, the fields. The
radio remembers every frequency already tried, so no guess is wasted twice. Catch all
three, then answer the city on the Morse key before the signal chance runs out.

## How to play

Open `game/index.html` in a browser (or serve the folder) and click:

1. **TABUNG VAKUM** in the bag, then the **PENGUAT TABUNG** to fit the spare tube.
2. **BUKU FREKUENSI** in the bag to read the order the stations must be caught in.
3. The **RADIO** to turn the needle from frequency to frequency — the HUD logs each try.
4. The **KUNCI MORSE** once the broadcast is caught, to send the village's reply.

## Layout

- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to the output
  directory and writes `dossier.json` with the vendored library.
- `game/src/` — one file per job: `scene` (the painted workshop), `paint` (the gouache
  hand), `hotspots`, `story` (the puzzle state machine), `inventory`, `render`,
  `input`, `shots`, `random`, `main`.
- `screenshots/` — the four photographed moments named by `shots.json`.
- `vendor/makefun-game.ts` — the kit's dossier library, unmodified.

MIT licensed.
