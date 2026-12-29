import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const bot = readFileSync(new URL("../components/Bot.tsx", import.meta.url), "utf8");

test("chatbot includes an AI tools answer tied to skills", () => {
  assert.match(bot, /Does he use AI tools\?/);
  assert.match(bot, /Claude, ChatGPT, OpenCode/);
  assert.match(bot, /Flutter workflow/);
  assert.match(bot, /to: "skills"/);
  assert.match(bot, /الذكاء/);
});

test("chatbot existing answers and interactions remain intact", () => {
  for (const q of ["What has he built?", "What are his skills?", "Experience?", "How do I contact him?"]) {
    assert.ok(bot.includes(q), `missing ${q}`);
  }
  assert.match(bot, /new IntersectionObserver/);
  assert.match(bot, /onSubmit=\{ask\}/);
  assert.doesNotMatch(bot, /keys: \[[^\]]*"ai"/);
});
