"use client";

import { useGSAP } from "@gsap/react";
import { T } from "@/lib/intro-timing";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

/** Stars rushing out of the centre. speed() is read on every frame. */
function startWarp(canvas: HTMLCanvasElement, speed: () => number) {
  const w = (canvas.width = canvas.clientWidth);
  const h = (canvas.height = canvas.clientHeight);
  const c = canvas.getContext("2d")!;
  const max = Math.hypot(w, h) / 2;
  const stars = Array.from({ length: 260 }, () => ({ a: Math.random() * Math.PI * 2, d: Math.random() * max }));
  const color = getComputedStyle(document.documentElement).getPropertyValue("--color-accent");
  let frame = 0;
  const draw = () => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = color;
    const v = speed();
    for (const s of stars) {
      const step = (0.4 + s.d / 120) * v;
      s.d += step;
      if (s.d > max) s.d = Math.random() * 60;
      const x = Math.cos(s.a), y = Math.sin(s.a);
      c.globalAlpha = Math.min(1, s.d / (max * 0.45));
      c.lineWidth = 1 + s.d / max;
      c.beginPath();
      c.moveTo(w / 2 + x * s.d, h / 2 + y * s.d);
      c.lineTo(w / 2 + x * (s.d + step * 4 + 1), h / 2 + y * (s.d + step * 4 + 1));
      c.stroke();
    }
    frame = requestAnimationFrame(draw);
  };
  draw();
  return () => cancelAnimationFrame(frame);
}

const orbit = ["Flutter", "Dart", "Firebase", "SQLite", "Maps", "Bloc"];

/** Splash: warp jump, skills in orbit, progress ring around the logo. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Logo intro: centre, then into the tab bar.
      const mark = document.querySelector<HTMLElement>("[data-mark]")!;
      const logo = document.getElementById("logo"); // your navbar logo
      const delta = () => {
        if (!logo) return { autoAlpha: 0 };
        const a = logo.getBoundingClientRect();
        const b = mark.getBoundingClientRect();
        return { x: a.left + a.width / 2 - b.left - b.width / 2, y: a.top + a.height / 2 - b.top - b.height / 2, scale: a.width / b.width };
      };
      const to = delta();
      const count = document.querySelector<HTMLElement>("[data-count]")!;
      const overlay = document.querySelector<HTMLElement>("[data-intro]")!;
      const warp = { speed: 0.5 };
      const load = { n: 0 };
      const stop = startWarp(document.querySelector<HTMLCanvasElement>("[data-warp]")!, () => warp.speed);

      // the page's own animations wait until the splash is gone, so it runs smoothly
      const root_ = document.documentElement;
      root_.dataset.splash = "1";

      const intro = gsap.timeline();
      intro
        .from(mark, { autoAlpha: 0, scale: 0.3, duration: T.markIn, ease: "back.out(2)" })
        .from("[data-system]", { autoAlpha: 0, scale: 0.4, duration: T.systemIn, ease: "power3.out" }, T.systemAt)
        .from("[data-planet]", { autoAlpha: 0, duration: T.planetIn, stagger: T.planetStagger }, T.planetAt)
        .from("[data-char]", { autoAlpha: 0, y: 24, duration: T.charIn, stagger: T.charStagger }, T.charAt)
        .to("[data-orbit]", { rotation: 60, duration: T.orbitDuration, ease: "none" }, T.orbitAt)
        .fromTo("[data-planet]", { rotation: (i) => -i * 60 }, { rotation: (i) => -(i * 60 + 60), duration: T.orbitDuration, ease: "none", immediateRender: true }, T.orbitAt)
        .to("[data-ring]", { strokeDashoffset: 0, duration: T.loadDuration, ease: "power2.out" }, T.loadAt)
        .to(load, { n: 100, duration: T.loadDuration, ease: "power2.out", onUpdate: () => { count.textContent = `${Math.round(load.n)}%`; } }, T.loadAt)
        // jump: stars stretch, the system flies past, the logo goes to the corner
        .to(warp, { speed: 12, duration: T.warpDuration, ease: "power2.in" }, T.warpAt)
        .to("[data-system]", { scale: 3.5, autoAlpha: 0, duration: T.systemOutDuration, ease: "power3.in" }, T.systemOutAt)
        .to("[data-title]", { autoAlpha: 0, y: 30, duration: T.titleOutDuration }, T.titleOutAt)
        .to(mark, { ...to, duration: T.markMoveDuration, ease: "power4.inOut" }, T.markMoveAt)
        .to(["[data-veil]", "[data-warp]"], { autoAlpha: 0, duration: T.veilDuration }, T.veilAt)
        .add(() => { stop(); delete root_.dataset.splash; })
        .set(overlay, { display: "none" });

      gsap.utils.toArray<HTMLElement>("[data-enter]").forEach((el) => {
        intro.from(el, { autoAlpha: 0, y: 40, duration: T.enterDuration, ease: "power3.out" }, T.enterAt + Number(el.dataset.enter));
      });

      // Click the splash to hurry it up.
      const skip = () => { intro.timeScale(5); };
      overlay.addEventListener("click", skip);

      return () => { stop(); overlay.removeEventListener("click", skip); delete root_.dataset.splash; };
    });
    return () => mm.revert();
  });

  return (
    <div ref={root} data-intro aria-hidden="true" className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden motion-reduce:hidden">
      <div data-veil className="absolute inset-0 bg-ink" />
      <canvas data-warp className="absolute inset-0 h-full w-full" />

      <div data-system className="absolute size-[min(84vmin,460px)]">
        <div className="absolute inset-0 rounded-full border border-dashed border-line" />
        <div data-orbit className="absolute inset-0">
          {orbit.map((name, i) => (
            <span key={name} className="absolute inset-0" style={{ transform: `rotate(${i * 60}deg)` }}>
              <span data-planet className="absolute left-1/2 top-0 -ml-10 -mt-4 flex h-8 w-20 items-center justify-center rounded-full border border-accent bg-ink text-xs">{name}</span>
            </span>
          ))}
        </div>
        <svg viewBox="0 0 200 200" className="absolute inset-[22%] -rotate-90 fill-none">
          <circle cx="100" cy="100" r="92" className="stroke-line" strokeWidth="3" />
          <circle data-ring cx="100" cy="100" r="92" pathLength={1} className="stroke-accent" strokeWidth="6" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />
        </svg>
      </div>

      <span data-mark className="relative text-7xl font-black md:text-8xl">M<span className="text-accent">S</span></span>

      <div data-title className="absolute inset-x-0 bottom-[4vh] text-center">
        <p className="mx-auto text-2xl font-black uppercase tracking-[0.3em]">
          {[..."Mohamed Saqr"].map((c, i) => (<span key={i} data-char className="inline-block whitespace-pre">{c}</span>))}
        </p>
        <p className="mx-auto mt-2 text-sm text-muted">Flutter developer · <span data-count>0%</span></p>
      </div>
    </div>
  );
}