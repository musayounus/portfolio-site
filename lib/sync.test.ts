import assert from "node:assert/strict";
import { test } from "node:test";
import { badReconnect, receive } from "./sync.ts";

test("ten rugs sent backwards, one of them twice, count as ten", () => {
  const queue = Array.from({ length: 10 }, (_, rug) => rug);
  const sent = badReconnect(queue);
  assert.equal(sent.length, 11);

  let counted: number[] = [];
  let repeats = 0;
  for (const scan of sent) {
    const receipt = receive(counted, scan);
    counted = receipt.counted;
    repeats += Number(receipt.repeat);
  }
  assert.equal(repeats, 1);
  assert.deepEqual(counted.toSorted((a, b) => a - b), queue);
});

test("reconnecting with nothing waiting sends nothing", () => {
  assert.deepEqual(badReconnect([]), []);
});
