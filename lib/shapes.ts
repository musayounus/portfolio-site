import { DOTS, GAMES, stage } from "./stage";

/**
 * Where each of the 990 dots wants to be. A shape gets a box measured from the
 * page, so the layout stays in CSS and the dots follow it.
 */

export type Box = { x: number; y: number; w: number; h: number };
export type Dot = { x: number; y: number; r: number; color: Color };
export type Shape = (i: number, box: Box, t: number, now: number, out: Dot) => void;
type Color = readonly [number, number, number];

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

/** Fixed per-dot randomness, so nothing jumps between frames. */
const noise = (i: number, salt: number) => {
  const n = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return n - Math.floor(n);
};
const A = Float32Array.from({ length: DOTS }, (_, i) => noise(i, 1));
const B = Float32Array.from({ length: DOTS }, (_, i) => noise(i, 2));

const CROWD: Color[] = Array.from({ length: 18 }, (_, row) => {
  const near = row / 17;
  return [84 + near * 130, 102 + near * 116, 234 + near * 21];
});

/** People seen from the front of a crowd: small and dense far away, large up close. */
export const crowd: Shape = (i, box, t, _now, out) => {
  const row = Math.floor(i / 55);
  const near = (row + 0.5) / 18;
  const scale = Math.min(1.25, Math.max(0.55, box.w / 1300));
  const step = (box.w * (0.92 + near * 0.5)) / 55;
  const r = (1.7 + 6.2 * near * near) * scale;
  out.x = box.x + box.w / 2 + ((i % 55) - 27 + (row % 2) / 2 + (A[i] - 0.5) * 0.7) * step;
  out.y =
    box.y + box.h * (0.05 + 0.92 * near ** 1.5) - Math.abs(Math.sin(t * 2.2 + A[i] * 40)) * r * 0.9;
  out.r = r * (0.85 + B[i] * 0.3);
  out.color = CROWD[row];
};

/** Everyone pressed around one target, such as a button. */
export function rush(i: number, box: Box, scale: number, t: number, out: Dot) {
  const angle = i * GOLDEN;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const edge = Math.min(box.w / 2 / (Math.abs(dx) + 1e-6), box.h / 2 / (Math.abs(dy) + 1e-6));
  const reach = edge + 9 * scale + 6.2 * scale * Math.sqrt(i) + Math.sin(t * 14 + i) * 1.2;
  out.x = box.x + box.w / 2 + dx * reach;
  out.y = box.y + box.h / 2 + dy * reach;
  out.r = 3.4 * scale;
}

/** Fits a drawing of a fixed size into the box and centres it. */
export function fit(box: Box, w: number, h: number) {
  const u = Math.min(box.w / w, box.h / h);
  return { u, x: box.x + (box.w - w * u) / 2, y: box.y + (box.h - h * u) / 2 };
}

export const SHELF = { w: 760, h: 760, y: 110, slot: (n: number) => 380 + (n - 3.5) * 86 };
const WHITE: Color = [255, 255, 255];
const OVERSOLD: Color = [255, 214, 10];
const SHOPPER: Color = [142, 214, 184];
const REFUSED: Color = [52, 122, 98];

export const checkout: Shape = (i, box, t, now, out) => {
  const f = fit(box, SHELF.w, SHELF.h);
  const { race } = stage;
  const done = race !== null && now - race.startedAt >= race.finish[i];
  const sale = done ? race.sale[i] : 0;
  let x: number;
  let y: number;

  if (sale > 0 && sale <= 8) {
    x = SHELF.slot(sale - 1);
    y = SHELF.y;
    out.r = 27 * f.u;
    out.color = WHITE;
  } else if (sale > 8) {
    const angle = (sale - 9) * GOLDEN;
    const reach = 8.4 * Math.sqrt(sale - 9);
    x = 380 + Math.cos(angle) * reach * 1.55;
    y = SHELF.y + 190 + Math.sin(angle) * reach * 1.05;
    out.r = 6.2 * f.u;
    out.color = OVERSOLD;
  } else {
    const angle = i * GOLDEN + t * 0.05;
    const reach = 7.5 * Math.sqrt(i);
    x = 380 + Math.cos(angle) * reach * 1.25;
    y = 500 + Math.sin(angle) * reach;
    if (!done) y -= Math.abs(Math.sin(t * 3 + A[i] * 30)) * 3;
    out.r = (done ? 4.4 : 5.8) * f.u;
    out.color = done ? REFUSED : SHOPPER;
  }
  out.x = f.x + x * f.u;
  out.y = f.y + y * f.u;
};

export const surface = (x: number, t: number, swell: number) =>
  Math.sin(x * 0.007 + t * 1.1) * (9 + swell * 26) + Math.sin(x * 0.019 - t * 1.7) * 4;

const FOAM: Color = [214, 240, 255];
const BUBBLE: Color = [72, 160, 218];
const RING: Color[] = Array.from({ length: 11 }, (_, k) => [255 - k * 9, 190 - k * 12, 176 - k * 12]);

