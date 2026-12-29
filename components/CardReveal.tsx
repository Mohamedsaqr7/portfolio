"use client";

import { T } from "@/lib/intro-timing";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP);

/* ---------- black liquid drawn on a small canvas ---------- */

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.3 + noise(x * 4.3, y * 4.3) * 0.15;

/**
 * The shape is worked out once: every pixel gets the moment the liquid leaves it.
 * Each frame only compares that map with the progress, so it stays cheap on phones.
 * progress 0 = fully covered, 1 = fully gone; it also runs in reverse to close in.
 */
export function createSymbiote(canvas: HTMLCanvasElement, mode: "radial" | "sweep" = "radial") {
  const w = (canvas.width = canvas.clientWidth);
  const h = (canvas.height = canvas.clientHeight);
  const ctx = canvas.getContext("2d")!;
  const n = w * h;
  const leave = new Float32Array(n);
  const gloss = new Float32Array(n);
  const vein = new Float32Array(n);

  const cx = w * 0.5, cy = h * 0.34;
  const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const wx = x + (fbm(x / 38, y / 38) - 0.5) * 46;
      const wy = y + (fbm(x / 38 + 9, y / 38 + 9) - 0.5) * 46;
      const r = Math.hypot(wx - cx, wy - cy) / far;
      const a = Math.atan2(wy - cy, wx - cx);
      const finger = Math.pow(Math.abs(Math.sin(a * 6.5 + fbm(wx / 55, wy / 55) * 4)), 10);
      if (mode === "sweep") {
        // Left to right, slightly tilted. Horizontal fingers cling on after the front has passed.
        const nx = x / w, ny = y / h;
        const cling = Math.pow(Math.abs(Math.sin(ny * 11 + fbm(wx / 60, wy / 40) * 5)), 9);
        leave[y * w + x] = 0.2 + nx * 0.8 + (1 - ny) * 0.14 + (fbm(wx / 26, wy / 26) - 0.5) * 0.22 + cling * 0.16 * nx;
      } else {
        leave[y * w + x] = r * 0.72 + (fbm(wx / 26, wy / 26) - 0.5) * 0.3 + finger * 0.3 * Math.min(1, r * 2.2) + 0.1;
      }
      vein[y * w + x] = Math.pow(1 - Math.abs(fbm(wx / 17, wy / 30) * 2 - 1), 9);
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dx = leave[y * w + Math.min(w - 1, x + 2)] - leave[y * w + Math.max(0, x - 2)];
      const dy = leave[Math.min(h - 1, y + 2) * w + x] - leave[Math.max(0, y - 2) * w + x];
      const len = Math.hypot(dx, dy) || 1;
      gloss[i] = Math.pow(Math.max(0, (dx * 0.55 + dy * 0.83) / len), 5);
    }
  }

  const drops = Array.from({ length: 34 }, (_, i) => ({
    a: hash(i, 1) * Math.PI * 2,
    born: 0.08 + hash(i, 2) * 0.7,
    size: 1.2 + hash(i, 3) * 3.4,
  }));
  const image = ctx.createImageData(w, h);
  const px = image.data;

  return (progress: number) => {
    const p = progress * 1.4;
    for (let i = 0, k = 0; i < n; i++, k += 4) {
      const d = leave[i] - p;
      if (d <= 0) {
        px[k + 3] = 0;
        continue;
      }
      const edge = d < 0.085 ? 1 - d / 0.085 : 0;
      const shine = edge * gloss[i];
      const rib = vein[i];
      px[k] = 4 + rib * 16 + edge * 26 + shine * 170;
      px[k + 1] = 3 + rib * 12 + edge * 10 + shine * 185;
      px[k + 2] = 9 + rib * 34 + edge * 62 + shine * 235;
      px[k + 3] = d < 0.012 ? (d / 0.012) * 255 : 255;
    }
    ctx.putImageData(image, 0, 0);

    for (const s of mode === "sweep" ? [] : drops) {
      const t = (progress - s.born) / 0.28;
      if (t <= 0 || t >= 1) continue;
      const r = (s.born * 1.1 + t * 0.35) * far;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = "#08050f";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(s.a) * r, cy + Math.sin(s.a) * r, s.size * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}


/* ---------- the tongue: an original black liquid shape that slides behind the letters ---------- */

/** Path the tongue follows, in name-box units (0..1 across and down). It starts behind the "S", licks out below the name, then climbs across it. */
const ROUTE: [number, number][] = [[0.03, 0.88], [0.09, 1.07], [0.22, 1.13], [0.4, 0.98], [0.55, 0.76], [0.7, 0.72], [0.84, 0.56], [0.95, 0.38], [1.02, 0.28]];

export function routePoint(s: number): [number, number] {
  const n = ROUTE.length - 1;
  const f = Math.min(Math.max(s, 0), 1) * n;
  const i = Math.min(n - 1, Math.floor(f));
  const t = f - i;
  const a = ROUTE[Math.max(0, i - 1)], b = ROUTE[i], c = ROUTE[i + 1], d = ROUTE[Math.min(n, i + 2)];
  const cr = (k: 0 | 1) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * t * t * t);
  return [cr(0), cr(1)];
}

