import type { Mood } from "./pace";

export const DOTS = 990;

/** Games in the Wordle League by number of guesses. The last one is a miss. */
export const GAMES = [2, 59, 254, 350, 178, 71, 76];

export type RugPlace = "rolled" | "phone" | "counted";

/**
 * What the playable projects tell the dots. The dots are redrawn every frame,
 * so they read this directly instead of going through React.
 */
export const stage = {
  /** Seconds of movement so far. It stands still when the page is idle. */
  time: 0,
  race: null as null | {
    startedAt: number;
    /** When each shopper's checkout finishes, in ms after the start. */
    finish: Float32Array;
    /** Which sale each shopper got, or 0 if refused. */
    sale: Int16Array;
  },
  locked: true,
  water: { ml: 1500, mood: "quiet" as Mood, splashAt: -Infinity },
  rugs: Array.from({ length: 10 }, (_, rug): RugPlace => (rug < 4 ? "counted" : "rolled")),
  online: true,
  guesses: null as number | null,
};
