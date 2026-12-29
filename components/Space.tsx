"use client";

import { useEffect, useRef } from "react";

/** Starfield behind the page: twinkling stars, a shooting star, and lines to the cursor. */
export function Space() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0, t = 0;
    let stars: { x: number; y: number; r: number; v: number }[] = [];
    const shot = { x: -200, y: 0 };
    // Outlined shapes drifting upwards: 3 = triangle, 4 = square, 6 = hexagon, 0 = ringed planet.
    const shapes = [3, 6, 0, 4, 3, 6, 4, 0, 3, 6].map((sides, i) => ({ sides, x: ((i * 0.37) % 1), y: ((i * 0.61) % 1), s: 18 + (i % 4) * 14, v: 0.25 + (i % 3) * 0.18, turn: (i % 2 ? 1 : -1) * (0.003 + (i % 3) * 0.002) }));
    const resize = () => {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      stars = Array.from({ length: Math.min(220, Math.floor((w * h) / 6000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.15 + 0.03 }));
    };
    const draw = () => {
      t++;
      const color = getComputedStyle(document.documentElement).getPropertyValue("--color-accent");
      c.clearRect(0, 0, w, h);
      c.fillStyle = c.strokeStyle = color;
      for (const s of stars) {
        if (!still) s.y = (s.y + s.v) % h;
        c.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(t / 60 + s.x));
        c.beginPath();
        c.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        c.fill();
        const d = Math.hypot(s.x - mouse.x, s.y - mouse.y);
        if (d < 130) {
          c.globalAlpha = 1 - d / 130;
          c.beginPath();
          c.moveTo(s.x, s.y);
          c.lineTo(mouse.x, mouse.y);
          c.stroke();
        }
      }
      c.lineWidth = 2;
      c.globalAlpha = 0.32;
      for (const p of shapes) {
        const span = h + p.s * 4;
        const y = span - ((p.y * span + (still ? 0 : t * p.v)) % span) - p.s * 2;
        const x = p.x * w + Math.sin(t / 120 + p.y * 9) * 30;
        c.save();
        c.translate(x, y);
        c.rotate(t * p.turn);
        c.beginPath();
        if (p.sides) {
          for (let k = 0; k <= p.sides; k++) {
            const angle = (k / p.sides) * Math.PI * 2;
            c.lineTo(Math.cos(angle) * p.s, Math.sin(angle) * p.s);
          }
        } else {
          c.arc(0, 0, p.s * 0.6, 0, Math.PI * 2);
          c.moveTo(p.s * 1.2, 0);
          c.ellipse(0, 0, p.s * 1.2, p.s * 0.35, 0, 0, Math.PI * 2);
        }
        c.stroke();
        c.restore();
      }
      c.lineWidth = 1;
      if (!still) {
        if (t % 420 === 60) { shot.x = Math.random() * w * 0.7; shot.y = Math.random() * h * 0.4; }
        if (shot.x > -100 && shot.x < w) {
          shot.x += 12;
          shot.y += 5;
          c.globalAlpha = 0.8;
          c.beginPath();
          c.moveTo(shot.x, shot.y);
          c.lineTo(shot.x - 90, shot.y - 37);
          c.stroke();
        }
        frame = requestAnimationFrame(draw);
      }
    };
    const move = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    resize();
    draw();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />;
}