/** Canvas sits 4% past each side, 10% above and 26% below the name box. */
const toCanvas = (u: number, v: number, cw: number, ch: number): [number, number] => [((u + 0.04) / 1.08) * cw, ((v + 0.1) / 1.36) * ch];

export function createTongue(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const N = 72;
  return (head: number, time: number) => {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (canvas.width !== Math.round(cw * dpr) || canvas.height !== Math.round(ch * dpr)) {
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    if (head <= 0.003) return;

    const boxH = ch / 1.36;
    const base = Math.max(11, boxH * 0.115) * (0.35 + 0.65 * Math.min(1, head / 0.2));
    const left: number[][] = [], right: number[][] = [], mid: number[][] = [], top: number[][] = [];
    for (let k = 0; k <= N; k++) {
      const r = k / N;
      const s = head * r;
      const [x, y] = toCanvas(...routePoint(s), cw, ch);
      const [x2, y2] = toCanvas(...routePoint(Math.min(1, s + 0.004)), cw, ch);
      const [x1, y1] = toCanvas(...routePoint(Math.max(0, s - 0.004)), cw, ch);
      const tx = x2 - x1, ty = y2 - y1, len = Math.hypot(tx, ty) || 1;
      const nx = -ty / len, ny = tx / len;
      const wave = Math.sin(s * 17 - time * 6.5) * boxH * 0.03 * Math.min(1, s * 9) * (0.35 + 0.65 * r);
      const cx = x + nx * wave, cy = y + ny * wave;
      const w = base * (0.45 + 0.55 * (1 - r * r)) * Math.pow(Math.max(0, 1 - Math.pow(r, 3.2)), 0.55) * (1 + 0.13 * Math.sin(r * 11 - time * 8));
      left.push([cx + nx * w * 0.5, cy + ny * w * 0.5]);
      right.push([cx - nx * w * 0.5, cy - ny * w * 0.5]);
      mid.push([cx, cy]);
      top.push([cx - nx * w * 0.2, cy - ny * w * 0.2]);
    }

    const first = mid[0], last = mid[N];
    const body = ctx.createLinearGradient(first[0], first[1], last[0], last[1]);
    body.addColorStop(0, "#0c0818");
    body.addColorStop(0.55, "#241548");
    body.addColorStop(1, "#3a2380");
    const outline = () => {
      ctx.beginPath();
      ctx.moveTo(left[0][0], left[0][1]);
      for (const p of left) ctx.lineTo(p[0], p[1]);
      for (let k = N; k >= 0; k--) ctx.lineTo(right[k][0], right[k][1]);
      ctx.closePath();
    };

    ctx.save();
    ctx.shadowColor = "rgb(130 150 255 / .7)";
    ctx.shadowBlur = 20;
    outline();
    ctx.fillStyle = body;
    ctx.fill();
    ctx.restore();

    // glossy highlight along the upper side, thicker toward the base
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let k = 3; k < N * 0.86; k++) (k === 3 ? ctx.moveTo : ctx.lineTo).call(ctx, top[k][0], top[k][1]);
    ctx.strokeStyle = "rgb(205 218 255 / .45)";
    ctx.lineWidth = Math.max(1.5, base * 0.14);
    ctx.stroke();

    // thin rim light
    outline();
    ctx.strokeStyle = "rgb(150 185 255 / .75)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  };
}

/* ---------- markup ---------- */

/** Put this over the image or heading. It never touches the image itself. */
export function VenomLayers({ covered = true }: { covered?: boolean }) {
  return (
    <>
      <canvas data-symbiote aria-hidden="true" className={`pointer-events-none absolute inset-0 z-30 h-full w-full motion-reduce:hidden ${covered ? "bg-[#04030a]" : "hidden"}`} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(125deg,rgb(255_255_255/.12),transparent_32%,transparent_72%,rgb(150_180_255/.07))]" />
    </>
  );
}

