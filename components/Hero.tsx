"use client";

import { useRef } from "react";
import { Enter } from "./Motion";
import { HeroSky } from "./HeroSky";
import { IdCard } from "./IdCard";
import { useHeroVenom, VenomLayers, VenomTongue } from "./CardReveal";

const words = ["Flutter", "Dart", "Bloc", "Cubit", "Clean Architecture", "Firebase", "SQLite", "Google Maps", "Real-time", "Offline-first"];

// const capabilities = [
//   ["Live location", "Google Maps, Geolocator, Firebase Realtime Database"],
//   ["Offline-first", "SQLite, local storage, Bluetooth and Wi-Fi printing"],
//   ["Store releases", "Google Play and App Store publishing"],
// ];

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
              <VenomTongue />
              <h1 aria-label="Mohamed Saqr" className="relative z-20 leading-[0.9]">
                <span aria-hidden="true" className="block text-[clamp(2.4rem,5.6vw,5.2rem)] font-black uppercase"><Letters text="Mohamed" /></span>
                <span aria-hidden="true" className="block text-[clamp(3.6rem,10vw,8.5rem)] font-black uppercase text-accent"><Letters text="Saqr" /></span>
              </h1>
              <VenomLayers />
            </div>
          </Enter>
          <Enter delay={0.25}>
            <p className="mt-10 max-w-[34ch] text-xl font-medium leading-snug text-paper md:text-2xl">
              Flutter developer in Mansoura, Egypt, with <span className="text-accent">7 production apps</span> on Google Play and the App Store.
            </p>
            
            {/* <ul className="mt-6 grid max-w-xl gap-3 sm:grid-cols-3">
              {capabilities.map(([title, detail]) => (
                <li key={title} className="border-l-2 border-accent pl-3">
                  <p className="text-sm font-semibold text-paper">{title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">{detail}</p>
                </li>
              ))}
            </ul> */}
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
