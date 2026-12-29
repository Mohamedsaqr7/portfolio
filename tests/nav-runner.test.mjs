import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Nav exposes all six accessible links and mounts the runner", () => {
  const nav = src("components/Nav.tsx");
  for (const [label, href] of [
    ["Home", "#home"], ["Work", "#work"], ["What I do", "#skills"],
    ["Journey", "#journey"], ["About", "#about"], ["Contact", "#contact"],
  ]) {
    assert.match(nav, new RegExp(`\\["${label}", "${href}"\\]`));
  }
  assert.match(nav, /data-nav className="link !no-underline" href=\{href\}>\{name\}/);
  assert.match(nav, /<NavRunner \/>/);
  assert.match(nav, /<a href="#home" id="logo"/);
  assert.match(nav, /circleSwap\(e\.currentTarget, apply\)/);
});

test("NavRunner follows real link positions and reacts to hover, focus, click and active section", () => {
  const runner = src("components/NavRunner.tsx");
  assert.match(runner, /getBoundingClientRect\(\)/);
  assert.match(runner, /pointerenter.*enter|addEventListener\("pointerenter", enter\)/);
  assert.match(runner, /addEventListener\("focus", enter\)/);
  assert.match(runner, /addEventListener\("click", click\)/);
  assert.match(runner, /new ResizeObserver/);
  assert.match(runner, /gsap\.to\(el, \{ x, y, duration: dur/);
  assert.match(runner, /addEventListener\("scroll", onScroll, \{ passive: true \}\)/);
  assert.match(runner, /aria-current/);
});

test("NavRunner parks on the active tab without idle wandering, respects reduced motion and cleans up", () => {
  const runner = src("components/NavRunner.tsx");
  assert.match(runner, /prefers-reduced-motion: no-preference/);
  assert.match(runner, /motion-reduce:hidden/);
  assert.match(runner, /pointer-events-none/);
  assert.doesNotMatch(runner, /gsap\.ticker/);
  assert.doesNotMatch(runner, /delayedCall/);
  assert.match(runner, /closest\("nav"\)/);
  assert.match(runner, /return \(\) => mm\.revert\(\)/);
  assert.match(runner, /removeEventListener\("pointerenter", enter\)/);
  assert.match(runner, /removeEventListener\("scroll", onScroll\)/);
  assert.match(runner, /ro\.disconnect\(\)/);
});
