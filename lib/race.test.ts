import assert from "node:assert/strict";
import { test } from "node:test";
import { runRace } from "./race.ts";

/** Small repeatable random source, so a failing seed can be replayed. */
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEEDS = Array.from({ length: 1000 }, (_, seed) => seed);

test("with the lock, exactly the stock is sold", () => {
  for (const seed of SEEDS) {
    const race = runRace({ shoppers: 20, stock: 8, locked: true, random: seeded(seed) });
    assert.equal(race.sold, 8, `seed ${seed}`);
    assert.equal(race.refused, 12, `seed ${seed}`);
    assert.equal(race.finalStock, 0, `seed ${seed}`);
  }
});

test("without the lock, the shop oversells and the stock count hides it", () => {
  for (const seed of SEEDS) {
    const race = runRace({ shoppers: 20, stock: 8, locked: false, random: seeded(seed) });
    assert.ok(race.sold > 8, `seed ${seed} sold ${race.sold}`);
    assert.ok(race.finalStock >= 0, `seed ${seed} ended at ${race.finalStock}`);
  }
});

test("the lock does not refuse anyone when there is enough stock", () => {
  const race = runRace({ shoppers: 5, stock: 8, locked: true, random: seeded(1) });
  assert.equal(race.sold, 5);
  assert.equal(race.refused, 0);
  assert.equal(race.finalStock, 3);
});

test("every shopper gets one outcome, in time order", () => {
  for (const locked of [true, false]) {
    const { outcomes } = runRace({ shoppers: 20, stock: 8, locked, random: seeded(7) });
    assert.equal(new Set(outcomes.map((o) => o.shopper)).size, 20);
    assert.deepEqual(outcomes, outcomes.toSorted((a, b) => a.at - b.at));
  }
});

test("the lock still holds with a crowd of 990", () => {
  for (const seed of SEEDS.slice(0, 50)) {
    const safe = runRace({ shoppers: 990, stock: 8, locked: true, random: seeded(seed) });
    assert.equal(safe.sold, 8, `seed ${seed}`);
    const unsafe = runRace({ shoppers: 990, stock: 8, locked: false, random: seeded(seed) });
    assert.ok(unsafe.sold > 100, `seed ${seed} sold ${unsafe.sold}`);
  }
});
