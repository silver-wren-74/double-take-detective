// Hand-drawn canvas scenes. paintScene draws one panel (560x470 scene units)
// for a scene definition; variant 0 is the original, variant 1 applies the
// ten difference slots from differences.js. Everything is vector shapes —
// no images, no copied art — and every panel is dense with small props so
// the changes hide in plain sight instead of sitting on empty sky.
import { SLOTS } from './differences.js';

function rng(seed) {
  let s = seed * 2654435761 >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function circle(c, x, y, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function tri(c, x, y, w, h, fill) {
  c.fillStyle = fill; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w / 2, y - h); c.lineTo(x + w, y); c.closePath(); c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.strokeStyle = stroke; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
function cloud(c, x, y, s, fill) {
  circle(c, x, y, 20 * s, fill); circle(c, x + 24 * s, y + 4 * s, 16 * s, fill);
  circle(c, x - 24 * s, y + 5 * s, 15 * s, fill); rect(c, x - 34 * s, y, 70 * s, 14 * s, fill);
}
function bird(c, x, y, s, stroke) {
  c.strokeStyle = stroke; c.lineWidth = 2.4; c.beginPath();
  c.arc(x - 8 * s, y, 8 * s, 3.4, 6.1); c.arc(x + 8 * s, y, 8 * s, 3.3, 6.0); c.stroke();
}
function person(c, x, y, coat, hat, skin = '#f2c49b') {
  rect(c, x - 11, y, 22, 46, coat);                       // coat
  rect(c, x - 11, y + 46, 9, 30, '#3a3f4a'); rect(c, x + 2, y + 46, 9, 30, '#3a3f4a'); // legs
  circle(c, x, y - 14, 13, skin);                          // head
  rect(c, x - 15, y - 26, 30, 6, hat); rect(c, x - 10, y - 38, 20, 13, hat); // hat
  line(c, x - 11, y + 8, x - 24, y + 34, coat, 7); line(c, x + 11, y + 8, x + 24, y + 30, coat, 7);
  circle(c, x - 4, y - 15, 1.8, '#26303e'); circle(c, x + 4, y - 15, 1.8, '#26303e');
}
function crate(c, x, y, s, fill) {
  rect(c, x, y, s, s, fill); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2;
  c.strokeRect(x + 2, y + 2, s - 4, s - 4);
  line(c, x, y, x + s, y + s, 'rgba(0,0,0,.3)'); line(c, x + s, y, x, y + s, 'rgba(0,0,0,.3)');
}
function barrel(c, x, y, fill) {
  rect(c, x - 14, y, 28, 40, fill);
  rect(c, x - 14, y + 8, 28, 4, 'rgba(0,0,0,.3)'); rect(c, x - 14, y + 28, 28, 4, 'rgba(0,0,0,.3)');
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.strokeRect(x - 14, y, 28, 40);
}
function lamp(c, x, y, glow) {
  rect(c, x - 2, y, 4, 74, '#2c3442'); circle(c, x, y - 8, 17, 'rgba(255,214,120,.35)');
  circle(c, x, y - 8, 9, glow); tri(c, x - 13, y - 14, 26, 12, '#2c3442');
}
function windowGrid(c, x, y, cols, rows, lit, dark, litCount, seed) {
  const r = rng(seed); let n = 0;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const on = (n++ * 7 + seed) % 11 < litCount;
    rect(c, x + i * 22, y + j * 26, 13, 16, on ? lit : dark);
    if (r() < 0.3) rect(c, x + i * 22, y + j * 26 + 7, 13, 2, 'rgba(0,0,0,.25)');
  }
}
function building(c, x, y, w, h, wall, roof, winLit, winDark, litCount, seed) {
  rect(c, x, y - h, w, h, wall); tri(c, x - 6, y - h, w + 12, 30, roof);
  windowGrid(c, x + 12, y - h + 16, Math.max(1, Math.floor((w - 20) / 22)), Math.max(1, Math.floor((h - 40) / 26)), winLit, winDark, litCount, seed);
  rect(c, x + w / 2 - 10, y - 36, 20, 36, 'rgba(0,0,0,.35)');
}
function tree(c, x, y, kind, fruitColor, fruitCount) {
  if (kind === 'pine') {
    rect(c, x - 5, y - 26, 10, 26, '#6b4a2f');
    tri(c, x - 42, y - 20, 84, 62, '#2e6b4f'); tri(c, x - 34, y - 66, 68, 56, '#35805e'); tri(c, x - 24, y - 106, 48, 48, '#3f9570');
    tri(c, x - 24, y - 106, 48, 16, '#ffffff');
  } else if (kind === 'palm') {
    c.strokeStyle = '#8a6a45'; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 70, x + 26, y - 118); c.stroke();
    c.strokeStyle = '#3e9e5f'; c.lineWidth = 6;
    for (const a of [-2.6, -1.9, -1.2, -0.5, 0.1]) {
      c.beginPath(); c.moveTo(x + 26, y - 118);
      c.quadraticCurveTo(x + 26 + Math.cos(a) * 44, y - 118 + Math.sin(a) * 30 - 14, x + 26 + Math.cos(a) * 66, y - 118 + Math.sin(a) * 44 + 16); c.stroke();
    }
  } else if (kind === 'lantern') {
    rect(c, x - 3, y - 120, 6, 120, '#2c2440');
    line(c, x - 44, y - 112, x + 44, y - 112, '#2c2440', 4);
    for (const dx of [-34, 0, 34]) { line(c, x + dx, y - 112, x + dx, y - 96, '#2c2440', 2); circle(c, x + dx, y - 82, 14, '#ffb347'); circle(c, x + dx, y - 82, 8, '#ffd98a'); }
  } else if (kind === 'tall') {
    rect(c, x - 6, y - 90, 12, 90, '#6b4a2f');
    circle(c, x, y - 128, 46, '#3e8a4d'); circle(c, x - 34, y - 96, 30, '#4da35c'); circle(c, x + 34, y - 96, 30, '#357a42');
  } else {
    rect(c, x - 6, y - 64, 12, 64, '#6b4a2f');
    circle(c, x, y - 104, 44, '#4da35c'); circle(c, x - 34, y - 76, 28, '#5cb36a'); circle(c, x + 34, y - 76, 28, '#428f50');
  }
  // Fruit / ornaments — the count is difference slot 5.
  const spots = [[-26, -118], [8, -138], [30, -104], [-6, -92], [22, -128], [-36, -88], [40, -82], [0, -112]];
  for (let i = 0; i < fruitCount; i++) circle(c, x + spots[i][0], y + spots[i][1], 6, fruitColor);
}
function centerpiece(c, sc, variant) {
  const y = 352;
  if (sc.center === 'boat') {
    c.fillStyle = '#8a4a3a'; c.beginPath(); c.moveTo(216, y); c.lineTo(356, y); c.lineTo(332, y + 34); c.lineTo(240, y + 34); c.closePath(); c.fill();
    rect(c, 216, y - 8, 140, 10, '#a85f4a'); rect(c, 282, y - 118, 6, 112, '#6b4a2f');
    tri(c, 292, y - 10, 52, 96, '#fff6e0'); tri(c, 238, y - 10, 40, 76, '#f2e3c6');
    circle(c, 256, y + 16, 7, '#ffd94d'); circle(c, 286, y + 16, 7, '#ffd94d'); circle(c, 316, y + 16, 7, '#ffd94d');
    rect(c, 300, y - 44, 34, 36, '#f2e3c6'); rect(c, 306, y - 38, 10, 10, '#2b5ea7'); rect(c, 320, y - 38, 10, 10, '#2b5ea7');
  } else if (sc.center === 'bakery') {
    rect(c, 216, y - 108, 150, 108, '#fff3e0'); tri(c, 206, y - 108, 170, 36, sc.roof);
    for (let i = 0; i < 6; i++) rect(c, 216 + i * 25, y - 78, 25, 18, i % 2 ? '#fff3e0' : sc.accent);
    rect(c, 232, y - 56, 76, 44, '#ffe0ae'); c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.strokeRect(232, y - 56, 76, 44);
    for (let i = 0; i < 4; i++) { circle(c, 248 + i * 17, y - 30, 7, '#d97b36'); circle(c, 248 + i * 17, y - 44, 6, '#e8a13a'); }
    rect(c, 322, y - 56, 32, 56, '#8a5a2b'); circle(c, 346, y - 28, 3, '#ffd94d');
  } else if (sc.center === 'stall') {
    rect(c, 222, y - 64, 138, 64, '#5e4470');
    for (let i = 0; i < 7; i++) tri(c, 214 + i * 22, y - 64, 22, 30, i % 2 ? '#ff5c7a' : '#ffb347');
    for (let i = 0; i < 5; i++) { circle(c, 244 + i * 24, y - 34, 10, ['#ffb347', '#ff5c7a', '#4dd0c4', '#b388ff', '#ffd94d'][i]); }
    rect(c, 232, y - 18, 118, 8, '#3d3157');
    for (let i = 0; i < 6; i++) circle(c, 242 + i * 20, y - 4, 6, i % 2 ? '#ffd94d' : '#ff8a5c');
  } else if (sc.center === 'dome') {
    c.strokeStyle = 'rgba(62,122,94,.8)'; c.lineWidth = 4;
    c.beginPath(); c.arc(291, y, 82, Math.PI, 0); c.stroke();
    for (const dx of [-54, -27, 0, 27, 54]) { c.beginPath(); c.moveTo(291 + dx, y); c.quadraticCurveTo(291 + dx * 1.15, y - 62, 291, y - 82); c.stroke(); }
    rect(c, 209, y - 6, 164, 8, '#3e7a5e');
    for (let i = 0; i < 7; i++) {
      const px = 232 + i * 20;
      line(c, px, y - 6, px, y - 34 - (i % 3) * 10, '#357a42', 4);
      circle(c, px, y - 42 - (i % 3) * 10, 9, i % 2 ? '#4da35c' : '#e2543e');
    }
  } else if (sc.center === 'train') {
    rect(c, 204, y - 84, 186, 66, '#2b5ea7'); rect(c, 204, y - 84, 186, 14, '#c63a3a');
    for (let i = 0; i < 5; i++) rect(c, 218 + i * 34, y - 62, 24, 26, '#dff0ff');
    rect(c, 204, y - 24, 186, 8, '#1d3a5e');
    for (const wx of [232, 272, 330, 366]) { circle(c, wx, y - 6, 13, '#26303e'); circle(c, wx, y - 6, 5, '#9aa5b5'); }
    rect(c, 196, y + 8, 202, 5, '#4a4f59');
    for (let i = 0; i < 9; i++) rect(c, 202 + i * 22, y + 13, 12, 5, '#6b4a2f');
  } else { // snowy houses
    building(c, 222, y, 76, 88, '#f7e8d0', sc.roof, '#ffd98a', '#7fa8d9', 5, 41);
    building(c, 306, y, 66, 70, '#f2dcc0', '#6b7f9e', '#ffd98a', '#7fa8d9', 4, 43);
    tri(c, 216, y - 88, 88, 14, '#ffffff'); tri(c, 300, y - 70, 78, 12, '#ffffff');
    circle(c, 262, y - 122, 9, 'rgba(255,255,255,.75)'); circle(c, 274, y - 140, 12, 'rgba(255,255,255,.6)');
    rect(c, 254, y - 118, 12, 24, '#8e4a3a');
  }
  void variant;
}

