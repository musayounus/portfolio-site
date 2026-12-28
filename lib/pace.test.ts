import assert from "node:assert/strict";
import { test } from "node:test";
import { BED, GOAL_ML, WAKE, moodAt, nextReminder } from "./pace.ts";

test("every drink pushes the next reminder later", () => {
  for (let ml = 0; ml + 250 < GOAL_ML; ml += 250) {
    assert.ok(nextReminder(ml + 250)! > nextReminder(ml)!);
  }
});

test("an ignored reminder becomes an alarm 15 minutes later", () => {
  const due = nextReminder(1000)!;
  assert.equal(moodAt(due - 1, 1000), "quiet");
  assert.equal(moodAt(due, 1000), "notify");
  assert.equal(moodAt(due + 14, 1000), "notify");
  assert.equal(moodAt(due + 15, 1000), "alarm");
});

test("reaching the goal keeps the phone quiet all day", () => {
  for (let minute = WAKE; minute <= BED; minute++) {
    assert.equal(moodAt(minute, GOAL_ML), "quiet");
  }
});
