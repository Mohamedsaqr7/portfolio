import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("Hero planet layer stays intact", () => {
  const sky = src("components/HeroSky.tsx");
  assert.match(sky, /data-depth="18" className="absolute left-1\/2 top-\[60%\] aspect-square w-\[100%\]/);
  assert.match(sky, /src="\/sky\/planet\.webp"/);
});

test("ID card lanyard uses a closed attached loop on mobile and tracks card drag", () => {
  const card = src("components/IdCard.tsx");
  assert.match(card, /data-strap-loop[\s\S]*<ellipse cx="180" cy="37" rx="18" ry="25"/);
  assert.match(card, /hidden max-md:block/);
  assert.match(card, /max-md:hidden/);
  assert.match(card, /querySelectorAll<SVGGElement>\("\[data-strap-loop\]"\)\.forEach\(\(g\) => \{\s*g\.setAttribute\("transform", `translate\(\$\{x\} \$\{y\}\)`\);/);
});