export function paintScene(c, sc, sceneIndex, variant) {
  const v = variant === 1;
  const W = 560, H = 470;
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, sc.sky[0]); sky.addColorStop(1, sc.sky[1]);
  c.fillStyle = sky; c.fillRect(0, 0, W, H);

  // Slot 1: sky orb recolours. Slot 2: a cloud vanishes.
  circle(c, 486, 62, 40, 'rgba(255,230,150,.35)');
  circle(c, 486, 62, 27, v ? sc.orbB : sc.orbA);
  if (sceneIndex === 2) { circle(c, 478, 54, 5, 'rgba(0,0,0,.12)'); circle(c, 496, 70, 4, 'rgba(0,0,0,.12)'); }
  if (!v) cloud(c, 118, 58, 1, sceneIndex === 2 ? 'rgba(70,80,130,.8)' : 'rgba(255,255,255,.92)');
  cloud(c, 300, 44, 0.7, sceneIndex === 2 ? 'rgba(70,80,130,.65)' : 'rgba(255,255,255,.75)');
  cloud(c, 196, 84, 0.55, sceneIndex === 2 ? 'rgba(70,80,130,.5)' : 'rgba(255,255,255,.6)');

  // Slot 9: an extra bird appears (two become three).
  bird(c, 392, 92, 1, '#26303e'); bird(c, 448, 122, 0.8, '#26303e');
  if (v) bird(c, 420, 104, 1.05, '#26303e');

  // Distant skyline, dense with windows so slot 4 has somewhere to hide.
  const r = rng(sceneIndex * 97 + 13);
  for (let i = 0; i < 7; i++) {
    const bw = 62 + r() * 30, bh = 90 + r() * 90, bx = i * 82 - 8;
    rect(c, bx, 330 - bh, bw, bh, sc.far);
    windowGrid(c, bx + 9, 330 - bh + 12, Math.floor((bw - 14) / 20), Math.floor((bh - 22) / 24),
      sceneIndex === 2 ? '#ffd98a' : 'rgba(255,255,255,.55)', 'rgba(20,30,50,.35)', 4, sceneIndex * 31 + i);
  }
  if (sceneIndex === 5) for (let i = 0; i < 40; i++) circle(c, r() * W, r() * 300, 2.2, 'rgba(255,255,255,.85)');
  if (sceneIndex === 2) for (let i = 0; i < 46; i++) circle(c, r() * W, r() * 210, 1.6, 'rgba(255,255,255,.8)');

  // Ground and its banding.
  rect(c, 0, 330, W, 140, sc.ground); rect(c, 0, 330, W, 12, sc.groundBand);
  for (let i = 0; i < 9; i++) rect(c, i * 66 + 8, 402 + (i % 3) * 18, 40, 5, 'rgba(255,255,255,.18)');
  if (sceneIndex === 0) for (let i = 0; i < 12; i++) {
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath();
    c.arc(30 + i * 46, 448 - (i % 2) * 22, 13, 3.4, 6.0); c.stroke();
  }

  // Slot 4: the left building's lit-window pattern changes.
  building(c, 26, 352, 116, 168, sc.near, sc.roof, '#ffd98a', '#5b7a99', v ? 8 : 3, 7);
  building(c, 428, 352, 104, 132, sc.near, sc.roof, '#ffd98a', '#5b7a99', 5, 19);

  centerpiece(c, sc, variant);

  // Slot 3: the hanging sign's word changes by one glyph.
  rect(c, 196, 92, 168, 52, '#26303e'); rect(c, 202, 98, 156, 40, sc.accent);
  line(c, 216, 92, 216, 74, '#26303e', 3); line(c, 344, 92, 344, 74, '#26303e', 3);
  c.fillStyle = '#ffffff'; c.font = 'bold 24px Verdana, sans-serif';
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(v ? sc.signB : sc.signA, 280, 119);
  c.font = 'bold 11px Verdana, sans-serif'; c.fillText(sc.place.toUpperCase(), 280, 136);

  // Slot 8: one bunting flag recolours, strung across the scene.
  c.strokeStyle = 'rgba(30,40,60,.55)'; c.lineWidth = 2; c.beginPath();
  c.moveTo(120, 148); c.quadraticCurveTo(300, 186, 470, 146); c.stroke();
  const flagCols = [sc.accent, '#ffffff', sc.accentB, '#ffd94d', sc.accent, '#ffffff', sc.accentB, '#ffd94d', sc.accent];
  for (let i = 0; i < 9; i++) {
    const t = i / 8, fx = 128 + t * 334, fy = 150 + Math.sin(t * Math.PI) * 26;
    const col = i === 5 ? (v ? sc.flagB : sc.flagA) : flagCols[i];
    tri(c, fx - 11, fy, 22, -24, col);
  }

  // Slot 5: fruit / ornament count on the right-hand tree changes.
  tree(c, 478, 352, sc.tree, sc.accent, v ? 5 : 8);
  tree(c, 66, 430, sc.tree === 'pine' ? 'pine' : 'round', sc.accentB, 4);

  lamp(c, 152, 352, '#ffd98a'); lamp(c, 404, 352, '#ffd98a');

  // Slot 6: the foreground figure's hat recolours; a second figure keeps watch.
  person(c, 176, 330, sc.person, v ? sc.hatB : sc.hatA);
  person(c, 338, 344, sc.accentB, '#26303e', '#c98a5f');
  circle(c, 176, 392, 5, '#26303e'); // a dropped glove by the first figure's feet

  // Slot 7: a crate in the stack goes missing.
  crate(c, 352, 404, 40, sc.crate); crate(c, 392, 404, 40, sc.crate);
  if (!v) crate(c, 372, 366, 40, sc.crate);
  barrel(c, 452, 404, sc.accentB); barrel(c, 116, 410, sc.accent);

  // Slot 10: the flower row changes colour and loses two heads.
  const flowers = v ? 5 : 7;
  for (let i = 0; i < flowers; i++) {
    const fx = 176 + i * 21;
    line(c, fx, 452, fx, 436, '#357a42', 3);
    for (let p = 0; p < 5; p++) circle(c, fx + Math.cos(p * 1.257) * 6, 432 + Math.sin(p * 1.257) * 6, 5, v ? sc.flowerB : sc.flower);
    circle(c, fx, 432, 4, '#ffd94d');
  }
  // Scattered ground detail: stones, tufts, puddle glints.
  const g = rng(sceneIndex * 57 + 5);
  for (let i = 0; i < 26; i++) {
    const gx = 14 + g() * 532, gy = 356 + g() * 104;
    if (g() < 0.5) circle(c, gx, gy, 3 + g() * 3, 'rgba(0,0,0,.16)');
    else line(c, gx, gy, gx - 3, gy - 9, 'rgba(40,90,50,.55)', 2);
  }
  void SLOTS;
}