/** Sits behind the heading letters (z-10) and under the cover (z-30), so the tongue only shows where the cover is gone or outside the name box. */
export function VenomTongue() {
  return <canvas data-tongue aria-hidden="true" className="pointer-events-none absolute -inset-x-[4%] -top-[10%] -bottom-[26%] z-10 h-[136%] w-[108%] motion-reduce:hidden" />;
}

/** The name, with a pane of glass that forms behind it. Takes the same space as plain text. */
export function GlassName({ name, className = "text-lg font-black" }: { name: string; className?: string }) {
  return (
    <p data-display className={`relative mx-auto w-fit uppercase ${className}`}>
      <span data-glass aria-hidden="true" className="absolute -inset-x-3 -inset-y-1 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-white/15 via-white/5 to-accent/15 shadow-[inset_0_1px_0_rgb(255_255_255/.3),0_6px_18px_rgb(0_0_0/.3)] backdrop-blur-sm" />
      <span className="sr-only">{name}</span>
      <span aria-hidden="true" className="relative">
        {[...name].map((c, i) => (
          <span key={i} data-letter className="inline-block whitespace-pre">{c}</span>
        ))}
      </span>
    </p>
  );
}

/* ---------- the sequence ---------- */

function afterSplash(play: () => void, delay = 0.2) {
  let wait: gsap.core.Tween | undefined;
  const check = () => {
    const splash = document.querySelector("[data-intro]");
    if (splash && getComputedStyle(splash).display !== "none") wait = gsap.delayedCall(0.15, check);
    else wait = gsap.delayedCall(delay, play);
  };
  check();
  return () => wait?.kill();
}

/**
 * Card sequence: reveal-card image is shown first, venom closes over it to hide it,
 * the portrait swaps in underneath, venom retreats to expose it, then the glass
 * name forms. Runs once, and only when motion is allowed.
 */
