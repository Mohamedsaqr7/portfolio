"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { NavRunner } from "./NavRunner";

const pages = [["Home", "#home"], ["Work", "#work"], ["What I do", "#skills"], ["Journey", "#journey"], ["About", "#about"], ["Contact", "#contact"]];

/** The new theme grows as a circle from the button. Browsers without view transitions swap instantly. */
function circleSwap(from: HTMLElement, apply: () => void) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
  const r = from.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => flushSync(apply)).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

export function Nav() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === "light"), []);
  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = !light;
    const apply = () => {
      setLight(next);
      document.documentElement.dataset.theme = next ? "light" : "dark";
    };
    circleSwap(e.currentTarget, apply);
  };
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 top-0 z-30 flex flex-wrap items-center justify-between gap-x-6 border-b border-line bg-ink px-5 md:px-12">
      <span data-progress aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-accent" />
      <NavRunner />
      <a href="#home" id="logo" aria-label="Mohamed Saqr, home" className="flex min-h-14 items-center text-2xl font-black">M<span className="text-accent">S</span></a>
      <button type="button" onClick={toggle} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} className="order-2 flex size-11 items-center justify-center rounded-full border border-line hover:border-accent hover:text-accent md:order-3">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
          {light ? <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19" /></>}
        </svg>
      </button>
      <ul className="order-3 flex w-full justify-between gap-4 overflow-x-auto text-sm md:order-2 md:ml-auto md:w-auto md:gap-8">
        {pages.map(([name, href]) => (
          <li key={href} className="relative z-10 whitespace-nowrap"><a data-nav className="link !no-underline" href={href}>{name}</a></li>
        ))}
      </ul>
    </nav>
  );
}
