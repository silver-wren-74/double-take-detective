// Screenshot states (?shot=...): deterministic frames for the judge sheet.
// cover  — case 1 mid-hunt: 4 gold rings on both panels, 6 LEFT, clock running
// hint   — the Night Market with a pulsing hint ring on an unfound difference
// map    — the case-file map with stars and locks
// win    — case closed: stars, score, both panels fully ringed
import { startScene, finishScene } from './state.js';

export function applyShot(g, name, now) {
  if (name === 'cover') {
    startScene(g, 0);
    g.score = 700; g.streak = 4; g.bestStreak = 4;
    g.timeLeft = 96; g.cursor = { x: 1010, y: 430 };
    for (const id of ['sky-orb', 'sign', 'hat', 'crate']) { g.found.add(id); g.foundAt[id] = now - 900; }
    g.toast = 'Found: a crate went missing  +400';
    g.toastUntil = now + 60000;
  } else if (name === 'hint') {
    startScene(g, 2);
    g.score = 1500; g.streak = 3; g.bestStreak = 5; g.hintsLeft = 2;
    g.timeLeft = 58; g.cursor = { x: 320, y: 520 };
    for (const id of ['cloud', 'sign', 'windows', 'bunting', 'flowers']) { g.found.add(id); g.foundAt[id] = now - 900; }
    g.hintSlot = 'tree-fruit'; g.hintUntil = now + 60000;
    g.toast = 'Hint ring shown — 10 seconds gone';
    g.toastUntil = now + 60000;
  } else if (name === 'map') {
    g.screen = 'map'; g.score = 4200; g.unlocked = 4;
    g.stars = { 0: 3, 1: 2, 2: 3 };
    g.cursor = { x: 640, y: 470 };
  } else if (name === 'win') {
    startScene(g, 5);
    g.score = 6100; g.bestStreak = 8; g.mistakes = 1; g.timeLeft = 44;
    for (const id of ['sky-orb', 'cloud', 'sign', 'windows', 'tree-fruit', 'hat', 'crate', 'bunting', 'bird', 'flowers']) {
      g.found.add(id); g.foundAt[id] = now - 900;
    }
    finishScene(g);
    g.cursor = { x: 640, y: 640 };
  }
  return Boolean(name);
}
