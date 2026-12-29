export const T = {
  markIn: 0.55,
  systemIn: 0.7,
  systemAt: 0.05,
  planetIn: 0.4,
  planetStagger: 0.07,
  planetAt: 0.15,
  charIn: 0.35,
  charStagger: 0.045,
  charAt: 0.2,
  orbitDuration: 2.4,
  orbitAt: 0.1,
  loadDuration: 2.1,
  loadAt: 0.25,
  warpDuration: 0.55,
  warpAt: 2.35,
  systemOutDuration: 0.55,
  systemOutAt: 2.45,
  titleOutDuration: 0.3,
  titleOutAt: 2.45,
  markMoveDuration: 0.7,
  markMoveAt: 2.5,
  veilDuration: 0.5,
  veilAt: 2.85,
  enterAt: 2.85,
  enterDuration: 0.9,
  cardEntranceDelay: 2.7,
  cardEntranceDuration: 2.4,
  heroVenomDelay: 0.2,
  cardRevealDelay: 0.45,
} as const;

export const counterEnd = T.loadAt + T.loadDuration;
export const splashEnd = T.veilAt + T.veilDuration;
export const markLand = T.markMoveAt + T.markMoveDuration;

export type Cue = { at: number; end: number; label: string };

export function introCues(): Cue[] {
  return [
    { at: 0, end: T.markIn, label: "mark-in" },
    { at: T.systemAt, end: T.systemAt + T.systemIn, label: "system-in" },
    { at: T.planetAt, end: T.planetAt + T.planetIn + 6 * T.planetStagger, label: "planets-in" },
    { at: T.charAt, end: T.charAt + T.charIn + 6 * T.charStagger, label: "chars-in" },
    { at: T.orbitAt, end: T.orbitAt + T.orbitDuration, label: "orbit" },
    { at: T.loadAt, end: counterEnd, label: "counter" },
    { at: T.warpAt, end: T.warpAt + T.warpDuration, label: "warp" },
    { at: T.systemOutAt, end: T.systemOutAt + T.systemOutDuration, label: "system-out" },
    { at: T.titleOutAt, end: T.titleOutAt + T.titleOutDuration, label: "title-out" },
    { at: T.markMoveAt, end: markLand, label: "mark-to-nav" },
    { at: T.veilAt, end: splashEnd, label: "veil-out" },
    { at: T.enterAt, end: T.enterAt + T.enterDuration, label: "hero-enter" },
  ].sort((a, b) => a.at - b.at || a.end - b.end);
}
