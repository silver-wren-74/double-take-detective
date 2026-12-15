// Game state: one case at a time, ten differences, a draining clock,
// streak-multiplied scoring, limited hints and star-rated case files.
import { SCENES, SLOTS } from './differences.js';

export const PANEL = { leftX: 36, rightX: 684, y: 168, w: 560, h: 470 };

export function newGame() {
  return {
    screen: 'title',          // title | play | map | win | lose | paused
    scene: 0,
    found: new Set(),
    foundAt: {},              // slot id -> timestamp, for the marker pop
    score: 0,
    streak: 0,
    bestStreak: 0,
    mistakes: 0,
    hintsLeft: SCENES[0].hints,
    hintSlot: null,
    hintUntil: 0,
    timeLeft: SCENES[0].time,
    timeTotal: SCENES[0].time,
    elapsed: 0,
    cursor: { x: 640, y: 400 },
    wrongMarks: [],           // {x, y, until} red X feedback, panel-relative
    toast: '',
    toastUntil: 0,
    stars: {},                // scene index -> 1..3
    unlocked: 1,
    muted: false,
    shakeUntil: 0,
    lastTickSecond: -1,
  };
}

export function startScene(g, index) {
  g.scene = index;
  g.found = new Set();
  g.foundAt = {};
  g.streak = 0;
  g.mistakes = 0;
  g.hintsLeft = SCENES[index].hints;
  g.hintSlot = null;
  g.timeLeft = SCENES[index].time;
  g.timeTotal = SCENES[index].time;
  g.elapsed = 0;
  g.wrongMarks = [];
  g.screen = 'play';
  g.toast = `${SCENES[index].name} — find all 10 differences`;
  g.toastUntil = performance.now() + 2600;
}

export function remaining(g) { return SLOTS.length - g.found.size; }

// A click in scene coordinates: returns 'found' | 'already' | 'wrong'.
export function markAt(g, sx, sy, now) {
  const scale = SCENES[g.scene].radiusScale;
  for (const slot of SLOTS) {
    const d = Math.hypot(sx - slot.x, sy - slot.y);
    if (d <= slot.r * scale + 14) {
      if (g.found.has(slot.id)) return 'already';
      g.found.add(slot.id);
      g.foundAt[slot.id] = now;
      g.streak += 1;
      g.bestStreak = Math.max(g.bestStreak, g.streak);
      const gain = 100 * Math.min(5, g.streak);
      g.score += gain;
      g.toast = `Found: ${slot.label}  +${gain}`;
      g.toastUntil = now + 2200;
      if (g.hintSlot === slot.id) g.hintSlot = null;
      return 'found';
    }
  }
  g.streak = 0;
  g.mistakes += 1;
  g.timeLeft = Math.max(0, g.timeLeft - 4);
  g.wrongMarks.push({ x: sx, y: sy, until: now + 900 });
  g.shakeUntil = now + 260;
  g.toast = 'Not a difference — 4 seconds gone';
  g.toastUntil = now + 1600;
  return 'wrong';
}

export function useHint(g, now) {
  if (g.hintsLeft <= 0) { g.toast = 'No hints left in this case'; g.toastUntil = now + 1600; return null; }
  const open = SLOTS.filter((s) => !g.found.has(s.id));
  if (!open.length) return null;
  const slot = open[Math.floor(Math.random() * open.length)];
  g.hintsLeft -= 1;
  g.hintSlot = slot.id;
  g.hintUntil = now + 3200;
  g.timeLeft = Math.max(0, g.timeLeft - 10);
  g.toast = 'Hint ring shown — 10 seconds gone';
  g.toastUntil = now + 1800;
  return slot;
}

export function finishScene(g) {
  const frac = g.timeLeft / g.timeTotal;
  const stars = frac > 0.45 && g.mistakes <= 2 ? 3 : frac > 0.2 ? 2 : 1;
  g.stars[g.scene] = Math.max(g.stars[g.scene] || 0, stars);
  g.unlocked = Math.max(g.unlocked, Math.min(SCENES.length, g.scene + 2));
  g.score += Math.round(g.timeLeft) * 5;
  g.screen = 'win';
  return stars;
}

export function totalStars(g) {
  return Object.values(g.stars).reduce((a, b) => a + b, 0);
}
