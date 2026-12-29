import test from "node:test";
import assert from "node:assert/strict";
import gsap from "gsap";
import { T, counterEnd, splashEnd } from "../lib/intro-timing.ts";

function buildSplash() {
  const load = { n: 0 };
  const warp = { speed: 0.5 };
  const overlay = { opacity: 1 };
  let stopped = false;
  let tl;
  const ctx = gsap.context(() => {
    tl = gsap.timeline({ paused: true })
      .to(load, { n: 100, duration: T.loadDuration, ease: "power2.out" }, T.loadAt)
      .to(warp, { speed: 12, duration: T.warpDuration, ease: "power2.in" }, T.warpAt)
      .add(() => { stopped = true; }, splashEnd)
      .set(overlay, { opacity: 0 }, splashEnd);
  });
  return { ctx, tl, load, warp, overlay, get stopped() { return stopped; } };
}

test("at 100% the warp starts immediately and the overlay hides exactly once", () => {
  const s = buildSplash();

  s.tl.time(counterEnd - 0.01);
  assert.ok(s.load.n < 100);
  assert.equal(s.warp.speed, 0.5);

  s.tl.time(counterEnd);
  assert.equal(Math.round(s.load.n), 100);
  assert.equal(s.warp.speed, 0.5, "warp must begin at the exact counter handoff");

  s.tl.time(counterEnd + 0.1);
  assert.ok(s.warp.speed > 0.5, "warp must accelerate right after counter");

  s.tl.time(splashEnd);
  assert.equal(s.overlay.opacity, 0);
  assert.equal(s.stopped, true);
  s.ctx.revert();
});

test("reverting the GSAP context restores splash state (prevents appear-hide-appear)", () => {
  const s = buildSplash();

  s.tl.time(splashEnd);
  assert.equal(s.overlay.opacity, 0);

  s.ctx.revert();
  assert.equal(s.overlay.opacity, 1, "revert must restore the overlay to visible for a fresh run");
  assert.equal(s.tl.isActive(), false, "revert must kill the old timeline");

  const fresh = buildSplash();
  fresh.tl.time(counterEnd);
  assert.equal(Math.round(fresh.load.n), 100);
  assert.equal(s.load.n, 0, "stale timeline must not drive values after revert");
  fresh.ctx.revert();
});
