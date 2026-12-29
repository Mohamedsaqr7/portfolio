"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

const rocks = [
  { n: 1, pos: "-left-10 bottom-[6%] w-32 md:w-52", delay: "0s" },
  { n: 2, pos: "-right-8 top-[46%] w-24 md:w-40", delay: "-1.6s" },
  { n: 3, pos: "right-[30%] bottom-[9%] w-12 md:w-20", delay: "-3s" },
  { n: 2, pos: "left-[40%] top-[14%] w-8 md:w-12", delay: "-4s" },
  { n: 3, pos: "right-[5%] bottom-[20%] w-14 md:w-24", delay: "-2.2s" },
];

/** Energy stream behind the ID card. It drifts smoothly and never flashes. */
function startEnergy(canvas: HTMLCanvasElement, still: boolean) {
  const g = canvas.getContext("2d")!;
  let frame = 0;
  let w = 0;
  let h = 0;
  const size = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w;
    canvas.height = h;
  };
  const draw = (ms: number) => {
    const t = ms / 1000;
    const cx = w >= 768 ? w * 0.74 : w * 0.5;
    g.clearRect(0, 0, w, h);
    g.globalCompositeOperation = "lighter";
    for (let s = 0; s < 3; s++) {
      g.beginPath();
      for (let i = 0; i <= 60; i++) {
        const p = i / 60;
        const sway =
          Math.sin(p * 9 + t * 1.3 + s * 2.1) * 26 +
          Math.sin(p * 23 - t * 2.2 + s) * 11 +
          Math.sin(p * 57 + t * 3 + s * 4) * 4;
        const x = cx + (0.5 - p) * w * 0.2 + sway * (0.4 + p);
        const y = h * (1 - p);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      const fade = g.createLinearGradient(0, h, 0, 0);
      fade.addColorStop(0, "rgba(120,90,255,0.9)");
      fade.addColorStop(0.6, "rgba(70,150,255,0.55)");
      fade.addColorStop(1, "rgba(70,150,255,0)");
      g.strokeStyle = fade;
      g.shadowColor = s === 1 ? "#a366ff" : "#3d8bff";
      g.shadowBlur = 24;
      g.lineWidth = s === 0 ? 3 : 1.2;
      g.stroke();
    }
    if (!still) frame = requestAnimationFrame(draw);
  };
  const resize = () => {
    size();
    if (still) draw(0);
  };
  size();
  draw(0);
  window.addEventListener("resize", resize);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}

export function HeroSky() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => startEnergy(canvas.current!, window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // layers shift by different amounts with the mouse, which gives depth
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      }));
      const move = (e: PointerEvent) => {
        const mx = e.clientX / window.innerWidth - 0.5;
        const my = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(-mx * l.d);
          l.y(-my * l.d);
        });
      };
      window.addEventListener("pointermove", move);
      return () => window.removeEventListener("pointermove", move);
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root} aria-hidden="true" className="sky pointer-events-none absolute inset-0 overflow-hidden">
      <div className="sky-glow absolute inset-0" />
      <div data-depth="18" className="absolute left-1/2 top-[60%] aspect-square w-[100%] -translate-x-1/2 -translate-y-1/2 md:left-[60%] md:top-[50%] md:w-[54%] md:max-w-[920px]">
        <Image src="/sky/planet.webp" alt="" fill loading="eager" sizes="60vw" className="float object-contain" />
      </div>
      <div data-depth="30" className="absolute -inset-10">
        <Image src="/sky/nebula.webp" alt="" fill loading="eager" sizes="100vw" className="drift object-cover object-bottom" />
      </div>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full max-md:opacity-35" />
      {rocks.map((r, i) => (
        <div key={i} data-depth={40 + i * 14} className={`absolute aspect-square ${r.pos}`}>
          <div className="float relative h-full w-full" style={{ animationDelay: r.delay }}>
            <Image src={`/sky/rock${r.n}.webp`} alt="" fill sizes="220px" className="object-contain" />
          </div>
        </div>
      )
      )}
    </div>
  );
}