export function useCardReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);
        const canvas = q("[data-symbiote]")[0] as HTMLCanvasElement | undefined;
        if (!canvas) return;
        canvas.style.display = "block";
        const draw = createSymbiote(canvas);
        const reveal = q("[data-reveal]");
        const port = q("[data-port]");
        const portrait = q("[data-portrait]")[0] as HTMLElement | undefined;

        const liquid = { p: 1.05 };
        draw(liquid.p);
        canvas.style.background = "transparent";
        gsap.set(port, { autoAlpha: 0 });
        gsap.set(reveal, { autoAlpha: 1 });
        if (portrait) gsap.set(portrait, { pointerEvents: "none" });

        const tl = gsap
          .timeline({ paused: true })
          .to({}, { duration: 0.65 })
          .to(liquid, { p: 0, duration: 1.45, ease: "power2.inOut", onUpdate: () => draw(liquid.p) })
          .add(() => {
            gsap.set(reveal, { autoAlpha: 0 });
            gsap.set(port, { autoAlpha: 1 });
          })
          .to(liquid, { p: 1.05, duration: 2.6, ease: "sine.inOut", onUpdate: () => draw(liquid.p) })
          .set(canvas, { display: "none" })
          .add(() => { if (portrait) gsap.set(portrait, { pointerEvents: "auto" }); })
          .from(q("[data-glass]"), { autoAlpha: 0, scaleX: 0.15, duration: 0.7, ease: "power3.out" })
          .from(q("[data-letter]"), { autoAlpha: 0, y: 8, scale: 1.25, filter: "blur(9px)", duration: 0.65, stagger: 0.045, ease: "power2.out", clearProps: "filter" }, "-=0.45")
          .from(q("[data-role]"), { autoAlpha: 0, y: 6, duration: 0.5 }, "<");

        let stopWait: (() => void) | undefined;
        const start = () => { stopWait = afterSplash(() => tl.play(), T.cardRevealDelay); };
        const seen = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            seen.disconnect();
            start();
          },
          { threshold: 0.6 },
        );
        seen.observe(canvas);

        return () => {
          seen.disconnect();
          stopWait?.();
          tl.kill();
        };
      });
      return () => mm.revert();
    },
    { scope },
  );
}

/**
 * Hero name: it starts under black liquid. A tongue slides out from behind the name,
 * climbs across the letters and the liquid peels away ahead of it, then the tongue
 * pulls back behind the name. The heading text is never moved or restyled for good.
 */
export function useHeroVenom(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scope);
        const canvas = q("[data-symbiote]")[0] as HTMLCanvasElement | undefined;
        const tongueCanvas = q("[data-tongue]")[0] as HTMLCanvasElement | undefined;
        if (!canvas || !tongueCanvas) return;
        const drawCover = createSymbiote(canvas, "sweep");
        const drawTongue = createTongue(tongueCanvas);
        canvas.style.background = "transparent";

        const box = (scope.current as HTMLElement).getBoundingClientRect();
        const letters = q(".letter").map((el) => {
          const r = (el as HTMLElement).getBoundingClientRect();
          return { el: el as HTMLElement, u: (r.left + r.width / 2 - box.left) / box.width, hit: false };
        });

        const s = { head: 0, p: 0, t: 0 };
        const paint = () => {
          drawCover(s.p);
          drawTongue(s.head, s.t);
        };
        paint();

        // the liquid peels away a little ahead of the tip
        const follow = () => {
          const [u, v] = routePoint(s.head);
          s.p = Math.max(s.p, (0.256 + 0.8 * u + 0.14 * (1 - v)) / 1.4);
          const tip = u + 0.01;
          for (const l of letters) {
            if (l.hit || tip < l.u) continue;
            l.hit = true;
            l.el.style.transition = "none";
            gsap.fromTo(l.el, { yPercent: 0 }, { yPercent: -6, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.out", onComplete: () => { l.el.style.transition = ""; gsap.set(l.el, { clearProps: "transform" }); } });
          }
          paint();
        };

        const tl = gsap
          .timeline({ paused: true })
          .to(s, { t: 8, duration: 8, ease: "none", onUpdate: paint }, 0)
          .to(s, { head: 0.2, duration: 0.9, ease: "power2.out", onUpdate: follow }, 0.5)
          .to(s, { head: 1, duration: 2.3, ease: "power1.inOut", onUpdate: follow }, 1.75)
          .to(s, { p: 1.05, duration: 0.7, ease: "power1.out", onUpdate: paint }, 3.8)
          .to(s, { head: 0, duration: 1.1, ease: "power3.in", onUpdate: paint }, 4.2)
          .set([canvas, tongueCanvas], { display: "none" });

        const stopWait = afterSplash(() => tl.play(), T.heroVenomDelay);
        return () => {
          stopWait();
          tl.kill();
          gsap.set(letters.map((l) => l.el), { clearProps: "transform" });
          canvas.style.display = "";
          tongueCanvas.style.display = "";
        };
      });
      return () => mm.revert();
    },
    { scope },
  );
}
