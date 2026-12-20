"use client";
import { useEffect, useRef } from "react";

/** Pixel-column "signal" bars on the left and right edges of the hero (original, procedurally generated). */
export function HeroBars() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0, t = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr; canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const rnd = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const draw = () => {
      const { width: w, height: h } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, w, h);
      const bar = 7, gap = 3, step = bar + gap, edge = Math.min(w * 0.3, 520);
      for (let side = 0; side < 2; side++) {
        const cols = Math.floor(edge / step);
        for (let i = 0; i < cols; i++) {
          const x = side === 0 ? i * step : w - (i + 1) * step;
          const f = 1 - i / cols; // fade towards the centre
          const wave = 0.5 + 0.5 * Math.sin(i * 0.35 + t * 0.6 + side * 2);
          const len = h * (0.18 + 0.5 * f * (0.35 + 0.65 * rnd(i, side + Math.floor(t * 0.4)))) * (0.7 + 0.3 * wave);
          const top = h * 0.52 - len * (0.45 + 0.1 * rnd(i, 9));
          const g = ctx.createLinearGradient(0, top, 0, top + len);
          const green = rnd(i, 3 + side) > 0.86 && f > 0.35;
          g.addColorStop(0, green ? "rgba(20,200,120,0)" : "rgba(40,60,255,0)");
          g.addColorStop(0.5, green ? `rgba(30,220,140,${0.55 * f + 0.15})` : `rgba(50,70,255,${0.7 * f + 0.1})`);
          g.addColorStop(1, green ? "rgba(20,200,120,0)" : "rgba(30,40,200,0)");
          ctx.fillStyle = g;
          ctx.fillRect(x, top, bar, len);
        }
      }
    };
    const loop = () => { t += 0.016; draw(); raf = requestAnimationFrame(loop); };
    resize(); draw();
    if (!reduce) raf = requestAnimationFrame(loop);
    window.addEventListener("resize", () => { resize(); draw(); });
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
