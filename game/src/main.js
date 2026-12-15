// Double Take Detective — boot, clock, and the glue between state,
// input, audio and render. Six cases, ten differences each, one clock.
import { SCENES } from './differences.js';
import { newGame, startScene, markAt, useHint, finishScene, remaining } from './state.js';
import { render } from './render.js';
import { attachInput, toSceneCoords } from './input.js';
import { applyShot } from './shots.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const g = newGame();
const params = new URLSearchParams(location.search);
const shotMode = applyShot(g, params.get('shot'), performance.now());

const actions = {
  click(x, y) {
    const now = performance.now();
    if (g.screen === 'title') { sfx.playClick(); startScene(g, 0); return; }
    if (g.screen === 'map') {
      for (let i = 0; i < 6; i++) {
        const cx = 86 + (i % 3) * 384, cy = 176 + Math.floor(i / 3) * 268;
        if (x >= cx && x <= cx + 352 && y >= cy && y <= cy + 236 && i < g.unlocked) {
          sfx.playClick(); startScene(g, i); return;
        }
      }
      return;
    }
    if (g.screen === 'win') {
      sfx.playClick();
      if (g.scene < 5) startScene(g, g.scene + 1); else g.screen = 'map';
      return;
    }
    if (g.screen === 'lose') { sfx.playClick(); startScene(g, g.scene); return; }
    if (g.screen === 'paused') { g.screen = 'play'; return; }
    if (g.screen !== 'play') return;
    const spot = toSceneCoords(g, x, y);
    if (!spot) return;
    const result = markAt(g, spot.x, spot.y, now);
    if (result === 'found') {
      sfx.playFind(g.streak);
      if (remaining(g) === 0) { finishScene(g); sfx.playWin(); }
    } else if (result === 'wrong') {
      sfx.playWrong();
      if (g.timeLeft <= 0) { g.screen = 'lose'; sfx.playLose(); }
    }
  },
  hint() {
    if (g.screen !== 'play') return;
    if (useHint(g, performance.now())) sfx.playHint();
  },
  pause() {
    if (g.screen === 'play') g.screen = 'paused';
    else if (g.screen === 'paused') g.screen = 'play';
  },
  mute() {
    g.muted = !g.muted;
    sfx.setMuted(g.muted);
    g.toast = g.muted ? 'Sound off' : 'Sound on';
    g.toastUntil = performance.now() + 1200;
  },
  map() { if (g.screen !== 'title') g.screen = 'map'; },
  scene(index) {
    if (index < g.unlocked || g.screen === 'title') { sfx.playClick(); startScene(g, index); }
  },
};

const pollKeys = attachInput(canvas, g, actions);

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shotMode) pollKeys(dt);
  if (g.screen === 'play' && !shotMode) {
    g.timeLeft -= dt;
    g.elapsed += dt;
    const secs = Math.ceil(g.timeLeft);
    if (secs <= 10 && secs >= 1 && secs !== g.lastTickSecond) { g.lastTickSecond = secs; sfx.playTick(); }
    if (g.timeLeft <= 0) { g.timeLeft = 0; g.screen = 'lose'; sfx.playLose(); }
  }
  render(ctx, g, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A tiny handle for smoke tests: proves the modules loaded and a case runs.
window.__doubleTake = { game: g, scenes: SCENES.length, start: (i) => startScene(g, i) };
