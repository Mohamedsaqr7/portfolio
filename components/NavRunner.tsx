"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function NavRunner() {
  const runner = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = runner.current;
      const host = el?.closest("nav") ?? null;
      if (!host || !el) return;
      const links = gsap.utils.toArray<HTMLAnchorElement>("a[data-nav]", host);
      if (!links.length) return;

      const body = el.querySelector<SVGGElement>("[data-runner-body]");
      const legA = el.querySelector<SVGGElement>("[data-leg-a]");
      const legB = el.querySelector<SVGGElement>("[data-leg-b]");
      const trail = el.querySelector<SVGGElement>("[data-trail]");
      const byHref = new Map(links.map((l) => [l.getAttribute("href"), l]));
      const list = host.querySelector("ul");
      const desktop = window.matchMedia("(min-width: 768px)");

      let active = "#home";
      let hovering = false;
      let moveTween: gsap.core.Tween | undefined;
      let hopTween: gsap.core.Tween | undefined;
      let cycle: gsap.core.Timeline | undefined;

      const xFor = (link: HTMLAnchorElement) => {
        const a = link.getBoundingClientRect();
        const n = host.getBoundingClientRect();
        return gsap.utils.clamp(24, n.width - 24, a.left + a.width / 2 - n.left) - 24;
      };
      const yFor = (link: HTMLAnchorElement) => {
        const a = link.getBoundingClientRect();
        const n = host.getBoundingClientRect();
        return a.bottom - n.top - 22;
      };

      const stopCycle = () => {
        cycle?.kill();
        cycle = undefined;
        if (legA && legB) gsap.set([legA, legB], { rotation: 0 });
        if (trail) gsap.to(trail, { opacity: 0, duration: 0.2 });
      };

      const go = (href: string, hurry = false) => {
        const link = byHref.get(href);
        if (!link) return;
        const x = xFor(link);
        const y = yFor(link);
        const startX = Number(gsap.getProperty(el, "x"));
        const startY = Number(gsap.getProperty(el, "y"));
        const dist = Math.hypot(x - startX, y - startY);
        if (dist < 2) return;
        const dur = hurry ? gsap.utils.clamp(0.28, 0.65, dist / 440) : gsap.utils.clamp(0.5, 1.05, dist / 320);
        const dir = x >= startX ? 1 : -1;

        moveTween?.kill();
        hopTween?.kill();
        gsap.set(el, { scaleX: dir });
        moveTween = gsap.to(el, { x, y, duration: dur, ease: "power2.inOut", onComplete: stopCycle, overwrite: "auto" });
        if (body) {
          hopTween = gsap.to(body, {
            y: dist > 180 ? -11 : -6,
            rotation: dir * 6,
            duration: dur / 2,
            ease: "sine.out",
            yoyo: true,
            repeat: 1,
            onComplete: () => gsap.set(body, { y: 0, rotation: 0 }),
          });
        }
        if (!cycle && legA && legB) {
          cycle = gsap.timeline({ repeat: -1 })
            .to(legA, { rotation: -18, duration: 0.11, ease: "power1.inOut" }, 0)
            .to(legB, { rotation: 18, duration: 0.11, ease: "power1.inOut" }, 0)
            .to(legA, { rotation: 18, duration: 0.11, ease: "power1.inOut" }, 0.11)
            .to(legB, { rotation: -18, duration: 0.11, ease: "power1.inOut" }, 0.11);
          if (trail) gsap.to(trail, { opacity: 0.85, duration: 0.15 });
        }
      };

      const markActive = (href: string) => {
        active = href;
        links.forEach((l) => {
          if (l.getAttribute("href") === href) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      };

      const pickActive = () => {
        const line = window.innerHeight * 0.4;
        let next = links[0].getAttribute("href")!;
        for (const l of links) {
          const href = l.getAttribute("href")!;
          const section = document.querySelector<HTMLElement>(href);
          if (section && section.getBoundingClientRect().top <= line) next = href;
        }
        if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) next = "#contact";
        return next;
      };

      const onScroll = () => {
        const next = pickActive();
        if (next === active) return;
        markActive(next);
        if (!hovering) go(next);
      };

      const enter = (e: Event) => {
        hovering = true;
        go((e.currentTarget as HTMLAnchorElement).getAttribute("href")!, true);
      };
      const leave = () => {
        hovering = false;
        go(active, true);
      };
      const click = (e: Event) => {
        const href = (e.currentTarget as HTMLAnchorElement).getAttribute("href")!;
        markActive(href);
        go(href, true);
      };

      links.forEach((l) => {
        l.addEventListener("pointerenter", enter);
        l.addEventListener("pointerleave", leave);
        l.addEventListener("focus", enter);
        l.addEventListener("blur", leave);
        l.addEventListener("click", click);
      });

      const sync = () => {
        const link = byHref.get(active);
        if (!link) return;
        moveTween?.kill();
        gsap.set(el, { x: xFor(link), y: yFor(link) });
      };
      const ro = new ResizeObserver(sync);
      ro.observe(host);
      const onResize = () => {
        gsap.set(el, { scale: desktop.matches ? 1 : 0.72 });
        sync();
      };
      window.addEventListener("resize", onResize);
      window.addEventListener("scroll", onScroll, { passive: true });
      list?.addEventListener("scroll", sync, { passive: true });
      desktop.addEventListener("change", onResize);

      onResize();
      onScroll();
      gsap.set(el, { opacity: 1 });

      return () => {
        moveTween?.kill();
        hopTween?.kill();
        cycle?.kill();
        links.forEach((l) => {
          l.removeEventListener("pointerenter", enter);
          l.removeEventListener("pointerleave", leave);
          l.removeEventListener("focus", enter);
          l.removeEventListener("blur", leave);
          l.removeEventListener("click", click);
          l.removeAttribute("aria-current");
        });
        ro.disconnect();
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onScroll);
        list?.removeEventListener("scroll", sync);
        desktop.removeEventListener("change", onResize);
      };
    });
    return () => mm.revert();
  }, { scope: runner });

  return (
    <div ref={runner} data-nav-runner aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-0 opacity-0 motion-reduce:hidden">
      <svg viewBox="0 0 48 30" className="block h-[30px] w-[48px] overflow-visible">
        <defs>
          <linearGradient id="runner-suit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b2b55" />
            <stop offset="1" stopColor="#0a1026" />
          </linearGradient>
          <linearGradient id="runner-board" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".25" />
            <stop offset=".5" stopColor="var(--color-accent)" />
            <stop offset="1" stopColor="var(--color-accent)" stopOpacity=".25" />
          </linearGradient>
        </defs>
        <g data-trail opacity="0">
          <circle cx="3" cy="22" r="1.6" fill="var(--color-accent)" opacity=".8" />
          <circle cx="8" cy="24" r="1.1" fill="var(--color-accent)" opacity=".5" />
          <circle cx="1" cy="19" r="1" fill="#fff" opacity=".7" />
        </g>
        <ellipse cx="26" cy="27" rx="16" ry="2.5" fill="var(--color-accent)" opacity=".3" />
        <g data-runner-body>
          <path d="M14 25 Q26 29 40 24 L38 21 Q26 24 16 22 Z" fill="url(#runner-board)" />
          <g data-leg-a style={{ transformOrigin: "25px 20px" }}>
            <path d="M24 19 L21 23 L24 24 L27 20" fill="url(#runner-suit)" stroke="var(--color-accent)" strokeWidth=".7" />
          </g>
          <g data-leg-b style={{ transformOrigin: "30px 20px" }}>
            <path d="M30 19 L33 23 L30 24 L27 20" fill="url(#runner-suit)" stroke="var(--color-accent)" strokeWidth=".7" />
          </g>
          <path d="M22 12 Q26 10 30 12 L31 19 L23 19 Z" fill="url(#runner-suit)" stroke="var(--color-accent)" strokeWidth=".8" />
          <path d="M24 13 L20 17" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M29 13 L34 15" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="27" cy="8" r="4.6" fill="url(#runner-suit)" stroke="var(--color-accent)" strokeWidth=".9" />
          <path d="M27.5 5.5 Q31 6 31 9 L28 9.5 Z" fill="var(--color-accent)" opacity=".95" />
          <path d="M22 5 L24 2" stroke="var(--color-accent)" strokeWidth="1" strokeLinecap="round" opacity=".7" />
        </g>
      </svg>
    </div>
  );
}
