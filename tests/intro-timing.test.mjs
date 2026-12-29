import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T, counterEnd, splashEnd, markLand, introCues } from "../lib/intro-timing.ts";

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("counter hands off directly to the warp with no dead pause", () => {
  assert.equal(counterEnd, T.warpAt);
  assert.ok(T.loadDuration > 0);
  assert.ok(T.warpAt > T.loadAt);
});

test("cue order is continuous and the splash stays short", () => {
  const cues = introCues();
  assert.ok(cues.length >= 10);
  for (const c of cues) {
    assert.ok(c.at >= 0, `${c.label} starts before 0`);
    assert.ok(c.end > c.at, `${c.label} has no duration`);
    assert.ok(c.end <= 4, `${c.label} ends too late (${c.end})`);
  }
  assert.ok(T.orbitAt + T.orbitDuration >= counterEnd, "orbit must cover the counter");
  assert.ok(markLand <= splashEnd, "logo must land before the splash hides");
  assert.equal(cues.find((c) => c.label === "counter").end, cues.find((c) => c.label === "warp").at);
});

test("page handoffs overlap the splash exit instead of waiting for a gap", () => {
  assert.ok(T.cardEntranceDelay >= T.warpAt && T.cardEntranceDelay <= splashEnd);
  assert.ok(T.enterAt < splashEnd, "hero content must start entering before the veil clears");
  assert.ok(splashEnd + T.heroVenomDelay < 4, "hero venom must follow promptly");
  assert.ok(splashEnd + T.cardRevealDelay < 4.2, "card venom must follow promptly");
});

test("Intro uses shared timings with no stray hardcoded durations", () => {
  const intro = src("components/Intro.tsx");
  assert.match(intro, /from\s+["']@\/lib\/intro-timing["']/);
  assert.doesNotMatch(intro, /duration:\s*(?:0\.\d+|[1-9](?:\.\d+)?)\b/);
});

test("GSAP matchMedia instances are reverted so Strict Mode cannot double-run timelines", () => {
  for (const file of [
    "components/Intro.tsx",
    "components/IdCard.tsx",
    "components/CardReveal.tsx",
    "components/Animations.tsx",
    "components/HeroSky.tsx",
  ]) {
    const code = src(file);
    assert.match(code, /const mm = gsap\.matchMedia\(\)/, `${file} must store matchMedia`);
    assert.match(code, /return \(\) => mm\.revert\(\)/, `${file} must revert matchMedia on cleanup`);
  }
});

test("splash hides once via GSAP and removes its splash flag", () => {
  const intro = src("components/Intro.tsx");
  assert.match(intro, /\.set\(overlay, \{ display: "none" \}\)/);
  assert.match(intro, /stop\(\); delete root_\.dataset\.splash/);
  assert.match(intro, /return \(\) => \{ stop\(\); overlay\.removeEventListener\("click", skip\); delete root_\.dataset\.splash; \}/);
});
