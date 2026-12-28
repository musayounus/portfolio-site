"use client";

import { useEffect, useRef, useState } from "react";
import { stage } from "@/lib/stage";
import { badReconnect, receive } from "@/lib/sync";
import styles from "./play.module.css";

const TOTAL = 10;
const COUNTED_BEFORE = [0, 1, 2, 3];
const SEND_MS = 420;

export function Storeroom() {
  const [online, setOnline] = useState(true);
  const [scanned, setScanned] = useState(COUNTED_BEFORE.length);
  const [counted, setCounted] = useState(COUNTED_BEFORE);
  const [outbox, setOutbox] = useState<number[]>([]);
  const [says, setSays] = useState("Six rugs are still rolled up. Scan one.");
  const repeats = useRef(0);

  const onPhone = new Set(outbox).size;

  // The dots follow this state, so coming back to the page starts them afresh too.
  useEffect(() => {
    stage.online = online;
    stage.rugs.forEach((_, rug) => {
      stage.rugs[rug] = counted.includes(rug) ? "counted" : rug < scanned ? "phone" : "rolled";
    });
  }, [online, scanned, counted]);

  // Deliver one waiting scan at a time while there's a signal.
  useEffect(() => {
    if (!online || outbox.length === 0) return;
    const timer = window.setTimeout(() => {
      const [scan, ...rest] = outbox;
      const receipt = receive(counted, scan);
      if (receipt.repeat) repeats.current++;
      setCounted(receipt.counted);
      setOutbox(rest);
      if (receipt.repeat) setSays("One scan arrived twice. The server knew its ID and counted it once.");
      else if (rest.length === 0)
        setSays(
          repeats.current > 0
            ? `They arrived backwards, and one came twice. The count is still right: ${receipt.counted.length}.`
            : `Scanned, sent and counted. That's ${receipt.counted.length} of ${TOTAL}.`,
        );
      if (rest.length === 0) repeats.current = 0;
    }, SEND_MS);
    return () => clearTimeout(timer);
  }, [online, outbox, counted]);

  function scan() {
    if (scanned === TOTAL) return;
    setOutbox([...outbox, scanned]);
    setScanned(scanned + 1);
    if (!online) setSays("No signal, so the scan is saved on the phone. Keep going.");
  }

  function setSignal(on: boolean) {
    setOnline(on);
    if (!on) setSays("The signal is gone. Scan some more rugs anyway.");
    else if (outbox.length > 0) {
      repeats.current = 0;
      setOutbox(badReconnect(outbox));
      setSays("Signal's back. Sending what the phone saved.");
    } else setSays("Signal's back. Nothing was waiting.");
  }

  function restart() {
    repeats.current = 0;
    setScanned(COUNTED_BEFORE.length);
    setCounted(COUNTED_BEFORE);
    setOutbox([]);
    setSays("Six rugs are still rolled up. Try cutting the signal first.");
  }

  return (
    <div className={styles.controls}>
      <p className={styles.count}>
        <strong>{counted.length}</strong> counted
        {onPhone > 0 && `, ${onPhone} on the phone`}
      </p>
      <div className={styles.row}>
        {counted.length === TOTAL ? (
          <button type="button" onClick={restart}>
            Start again
          </button>
        ) : (
          <button type="button" onClick={scan} aria-disabled={scanned === TOTAL}>
            {scanned === TOTAL ? "All rugs scanned" : "Scan a rug"}
          </button>
        )}
        <label className={styles.switch}>
          <input
            type="checkbox"
            role="switch"
            checked={online}
            onChange={(event) => setSignal(event.target.checked)}
          />
          Signal
        </label>
      </div>
      <p className={styles.says} aria-live="polite" data-clear>
        {says}
      </p>
    </div>
  );
}
