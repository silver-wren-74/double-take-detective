// All drawing: the detective-desk frame, both scene panels with gold-ring
// markers on found differences, the remaining counter, timer bar, hint
// pulse, magnifier cursor, and the title / case-map / win / lose screens.
import { SCENES, SLOTS } from './differences.js';
import { PANEL, remaining, totalStars } from './state.js';
import { paintScene } from './scenes.js';

const W = 1280, H = 800;
const INK = '#f4ead2', GOLD = '#f2c14e', RED = '#e2543e', TEAL = '#4dd0c4';

function rr(c, x, y, w, h, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function text(c, str, x, y, size, fill = INK, align = 'center', weight = 'bold') {
  c.fillStyle = fill; c.font = `${weight} ${size}px Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(str, x, y);
}
function star(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}

function drawPanel(c, g, panelX, variant, now) {
  const sc = SCENES[g.scene];
  c.save();
  rr(c, panelX - 6, PANEL.y - 6, PANEL.w + 12, PANEL.h + 12, 14, '#0d1524');
  c.beginPath(); c.roundRect(panelX, PANEL.y, PANEL.w, PANEL.h, 10); c.clip();
  c.translate(panelX, PANEL.y);
  paintScene(c, sc, g.scene, variant);
  // Found markers: gold ring + check badge on BOTH panels.
  for (const slot of SLOTS) {
    if (!g.found.has(slot.id)) continue;
    const age = Math.min(1, (now - (g.foundAt[slot.id] || 0)) / 320);
    const pop = 1 + Math.sin(age * Math.PI) * 0.35;
    c.strokeStyle = GOLD; c.lineWidth = 5;
    c.beginPath(); c.arc(slot.x, slot.y, 34 * pop, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(13,21,36,.85)'; c.lineWidth = 2;
    c.beginPath(); c.arc(slot.x, slot.y, 39 * pop, 0, 7); c.stroke();
    c.fillStyle = '#2e9e5b'; c.beginPath(); c.arc(slot.x + 26, slot.y - 26, 13, 0, 7); c.fill();
    c.strokeStyle = '#ffffff'; c.lineWidth = 3.4; c.beginPath();
    c.moveTo(slot.x + 19, slot.y - 26); c.lineTo(slot.x + 24, slot.y - 20); c.lineTo(slot.x + 34, slot.y - 32); c.stroke();
  }
  // Hint pulse around one unfound difference.
  if (g.hintSlot && now < g.hintUntil) {
    const slot = SLOTS.find((s) => s.id === g.hintSlot);
    const pulse = 46 + Math.sin(now / 160) * 12;
    c.strokeStyle = TEAL; c.lineWidth = 5; c.setLineDash([12, 9]);
    c.beginPath(); c.arc(slot.x, slot.y, pulse, 0, 7); c.stroke(); c.setLineDash([]);
  }
  // Wrong-mark red X feedback.
  for (const m of g.wrongMarks) {
    if (now > m.until) continue;
    c.strokeStyle = RED; c.lineWidth = 6; c.beginPath();
    c.moveTo(m.x - 15, m.y - 15); c.lineTo(m.x + 15, m.y + 15);
    c.moveTo(m.x + 15, m.y - 15); c.lineTo(m.x - 15, m.y + 15); c.stroke();
  }
  c.restore();
  rr(c, panelX + PANEL.w / 2 - 92, PANEL.y - 40, 184, 30, 10, variant === 0 ? '#123a3a' : '#3a2c10');
  text(c, variant === 0 ? '① ORIGINAL' : '② THE COPY', panelX + PANEL.w / 2, PANEL.y - 24, 18, variant === 0 ? TEAL : GOLD);
}

function drawHud(c, g, now) {
  const sc = SCENES[g.scene];
  text(c, 'DOUBLE TAKE DETECTIVE', 36, 42, 34, INK, 'left');
  text(c, `Case ${g.scene + 1} of 6 · ${sc.name} · ${sc.place}`, 38, 78, 18, '#b9c6da', 'left', 'normal');
  // The big remaining counter — readable from across the room.
  const left = remaining(g);
  rr(c, 520, 16, 240, 76, 18, left <= 2 ? RED : '#1d2c47');
  c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.roundRect(520, 16, 240, 76, 18); c.stroke();
  text(c, `${left} LEFT`, 640, 46, 42, '#ffffff');
  text(c, `of 10 differences to find`, 640, 78, 14, '#cfd9ea', 'center', 'normal');
  // Found pips.
  for (let i = 0; i < 10; i++) {
    c.fillStyle = i < g.found.size ? GOLD : '#33455f';
    c.beginPath(); c.arc(532 + i * 24, 112, 8, 0, 7); c.fill();
    if (i < g.found.size) star(c, 532 + i * 24, 112, 5, '#7a5410');
  }
  // Score, streak, hints, clock.
  text(c, `SCORE ${g.score}`, 1244, 36, 24, GOLD, 'right');
  text(c, g.streak > 1 ? `STREAK x${Math.min(5, g.streak)}` : `best streak ${g.bestStreak}`, 1244, 68, 16, TEAL, 'right');
  text(c, `HINTS ${'●'.repeat(g.hintsLeft)}${'○'.repeat(Math.max(0, sc.hints - g.hintsLeft))}  [H]`, 1244, 94, 16, '#b9c6da', 'right');
  const secs = Math.max(0, Math.ceil(g.timeLeft));
  const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
  text(c, `${mm}:${ss}`, 36, 116, 30, secs <= 15 ? RED : INK, 'left');
  // Draining timer bar across the top of the panels.
  const frac = Math.max(0, g.timeLeft / g.timeTotal);
  rr(c, 36, 132, 1208, 14, 7, '#22334f');
  rr(c, 36, 132, 1208 * frac, 14, 7, secs <= 15 ? RED : secs <= 35 ? '#e8a13a' : TEAL);
  if (g.toast && now < g.toastUntil) {
    rr(c, 340, 676, 600, 44, 14, 'rgba(13,21,36,.92)');
    text(c, g.toast, 640, 699, 19, INK);
  }
  text(c, 'Click either picture to mark a difference · H hint (-10s) · P pause · M mute · 1–6 case · wrong click -4s',
    640, 752, 16, '#8fa3bd', 'center', 'normal');
  text(c, 'Arrows / WASD move the magnifier · Enter marks', 640, 776, 14, '#67798f', 'center', 'normal');
}

function drawMagnifier(c, g) {
  const { x, y } = g.cursor;
  c.strokeStyle = 'rgba(13,21,36,.9)'; c.lineWidth = 7;
  c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, 30, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 10, y); c.moveTo(x, y - 10); c.lineTo(x, y + 10); c.stroke();
  line(c, x + 22, y + 22, x + 44, y + 44);
  function line(c2, x1, y1, x2, y2) {
    c2.strokeStyle = GOLD; c2.lineWidth = 9; c2.lineCap = 'round';
    c2.beginPath(); c2.moveTo(x1, y1); c2.lineTo(x2, y2); c2.stroke(); c2.lineCap = 'butt';
  }
}

function backdrop(c) {
  const grad = c.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#1a2942'); grad.addColorStop(1, '#101827');
  c.fillStyle = grad; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.045)';
  for (let i = 0; i < 40; i++) c.fillRect((i * 173) % W, (i * 97) % H, 3, 3);
}

function drawTitle(c, g, now) {
  backdrop(c);
  text(c, 'DOUBLE TAKE', 640, 120, 76, INK);
  text(c, 'DETECTIVE', 640, 196, 76, GOLD);
  text(c, 'Two pictures. Ten lies. One magnifying glass.', 640, 252, 24, '#b9c6da', 'center', 'normal');
  // A live miniature of case 1 behind the pitch, markers already on.
  const mini = { ...g, scene: 0, found: new Set(['sky-orb', 'sign', 'hat', 'crate']), foundAt: {}, hintSlot: null, wrongMarks: [] };
  c.save(); c.translate(150, 300); c.scale(0.42, 0.42);
  c.translate(-PANEL.leftX, -PANEL.y); drawPanel(c, mini, PANEL.leftX, 0, now); c.restore();
  c.save(); c.translate(690, 300); c.scale(0.42, 0.42);
  c.translate(-PANEL.rightX, -PANEL.y); drawPanel(c, mini, PANEL.rightX, 1, now); c.restore();
  text(c, '6 cases · 60 hidden differences · hints, streaks, stars', 640, 560, 22, TEAL);
  text(c, 'Click a difference in EITHER picture to ring it in gold.', 640, 596, 19, '#cfd9ea', 'center', 'normal');
  text(c, 'Wrong clicks cost 4 seconds. Hints cost 10. The clock never stops.', 640, 626, 19, '#cfd9ea', 'center', 'normal');
  const pulse = 1 + Math.sin(now / 300) * 0.03;
  c.save(); c.translate(640, 700); c.scale(pulse, pulse);
  rr(c, -190, -34, 380, 68, 18, GOLD);
  text(c, 'OPEN CASE 1  ▶', 0, 2, 28, '#26303e');
  c.restore();
  text(c, 'or press 1–6 for a case · C for the case map', 640, 762, 15, '#8fa3bd', 'center', 'normal');
}

function drawMap(c, g) {
  backdrop(c);
  text(c, 'CASE FILES', 640, 84, 52, INK);
  text(c, `${totalStars(g)} of 18 stars · score ${g.score}`, 640, 132, 20, GOLD);
  SCENES.forEach((sc, i) => {
    const x = 86 + (i % 3) * 384, y = 176 + Math.floor(i / 3) * 268;
    const locked = i >= g.unlocked;
    rr(c, x, y, 352, 236, 18, locked ? '#182338' : '#1d2c47');
    c.strokeStyle = locked ? '#33455f' : GOLD; c.lineWidth = 3;
    c.beginPath(); c.roundRect(x, y, 352, 236, 18); c.stroke();
    // Thumbnail: the scene itself, scaled down.
    c.save(); c.beginPath(); c.roundRect(x + 14, y + 14, 324, 128, 10); c.clip();
    c.translate(x + 14, y + 14); c.scale(324 / 560, 128 / 470);
    paintScene(c, sc, i, 0); c.restore();
    text(c, `Case ${i + 1}: ${sc.name}`, x + 176, y + 164, 21, locked ? '#67798f' : INK);
    text(c, locked ? 'Solve the previous case to unlock' : sc.blurb, x + 176, y + 192, 14, '#b9c6da', 'center', 'normal');
    for (let s = 0; s < 3; s++) star(c, x + 146 + s * 30, y + 218, 11, (g.stars[i] || 0) > s ? GOLD : '#33455f');
    text(c, `${sc.time}s · ${sc.hints} hints`, x + 292, y + 218, 14, TEAL);
  });
  text(c, 'Click a case file, or press its number', 640, 762, 16, '#8fa3bd', 'center', 'normal');
}

function drawEnd(c, g, won) {
  backdrop(c);
  const sc = SCENES[g.scene];
  drawPanel(c, g, PANEL.leftX, 0, performance.now());
  drawPanel(c, g, PANEL.rightX, 1, performance.now());
  rr(c, 340, 236, 600, 330, 22, 'rgba(13,21,36,.96)');
  c.strokeStyle = won ? GOLD : RED; c.lineWidth = 4;
  c.beginPath(); c.roundRect(340, 236, 600, 330, 22); c.stroke();
  text(c, won ? 'CASE CLOSED!' : 'TIME UP, DETECTIVE', 640, 292, 44, won ? GOLD : RED);
  text(c, `${sc.name} · ${g.found.size} of 10 differences found`, 640, 338, 20, INK);
  if (won) for (let s = 0; s < 3; s++) star(c, 580 + s * 60, 396, 26, (g.stars[g.scene] || 0) > s ? GOLD : '#33455f');
  text(c, `Score ${g.score} · best streak ${g.bestStreak} · mistakes ${g.mistakes}`, 640, 448, 20, '#cfd9ea');
  text(c, won
    ? (g.scene < 5 ? 'Click or press Enter for the next case' : 'All six cases closed — you are the Double Take Detective!')
    : 'Click or press Enter to retry this case', 640, 492, 18, TEAL);
  text(c, 'C case map · 1–6 jump to a case', 640, 526, 15, '#8fa3bd', 'center', 'normal');
}

export function render(c, g, now) {
  c.clearRect(0, 0, W, H);
  if (g.screen === 'title') { drawTitle(c, g, now); drawMagnifier(c, g); return; }
  if (g.screen === 'map') { drawMap(c, g); drawMagnifier(c, g); return; }
  backdrop(c);
  c.save();
  if (now < g.shakeUntil) c.translate(Math.sin(now / 18) * 5, 0);
  drawHud(c, g, now);
  drawPanel(c, g, PANEL.leftX, 0, now);
  drawPanel(c, g, PANEL.rightX, 1, now);
  c.restore();
  if (g.screen === 'win') drawEnd(c, g, true);
  else if (g.screen === 'lose') drawEnd(c, g, false);
  else if (g.screen === 'paused') {
    rr(c, 440, 300, 400, 200, 20, 'rgba(13,21,36,.95)');
    text(c, 'PAUSED', 640, 360, 44, GOLD);
    text(c, 'The clock is holding its breath.', 640, 410, 18, '#cfd9ea', 'center', 'normal');
    text(c, 'Press P or click to resume', 640, 452, 17, TEAL);
  }
  drawMagnifier(c, g);
}
