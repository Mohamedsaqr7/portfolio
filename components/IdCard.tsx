"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState, type PointerEvent } from "react";
import { GlassName, VenomLayers, useCardReveal } from "./CardReveal";
import { T } from "@/lib/intro-timing";
import { Portrait } from "./Portrait";

const CV = "https://drive.google.com/file/d/1Ea3UGIXrRwimjJpHiqIwJnVFnCQJrxdC/view?usp=sharing";

const details = [
  ["Based in", "Mansoura, Egypt"],
  ["Now", "TechnoWebMasr, since April 2026"],
  ["Freelance", "Since 2024"],
  ["Degree", "Computer Science, M.E.T Academy"],
  ["Stack", "Flutter, Dart, Bloc, Firebase, SQLite"],
];

/** ID card on a lanyard. Drag to pull it, let go and it springs back. Click to flip. */
export function IdCard() {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const [flipped, setFlipped] = useState(false);

  useCardReveal(root);

  /** Keep both lanyard straps attached to the clip wherever the card is. */
  const rope = () => {
    const x = Number(gsap.getProperty(card.current, "x"));
    const y = Number(gsap.getProperty(card.current, "y"));
    root.current?.querySelectorAll<SVGLineElement>("[data-strap]").forEach((l) => {
      l.setAttribute("x2", String(180 + x));
      l.setAttribute("y2", String(62 + y));
    });
    root.current?.querySelectorAll<SVGGElement>("[data-strap-loop]").forEach((g) => {
      g.setAttribute("transform", `translate(${x} ${y})`);
    });
  };

  useGSAP(() => {
    gsap.set(card.current, { transformOrigin: "50% 0" });
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(card.current, { x: 90, y: -90, rotation: -14 },
        { x: 0, y: 0, rotation: 0, duration: T.cardEntranceDuration, delay: T.cardEntranceDelay, ease: "elastic.out(1, 0.35)", onUpdate: rope });
    });
    return () => mm.revert();
  }, { scope: root });

  const down = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    gsap.killTweensOf(card.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, ox: Number(gsap.getProperty(card.current, "x")), oy: Number(gsap.getProperty(card.current, "y")), moved: false };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 6) d.moved = true;
    const x = gsap.utils.clamp(-260, 260, d.ox + dx);
    gsap.set(card.current, { x, y: gsap.utils.clamp(-60, 220, d.oy + dy), rotation: x / -14 });
    rope();
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (!d.moved && e.type === "pointerup") setFlipped((f) => !f);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(card.current, { x: 0, y: 0, rotation: 0, duration: calm ? 0 : 1.6, ease: "elastic.out(1, 0.3)", onUpdate: rope });
  };

  const face = "absolute inset-0 overflow-hidden rounded-3xl border border-accent bg-panel [backface-visibility:hidden] [transition:visibility_0s_.35s]";

  return (
    <div ref={root} className="relative z-20 mx-auto h-[640px] w-[360px] max-w-full select-none">
      <svg aria-hidden="true" viewBox="0 0 360 660" className="pointer-events-none absolute left-1/2 top-0 h-[660px] w-[360px] -translate-x-1/2 overflow-visible max-md:[clip-path:inset(0_-100%_-100%_-100%)]">
        <g className="blur-[5px] max-md:hidden">
          <line data-strap x1="100" y1="-130" x2="180" y2="62" className="stroke-accent/35" strokeWidth="20" />
          <line data-strap x1="260" y1="-130" x2="180" y2="62" className="stroke-accent/25" strokeWidth="20" />
        </g>
        <line data-strap x1="100" y1="-130" x2="180" y2="62" className="stroke-accent/80 max-md:hidden" strokeWidth="14" />
        <line data-strap x1="260" y1="-130" x2="180" y2="62" className="stroke-accent/50 max-md:hidden" strokeWidth="14" />
        <line data-strap x1="100" y1="-130" x2="180" y2="62" stroke="#0a1026" strokeWidth="10" className="max-md:hidden" />
        <line data-strap x1="260" y1="-130" x2="180" y2="62" stroke="#0a1026" strokeWidth="10" className="max-md:hidden" />
        <line data-strap x1="100" y1="-130" x2="180" y2="62" className="stroke-accent/80 max-md:hidden" strokeWidth="1.5" strokeDasharray="5 9" />
        <line data-strap x1="260" y1="-130" x2="180" y2="62" className="stroke-accent/60 max-md:hidden" strokeWidth="1.5" strokeDasharray="5 9" />
        <g data-strap-loop className="hidden max-md:block">
          <ellipse cx="180" cy="37" rx="18" ry="25" fill="none" stroke="var(--color-accent)" strokeWidth="8" opacity=".3" />
          <ellipse cx="180" cy="37" rx="18" ry="25" fill="none" stroke="var(--color-accent)" strokeWidth="4" />
          <ellipse cx="180" cy="37" rx="18" ry="25" fill="none" stroke="#0a1026" strokeWidth="2" />
        </g>
      </svg>

      <div ref={card} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onDragStart={(e) => e.preventDefault()}
        tabIndex={0} role="group" aria-label="ID card. Press Enter to flip it."
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
          e.preventDefault();
          setFlipped((f) => !f);
        }}
        className="absolute left-1/2 top-[96px] -ml-[155px] h-[450px] w-[310px] cursor-grab touch-pan-y [perspective:1200px] active:cursor-grabbing">
        <svg aria-hidden="true" viewBox="0 0 56 64" className="pointer-events-none absolute -top-11 left-1/2 z-20 h-16 w-14 -translate-x-1/2 [filter:drop-shadow(0_4px_8px_rgb(0_0_0/.6))]">
          <defs>
            <linearGradient id="clip-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5b6d9c" />
              <stop offset="0.35" stopColor="#202b4d" />
              <stop offset="0.7" stopColor="#384770" />
              <stop offset="1" stopColor="#111a33" />
            </linearGradient>
          </defs>
          <circle cx="28" cy="10" r="7.5" fill="none" stroke="url(#clip-metal)" strokeWidth="4" />
          <path d="M22 7a7.5 7.5 0 0 1 7-4" fill="none" stroke="var(--color-accent)" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
          <rect x="22" y="16" width="12" height="9" rx="3" fill="url(#clip-metal)" stroke="var(--color-accent)" strokeWidth="1.2" />
          <rect x="13" y="23" width="30" height="31" rx="8" fill="url(#clip-metal)" stroke="var(--color-accent)" strokeWidth="1.5" />
          <rect x="20" y="30" width="16" height="17" rx="5" fill="var(--color-ink)" stroke="var(--color-accent)" strokeWidth="1" opacity=".95" />
          <path d="M36 31v15" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity=".9" />
          <circle cx="28" cy="27" r="1.8" fill="var(--color-accent)" />
          <path d="M17 29v18" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity=".35" />
          <rect x="24" y="52" width="8" height="10" rx="3" fill="url(#clip-metal)" stroke="var(--color-accent)" strokeWidth="1.2" />
        </svg>
        <div className={`relative h-full w-full [transform-style:preserve-3d] motion-safe:transition-transform motion-safe:duration-700 ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
          <div className={`${face} ${flipped ? "invisible" : "visible"}`}>
            <span aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-2.5 w-16 -translate-x-1/2 rounded-full border border-accent/70 bg-ink shadow-[inset_0_1px_3px_rgb(0_0_0/.9)]" />
            <p className="bg-accent pb-3 pt-7 text-center text-xs font-black uppercase tracking-[0.3em] text-ink">Developer ID</p>
            <div className="relative mx-auto mt-4 h-[300px] w-[250px] overflow-hidden rounded-t-full bg-ink shadow-[0_14px_34px_rgb(0_0_0/.55)]">
              <Portrait />
              <VenomLayers covered={false} />
            </div>
            <div className="relative z-10 px-4 pt-3 text-center">
              <GlassName name="SOFTWARE ENGINEER" className="text-[0.72rem] font-semibold tracking-[0.26em] text-paper" />
              <p data-role className="mx-auto mt-2 text-xs tracking-wide text-muted">Flutter developer</p>
            </div>
          </div>

          <div className={`${face} flex flex-col [transform:rotateY(180deg)] ${flipped ? "visible" : "invisible"}`}>
            <p className="bg-accent pb-3 pt-7 text-center text-xs font-black uppercase tracking-[0.3em] text-ink">Details</p>
            <dl className="flex-1 space-y-4 px-6 pt-6">
              {details.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-widest text-accent">{k}</dt>
                  <dd className="text-sm">{v}</dd>
                </div>
              ))}
            </dl>
            <a href={CV} target="_blank" rel="noreferrer" className="mx-6 mb-6 inline-flex min-h-11 items-center justify-center rounded-full bg-accent font-black text-ink">View CV</a>
          </div>
        </div>
      </div>

    </div>
  );
}
