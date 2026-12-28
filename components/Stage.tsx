"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  BARS,
  SHELF,
  STORE,
  checkout,
  crowd,
  fit,
  guesses,
  rush,
  storeroom,
  surface,
  water,
  type Box,
  type Dot,
  type Shape,
} from "@/lib/shapes";
import { GAMES, DOTS, stage } from "@/lib/stage";
import styles from "./Stage.module.css";

const STEP_MS = 1000 / 60;
/** Idle movement winds down this long after the last touch, so nothing moves for more than five seconds unasked. */
const REST_AFTER_MS = 3500;
const ACTIVITY = ["pointermove", "pointerdown", "keydown", "scroll"];
const SHAPES: Record<string, Shape> = { crowd, contact: crowd, checkout, storeroom, guesses };

/**
 * One canvas behind the whole page. The section in view, marked `data-scene`,
 * decides which shape the dots take, and its `data-art` element says where.
 */
export function Stage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = [...root.querySelectorAll<HTMLElement>("[data-scene]")].map((el) => ({
      el,
      name: el.dataset.scene!,
      art: el.querySelector<HTMLElement>("[data-art]") ?? el,
      text: [...el.querySelectorAll<HTMLElement>("[data-clear]")],
    }));

    const x = new Float32Array(DOTS);
    const y = new Float32Array(DOTS);
    const vx = new Float32Array(DOTS);
    const vy = new Float32Array(DOTS);
    const r = new Float32Array(DOTS);
    const shown = new Float32Array(DOTS).fill(1);
    const color = new Float32Array(DOTS * 3).fill(150);
    const target: Dot = { x: 0, y: 0, r: 0, color: [0, 0, 0] };

    let width = 0;
    let height = 0;
    let current = "";
    let scrolled = scrollY;
    let level = 0;
    let started = false;
    let last = 0;
    let pending = 0;
    let frame = 0;
    let pace = 1;
    let lastActive = performance.now();
    const pointer = { x: -9999, y: -9999 };
    let crush: { el: HTMLElement | null; x: number; y: number; until: number } | null = null;

    function resize() {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function crushBox(): Box {
      if (crush!.el) {
        const rect = crush!.el.getBoundingClientRect();
        return { x: rect.left, y: rect.top, w: rect.width, h: rect.height };
      }
      return { x: crush!.x, y: crush!.y - scrollY, w: 0, h: 0 };
    }

    function backdrop(name: string, scene: DOMRect, box: Box, t: number) {
      if (name === "water" && stage.water.mood !== "alarm") {
        const swell = Math.max(0, 1 - (t - stage.water.splashAt) / 1.8);
        for (const [fill, drop, phase] of [
          ["#0a4a78", -16, 2.4],
          ["#0b5686", 0, 0],
        ] as const) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.moveTo(0, scene.bottom);
          for (let px = 0; px <= width + 12; px += 12) {
            ctx.lineTo(px, level + drop + surface(px + phase * 90, t + phase, swell));
          }
          ctx.lineTo(width, scene.bottom);
          ctx.fill();
        }
      }
      if (name === "checkout") {
        const f = fit(box, SHELF.w, SHELF.h);
        ctx.strokeStyle = "rgb(255 255 255 / 0.5)";
        ctx.lineWidth = 1.5;
        for (let n = 0; n < 8; n++) {
          ctx.beginPath();
          ctx.arc(f.x + SHELF.slot(n) * f.u, f.y + SHELF.y * f.u, 31 * f.u, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (stage.locked) {
          ctx.lineWidth = Math.max(2, 5 * f.u);
          ctx.strokeStyle = "#fff";
          ctx.beginPath();
          for (const [from, to] of [
            [90, 350],
            [410, 670],
          ]) {
            ctx.moveTo(f.x + from * f.u, f.y + 200 * f.u);
            ctx.lineTo(f.x + to * f.u, f.y + 200 * f.u);
          }
          ctx.stroke();
        }
      }
      if (name === "storeroom") {
        const f = fit(box, STORE.w, STORE.h);
        const { phone, rug } = STORE;
        ctx.lineWidth = Math.max(1.5, 3 * f.u);
        ctx.strokeStyle = "rgb(255 255 255 / 0.75)";
        ctx.beginPath();
        ctx.roundRect(f.x + phone.x * f.u, f.y + phone.y * f.u, phone.w * f.u, phone.h * f.u, 16 * f.u);
        ctx.stroke();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgb(255 255 255 / 0.3)";
        ctx.strokeRect(
          f.x + (rug.x - 8) * f.u,
          f.y + (rug.y - 8) * f.u,
          (22 * rug.step + 16) * f.u,
          (45 * rug.step + 16) * f.u,
        );
        // Signal bars above the phone, hollow when it's off.
        for (let bar = 0; bar < 4; bar++) {
          const tall = (12 + bar * 9) * f.u;
          const args = [f.x + (phone.x + 36 + bar * 19) * f.u, f.y + (phone.y - 18) * f.u - tall, 11 * f.u, tall] as const;
          ctx.fillStyle = "#fff";
          ctx.strokeStyle = "rgb(255 255 255 / 0.6)";
          if (stage.online) ctx.fillRect(...args);
          else ctx.strokeRect(...args);
        }
      }
      if (name === "guesses") {
        const f = fit(box, BARS.w, BARS.h);
        ctx.textBaseline = "middle";
        ctx.font = `700 ${Math.max(13, 34 * f.u)}px ${getComputedStyle(root).fontFamily}`;
        GAMES.forEach((_, bar) => {
          ctx.fillStyle = stage.guesses === null || stage.guesses === bar ? "#fff" : "#8d92a3";
          ctx.fillText(bar === 6 ? "X" : String(bar + 1), f.x, f.y + (32 + bar * BARS.row) * f.u);
        });
      }
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      pending += Math.min(now - last, 50);
      last = now;
      if (pending < STEP_MS - 1) return;
      const steps = Math.max(1, Math.round(pending / STEP_MS));
      pending = 0;
      pace += (Number(now - lastActive < REST_AFTER_MS) - pace) * 0.06;
      if (pace > 0.01) stage.time += (pace * steps * STEP_MS) / 1000;
      if (calm.matches) stage.water.splashAt = -Infinity;

      const rects = scenes.map(({ el }) => el.getBoundingClientRect());
      let active = 0;
      rects.forEach((rect, i) => {
        // White sections cover the dots, so they only take over once they fill the screen.
        const line = scenes[i].name === "paper" ? 70 : height * 0.55;
        if (rect.top < line) active = i;
      });
      const { name, art, text } = scenes[active];
      const rect = rects[active];
      if (name !== current) {
        current = name;
        root.dataset.world = name;
        // A little chaos, so shapes break apart instead of sliding across.
        if (started && !calm.matches) {
          for (let i = 0; i < DOTS; i++) {
            const angle = i * 2.4;
            vx[i] += Math.cos(angle) * 16;
            vy[i] += Math.sin(angle) * 16;
          }
        }
      }

      ctx.clearRect(0, 0, width, height);
      const moved = scrollY - scrolled;
      scrolled = scrollY;
      if (name === "paper" || (rect.bottom < -80 && active !== scenes.length - 1)) return;

      const t = calm.matches ? 0 : stage.time;
      const area = art.getBoundingClientRect();
      const box: Box = { x: area.left, y: area.top, w: area.width, h: area.height };
      const shape = SHAPES[name];
      if (crush && now > crush.until) crush = null;
      const crushed = crush && shape === crowd ? crushBox() : null;
      const scale = Math.min(1.25, Math.max(0.6, width / 1300));

      if (name === "water") {
        const want = rect.top + innerHeight * (0.92 - 0.62 * Math.min(1, stage.water.ml / 2200));
        level = calm.matches || !level ? want : level - moved + (want - (level - moved)) * 0.06;
      } else level = 0;
      backdrop(name, rect, box, t);
      const clear = text
        .map((el) => el.getBoundingClientRect())
        .filter(({ top, bottom }) => bottom > 0 && top < height);

      for (let i = 0; i < DOTS; i++) {
        if (name === "water") water(i, box, width, level, t, target);
        else shape(i, box, t, now, target);
        if (crushed) rush(i, crushed, scale, t, target);

        const [red, green, blue] = target.color;
        const c = i * 3;
        if (calm.matches || !started) {
          x[i] = target.x;
          y[i] = started || calm.matches ? target.y : target.y + 60 + (i % 7) * 30;
          r[i] = target.r;
          color[c] = red;
          color[c + 1] = green;
          color[c + 2] = blue;
        } else {
          y[i] -= moved;
          const pull = 0.014 + ((i * 7) % 10) * 0.0022;
          for (let s = 0; s < steps; s++) {
            vx[i] = (vx[i] + (target.x - x[i]) * pull) * 0.84;
            vy[i] = (vy[i] + (target.y - y[i]) * pull) * 0.84;
            const dx = x[i] - pointer.x;
            const dy = y[i] - pointer.y;
            const near = dx * dx + dy * dy;
            if (near < 5000 && !crushed) {
              vx[i] += (dx / (near + 80)) * 16;
              vy[i] += (dy / (near + 80)) * 16;
            }
            x[i] += vx[i];
            y[i] += vy[i];
          }
          r[i] += (target.r - r[i]) * 0.12;
          color[c] += (red - color[c]) * 0.09;
          color[c + 1] += (green - color[c + 1]) * 0.09;
          color[c + 2] += (blue - color[c + 2]) * 0.09;
        }
        if (y[i] < -40 || y[i] > height + 40) continue;

        // Dots vanish behind small text, so it stays readable.
        const covers = !crushed && clear.some(
          ({ left, right, top, bottom }) =>
            x[i] > left - 12 && x[i] < right + 12 && y[i] > top - 6 && y[i] < bottom + 6,
        );
        shown[i] += (Number(!covers) - shown[i]) * (calm.matches ? 1 : 0.25);
        if (shown[i] < 0.02) continue;
        ctx.fillStyle = `rgb(${color[c] | 0},${color[c + 1] | 0},${color[c + 2] | 0})`;
        ctx.beginPath();
        ctx.arc(x[i], y[i], r[i] * shown[i], 0, 6.2832);
        ctx.fill();
      }
      started = true;
    }

    function onClick(event: MouseEvent) {
      const hit = event.target as Element;
      const button = hit.closest<HTMLElement>("[data-rush]");
      const until = performance.now() + 2600;
      if (button) crush = { el: button, x: 0, y: 0, until };
      else if (hit.closest("[data-crowd]") && !hit.closest("a, button"))
        crush = { el: null, x: event.clientX, y: event.clientY + scrollY, until };
    }
    function onNotice(event: Event) {
      const link = (event.target as Element).closest<HTMLElement>("[data-rush-link]");
      if (link) crush = { el: link, x: 0, y: 0, until: performance.now() + 2200 };
    }
    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }

    function onActive() {
      lastActive = performance.now();
    }

    resize();
    const watcher = new ResizeObserver(resize);
    watcher.observe(canvas);
    root.addEventListener("click", onClick);
    root.addEventListener("pointerover", onNotice);
    root.addEventListener("focusin", onNotice);
    addEventListener("pointermove", onMove, { passive: true });
    for (const type of ACTIVITY) addEventListener(type, onActive, { passive: true });

    // Show the idea once, for visitors who never click.
    const demo = window.setTimeout(() => {
      if (calm.matches || scrollY > 100) return;
      const until = performance.now() + 2200;
      crush =
        width > 900
          ? { el: null, x: width * 0.88, y: Math.max(innerHeight * 0.38, 300), until }
          : { el: null, x: width / 2, y: innerHeight * 0.8, until };
    }, 1300);

    frame = requestAnimationFrame((now) => {
      last = now - STEP_MS;
      tick(now);
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(demo);
      watcher.disconnect();
      root.removeEventListener("click", onClick);
      root.removeEventListener("pointerover", onNotice);
      root.removeEventListener("focusin", onNotice);
      removeEventListener("pointermove", onMove);
      for (const type of ACTIVITY) removeEventListener(type, onActive);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.stage} data-world="crowd">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      {children}
    </div>
  );
}
