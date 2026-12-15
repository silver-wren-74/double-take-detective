// Mouse and keyboard: click either panel to mark, arrows/WASD glide the
// magnifier, Enter/Space marks at the magnifier, H hint, P pause,
// M mute, C case map, 1-6 jump straight to a case.
import { PANEL } from './state.js';

export function toSceneCoords(g, px, py) {
  for (const panelX of [PANEL.leftX, PANEL.rightX]) {
    if (px >= panelX && px <= panelX + PANEL.w && py >= PANEL.y && py <= PANEL.y + PANEL.h) {
      return { x: px - panelX, y: py - PANEL.y };
    }
  }
  return null;
}

export function attachInput(canvas, g, actions) {
  function pos(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }
  canvas.addEventListener('mousemove', (event) => { g.cursor = pos(event); });
  canvas.addEventListener('mousedown', (event) => {
    g.cursor = pos(event);
    actions.click(g.cursor.x, g.cursor.y);
  });
  canvas.addEventListener('touchstart', (event) => {
    const t = event.touches[0];
    g.cursor = pos(t);
    actions.click(g.cursor.x, g.cursor.y);
    event.preventDefault();
  }, { passive: false });

  const held = new Set();
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    held.add(key);
    if (key === 'h') actions.hint();
    else if (key === 'p' || key === 'escape') actions.pause();
    else if (key === 'm') actions.mute();
    else if (key === 'c') actions.map();
    else if (key >= '1' && key <= '6') actions.scene(Number(key) - 1);
    else if (key === 'enter' || key === ' ') { actions.click(g.cursor.x, g.cursor.y); event.preventDefault(); }
  });
  window.addEventListener('keyup', (event) => held.delete(event.key.toLowerCase()));

  // Called every frame: glide the magnifier while a direction is held.
  return function pollKeys(dt) {
    const speed = 520 * dt;
    if (held.has('arrowleft') || held.has('a')) g.cursor.x -= speed;
    if (held.has('arrowright') || held.has('d')) g.cursor.x += speed;
    if (held.has('arrowup') || held.has('w')) g.cursor.y -= speed;
    if (held.has('arrowdown') || held.has('s')) g.cursor.y += speed;
    g.cursor.x = Math.max(10, Math.min(1270, g.cursor.x));
    g.cursor.y = Math.max(10, Math.min(790, g.cursor.y));
  };
}
