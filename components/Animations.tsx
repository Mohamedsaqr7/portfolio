"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Animations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Cards tilt toward the cursor and light up under it. Click a phone to spin it.
      const off: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
        const phone = card.querySelector<HTMLElement>("[data-phone] > div")!;
        gsap.set(phone, { transformPerspective: 900 });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
          gsap.to(phone.firstElementChild, { x: ((e.clientX - r.left) / r.width - 0.5) * 16, y: ((e.clientY - r.top) / r.height - 0.5) * 16, duration: 0.4 });
        };
        const spin = () => gsap.to(phone, { rotationY: "+=360", duration: 0.9, ease: "power2.inOut", overwrite: true });
        card.addEventListener("pointermove", move);
        phone.addEventListener("click", spin);
        off.push(() => { card.removeEventListener("pointermove", move); phone.removeEventListener("click", spin); });
      });

      // Scroll progress line under the tab bar.
      gsap.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // Section titles unmask as you scroll.
      gsap.utils.toArray<HTMLElement>("main h2, footer h2").forEach((h) => {
        gsap.fromTo(h, { clipPath: "inset(-20% 100% -20% 0%)" }, {
          clipPath: "inset(-20% 0% -20% 0%)", ease: "none",
          scrollTrigger: { trigger: h, start: "top 92%", end: "top 60%", scrub: true },
        });
      });

      // Project containers: phone enters its own way, text follows line by line.
      const from = [{ x: -120 }, { y: -160, rotate: -8 }, { scale: 0.6 }, { y: 220 }, { y: 140 }, { x: 120 }, { rotate: 14, x: 80 }];
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card, i) => {
        const q = gsap.utils.selector(card);
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 70%" } });
        tl.from(q("[data-phone]"), { autoAlpha: 0, ...from[i % from.length], duration: 1, ease: "power3.out" })
          .from(q("[data-text]"), { autoAlpha: 0, x: -30, duration: 0.6, stagger: 0.12, ease: "power3.out" }, 0.15);
        if (q("[data-pop]").length) tl.from(q("[data-pop]"), { autoAlpha: 0, scale: 0.4, duration: 0.45, stagger: 0.14, ease: "power3.out" }, 0.5);
        if (q("[data-route]").length) gsap.fromTo(q("[data-route]"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: card, start: "top 80%", end: "center 45%", scrub: true } });
        if (q("[data-receipt]").length) gsap.from(q("[data-receipt]"), { yPercent: -100, duration: 1.6, ease: "steps(14)", scrollTrigger: { trigger: card, start: "top 70%" } });
      });

      // Timeline: the line draws with scroll, each step slides in.
      gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#journey ol", start: "top 75%", end: "bottom 60%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
        gsap.from(step, { autoAlpha: 0, x: 60, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: step, start: "top 82%" } });
      });

      // Everything else: fade and rise.
      const rest = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(rest, { autoAlpha: 0, y: 40 });
      ScrollTrigger.batch(rest, { start: "top 85%", once: true, onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }) });
      return () => { off.forEach((f) => f()); };
    });
    return () => mm.revert();
  });
  return null;
}