/**
 * How Makhzan counts scans that arrive late, out of order or twice.
 *
 * Each scan carries its own ID. The server remembers the IDs it has accepted,
 * so a repeated one gets the same answer and changes nothing.
 */

export type Receipt = { counted: number[]; repeat: boolean };

export function receive(counted: number[], scan: number): Receipt {
  if (counted.includes(scan)) return { counted, repeat: true };
  return { counted: [...counted, scan], repeat: false };
}

/**
 * A bad reconnection: the newest scan arrives first, and because its reply got
 * lost, the phone sends it again.
 */
export function badReconnect(queue: number[]): number[] {
  const newestFirst = queue.toReversed();
  return [...newestFirst.slice(0, 1), ...newestFirst];
}
