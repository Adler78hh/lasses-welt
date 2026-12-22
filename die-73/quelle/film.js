/* Die 73 – Bilderbuchfilm. Jedes Bild entsteht allein aus der Zeit t: male(t). */
"use strict";
const W = 1920, H = 1080, FPS = 24;
const cv = document.getElementById("c"); cv.width = W; cv.height = H;
let g = cv.getContext("2d");
const TINTE = "#4a3830";
/* ---------- Helfer ---------- */
const kl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const an = (t, t0, d = 0.6) => kl((t - t0) / d);
const weich = (p) => p * p * (3 - 2 * p);
const feder = (p) => p <= 0 ? 0 : p >= 1 ? 1 : 1 + Math.pow(2, -9 * p) * Math.sin((p * 8 - 0.75) * 2.094);
const misch = (a, b, p) => a + (b - a) * p;
function zuf(s) { s = (s * 2654435761) >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
let zappel = 0;                                   // wechselt 6-mal pro Sekunde: lebendige Linien
function mit(x, y, s, r, f) { g.save(); g.translate(x, y); if (r) g.rotate(r); if (s !== 1) g.scale(s, s); f(); g.restore(); }
function pfad(p, zu, rund) {
  g.beginPath(); const n = p.length;
  if (!rund) { p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (zu) g.closePath(); return; }
  g.moveTo(p[0][0], p[0][1]);
  for (let i = 0; i < (zu ? n : n - 1); i++) {
    const q = (k) => zu ? p[(k + n) % n] : p[kl(k, 0, n - 1)], a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2);
    g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]);
  }
  if (zu) g.closePath();
}
/* Aquarellfläche mit Flecken, dunklerem Rand und Buntstiftlinie */
function farbe(p, fuell, o = {}) {
  const { rund = false, linie = TINTE, lw = 4, seed = 1, amp = 1.6, zu = true, flecken = 6 } = o;
  const R = zuf(seed * 31 + (o.still ? 0 : zappel) + 7), F = zuf(seed * 17 + 3);
  const q = p.map(([x, y]) => [x + (R() - .5) * 2 * amp, y + (R() - .5) * 2 * amp]);
  g.lineJoin = g.lineCap = "round";
  if (fuell) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    p.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    g.save(); pfad(q, zu, rund); g.fillStyle = fuell; g.fill(); g.clip();
    const gr = Math.max(x1 - x0, y1 - y0);
    for (let i = 0; i < flecken; i++) {
      const x = x0 + F() * (x1 - x0), y = y0 + F() * (y1 - y0), r = gr * (.15 + F() * .3), v = g.createRadialGradient(x, y, 0, x, y, r), h = i % 2 ? "255,250,205" : gr > 900 ? "50,90,60" : "70,40,60";
      const a = gr > 900 ? (i % 2 ? .12 : .1) : i % 2 ? .26 : .13; v.addColorStop(0, `rgba(${h},${a})`); v.addColorStop(.75, `rgba(${h},${a * .7})`); v.addColorStop(1, `rgba(${h},0)`);
      g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    pfad(q, zu, rund); g.strokeStyle = "rgba(70,35,50,.16)"; g.lineWidth = Math.min(26, gr * .12); g.stroke();
    g.restore();
  }
  if (linie) { pfad(q, zu, rund); g.strokeStyle = linie; g.lineWidth = lw; g.stroke(); }
}
const ell = (x, y, a, b = a, n = 14) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.2832) * a, y + Math.sin(i / n * 6.2832) * b]);
const eck = (x, y, w, h) => [[x, y], [x + w / 2, y - 1], [x + w, y], [x + w + 1, y + h / 2], [x + w, y + h], [x + w / 2, y + h + 1], [x, y + h], [x - 1, y + h / 2]];
const kreis = (x, y, a, b, f, o = {}) => farbe(ell(x, y, a, b), f, { rund: true, ...o });
const kasten = (x, y, w, h, f, o) => farbe(eck(x, y, w, h), f, o);
function strich(p, c, lw, rund = true) { g.lineCap = g.lineJoin = "round"; pfad(p, false, rund); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); }
function wort(s, x, y, gr, c = TINTE, o = {}) {
  g.save(); g.font = `${o.fett ?? 700} ${gr}px Mali`; g.textAlign = o.seite || "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  if (o.rand) { g.strokeStyle = o.rand; g.lineWidth = o.rb || gr * .2; g.strokeText(s, x, y); }
  g.fillStyle = c; g.fillText(s, x, y); g.restore();
}
function plopp(s, x, y, gr, t, t0, c, o) { const p = an(t, t0, .7); if (p > 0) mit(x, y, feder(p), 0, () => wort(s, 0, 0, gr, c, o)); }
function schein(x, y, r, a = .6, c = "255,214,110") { const v = g.createRadialGradient(x, y, 0, x, y, r); v.addColorStop(0, `rgba(${c},${a})`); v.addColorStop(1, `rgba(${c},0)`); g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
function haken(x, y, s, p) { if (p <= 0) return; const a = [[-22, 0], [-6, 18], [26, -24]]; mit(x, y, s * feder(p), 0, () => { strich(a, "#fff8e8", 20, false); strich(a, "#4f9a4a", 11, false); }); }
function kreuz(x, y, s, p) { if (p <= 0) return; mit(x, y, s * feder(p), 0, () => { for (const [c, w] of [["#fff8e8", 20], ["#d8503f", 11]]) { strich([[-18, -18], [18, 18]], c, w); strich([[18, -18], [-18, 18]], c, w); } }); }

/* ---------- Zahlenfiguren ---------- */
const bog = (cx, cy, a, b, w0, w1, n = 9) => Array.from({ length: n }, (_, i) => { const w = (w0 + (w1 - w0) * i / (n - 1)) * Math.PI / 180; return [cx + Math.cos(w) * a, cy + Math.sin(w) * b]; });
const ZIFFER = {
  1: [[[.1, .24], [.34, .04], [.34, 1]], false], 
  7: [[[.02, .04], [.6, .04], [.24, 1]], false],
  3: [[...bog(.29, .27, .25, .23, -160, 85), ...bog(.27, .74, .31, .26, -80, 155)], true],
};
const GESICHT = { 1: [.34, .17], 7: [.33, .06], 3: [.32, .07] };
const FARBE = { 7: "#e9694f", 3: "#f2b23e", 1: "#5a9fb8" };
function figurZiffer(z, x, y, h, t, o = {}) {
  /* x = Mitte, y = Boden */
  const bein = h * .2, k = h - bein, ph = (o.geh ? t * 9 : 0) + (o.ph || 0), c = o.farbe || FARBE[z];
  const hops = (o.geh ? Math.abs(Math.sin(ph)) * h * .04 : Math.sin(t * 2.4 + (o.ph || 0)) * h * .008) + (o.sprung || 0);
  const X = x - k * .3, Y = y - h - hops, P = ([a, b]) => [X + a * k, Y + b * k], fx = z === 1 ? .34 : .26;
  const aus = o.sprung > 4 ? .06 : 0;
  // Beine
  [-1, 1].forEach((s) => {
    const sw = o.geh ? Math.sin(ph + (s > 0 ? Math.PI : 0)) * h * .07 : 0, hx = X + (fx + s * .07) * k, fy = y - (o.sprung || 0) - (o.geh ? Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * h * .04 : 0);
    const fu = hx + sw + s * k * aus; strich([[hx, Y + k * .97], [(hx + fu) / 2 + 2, (Y + k + fy) / 2], [fu, fy - 6]], TINTE, h * .026);
    kreis(fu + h * .022, fy - h * .018, h * .05, h * .028, o.schuh || "#5b7f58", { lw: 3, seed: 4 + s, flecken: 2, amp: .7 });
  });
  // Arme
  const arm = (s, hoch) => {
    const ax = X + (s < 0 ? (z === 7 ? .4 : z === 1 ? .3 : .1) : z === 7 ? .44 : z === 1 ? .38 : .52) * k, ay = Y + k * (z === 7 ? .5 : .52);
    const w = hoch ? Math.sin(t * 9) * .12 : Math.sin(t * 2.4) * .03, ex = ax + s * h * .22, ey = ay + (hoch ? -h * (.2 + w) : h * (.12 + w));
    strich([[ax, ay], [ax + s * h * .13, ay + (hoch ? h * .02 : h * .02)], [ex, ey]], TINTE, h * .024);
    kreis(ex, ey, h * .032, h * .032, "#fbe3c4", { lw: 3, flecken: 0, amp: .6 });
  };
  if (o.arme !== 0) { if (o.links !== 0) arm(-1, o.links === 2); if (o.rechts !== 0) arm(1, o.rechts === 2); }
  // Körper
  const R = zuf(zappel + z * 9), p = ZIFFER[z][0].map(P).map(([a, b]) => [a + (R() - .5) * 2, b + (R() - .5) * 2]), rd = ZIFFER[z][1], b = k * .2;
  strich(p, TINTE, b + 9, rd); strich(p, c, b, rd);
  g.save(); g.globalAlpha = .28; g.translate(-b * .16, -b * .16); strich(p, "#fff6d8", b * .42, rd); g.restore();
  g.save(); g.globalAlpha = .16; g.translate(b * .3, b * .24); strich(p, "#5a2030", b * .2, rd); g.restore();
  // Gesicht
  const [gx, gy] = P(GESICHT[z]), blink = ((t + (o.ph || 0)) % 3.7) < .13, r = k * .068, bl = o.blick || [0, 0];
  [-1, 1].forEach((s) => {
    const ex = gx + s * r * 1.12, ey = gy - r * .55;
    if (blink) strich([[ex - r * .7, ey], [ex, ey + r * .3], [ex + r * .7, ey]], TINTE, 5);
    else { kreis(ex, ey, r, r * 1.12, "#fffdf6", { lw: 3.2, flecken: 0, amp: .5 }); g.fillStyle = "#2b1f1b"; g.beginPath(); g.arc(ex + bl[0] * r * .4, ey + bl[1] * r * .4, r * .52, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(ex + bl[0] * r * .4 - r * .17, ey + bl[1] * r * .4 - r * .2, r * .17, 0, 7); g.fill(); }
    g.fillStyle = "rgba(225,70,80,.38)"; g.beginPath(); g.ellipse(gx + s * r * 2, gy + r * .85, r * .55, r * .36, 0, 0, 7); g.fill();
  });
  const my = gy + r * .95;
  if (o.mund === "oh") kreis(gx, my + 4, r * .34, r * .42, "#7a2a30", { lw: 3, flecken: 0, amp: .4 });
  else strich([[gx - r * .7, my], [gx, my + r * (o.mund === "traurig" ? -.35 : .5)], [gx + r * .7, my]], TINTE, 4.5);
}
function figur(s, x, y, h, t, o = {}) {
  const d = h * .56, n = s.length;
  g.fillStyle = "rgba(60,40,60,.2)"; g.beginPath(); g.ellipse(x, y + 2, h * .27 * n, h * .035, 0, 0, 7); g.fill();
  [...s].forEach((z, i) => figurZiffer(+z, x + (i - (n - 1) / 2) * d, y, h, t, { ...o, ph: i * 1.3 + (o.ph0 || 0), links: i === 0 ? (o.links ?? 1) : 0, rechts: i === n - 1 ? (o.rechts ?? 1) : 0, sprung: o.sprung ? o.sprung(i) : 0 }));
}

/* ---------- Bildbausteine ---------- */
function himmel(a, b, seed = 1) {
  const v = g.createLinearGradient(0, 40, 0, 850); v.addColorStop(0, a); v.addColorStop(1, b); g.fillStyle = v; g.fillRect(0, 0, W, 900);
  const F = zuf(seed);
  for (let i = 0; i < 46; i++) { const x = F() * W, y = F() * 850, r = 80 + F() * 260, c = i % 2 ? "255,255,240" : "90,60,120", q = g.createRadialGradient(x, y, r * .2, x, y, r); q.addColorStop(0, `rgba(${c},.09)`); q.addColorStop(.85, `rgba(${c},.055)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
}
function huegel(y, hoehe, f, seed) {
  const F = zuf(seed), p = [[-40, 1120]]; for (let x = -40; x <= 1960; x += 200) p.push([x, y + (F() - .5) * 2 * hoehe]); p.push([1980, 1120]);
  farbe(p, f, { rund: true, seed, still: true, flecken: 16 });
  g.save(); pfad(p, true, true); g.clip(); g.globalAlpha = .35;
  for (let i = 0; i < 90; i++) { const x = F() * W, yy = y - hoehe + F() * 350; strich([[x, yy], [x + 5, yy - 15]], "#3f6b46", 3); strich([[x + 7, yy], [x + 14, yy - 11]], "#3f6b46", 3); } g.restore();
}
function wolke(x, y, s, f = "#fffaf0") { mit(x, y, s, 0, () => farbe([[-90, 20], [-80, -18], [-45, -24], [-22, -58], [28, -56], [46, -26], [84, -22], [92, 18], [40, 30], [-40, 30]], f, { rund: true, seed: 5, linie: "#8d8290", lw: 3 })); }
function baum(x, y, s, f = "#6fa05a", seed = 2) { mit(x, y, s, 0, () => { farbe([[-12, 0], [-8, -90], [8, -90], [13, 0]], "#9a6b45", { still: true }); farbe([[-60, -90], [-72, -140], [-40, -190], [5, -215], [52, -185], [72, -135], [55, -88], [0, -75]], f, { rund: true, still: true, seed }); }); }
function stern(x, y, r, f = "#ffd866", o) { farbe(Array.from({ length: 10 }, (_, i) => { const w = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .48 : r; return [x + Math.cos(w) * q, y + Math.sin(w) * q]; }), f, { lw: 3, flecken: 2, amp: 1, ...o }); }
function blume(x, y, f) { strich([[x, y], [x + 2, y - 26]], "#4c7a4a", 4); for (let i = 0; i < 5; i++) kreis(x + 2 + Math.cos(i * 1.257) * 9, y - 32 + Math.sin(i * 1.257) * 9, 7, 7, f, { lw: 2, flecken: 0, still: true, amp: .3 }); kreis(x + 2, y - 32, 5, 5, "#ffe27a", { lw: 2, flecken: 0, still: true, amp: .3 }); }
function schild(x, y, w, h, f = "#e8c58f", o = {}) { kasten(x - 8, y, 16, o.pfosten ?? 90, "#9a6b45", { seed: 3 }); kasten(x - w / 2, y - h, w, h, f, { seed: 8 }); }
function sterneBg(seed, n = 90) { const F = zuf(seed); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(255,240,190,${.3 + F() * .6})`; g.beginPath(); g.arc(F() * W, 40 + F() * 560, 1.5 + F() * 3, 0, 7); g.fill(); } }
function mond(x, y, r) { schein(x, y, r * 3, .35); kreis(x, y, r, r, "#ffe9a8", { still: true, seed: 6 }); }

/* ---------- Seiten ---------- */
const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
const HAUSF = ["#f3d9a4", "#e9a58d", "#a9c9c4", "#d8b8cf", "#c8d59a", "#f0c37a"], DACHF = ["#b5533f", "#5f7f94", "#8a5a72", "#6d8a56"];
const hausOrt = (i) => { const r = Math.floor(i / 7), s = i % 7; return [255 + s * 203 + (r % 2 ? 40 : 0), [412, 616, 822][r] + Math.sin(i * 2.1) * 8]; };
function haus(i, offen) {
  const [x, y] = hausOrt(i), F = zuf(i + 40), w = 104 + F() * 18, h = 82 + F() * 16, ziel = i === 20;
  kasten(x - w / 2, y - h, w, h, HAUSF[i % 6], { still: true, seed: i + 2 });
  farbe([[x - w / 2 - 14, y - h + 3], [x, y - h - 56], [x + w / 2 + 14, y - h + 3]], DACHF[i % 4], { still: true, seed: i + 9 });
  if (offen) schein(x, y - h * .5, 120, ziel ? .8 : .5);
  kasten(x - 40, y - h + 12, 80, 46, offen ? "#ffe07a" : "#8292a0", { still: true, lw: 3, flecken: 2 });
  wort(PRIM[i], x, y - h + 50, 40, offen ? "#5a2f20" : "#dfe6ea");
}
const S = [];
const ereig = [];                                   // Klänge: [Szene, Zeit, Art, Wert]
const ton = (t, art, v = 0) => ereig.push([S.length, t, art, v]);

/* 1 Titelseite */
ton(1, "plopp"); ton(1.6, "plopp", 2);
S.push({ d: 6, texte: [], voll: true, bg() {
  himmel("#8cc4cf", "#fbe7bd", 3); schein(960, 560, 800, .5, "255,240,190"); wolke(330, 230, 1.5); wolke(1590, 300, 1.7); wolke(1240, 150, .8);
  huegel(760, 40, "#a9c77c", 4); huegel(860, 30, "#7fae66", 9); baum(230, 850, 1.5); baum(1700, 860, 1.7, "#86ad58", 7); baum(1530, 830, .9, "#5f9560", 3);
  for (let i = 0; i < 15; i++) blume(130 + i * 124, 950 + (i * 37) % 80, ["#e9694f", "#fff6e0", "#c78bc0"][i % 3]);
}, vg() { g.fillStyle = "#7fae66"; }, draw(t) {
  figur("73", 960, 925, 390, t, { rechts: 2, sprung: (i) => { const p = an(t, 1 + i * .25, .7); return Math.sin(p * Math.PI) * 70; } });
  const p = feder(an(t, .5, .9)); mit(960, 270, p, -.02, () => wort("Die 73", 0, 0, 210, "#c9452f", { rand: "#fff8e6", rb: 34 }));
  g.globalAlpha = an(t, 1.7); wort("Eine Zahl, die es nur einmal gibt", 960, 405, 66, TINTE, { rand: "#fff8e6", rb: 18 }); g.globalAlpha = 1;
} });

/* 2 Lieblingszahl */
ton(.8, "plopp"); ton(3.2, "herz"); ton(3.7, "herz", 2); ton(4.2, "herz", 4);
S.push({ d: 8.5, texte: [[0, "Die 73 ist die Lieblingszahl von Sheldon Cooper", "aus „The Big Bang Theory“."]], bg() {
  himmel("#d9c7a0", "#ecd9ae", 8); for (let x = 100; x < 1900; x += 90) { g.globalAlpha = .13; strich([[x, 0], [x + 4, 690]], "#8a5a40", 10); } g.globalAlpha = 1;
  farbe([[-40, 690], [900, 684], [1960, 690], [1960, 950], [-40, 950]], "#b98455", { still: true, seed: 12, flecken: 14 });
  kreis(960, 790, 640, 70, "#7f9fa8", { still: true, seed: 4 });
  kasten(170, 150, 400, 290, "#fdfcf4", { still: true, lw: 9, linie: "#8a8f94" });
  g.save(); g.globalAlpha = .85; wort("7 · 3 = 21", 370, 230, 50, "#3a6ea5"); wort("73 ↔ 37", 370, 310, 50, "#c9452f"); wort("1001001", 370, 390, 50, "#4f8a4a"); g.restore();
  kasten(1420, 130, 330, 18, "#9a6b45", { still: true }); kasten(1420, 300, 330, 18, "#9a6b45", { still: true });
  ["#c9563f", "#5f8ba0", "#e0b04a", "#7a9a5a", "#8a5a82", "#d98a5a"].forEach((c, i) => { kasten(1436 + i * 34, 40 + i % 3 * 8, 29, 88 - i % 3 * 8, c, { still: true, lw: 3 }); kasten(1540 + i * 32, 205 + i % 2 * 12, 27, 93 - i % 2 * 12, c, { still: true, lw: 3, seed: i }); });
  kreis(1475, 258, 34, 34, "#7fb0c0", { still: true });
  // Sofa
  kasten(560, 420, 800, 260, "#a9583f", { still: true, seed: 5 }); kasten(590, 590, 370, 90, "#c2704f", { still: true, seed: 6 }); kasten(962, 590, 370, 90, "#c2704f", { still: true, seed: 7 });
  kasten(560, 675, 800, 70, "#8f4836", { still: true, seed: 5 });
  for (const x of [500, 1330]) farbe([[x, 750], [x, 530], [x + 45, 495], [x + 90, 530], [x + 90, 750]], "#b5633f", { rund: false, still: true, seed: x });
  kasten(1590, 480, 14, 270, "#6d5646", { still: true }); farbe([[1530, 490], [1560, 390], [1634, 390], [1664, 490]], "#f7dc92", { still: true }); schein(1597, 470, 260, .45);
}, draw(t) {
  const p = an(t, .5, .8);
  mit(0, (1 - weich(p)) * -60, 1, 0, () => { if (p > 0) figur("73", 775, 700, 300, t, { rechts: t > 3 ? 2 : 1, mund: "" }); });
  for (let i = 0; i < 3; i++) { const q = an(t, 3.2 + i * .5, 3); if (q <= 0 || q >= 1) continue; g.globalAlpha = kl(4 - q * 4); mit(1010 + i * 60 + Math.sin(q * 7 + i) * 24, 480 - q * 260, feder(kl(q * 4)) * (.9 + i * .15), Math.sin(q * 6) * .2, () => farbe([[0, 34], [-36, -2], [-30, -30], [-10, -32], [0, -16], [10, -32], [30, -30], [36, -2]], "#e0564f", { rund: true, seed: 3 })); g.globalAlpha = 1; }
} });

/* 3 Primzahlstraße */
const LICHT = (i) => 1.2 + i * .26;
PRIM.forEach((_, i) => ton(LICHT(i), "glocke", i)); ton(9.2, "plopp"); [9.6, 10.2, 10.8].forEach((t, i) => ton(t, "plopp", i * 2)); ton(11.4, "tusch");
S.push({ d: 15.5, texte: [[0, "In der Primzahlstraße wohnen die Primzahlen,", "eine neben der anderen."], [7.2, "Im 21. Haus wohnt die 73.", "Und 7 mal 3 ist genau 21!"]], bg() {
  himmel("#6d86b8", "#f6c9a0", 6); mond(1700, 135, 46); huegel(395, 14, "#8fae7a", 5); huegel(600, 14, "#7a9f68", 6); huegel(806, 12, "#668f58", 7); baum(130, 420, .7); baum(130, 640, .7, "#5a8a55", 4); baum(1800, 640, .6);
  for (let i = 0; i < 21; i++) haus(i, false);
}, vor() { this.an = PRIM.map((_, i) => i); }, draw(t) {
  let n = 0; for (let i = 0; i < 21; i++) if (t > LICHT(i)) { n = i + 1; haus(i, true); }
  if (n && t < 8.8) { const [x, y] = hausOrt(n - 1); mit(x, y - 168, 1, 0, () => { kreis(0, -4, 44, 30, "#fff6dc", { lw: 3 }); wort(n + ".", 0, 11, 40, "#c9452f"); }); }
  if (t > 8.8) {
    const q = an(t, 8.8, .8), [x, y] = hausOrt(20); figur("73", x + 205 * weich(q), y + 12, 230 * misch(.4, 1, feder(q)), t, { rechts: 2 });
    mit(x, y - 168, 1, 0, () => { kreis(0, -4, 50, 34, "#ffe27a", { lw: 4 }); wort("21.", 0, 13, 46, "#c9452f"); });
  }
  const o = { rand: "#fff8e6" }; plopp("7", 690, 185, 130, t, 9.6, FARBE[7], o); plopp("·", 790, 185, 130, t, 9.9, TINTE, o); plopp("3", 885, 185, 130, t, 10.2, "#d9922a", o); plopp("=", 1000, 185, 130, t, 10.8, TINTE, o); plopp("21", 1150, 185, 130, t, 11.4, "#4f8a4a", o);
} });

/* 4 Spiegel */
ton(3.4, "zauber"); ton(6.8, "plopp"); ton(7.6, "plopp", 3); ton(9, "tusch");
S.push({ d: 14, texte: [[0, "Die 73 schaut in den Zauberspiegel."], [3.2, "Und wer schaut heraus?", "Die 37!"], [6.6, "Die 37 ist die 12. Primzahl, die 73 ist die 21.", "Sogar ihr Platz ist gespiegelt: 12 und 21."]], bg() {
  himmel("#e4c3b4", "#f3dfc0", 14); for (let i = 0; i < 60; i++) { g.globalAlpha = .2; stern(90 + (i % 12) * 160 + (Math.floor(i / 12) % 2) * 80, 90 + Math.floor(i / 12) * 130, 13, "#b5637a", { still: true, linie: null }); } g.globalAlpha = 1;
  farbe([[-40, 710], [960, 704], [1960, 710], [1960, 950], [-40, 950]], "#a87850", { still: true, seed: 22, flecken: 14 });
  kreis(1330, 440, 360, 372, "#d9a441", { still: true, seed: 9, lw: 6 }); kreis(1330, 440, 312, 326, "#bfe0e4", { still: true, seed: 11 });
  for (let i = 0; i < 16; i++) kreis(1330 + Math.cos(i * .3927) * 337, 440 + Math.sin(i * .3927) * 349, 13, 13, "#f7d77c", { still: true, lw: 3, flecken: 0 });
  kasten(1180, 790, 300, 40, "#b98230", { still: true });
}, draw(t) {
  const q = weich(an(t, .2, 2.4));
  figur("73", misch(-150, 560, q), 800, 380, t, { geh: q < 1, blick: [1, 0], rechts: t > 3.6 ? 2 : 1, mund: t > 3.4 && t < 5 ? "oh" : "" });
  const r = an(t, 3.2, 1);
  g.save(); pfad(ell(1330, 440, 306, 320, 30), true, true); g.clip();
  aufs(ebene, () => { g.clearRect(0, 0, W, H); figur("37", 1330, 715, 380, t + .4, { blick: [-1, 0], links: t > 3.6 ? 2 : 1, mund: t > 3.4 && t < 5 ? "oh" : "" }); });
  g.globalAlpha = r; g.drawImage(ebene, 0, 0); g.globalAlpha = .4;
  strich([[1110, 380], [1260, 210]], "#fff", 16); strich([[1120, 450], [1200, 360]], "#fff", 9); g.globalAlpha = 1; g.restore();
  if (r > 0 && r < 1) { const F = zuf(5); for (let i = 0; i < 24; i++) { const w = F() * 6.28, d = 120 + r * 300 * F(); g.globalAlpha = 1 - r; stern(1330 + Math.cos(w) * d, 440 + Math.sin(w) * d, 18); } g.globalAlpha = 1; }
  const tafel = (x, y, a, b, t0) => { const p = an(t, t0, .7); if (p <= 0) return; mit(x, y, feder(p), 0, () => { kasten(-125, -65, 250, 120, "#fff3d2", { seed: 5 }); wort("Platz", 0, -22, 34); const s = weich(an(t, 9, .9)), hb = Math.sin(s * Math.PI) * 14, k = 1 + hb / 60; wort(a + b, 0, 40, 66 * k, "#c9452f"); }); };
  tafel(560, 285, "2", "1", 6.8); tafel(1330, 150, "1", "2", 7.6);
  const p = weich(an(t, 9, .8)); if (p > 0) { g.globalAlpha = p; strich([[715, 235], [930, 105], [1175, 125]], "#c9452f", 8); strich([[1145, 95], [1178, 126], [1138, 150]], "#c9452f", 8, false); strich([[738, 188], [712, 238], [768, 240]], "#c9452f", 8, false); g.globalAlpha = 1; }
} });

/* 5 Laternen */
const BIN = [1, 0, 0, 1, 0, 0, 1], PAAR = (k) => 7 + k * 1.1;
BIN.forEach((b, i) => ton(1.2 + i * .4, b ? "glocke" : "tock", b ? 7 : 0)); [0, 1, 2, 3].forEach((k) => ton(PAAR(k), "plopp", k * 2)); ton(11.2, "tusch");
S.push({ d: 14, texte: [[0, "In der Computersprache gibt es nur 0 und 1.", "Da heißt die 73: 1001001."], [6.2, "Von links und von rechts gelesen ist das gleich.", "So etwas nennt man Palindrom."]], bg() {
  himmel("#25305c", "#7a6a9c", 16); sterneBg(4); mond(1640, 150, 52); huegel(700, 26, "#46618a", 3); huegel(775, 18, "#3c6660", 8);
  for (const x of [130, 1790]) kasten(x - 13, 170, 26, 640, "#6b4a3a", { still: true });
}, draw(t) {
  const ort = (i) => { const x = 330 + i * 210; return [x, 205 + (1 - ((x - 960) / 830) ** 2) * 110]; };
  strich(Array.from({ length: 13 }, (_, i) => { const x = 130 + i * 138.3; return [x, 205 + (1 - ((x - 960) / 830) ** 2) * 110]; }), "#2c2430", 6);
  BIN.forEach((b, i) => {
    const [x, y] = ort(i), aw = t > 1.2 + i * .4, k = Math.min(i, 6 - i), h = t > PAAR(k), sch = Math.sin(t * 1.6 + i) * .05;
    if (aw && b) schein(x, y + 95, 190, .75);
    mit(x, y, 1, sch, () => { strich([[0, 0], [0, 28]], "#2c2430", 5); kreis(0, 95, 68, 70, aw && b ? "#ffcf5a" : "#5d6484", { seed: i + 3 }); kasten(-26, 20, 52, 14, "#8a5a45", { lw: 3 }); kasten(-26, 156, 52, 14, "#8a5a45", { lw: 3 }); if (aw) wort(b, 0, 126, 92, b ? "#8a3a20" : "#d5dbec"); });
    if (h) { const p = feder(an(t, PAAR(k), .6)); mit(x, y + 218, p, 0, () => { kreis(0, 0, 26, 26, ["#e9694f", "#7cc07a", "#6fb8d8", "#ffd866"][k], { lw: 4 }); }); }
  });
  const m = kl((t - 6.3) / 3.8), sx = 610 * m;
  [-1, 1].forEach((s) => { g.save(); g.translate(960 + s * (850 - sx * .98), 800); g.scale(-s, 1); const w = Math.sin(t * 6) * 5;
    farbe([[-70, 0], [-62, -16], [20, -20], [40, -62], [66, -66], [74, -40], [60, -6 ], [80 + w, 0]], "#e8c79a", { rund: true }); strich([[52, -62], [44, -92]], TINTE, 4); strich([[64, -62], [74, -92]], TINTE, 4); kreis(44, -94, 6, 6, "#2b1f1b", { flecken: 0 }); kreis(74, -94, 6, 6, "#2b1f1b", { flecken: 0 });
    kreis(-14, -48, 46, 44, s < 0 ? "#d9705a" : "#6fa8b8", { seed: 7 }); strich(Array.from({ length: 16 }, (_, i) => [-14 + Math.cos(i * .75) * (34 - i * 2.1), -48 + Math.sin(i * .75) * (34 - i * 2.1)]), TINTE, 4); g.restore(); });
  figur("73", 960, 815, 215, t, { links: t > 11 ? 2 : 1, rechts: t > 11 ? 2 : 1, blick: [0, -1], sprung: (i) => t > 11.2 ? Math.abs(Math.sin((t - 11.2) * 5 + i)) * 24 : 0 });
} });

/* 6 Gibt es weitere? */
const KAND = [[11, 480, 210], [19, 760, 130], [29, 1010, 240], [43, 1290, 140], [61, 1540, 250], [89, 1720, 120], [53, 300, 350], [97, 1250, 370]];
KAND.forEach((_, i) => ton(2.2 + i * .4, "tock", i)); ton(7.2, "blatt"); ton(9, "stempel");
S.push({ d: 16, texte: [[0, "Gibt es noch mehr Zahlen,", "die beides können?"], [6.6, "Nein! Carl Pomerance und Chris Spicer haben 2019 bewiesen:", "Die 73 ist die einzige „Sheldon-Primzahl“."]], bg() {
  himmel("#1f2a55", "#5f6ea8", 19); sterneBg(9, 130); huegel(720, 30, "#3d5f78", 12); huegel(790, 14, "#35584f", 15); baum(120, 800, 1.1, "#3f6a55");
}, draw(t) {
  KAND.forEach(([n, x, y], i) => { const w = an(t, 2.2 + i * .4, .8), v = 1 - an(t, 6.2, .8); if (v <= 0) return; g.globalAlpha = v * misch(1, .6, w); stern(x, y + Math.sin(t * 2 + i) * 6, 72, "#ffd866", { seed: i + 2 }); wort(n, x, y + 17 + Math.sin(t * 2 + i) * 6, 46); g.globalAlpha = v; kreuz(x + 44, y + 40, 1.2, w); g.globalAlpha = 1; });
  figur("73", 470, 810, 270, t, { blick: [1, -1], rechts: 2, mund: t < 6.4 ? "oh" : "" });
  mit(745, 640, 1, -.5 + Math.sin(t * .9) * .1 * (t < 6.4 ? 1 : 0), () => { kasten(-90, -22, 120, 44, "#b5793f", { seed: 4 }); kasten(26, -30, 130, 60, "#d9a441", { seed: 5 }); });
  strich([[745, 650], [690, 806]], "#6b4a3a", 11); strich([[745, 650], [745, 812]], "#6b4a3a", 11); strich([[745, 650], [805, 806]], "#6b4a3a", 11);
  const p = an(t, 7.2, .9); if (p > 0) mit(1290, 400, feder(p), .02, () => {
    kasten(-370, -270, 740, 560, "#fbeecb", { seed: 13, flecken: 10 }); kasten(-395, -292, 790, 38, "#d9b777", { seed: 3 }); kasten(-395, 270, 790, 38, "#d9b777", { seed: 4 });
    wort("Beweis", 0, -165, 82, "#c9452f"); wort("Carl Pomerance", 0, -75, 52, TINTE, { fett: 500 }); wort("& Chris Spicer", 0, -12, 52, TINTE, { fett: 500 }); wort("2019", 0, 65, 60); 
    const q = an(t, 9, .35); if (q > 0) mit(20, 170, misch(2.2, 1, q), -.09, () => { g.globalAlpha = q; kasten(-250, -56, 500, 104, null, { linie: "#c9452f", lw: 9 }); wort("NUR DIE 73!", 0, 20, 70, "#c9452f"); g.globalAlpha = 1; });
  });
} });

/* 7a Raupe */
const RAUPE = [2, 4, 7, 5, 9, 8, 9];
ton(1, "plopp"); ton(1.9, "plopp", 2); RAUPE.forEach((_, i) => ton(6.8 + i * .3, "plopp", i)); ton(9.4, "tusch");
S.push({ d: 14.5, texte: [[0, "Aber die 73 hat Verwandte. Die 17 ist die 7. Primzahl,", "und 1 mal 7 ist 7."], [6, "Diese lange Raupe ist die 181 440. Primzahl. Nimmst du alle", "ihre Ziffern mal, kommt genau 181 440 heraus!"]], bg() {
  himmel("#9fd0d2", "#f7eac0", 23); wolke(1500, 170, 1.2); wolke(900, 120, .8); huegel(690, 24, "#b2cd80", 21); huegel(790, 14, "#86b368", 25); baum(1760, 790, 1.4);
  for (let i = 0; i < 9; i++) blume(120 + i * 210, 838 - (i % 2) * 16, ["#e9694f", "#fff6e0", "#c78bc0"][i % 3]);
}, draw(t) {
  figur("17", misch(300, 240, 0), 520 + 270 * 1, 250, t, { rechts: t > .8 && t < 5 ? 2 : 1 });
  const o = { rand: "#fff8e6" }, y = 300, v = misch(1, .0, an(t, 5.6, .5));
  if (v > 0) { g.globalAlpha = v; plopp("1 · 7 = 7", 620, 400, 120, t, 1, "#3a7f98", o); plopp("7. Primzahl", 1130, 400, 74, t, 1.9, TINTE, o); haken(1390, 372, 1.5, an(t, 2.6)); g.globalAlpha = 1; }
  const q = weich(an(t, 5.4, 1.8)), x0 = misch(2200, 640, q);
  if (q > 0) {
    for (let i = 7; i >= 0; i--) { const x = x0 + i * 122, yy = 725 - Math.abs(Math.sin(t * (q < 1 ? 6 : 2) - i * .7)) * (q < 1 ? 26 : 9);
      strich([[x - 18, yy + 55], [x - 22, yy + 86]], TINTE, 7); strich([[x + 18, yy + 55], [x + 22, yy + 86]], TINTE, 7);
      if (i === 0) { strich([[x - 20, yy - 60], [x - 46, yy - 112]], TINTE, 5); strich([[x + 16, yy - 62], [x + 26, yy - 118]], TINTE, 5); kreis(x - 47, yy - 116, 11, 11, "#e9694f"); kreis(x + 27, yy - 122, 11, 11, "#e9694f"); }
      kreis(x, yy, i ? 68 : 76, i ? 66 : 74, i ? ["#a5cf6a", "#7dbb6a"][i % 2] : "#c6dc72", { seed: i + 5 });
      if (i) wort(RAUPE[i - 1], x, yy + 28 - (t > 6.8 + (i - 1) * .3 ? Math.sin(an(t, 6.8 + (i - 1) * .3, .5) * 3.14) * 22 : 0), 82, "#3c4a20");
      else { [-1, 1].forEach((s) => { kreis(x - 12 + s * 22, yy - 14, 14, 16, "#fff", { lw: 3, flecken: 0, amp: .5 }); g.fillStyle = "#2b1f1b"; g.beginPath(); g.arc(x - 16 + s * 22, yy - 12, 7, 0, 7); g.fill(); }); strich([[x - 34, yy + 18], [x - 12, yy + 32], [x + 12, yy + 18]], TINTE, 5); } }
    plopp("2 · 4 · 7 · 5 · 9 · 8 · 9", 1060, 330, 88, t, 7, "#4c7a35", o); plopp("= 181 440", 1060, 460, 112, t, 9.4, "#c9452f", o);
  }
} });

/* 7b Mirpzahlen */
const MIRP = [["13", "31"], ["17", "71"], ["37", "73"], ["79", "97"]], DREH = (i) => 3 + i * .9;
MIRP.forEach((_, i) => ton(DREH(i), "plopp", i * 2)); ton(7.4, "tusch");
S.push({ d: 11.5, texte: [[0, "Manche Primzahlen werden rückwärts gelesen", "zu einer anderen Primzahl."], [6.2, "Sie heißen Mirpzahlen.", "Das ist „Prim“ rückwärts!"]], bg() {
  himmel("#7fb8d6", "#fdeccb", 31); wolke(250, 640, 1.5); wolke(1000, 730, 1.9); wolke(1650, 610, 1.4); wolke(700, 130, .7);
}, draw(t) {
  MIRP.forEach(([a, b], i) => {
    const x = 330 + i * 420, y = 340 + (i % 2) * 70 + Math.sin(t * 1.1 + i * 1.7) * 16, p = weich(an(t, DREH(i), .9)), k = Math.cos(p * Math.PI);
    mit(x, y, 1, Math.sin(t * .8 + i) * .03, () => {
      strich([[-80, 120], [-38, 235]], TINTE, 4); strich([[80, 120], [38, 235]], TINTE, 4);
      farbe([[0, -190], [100, -160], [158, -70], [145, 30], [80, 125], [0, 150], [-80, 125], [-145, 30], [-158, -70], [-100, -160]], ["#e9836a", "#f2c05a", "#8fc08a", "#b794c4"][i], { rund: true, seed: i + 3, flecken: 9 });
      kasten(-42, 232, 84, 62, "#b98455", { seed: 5 }); kreis(0, -35, 104, 80, "#fff6dc", { lw: 3 });
      g.save(); g.scale(Math.max(.04, Math.abs(k)), 1); wort(p < .5 ? a : b, 0, 8, 124, p < .5 ? TINTE : "#c9452f"); g.restore();
      if (p >= 1) { g.globalAlpha = an(t, DREH(i) + .9, .4); wort(a + " ↔ " + b, 0, 105, 42, "#fff8e6", { rand: TINTE, rb: 9 }); g.globalAlpha = 1; }
    });
  });
  if (t > 6.6) { const o = { rand: "#fff8e6" }, p = weich(an(t, 8, 1.1)); const u = "PRIM", n = 4; [...u].forEach((c, i) => { const xa = 960 + (i - 1.5) * 105, xb = 960 + (n - 1 - i - 1.5) * 105; const q = feder(an(t, 6.6 + i * .1, .6)); if (q > 0) mit(misch(xa, xb, p), 815 - Math.sin(p * Math.PI) * (i % 2 ? 60 : -30) , q, 0, () => wort(c, 0, 0, 115, ["#c9452f", "#3a7f98", "#4f8a4a", "#8a5a92"][i], o)); }); }
} });

/* 7c Perlenketten */
const KETTE = [[5, "101"], [7, "111"], [17, "10001"], [31, "11111"], [107, "1101011"]];
KETTE.forEach((_, i) => ton(1 + i * .8, "glocke", i * 3));
S.push({ d: 10.5, texte: [[0, "Und auch diese Primzahlen sind Palindrome,", "wenn man sie mit 0 und 1 schreibt."]], bg() {
  himmel("#f0d3b8", "#f8e8c8", 41); kasten(110, 90, 1700, 710, "#c99a68", { still: true, lw: 7, seed: 31, flecken: 14 }); kasten(150, 128, 1620, 634, "#e9cfa0", { still: true, seed: 32, flecken: 14 });
}, draw(t) {
  KETTE.forEach(([n, b], i) => {
    const p = weich(an(t, 1 + i * .8, .8)), y = 195 + i * 122; if (p <= 0) return; g.globalAlpha = p;
    wort(n, 440, y + 26, 84, "#c9452f", { seite: "right" }); wort("=", 510, y + 24, 70);
    const x = (k) => 1130 + (k - (b.length - 1) / 2) * 118 * misch(1.5, 1, p), by = (k) => y + (1 - ((k - (b.length - 1) / 2) / 3.6) ** 2) * 10;
    strich([[x(0) - 90, y - 12], ...[...b].map((_, k) => [x(k), by(k)]), [x(b.length - 1) + 90, y - 12]], "#7a5a48", 6);
    [...b].forEach((c, k) => { const w = Math.min(k, b.length - 1 - k), hop = t > 6 ? Math.sin(kl((t - 6 - w * .35) / .5) * Math.PI) * 12 : 0; kreis(x(k), by(k) - hop, 47, 46, c === "1" ? "#f2b23e" : "#8fb4c4", { seed: k + i }); wort(c, x(k), by(k) + 21 - hop, 62, c === "1" ? "#6a2f1a" : "#fdfbf0"); });
    g.globalAlpha = 1;
  });
} });

/* 8 Besuch der 17 */
[3, 4, 5].forEach((t, i) => ton(t, "plopp", i * 2)); ton(8.6, "tock"); ton(9.6, "oh");
S.push({ d: 16, texte: [[0, "Am ähnlichsten ist ihr die 17.", "Sie kann alle drei Kunststücke!"], [7, "Nur der Platz ist nicht gespiegelt:", "17 ist die 7. Primzahl, 71 aber erst die 20."]], bg() {
  himmel("#a8d0d8", "#fce3b8", 51); wolke(260, 170, 1.2); wolke(1700, 190, 1.1); huegel(690, 26, "#b7cf86", 52); huegel(785, 14, "#8ab56c", 55); baum(130, 800, 1.2); baum(1810, 800, 1.3, "#86ad58", 7);
  kasten(645, 110, 22, 690, "#9a6b45", { still: true }); kasten(1253, 110, 22, 690, "#9a6b45", { still: true }); kasten(600, 95, 720, 520, "#fbeecb", { still: true, seed: 61, flecken: 12 });
}, draw(t) {
  const q = weich(an(t, .2, 2.2)), tr = t > 9.2 && t < 13;
  figur("73", 385, 810, 330, t, { rechts: 2, blick: [1, 0], links: t > 13 ? 2 : 1 });
  figur("17", misch(2100, 1535, q), 810, 330, t, { geh: q < 1, links: tr ? 1 : 2, blick: [-1, 0], mund: tr ? "traurig" : "", schuh: "#a0506a" });
  wort("17", 960, 185, 82, "#3a7f98");
  [["1 · 7 = 7, Platz 7", 3], ["17 und 71 sind prim", 4], ["binär 10001", 5]].forEach(([s, t0], i) => { g.globalAlpha = an(t, t0 - .4, .4); wort(s, 740, 275 + i * 82, 50, TINTE, { seite: "left", fett: 500 }); g.globalAlpha = 1; haken(685, 258 + i * 82, 1, an(t, t0)); });
  g.globalAlpha = an(t, 8, .5); wort("Platz 7 und Platz 20", 740, 535, 50, "#c9452f", { seite: "left" }); g.globalAlpha = 1; kreuz(685, 518, 1, an(t, 8.6));
} });

/* 9 Schluss */
ton(1.2, "zauber"); ton(3, "tusch");
S.push({ d: 9.5, texte: [[0, "Gute Freunde sind sie trotzdem.", "Aber die 73 gibt es nur einmal."]], bg() {
  himmel("#232d5c", "#8f79a8", 61); sterneBg(21, 150); mond(1560, 200, 74); huegel(640, 40, "#4a6690", 63); huegel(735, 24, "#3b6158", 66); baum(210, 770, 1.6, "#3f6a55"); baum(1740, 780, 1.2, "#35604f", 5);
}, draw(t) {
  const st = (n, x, y, r, t0) => { const p = an(t, t0, .7); if (p > 0) { schein(x, y, r * 2.4, .4 * p); stern(x, y, r * feder(p), "#ffd866", { seed: 8 }); } };
  [[430, 200], [620, 120], [840, 180], [1080, 110], [1290, 230], [330, 330], [1180, 300]].forEach(([x, y], i) => st(0, x, y + Math.sin(t + i) * 5, 22 + (i % 3) * 8, 1 + i * .22));
  figur("73", 790, 785, 330, t, { links: 2, rechts: 1, blick: [0, -.8], sprung: (i) => t > 3 && t < 5 ? Math.abs(Math.sin((t - 3) * 4.7 + i * .4)) * 34 * (1 - an(t, 4.3, .7)) : 0 }); figur("17", 1160, 790, 270, t, { rechts: 2, blick: [-1, -.4], schuh: "#a0506a", ph0: 1 });
  const p = an(t, 5.6, .9); if (p > 0) mit(960, 380, feder(p), -.02, () => wort("Ende", 0, 0, 150, "#ffe7a0", { rand: "#3a3560", rb: 30 }));
} });

/* ---------- Buch: Papier, Rahmen, Text, Umblättern ---------- */
let start = 0; S.forEach((s) => { s.t0 = start; start += s.d; });
const DAUER = start, BLATT = 1.1;
const neu = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; return c; };
const aufs = (c, f) => { const a = g; g = c.getContext("2d"); f(); g = a; };
const papier = neu(), koern = neu(), hilf = neu(), ebene = neu();
aufs(papier, () => { g.fillStyle = "#faf1dc"; g.fillRect(0, 0, W, H); const F = zuf(77); for (let i = 0; i < 60; i++) schein(F() * W, F() * H, 100 + F() * 260, .06, i % 2 ? "200,160,100" : "255,255,255"); });
aufs(koern, () => { const d = g.createImageData(W, H), F = zuf(5); for (let i = 0; i < d.data.length; i += 4) { const v = 236 + F() * 19; d.data[i] = v; d.data[i + 1] = v; d.data[i + 2] = v - 3; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); g.globalAlpha = .1; for (let i = 0; i < 2600; i++) { const x = F() * W, y = F() * H, w = F() * 6.3, l = 6 + F() * 16; strich([[x, y], [x + Math.cos(w) * l, y + Math.sin(w) * l]], F() < .5 ? "#8a6a4a" : "#fff", 1.2); } });
function rahmen(voll) {
  const F = zuf(9), p = [], a = 64, b = 50, c = 1856, d = voll ? 1030 : 846, st = 44, q = () => (F() - .5) * 9;
  for (let x = a; x < c; x += st) p.push([x, b + q()]); for (let y = b; y < d; y += st) p.push([c + q(), y]); for (let x = c; x > a; x -= st) p.push([x, d + q()]); for (let y = d; y > b; y -= st) p.push([a + q(), y]); return p;
}
function seite(i, t) {
  const s = S[i]; zappel = Math.floor((s.t0 + t) * 6) * 101;
  if (!s.bild) { s.bild = neu(); aufs(s.bild, () => s.bg()); }
  g.drawImage(papier, 0, 0); g.save(); pfad(rahmen(s.voll), true, true); g.clip(); g.drawImage(s.bild, 0, 0); s.draw(t); g.restore();
  pfad(rahmen(s.voll), true, true); g.strokeStyle = "rgba(110,75,60,.35)"; g.lineWidth = 3; g.stroke();
  s.texte.forEach(([a, ...z], k) => { const e = s.texte[k + 1] ? s.texte[k + 1][0] : 1e9, al = Math.min(k ? an(t, a, .5) : an(t, .3, .6), 1 - an(t, e - .4, .4)); if (al <= 0) return; g.globalAlpha = al; z.forEach((q, j) => wort(q, 960, 925 + j * 72, 54, TINTE, { fett: 500 })); g.globalAlpha = 1; });
  if (i) wort(i + 1, 1830, 1050, 30, "#a08a78", { fett: 500 });
}
function male(t) {
  t = kl(t, 0, DAUER - 1e-3); let i = S.findIndex((s) => t < s.t0 + s.d); const s = S[i], u = t - s.t0;
  seite(i, u);
  if (i && u < BLATT) {                             // alte Seite blättert um den linken Bund
    const p = weich(u / BLATT), w = p * Math.PI / 2, cs = Math.cos(w), sn = Math.sin(w), alt = S[i - 1];
    aufs(hilf, () => { seite(i - 1, alt.d + u * 0); g.globalCompositeOperation = "multiply"; g.drawImage(koern, 0, 0); g.globalCompositeOperation = "source-over"; });
    const N = 120, X = (v) => { const z = 1 + v * sn * .28; return [v * W * cs * (1 + .1 * Math.sin(v * 3.14) * sn), z]; }, rechts = X(1)[0];
    const sch = g.createLinearGradient(rechts, 0, rechts + 260, 0); sch.addColorStop(0, `rgba(50,30,30,${.42 * (1 - p)})`); sch.addColorStop(1, "rgba(50,30,30,0)"); g.fillStyle = sch; g.fillRect(rechts, 0, 260, H);
    for (let k = 0; k < N; k++) { const [a, z] = X(k / N), [b] = X((k + 1) / N); g.drawImage(hilf, k * W / N, 0, W / N, H, a, H / 2 - H / 2 * z, b - a + 1, H * z); g.fillStyle = `rgba(50,30,40,${(.5 * sn * (k / N) * .7).toFixed(3)})`; g.fillRect(a, 0, b - a, H); }
  }
  g.globalCompositeOperation = "multiply"; g.drawImage(koern, 0, 0);
  const v = g.createLinearGradient(0, 0, 120, 0); v.addColorStop(0, "rgba(120,85,70,.55)"); v.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = v; g.fillRect(0, 0, 120, H); g.globalCompositeOperation = "source-over";
  const sw = Math.max(1 - an(t, 0, .6), an(t, DAUER - 1, .9)); if (sw > 0) { g.fillStyle = `rgba(30,20,24,${sw})`; g.fillRect(0, 0, W, H); }
}
window.FILM = { male, DAUER, FPS, S: S.map((s) => [s.t0, s.d]), klang: [...ereig.map(([i, t, a, v]) => [S[i].t0 + t, a, v]), ...S.slice(1).map((s) => [s.t0, "blatt", 0])] };
