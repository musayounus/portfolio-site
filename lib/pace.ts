/**
 * A small version of DrinkChime's pace rule, on its default "Balanced" setting.
 *
 * The day's goal is spread evenly from waking up to going to bed. A reminder is
 * due at the moment that pace overtakes what has been logged, so every drink
 * pushes it later. An ignored notification becomes an alarm 15 minutes on.
 */

export const GOAL_ML = 2200;
export const WAKE = 8 * 60;
export const BED = 22 * 60;
const ALARM_AFTER = 15;

export type Mood = "quiet" | "notify" | "alarm";

/** Minutes since midnight when the next reminder is due, or null if none is. */
export function nextReminder(ml: number): number | null {
  if (ml >= GOAL_ML) return null;
  return Math.round(WAKE + (ml / GOAL_ML) * (BED - WAKE));
}

export function moodAt(minute: number, ml: number): Mood {
  const due = nextReminder(ml);
  if (due === null || minute < due) return "quiet";
  return minute < due + ALARM_AFTER ? "notify" : "alarm";
}
