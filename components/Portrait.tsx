"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

export function Portrait() {
  const box = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLDivElement>(null);
  const [all, setAll] = useState(false);
  const move = (e: PointerEvent) => {
    const el = box.current!;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    el.style.setProperty("--r", "68px");
    el.style.setProperty("--o", "1");
    if (aura.current) aura.current.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
  };
  const leave = () => {
    const el = box.current!;
    el.style.setProperty("--r", "0px");
    el.style.setProperty("--o", "0");
  };
  const img = "object-cover object-bottom";
  const at = "circle var(--r, 0px) at var(--x, 50%) var(--y, 30%)";
  const soft = `radial-gradient(${at}, #000 55%, transparent 100%)`;
  return (
    <div ref={box} data-portrait onPointerMove={move} onPointerDown={move} onPointerLeave={leave} className="relative h-full w-full">
      <div data-port className="absolute inset-0">
        <Image src="/port.png" alt="Portrait of Mohamed Saqr" fill loading="eager" fetchPriority="high" sizes="(min-width: 768px) 42vw, 100vw" className={img} />
      </div>
      <div data-reveal aria-hidden="true" className="invisible absolute inset-0 bg-ink opacity-0">
        <Image src="/reveal-card.png" alt="" fill loading="eager" fetchPriority="high" sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top translate-y-[6px]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0" style={{ opacity: all ? 0 : "var(--o, 0)", background: `radial-gradient(${at}, rgb(0 0 0 / .6) 60%, transparent 140%)` }} />
      <div aria-hidden="true" className="absolute inset-0 bg-ink" style={all ? undefined : { opacity: "var(--o, 0)", maskImage: soft, WebkitMaskImage: soft }}>
        <Image src="/reveal-card.png" alt="" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover object-top translate-y-[6px]" />
      </div>
      <div ref={aura} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 h-[440px] w-[440px] will-change-transform" style={{ opacity: all ? 0 : "var(--o, 0)" }}>
        <svg viewBox="-220 -220 440 440" width="440" height="440" className="block">
          <g transform="rotate(-35) scale(.24) translate(0 100)" style={{ filter: "drop-shadow(0 0 3px #3fe6d8) drop-shadow(0 0 7px #3fe6d8)" }} fill="#140d22" stroke="#3fe6d8" strokeWidth="2.2">
            <path d="M-8-118C-5-160 2-190 18-214C16-180 10-145 8-118Z" />
            <rect x="-22" y="-119" width="44" height="10" rx="4" />
            <rect x="-9" y="-109" width="18" height="62" rx="4" />
            <path d="M-9-106l18 14-18 14M9-106l-18 14 18 14" fill="none" />
          </g>
          <g transform="rotate(10) scale(.24) translate(0 100)" style={{ filter: "drop-shadow(0 0 3px #9a5cff) drop-shadow(0 0 7px #9a5cff)" }} fill="#140d22" stroke="#9a5cff" strokeWidth="2.2">
            <path d="M-8-118C-5-160 2-190 18-214C16-180 10-145 8-118Z" />
            <rect x="-22" y="-119" width="44" height="10" rx="4" />
            <rect x="-9" y="-109" width="18" height="62" rx="4" />
            <path d="M-9-106l18 14-18 14M9-106l-18 14 18 14" fill="none" />
          </g>
          <g transform="rotate(50) scale(.24) translate(0 100)" style={{ filter: "drop-shadow(0 0 3px #ff4d9d) drop-shadow(0 0 7px #ff4d9d)" }} fill="#140d22" stroke="#ff4d9d" strokeWidth="2.2">
            <path d="M-8-118C-5-160 2-190 18-214C16-180 10-145 8-118Z" />
            <rect x="-22" y="-119" width="44" height="10" rx="4" />
            <rect x="-9" y="-109" width="18" height="62" rx="4" />
            <path d="M-9-106l18 14-18 14M9-106l-18 14 18 14" fill="none" />
          </g>
        </svg>
      </div>
      <button type="button" aria-pressed={all} onClick={() => setAll(!all)}
        className="sr-only focus:not-sr-only focus:absolute focus:right-0 focus:top-2 focus:bg-ink focus:p-3">
        Hero view
      </button>
    </div>
  );
}
