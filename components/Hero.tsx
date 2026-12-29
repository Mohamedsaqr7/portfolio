"use client";

import { useRef } from "react";
import { Enter } from "./Motion";
import { HeroSky } from "./HeroSky";
import { IdCard } from "./IdCard";
import { useHeroVenom, VenomLayers } from "./CardReveal";

const words = ["Flutter", "Dart", "Bloc", "Cubit", "Clean Architecture", "Firebase", "SQLite", "Google Maps", "Real-time", "Offline-first"];

const Letters = ({ text }: { text: string }) => [...text].map((c, i) => <span key={i} className="letter">{c}</span>);

export function Hero() {
  const name = useRef<HTMLDivElement>(null);
  useHeroVenom(name);

  return (
    <header id="home" className="relative flex min-h-svh flex-col overflow-hidden pt-12 md:pt-1">
      <HeroSky />
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 py-8 md:grid-cols-[1.15fr_0.85fr] md:px-12">
        <div>
          <Enter><p className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-sm"><span className="size-2 rounded-full bg-accent" />Open to Flutter roles, Egypt and remote</p></Enter>
          <Enter delay={0.1}>
            <div ref={name} className="relative mt-6 w-fit">
              <h1 aria-label="Mohamed Saqr" className="leading-[0.9]">
                <span aria-hidden="true" className="block text-[clamp(2.4rem,5.6vw,5.2rem)] font-black uppercase"><Letters text="Mohamed" /></span>
                <span aria-hidden="true" className="block text-[clamp(3.6rem,10vw,8.5rem)] font-black uppercase text-accent"><Letters text="Saqr" /></span>
              </h1>
              <VenomLayers />
            </div>
          </Enter>
          <Enter delay={0.25}>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              <span className="font-medium text-paper">Flutter developer in Mansoura, Egypt.</span> I ship production apps for fleets, shops, ride-hailing and pharmacies — with <span className="text-paper">live location</span>, <span className="text-paper">offline-first data</span> and               <span className="text-paper">published store releases</span>.
            </p>
          </Enter>
          <Enter delay={0.4} className="mt-8 flex flex-wrap gap-4">
            <a href="https://drive.google.com/file/d/1Ea3UGIXrRwimjJpHiqIwJnVFnCQJrxdC/view?usp=sharing" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 font-black text-ink">View CV</a>
            <a href="#work" className="inline-flex min-h-12 items-center rounded-full border border-line px-7 hover:border-accent">See my work</a>
          </Enter>
        </div>
        <Enter delay={0.2}><IdCard /></Enter>
      </div>
      <div aria-hidden="true" className="relative overflow-hidden border-y border-line py-4">
        <div className="marquee flex w-max text-2xl font-black uppercase text-muted">
          {[0, 1].map((n) => (
            <span key={n} className="flex">{words.map((w) => (<span key={w} className="whitespace-nowrap px-5">{w} <span className="pl-8 text-accent">/</span></span>))}</span>
          ))}
        </div>
      </div>
    </header>
  );
}
