"use client";

import gsap from "gsap";
import { useEffect, useRef, useState, type FormEvent } from "react";

const tips: Record<string, string> = {
  home: "Hi, I'm Byte. Pull my ID card, or click it to flip.",
  work: "Seven apps. Click a phone to spin it.",
  skills: "Go on, pop a bubble. Ask me about AI tools too.",
  journey: "Scroll to draw the timeline.",
  about: "The short version of Mohamed.",
  contact: "Email is the fastest way to reach him.",
};

// Fixed answers. This is a guide, not an AI model.
const answers = [
  { q: "What has he built?", keys: ["built", "app", "project", "work"], a: "Fleet tracking, an offline point of sale, two ride-hailing apps, booking, a travel CRM and pharmacy ordering.", to: "work" },
  { q: "What are his skills?", keys: ["skill", "tech", "stack", "flutter"], a: "Flutter, Dart, Bloc and Cubit, Clean Architecture, Firebase, SQLite, Google Maps.", to: "skills" },
  { q: "Experience?", keys: ["experience", "job", "study", "degree"], a: "Flutter developer at TechnoWebMasr since April 2026, freelance since 2024, CS degree 2024.", to: "journey" },
  { q: "How do I contact him?", keys: ["contact", "email", "hire", "cv"], a: "Email mmdsakr942@gmail.com. The CV button is at the top.", to: "contact" },
  { q: "Does he use AI tools?", keys: ["ai tool", "use ai", "using ai", "claude", "chatgpt", "opencode", "automation", "الذكاء", "ذكاء", "الai"], a: "Yes — he uses AI tools (Claude, ChatGPT, OpenCode) in his daily Flutter workflow: scaffolding, debugging, code review, tests and docs, while owning the architecture and final code.", to: "skills" },
];

export function Bot() {
  const bot = useRef<HTMLDivElement>(null);
  const [section, setSection] = useState("home");
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState("");
  const [bubble, setBubble] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setSection(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(tips).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  // A little flight every time the section changes, then the tip shows for a few seconds.
  useEffect(() => {
    setBubble(true);
    const t = setTimeout(() => setBubble(false), 5000);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.timeline().to(bot.current, { x: -90, y: -130, rotate: -16, duration: 0.6, ease: "power2.out" }).to(bot.current, { x: 0, y: 0, rotate: 0, duration: 0.8, ease: "power2.inOut" });
    }
    return () => clearTimeout(t);
  }, [section]);

  const answer = (item?: (typeof answers)[number]) => {
    setReply(item ? item.a : "I only know a few things. Try one of the buttons.");
    if (item) document.getElementById(item.to)?.scrollIntoView({ behavior: "smooth" });
  };
  const ask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = String(new FormData(e.currentTarget).get("q")).toLowerCase();
    answer(answers.find((a) => a.keys.some((k) => text.includes(k))));
    e.currentTarget.reset();
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
      {open ? (
        <div role="dialog" aria-label="Byte, the site guide" className="w-[min(85vw,320px)] space-y-3 rounded-3xl rounded-br-none border-2 border-accent bg-ink p-4 text-sm">
          <p aria-live="polite">{reply || "Ask me about Mohamed."}</p>
          <div className="flex flex-wrap gap-2">
            {answers.map((a) => (<button key={a.q} type="button" onClick={() => answer(a)} className="cursor-pointer rounded-full border border-line px-3 py-2 hover:border-accent">{a.q}</button>))}
          </div>
          <form onSubmit={ask} className="flex gap-2">
            <input name="q" aria-label="Your question" placeholder="Type a question" className="min-w-0 flex-1 rounded-full border border-line bg-panel px-4 py-2" />
            <button className="cursor-pointer rounded-full bg-accent px-4 font-black text-ink">Ask</button>
          </form>
        </div>
      ) : (
        bubble && <p className="max-w-56 rounded-3xl rounded-br-none border-2 border-accent bg-ink px-4 py-3 text-sm">{tips[section]}</p>
      )}
      <div ref={bot}>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close the guide" : "Open the guide"} className="float block cursor-pointer">
          <svg aria-hidden="true" viewBox="0 0 80 96" className="w-16 md:w-20">
            <path d="M28 76 Q40 108 52 76 Z" className="fill-accent opacity-60" />
            <path d="M40 4v12" className="stroke-accent" strokeWidth="3" />
            <circle cx="40" cy="5" r="4" className="fill-accent" />
            <rect x="10" y="16" width="60" height="42" rx="20" className="fill-panel stroke-accent" strokeWidth="3" />
            <rect x="19" y="27" width="42" height="19" rx="9" className="fill-ink" />
            <circle cx="31" cy="36" r="4" className="fill-accent" />
            <circle cx="49" cy="36" r="4" className="fill-accent" />
            <rect x="24" y="60" width="32" height="18" rx="8" className="fill-panel stroke-accent" strokeWidth="3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
