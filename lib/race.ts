/**
 * A model of SmartCart's checkout under contention.
 *
 * Each checkout reads the stock, decides, then writes the new count. With the
 * lock, the read waits until the previous checkout has finished, so it always
 * sees the true number. Without it, checkouts overlap: several read the same
 * number and each writes back that number minus one, so sales go missing from
 * the count.
 */

/** Every shopper arrives within this window. */
const ARRIVAL_MS = 400;
/** Time between reading the stock and writing it back. */
const MIN_CHECKOUT_MS = 70;
const MAX_CHECKOUT_MS = 110;

export type Outcome = {
  shopper: number;
  /** Milliseconds since the race started. */
  at: number;
  sold: boolean;
  /** What the stock count says after this checkout. */
  stock: number;
};

export type Race = {
  outcomes: Outcome[];
  sold: number;
  refused: number;
  finalStock: number;
};

type Options = {
  shoppers: number;
  stock: number;
  locked: boolean;
  random?: () => number;
};

export function runRace({ shoppers, stock, locked, random = Math.random }: Options): Race {
  const checkouts = Array.from({ length: shoppers }, (_, shopper) => ({
    shopper,
    start: random() * ARRIVAL_MS,
    duration: MIN_CHECKOUT_MS + random() * (MAX_CHECKOUT_MS - MIN_CHECKOUT_MS),
  })).sort((a, b) => a.start - b.start);

  if (locked) {
    let lockFreeAt = 0;
    for (const checkout of checkouts) {
      checkout.start = Math.max(checkout.start, lockFreeAt);
      lockFreeAt = checkout.start + checkout.duration;
    }
  }

  const steps = checkouts
    .flatMap(({ shopper, start, duration }) => [
      { shopper, at: start, type: "read" as const },
      { shopper, at: start + duration, type: "write" as const },
    ])
    // A checkout that ends at the instant another starts has released the lock.
    .sort((a, b) => a.at - b.at || (a.type === "write" ? -1 : 1));

  const seen = new Map<number, number>();
  const outcomes: Outcome[] = [];
  let count = stock;

  for (const { shopper, at, type } of steps) {
    if (type === "read") {
      seen.set(shopper, count);
      continue;
    }
    const stockSeen = seen.get(shopper) ?? 0;
    const sold = stockSeen > 0;
    if (sold) count = stockSeen - 1;
    outcomes.push({ shopper, at, sold, stock: count });
  }

  const sold = outcomes.filter((outcome) => outcome.sold).length;
  return { outcomes, sold, refused: shoppers - sold, finalStock: count };
}
