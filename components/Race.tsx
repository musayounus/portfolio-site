"use client";

import { useEffect, useRef, useState } from "react";
import { runRace, type Race as RaceResult } from "@/lib/race";
import styles from "./Race.module.css";

const SHOPPERS = 20;
const STOCK = 8;
const CODE = "https://github.com/musayounus/SmartCart/blob/main";

function summary({ sold, refused, finalStock }: RaceResult) {
  if (sold <= STOCK) return `${sold} sold, ${refused} refused. Nobody paid for an empty shelf.`;
  return `${sold} sold from a stock of ${STOCK}. ${sold - STOCK} people paid for nothing, and the count still says ${finalStock} left.`;
}

export function Race() {
  const [locked, setLocked] = useState(true);
  const [race, setRace] = useState<RaceResult | null>(null);
  const [landed, setLanded] = useState(0);
  const [asked, setAsked] = useState(false);
  const timers = useRef<number[]>([]);

  function play(withLock: boolean) {
    timers.current.forEach(clearTimeout);
    const next = runRace({ shoppers: SHOPPERS, stock: STOCK, locked: withLock });
    setRace(next);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLanded(SHOPPERS);
      return;
    }
    setLanded(0);
    timers.current = next.outcomes.map(({ at }, i) =>
      window.setTimeout(() => setLanded(i + 1), at),
    );
  }

  // Play once so a visitor who never clicks still sees what the page is about.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timers.current = [window.setTimeout(() => play(true), 900)];
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const outcomes = race?.outcomes.slice(0, landed) ?? [];
  const sales = outcomes.filter((outcome) => outcome.sold);
  const finished = race !== null && landed === SHOPPERS;

  function tile(shopper: number) {
    const sale = sales.findIndex((outcome) => outcome.shopper === shopper) + 1;
    if (sale > STOCK) return { className: styles.oversold, text: sale };
    if (sale > 0) return { className: styles.sold, text: sale };
    if (outcomes.some((outcome) => outcome.shopper === shopper))
      return { className: styles.refused, text: "Sold out" };
    return { className: styles.waiting, text: "" };
  }

  return (
    <section aria-labelledby="race-title">
      <div className={styles.head}>
        <h2 id="race-title">20 shoppers, 8 items left</h2>
        <p>
          Stock count: <strong>{outcomes.at(-1)?.stock ?? STOCK}</strong>
        </p>
      </div>

      <div className={styles.tiles} aria-hidden="true">
        {Array.from({ length: SHOPPERS }, (_, shopper) => {
          const { className, text } = tile(shopper);
          return (
            <span key={shopper} className={className}>
              {text}
            </span>
          );
        })}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => {
            setAsked(true);
            play(locked);
          }}
        >
          Send 20 shoppers
        </button>
        <label className={styles.switch}>
          <input
            type="checkbox"
            role="switch"
            checked={locked}
            onChange={(event) => {
              setAsked(true);
              setLocked(event.target.checked);
              play(event.target.checked);
            }}
          />
          Row lock
        </label>
        <p className={styles.result} aria-live={asked ? "polite" : "off"}>
          {finished
            ? summary(race)
            : locked
              ? "Each checkout waits for the one before it."
              : "Every checkout reads the stock at the same time."}
        </p>
      </div>

      <p className={styles.note}>
        A simulation of the checkout in SmartCart, running in your browser. See the{" "}
        <a href={`${CODE}/app/services/checkout.py`}>real checkout code</a> and{" "}
        <a href={`${CODE}/tests/test_concurrency.py`}>its tests</a>.
      </p>
    </section>
  );
}
