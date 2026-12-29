import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Hero keeps Mohamed Saqr as the dominant branding with the venom reveal", () => {
  const hero = src("components/Hero.tsx");
  assert.match(hero, /aria-label="Mohamed Saqr"/);
  assert.match(hero, /<Letters text="Mohamed" \/>/);
  assert.match(hero, /<Letters text="Saqr" \/>/);
  assert.match(hero, /text-\[clamp\(3\.6rem,10vw,8\.5rem\)\] font-black uppercase text-accent/);
  assert.match(hero, /<VenomLayers \/>/);
  assert.match(hero, /useHeroVenom\(name\)/);
});

test("ID Card replaces the nameplate with SOFTWARE ENGINEER inside the glass container", () => {
  const card = src("components/IdCard.tsx");
  assert.doesNotMatch(card, /Mohamed Saqr/i);
  assert.match(card, /<GlassName name="SOFTWARE ENGINEER" className="text-\[0\.72rem\] font-semibold tracking-\[0\.26em\] text-paper" \/>/);
  assert.match(card, /data-role[\s\S]*Flutter developer/);
});

test("ID Card interactions, portrait reveal, lanyard and clip remain intact", () => {
  const card = src("components/IdCard.tsx");
  assert.match(card, /useCardReveal\(root\)/);
  assert.match(card, /<Portrait \/>/);
  assert.match(card, /<VenomLayers covered=\{false\} \/>/);
  assert.match(card, /setFlipped\(\(f\) => !f\)/);
  assert.match(card, /onPointerDown=\{down\} onPointerMove=\{move\} onPointerUp=\{up\}/);
  assert.match(card, /data-strap/);
  assert.match(card, /clip-metal/);
});
