import { useEffect, useRef } from "react";

/** The road under the sign boards, drawn on a canvas. Raising `drive` makes it surge forward once. */
export default function Road({ drive }: { drive: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const surge = useRef(0);
  useEffect(() => { if (drive) surge.current = 1; }, [drive]);

  useEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d");
    if (!g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const FAR = 60;
    // Roadside things: z is distance, side is left or right, kind picks what to draw.
    const things = Array.from({ length: 34 }, (_, i) => ({ z: 1.5 + (i / 34) * FAR, side: i % 2 ? 1 : -1, off: [2.1, 4.6, 3.2, 6.4, 2.6, 8][i % 6], kind: i % 9 === 0 ? "stone" : "tree", h: 0.9 + ((i * 37) % 10) / 12, tone: i % 3 }));
    let w = 0, h = 0, t = 0, raf = 0, last = 0, seen = true;

    const draw = () => {
      const hz = h * 0.3, f = h * 0.72, cx = w / 2, lane = Math.min(1.25, 0.55 + w / 1500);
      const at = (x: number, z: number) => [cx + (x * f) / z, hz + f / z] as const;
      g.clearRect(0, 0, w, h);
      // Hills
      g.fillStyle = "#4a1f8f"; g.beginPath(); g.moveTo(0, hz + 2);
      for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, hz - 18 - Math.sin(x / 170 + 1) * 16 - Math.sin(x / 71) * 7);
      g.lineTo(w + 12, hz + 2); g.fill();
      g.fillStyle = "#3a1674"; g.beginPath(); g.moveTo(0, hz + 2);
      for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, hz - 7 - Math.sin(x / 120 + 4) * 7);
      g.lineTo(w + 12, hz + 2); g.fill();
      // Fields
      const field = g.createLinearGradient(0, hz, 0, h); field.addColorStop(0, "#2f1360"); field.addColorStop(1, "#1a0c33");
      g.fillStyle = field; g.fillRect(0, hz, w, h - hz);
      const quad = (x1: number, x2: number, z1: number, z2: number, c: string) => { const [a, y1] = at(x1, z1), [b] = at(x2, z1), [d] = at(x2, z2), [e, y2] = at(x1, z2); g.fillStyle = c; g.beginPath(); g.moveTo(a, y1); g.lineTo(b, y1); g.lineTo(d, y2); g.lineTo(e, y2); g.fill(); };
      quad(-lane - 0.16, lane + 0.16, 0.6, FAR * 3, "#c9b28a");
      quad(-lane, lane, 0.6, FAR * 3, "#141217");
      for (const s of [-1, 1]) quad(s * lane * 0.93, s * lane * 0.89, 0.6, FAR, "#f7ecdc");
      for (let i = 0; i < 30; i++) { const z = 0.6 + i * 2.2 - (t % 2.2); if (z + 1 > 0.6) quad(-0.028, 0.028, Math.max(0.6, z), Math.max(0.62, z + 1), "#f7ecdc"); }
      for (const o of [...things].sort((a, b) => b.z - a.z)) {
        const [x, y] = at(o.side * (lane + o.off * 0.42), o.z), k = f / o.z;
        if (o.z < 1.1 || x < -k || x > w + k) continue;
        if (o.kind === "stone") {
          const a = k * 0.13, b = k * 0.24;
          g.fillStyle = "#f3e7d3"; g.fillRect(x - a, y - b, a * 2, b);
          g.fillStyle = "#e79fb6"; g.beginPath(); g.arc(x, y - b, a, Math.PI, 0); g.fill();
          g.fillStyle = "#1d1420"; g.fillRect(x - a * 0.5, y - b * 0.7, a, Math.max(1, b * 0.1)); g.fillRect(x - a * 0.35, y - b * 0.45, a * 0.7, Math.max(1, b * 0.1));
        } else {
          const r = k * 0.2 * o.h;
          g.fillStyle = "#0f0a18"; g.fillRect(x - r * 0.1, y - r * 1.5, r * 0.2, r * 1.5);
          g.fillStyle = ["#6a2fbd", "#c4718f", "#8447d6"][o.tone]; g.beginPath(); g.ellipse(x, y - r * 2, r, r * 1.15, 0, 0, 7); g.fill();
          // The pale edge left by the scissors
          g.strokeStyle = "rgb(247 236 220 / .55)"; g.lineWidth = Math.max(0.6, r * 0.05); g.stroke();
          g.fillStyle = "rgb(255 255 255 / .1)"; g.beginPath(); g.ellipse(x - r * 0.25, y - r * 2.35, r * 0.5, r * 0.55, 0, 0, 7); g.fill();
        }
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      surge.current = Math.max(0, surge.current - dt / 1.1);
      const v = 1.1 + 26 * Math.sin(Math.PI * Math.min(1, surge.current)) ** 2;
      t += v * dt;
      for (const o of things) { o.z -= v * dt; if (o.z < 1) o.z += FAR; }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const run = () => { cancelAnimationFrame(raf); if (seen && !document.hidden && !still.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } else draw(); };
    const size = () => { const d = Math.min(2, devicePixelRatio), r = cv.getBoundingClientRect(); w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const ro = new ResizeObserver(size), io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    ro.observe(cv); io.observe(cv); still.addEventListener("change", run); document.addEventListener("visibilitychange", run);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); still.removeEventListener("change", run); document.removeEventListener("visibilitychange", run); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[56%] w-full" />;
}
