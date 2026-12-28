"use client";

import { useEffect, useRef, useState } from "react";
import { runRace, type Race } from "@/lib/race";
import { DOTS, stage } from "@/lib/stage";
import styles from "./play.module.css";

const STOCK = 8;
const SLOWDOWN = 5;
const CODE = "https://github.com/musayounus/SmartCart/blob/main";

function summary({ sold, refused, finalStock }: Race) {
  if (sold <= STOCK) return `${sold} sold, ${refused} refused. Nobody paid for an empty shelf.`;
  return `${sold} sold from a stock of ${STOCK}. ${sold - STOCK} people paid for nothing, and the count still says ${finalStock} left.`;
}

/** Slow enough to follow. The queue behind a sold-out shelf goes past quickly. */
function screenTime(order: number, at: number, locked: boolean) {
  if (!locked) return at * SLOWDOWN;
  return order < STOCK ? 300 + order * 170 : 300 + STOCK * 170 + (order - STOCK) * 1.4;
}

export function Checkout() {
  const [locked, setLocked] = useState(true);
  const [result, setResult] = useState<Race | null>(null);
  const [sold, setSold] = useState(0);
  const [asked, setAsked] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const autoplay = useRef<IntersectionObserver>(null);

  function play(withLock: boolean) {
    autoplay.current?.disconnect();
    clearInterval(timer.current);
    const race = runRace({ shoppers: DOTS, stock: STOCK, locked: withLock });
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = new Float32Array(DOTS);
    const sale = new Int16Array(DOTS);
    let sales = 0;
    race.outcomes.forEach((outcome, order) => {
      finish[outcome.shopper] = calm ? 0 : screenTime(order, outcome.at, withLock);
      if (outcome.sold) sale[outcome.shopper] = ++sales;
    });
    const startedAt = performance.now();
    stage.locked = withLock;
    stage.race = { startedAt, finish, sale };
    setResult(null);

    const end = Math.max(...finish);
    timer.current = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setSold(sale.reduce((n, s, i) => n + Number(s > 0 && finish[i] <= elapsed), 0));
      if (elapsed < end) return;
      clearInterval(timer.current);
      setResult(race);
    }, 50);
  }

  // Runs once when it comes into view, so nobody has to find the button.
  useEffect(() => {
    stage.race = null;
    stage.locked = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        timer.current = window.setTimeout(() => play(true), 1100);
      },
      { threshold: 0.6 },
    );
    autoplay.current = seen;
    seen.observe(rootRef.current!);
    return () => {
      seen.disconnect();
      clearInterval(timer.current);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.controls}>
      <p className={styles.count} data-over={sold > STOCK || undefined}>
        <strong>{sold}</strong> sold of {STOCK}
      </p>
      <div className={styles.row}>
        <button type="button" onClick={() => {
            setAsked(true);
            play(locked);
          }}>
          Send {DOTS} shoppers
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
      </div>
      <p className={styles.says} aria-live={asked ? "polite" : "off"} data-clear>
        {result
          ? summary(result)
          : locked
            ? "The lock lets one checkout through at a time."
            : "Every checkout reads the stock at the same moment."}
      </p>
      <p className={styles.note}>
        A simulation in your browser. See the{" "}
        <a href={`${CODE}/app/services/checkout.py`}>real checkout code</a> and{" "}
        <a href={`${CODE}/tests/test_concurrency.py`}>its tests</a>.
      </p>
    </div>
  );
}
