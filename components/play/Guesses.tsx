"use client";

import { useEffect, useState } from "react";
import { DOTS, GAMES, stage } from "@/lib/stage";
import styles from "./play.module.css";

export function Guesses() {
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => {
    stage.guesses = picked;
  }, [picked]);

  const share = picked === null ? 0 : (GAMES[picked] / DOTS) * 100;
  return (
    <div className={styles.controls}>
      <p className={styles.ask} id="guesses-ask">
        How many guesses do you usually need?
      </p>
      <div className={styles.keys} role="group" aria-labelledby="guesses-ask">
        {GAMES.map((_, bar) => (
          <button
            key={bar}
            type="button"
            aria-pressed={picked === bar}
            aria-label={bar === 6 ? "I miss it" : `${bar + 1}`}
            onClick={() => setPicked(bar === picked ? null : bar)}
          >
            {bar === 6 ? "X" : bar + 1}
          </button>
        ))}
      </div>
      <p className={styles.says} aria-live="polite" data-clear>
        {picked === null
          ? `Each dot is one of the ${DOTS} real games the bot had recorded by mid-September 2026.`
          : `${GAMES[picked]} of ${DOTS} games ${picked === 6 ? "were missed" : `took ${picked + 1}`}. That's ${share < 1 ? "less than 1" : Math.round(share)}%.`}
      </p>
    </div>
  );
}
