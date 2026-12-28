"use client";

import { useEffect, useId, useState, type CSSProperties } from "react";
import { BED, GOAL_ML, WAKE, moodAt, nextReminder, type Mood } from "@/lib/pace";
import { stage } from "@/lib/stage";
import styles from "./play.module.css";

const clock = (minute: number) =>
  `${Math.floor(minute / 60) % 12 || 12}:${String(minute % 60).padStart(2, "0")} ${minute < 720 ? "AM" : "PM"}`;

const SAYS: Record<Mood, string> = {
  quiet: "On pace, so the phone stays quiet.",
  notify: "You've fallen behind. First, one notification.",
  alarm: "Still no water 15 minutes later, so it rings like an alarm.",
};

export function Water() {
  const [minute, setMinute] = useState(16 * 60);
  const [ml, setMl] = useState(1500);
  const id = useId();
  const mood = moodAt(minute, ml);
  const next = nextReminder(ml);

  useEffect(() => {
    stage.water.ml = ml;
    stage.water.mood = mood;
  }, [ml, mood]);

  function drink() {
    stage.water.splashAt = performance.now() / 1000;
    setMl((now) => Math.min(GOAL_ML, now + 250));
  }

  return (
    <div className={styles.day}>
      <div className={styles.phone} data-art data-mood={mood}
        style={{ "--fill": `${Math.round((ml / GOAL_ML) * 78)}%` } as CSSProperties}
      >
        <p className={styles.clock}>{clock(minute)}</p>
        {mood === "notify" && (
          <p className={styles.notice}>
            <strong>Time for some water</strong>
            You&apos;re a little behind.
          </p>
        )}
        {mood === "alarm" && <p className={styles.ringing}>Water time</p>}
        <div className={styles.today}>
          <p className={styles.ml}>
            {ml.toLocaleString("en")} <small>of {GOAL_ML.toLocaleString("en")} ml</small>
          </p>
          <p>{next === null ? "Goal reached" : `Next reminder ${clock(next)}`}</p>
        </div>
        {ml >= GOAL_ML ? (
          <button type="button" onClick={() => setMl(0)}>
            Empty the glass
          </button>
        ) : (
          <button type="button" onClick={drink}>
            I drank 250 ml
          </button>
        )}
      </div>
      <div className={styles.slider}>
        <label htmlFor={id} data-clear>Move the clock</label>
        <input
          id={id}
          type="range"
          min={WAKE}
          max={BED}
          step={5}
          value={minute}
          aria-valuetext={clock(minute)}
          onChange={(event) => setMinute(Number(event.target.value))}
        />
        <p className={styles.says} aria-live="polite" data-clear>
          {next === null ? "Goal reached. Nothing left to remind you about." : SAYS[mood]}
        </p>
      </div>
    </div>
  );
}
