"use client";

import gsap from "gsap";
import type { MouseEvent } from "react";

const skills = ["Flutter", "Dart", "Bloc", "Cubit", "MVVM", "Firebase", "REST APIs", "SQLite", "Hive", "Google Maps", "Geolocator", "Git"];

export function Bubbles() {
  const pop = (e: MouseEvent<HTMLButtonElement>) => {
    gsap.timeline()
      .to(e.currentTarget, { scale: 1.4, autoAlpha: 0, duration: 0.25 })
      .fromTo(e.currentTarget, { scale: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" }, "+=0.8");
  };
  return (
    <div className="mt-10">
      <p className="text-sm text-muted">Pop a bubble.</p>
      <ul className="mt-4 flex flex-wrap items-center gap-4">
        {skills.map((s, i) => (
          <li key={s} className="float" style={{ animationDelay: `${-i * 0.6}s` }}>
            <button type="button" onClick={pop} className="flex size-24 cursor-pointer items-center justify-center rounded-full border border-accent bg-panel p-2 text-center text-sm hover:bg-accent hover:text-ink">{s}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