/** `box` is the phone. `level` is the height of the water on screen. */
export function water(i: number, box: Box, width: number, level: number, t: number, out: Dot) {
  if (stage.water.mood === "alarm") {
    const ring = i % 11;
    const angle = (Math.floor(i / 11) / 90) * Math.PI * 2 + ring * 0.2;
    const gap = Math.max(26, box.w * 0.15);
    const reach = box.h * 0.46 + (ring + ((t * 1.6) % 1)) * gap;
    out.x = box.x + box.w / 2 + Math.cos(angle) * reach;
    out.y = box.y + box.h / 2 + Math.sin(angle) * reach;
    out.r = 4.4 - ring * 0.2;
    out.color = RING[ring];
    return;
  }
  const swell = Math.max(0, 1 - (t - stage.water.splashAt) / 1.8);
  if (i < 360) {
    const x = (i / 359) * width;
    out.x = x;
    out.y = level + surface(x, t, swell) - A[i] * 7 - swell * B[i] * 60;
    out.r = 1.6 + B[i] * 2.6;
    out.color = FOAM;
    return;
  }
  const rise = (B[i] + t * (0.015 + A[i] * 0.03)) % 1;
  out.x = noise(i, 3) * width + Math.sin(t + A[i] * 20) * 8;
  out.y = level + 20 + (1 - rise) * innerHeight * 1.1;
  out.r = 1.4 + A[i] * A[i] * 6;
  out.color = BUBBLE;
}

export const STORE = {
  w: 880,
  h: 710,
  phone: { x: 366, y: 420, w: 142, h: 270 },
  rug: { x: 544, y: 14, step: 15.2 },
};
/** Ten rolled rugs in a pyramid, numbered from the top down. */
const ROLLS = [1, 2, 3, 4].flatMap((count, row) =>
  Array.from({ length: count }, (_, n) => [172 + (n - (count - 1) / 2) * 86, 420 + row * 76]),
);
const GOLD: Color = [236, 196, 124];
const CREAM: Color = [248, 234, 210];
const CRIMSON: Color = [196, 42, 66];
const NIGHT: Color = [64, 84, 140];

function weave(col: number, row: number): Color {
  const u = Math.abs(col - 10.5);
  const v = Math.abs(row - 22);
  if (u > 9.6 || v > 21) return GOLD;
  if (u > 8.6 || v > 20) return CREAM;
  if (u > 6.6 || v > 18) return (col + row) % 3 ? NIGHT : GOLD;
  if (u > 5.6 || v > 17) return CREAM;
  const diamond = u / 6 + (v % 12) / 12;
  if (v < 12 && diamond < 0.3) return GOLD;
  if (v < 12 && diamond < 0.62) return NIGHT;
  if (v < 12 && diamond < 0.82) return CREAM;
  return CRIMSON;
}
const WEAVE = Array.from({ length: DOTS }, (_, i) => {
  const rug = Math.floor(i / 99);
  const knot = i % 99;
  return weave((rug % 2) * 11 + (knot % 11), Math.floor(rug / 2) * 9 + Math.floor(knot / 11));
});

export const storeroom: Shape = (i, box, t, _now, out) => {
  const f = fit(box, STORE.w, STORE.h);
  const rug = Math.floor(i / 99);
  const knot = i % 99;
  const place = stage.rugs[rug];
  let x: number;
  let y: number;

  if (place === "counted") {
    const col = (rug % 2) * 11 + (knot % 11);
    const row = Math.floor(rug / 2) * 9 + Math.floor(knot / 11);
    x = STORE.rug.x + (col + 0.5) * STORE.rug.step;
    y = STORE.rug.y + (row + 0.5) * STORE.rug.step + Math.sin(t * 1.3 + col * 0.3) * 1.5;
    out.r = 6.4 * f.u;
  } else {
    const onPhone = place === "phone";
    const angle = knot * GOLDEN;
    const reach = Math.sqrt(knot) * (onPhone ? 2.1 : 3.95);
    const [cx, cy] = onPhone
      ? [STORE.phone.x + 40 + (rug % 2) * 62, STORE.phone.y + 38 + Math.floor(rug / 2) * 48]
      : ROLLS[rug];
    x = cx + Math.cos(angle) * reach;
    y = cy + Math.sin(angle) * reach;
    out.r = (onPhone ? 1.7 : 3) * f.u;
  }
  out.x = f.x + x * f.u;
  out.y = f.y + y * f.u;
  out.r = Math.max(0.8, out.r);
  out.color = WEAVE[i];
};

export const BARS = { w: 800, h: 690, left: 60, row: 97 };
const GAME: Color = [212, 215, 224];
const MISS: Color = [226, 92, 82];
const PICKED: Color = [106, 214, 128];
const OTHER: Color = [70, 74, 86];
const BAR_OF = GAMES.flatMap((games, bar) => Array.from({ length: games }, (_, n) => [bar, n]));

export const guesses: Shape = (i, box, t, _now, out) => {
  const f = fit(box, BARS.w, BARS.h);
  const [bar, n] = BAR_OF[i];
  const picked = stage.guesses;
  const lift = picked === bar ? Math.sin(t * 4 - n * 0.06) * 1.6 : 0;
  out.x = f.x + (BARS.left + 5 + Math.floor(n / 5) * 10.4) * f.u;
  out.y = f.y + (10 + bar * BARS.row + (n % 5) * 11 + lift) * f.u;
  out.r = Math.max(1, 4.6 * f.u);
  out.color = picked === null ? (bar === 6 ? MISS : GAME) : picked === bar ? PICKED : OTHER;
};
