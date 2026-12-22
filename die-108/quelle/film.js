/* Die 108 – Bilderbuchfilm. Jedes Bild entsteht allein aus der Zeit t: male(t). */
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
  0: [bog(.32, .5, .26, .46, -90, 270, 20), true],
  8: [[...bog(.32, .27, .22, .23, 90, 450, 16), ...bog(.32, .74, .28, .24, -90, 270, 16)], true],
  9: [[...bog(.32, .3, .26, .26, 10, -340, 16), ...bog(.18, .4, .4, .56, 0, 68, 6)], true],
  6: [[...bog(.46, .62, .4, .58, -70, -172), ...bog(.32, .7, .26, .26, 180, -165, 16)], true],
  4: [[[.45, 1], [.45, .04], [.03, .68], [.64, .68]], false],
  2: [[...bog(.3, .28, .25, .24, -165, 38, 24), [.06, .96], [.6, .96]], false],
  1: [[[.1, .24], [.34, .04], [.34, 1]], false], 
  7: [[[.02, .04], [.6, .04], [.24, 1]], false],
  3: [[...bog(.29, .27, .25, .23, -160, 85), ...bog(.27, .74, .31, .26, -80, 155)], true],
};
const GESICHT = { 0: [.32, .07], 8: [.32, .07], 9: [.32, .07], 6: [.33, .47], 4: [.42, .2], 2: [.31, .07], 1: [.34, .17], 7: [.33, .06], 3: [.32, .07] };
const FARBE = { 0: "#8dbb62", 8: "#dd7fa8", 9: "#c98b4a", 6: "#9a7bc8", 4: "#4f9fb5", 2: "#ee8a4a", 7: "#e9694f", 3: "#f2b23e", 1: "#5a9fb8" };
function figurZiffer(z, x, y, h, t, o = {}) {
  /* x = Mitte, y = Boden */
  const bein = h * .2, k = h - bein, ph = (o.geh ? t * 9 : 0) + (o.ph || 0), c = o.farbe || FARBE[z];
  const hops = (o.geh ? Math.abs(Math.sin(ph)) * h * .04 : Math.sin(t * 2.4 + (o.ph || 0)) * h * .008) + (o.sprung || 0);
  const X = x - k * .3, Y = y - h - hops, P = ([a, b]) => [X + a * k, Y + b * k], fx = z === 0 || z === 8 ? .32 : z === 9 ? .36 : z === 4 ? .45 : z === 1 || z === 2 ? .33 : .26;
  const aus = o.sprung > 4 ? .06 : 0;
  // Beine
  [-1, 1].forEach((s) => {
    const sw = o.geh ? Math.sin(ph + (s > 0 ? Math.PI : 0)) * h * .07 : 0, hx = X + (fx + s * .07) * k, fy = y - (o.sprung || 0) - (o.geh ? Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * h * .04 : 0);
    const fu = hx + sw + s * k * aus; strich([[hx, Y + k * .97], [(hx + fu) / 2 + 2, (Y + k + fy) / 2], [fu, fy - 6]], TINTE, h * .026);
    kreis(fu + h * .022, fy - h * .018, h * .05, h * .028, o.schuh || "#5b7f58", { lw: 3, seed: 4 + s, flecken: 2, amp: .7 });
  });
  // Arme
  const arm = (s, hoch) => {
    const ax = X + (z === 8 || z === 9 ? .58 : z === 6 ? (s < 0 ? .08 : .56) : z === 4 ? (s < 0 ? .1 : .62) : s < 0 ? (z === 7 ? .4 : z === 1 ? .3 : .1) : z === 7 ? .44 : z === 1 ? .38 : .52) * k, ay = Y + k * (z === 8 ? .7 : z === 6 ? .72 : z === 4 ? .66 : z === 7 ? .5 : z === 2 ? .44 : .52);
    const w = hoch ? Math.sin(t * 9) * .12 : Math.sin(t * 2.4) * .03, ex = ax + s * h * .22, ey = ay + (o.wiegen ? s * Math.sin(t * 6.8) * h * .11 - h * .03 : hoch ? -h * (.2 + w) : h * (.12 + w));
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
  const d = h * (o.eng || .6), n = s.length;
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

/* ---------- Bauklötze ---------- */
const KF = ["#e9694f", "#f2b23e", "#8dbb62", "#5fb0b0", "#6d8fd0", "#b57cc0", "#ee8a4a"];
const klotzBild = {};
function klotz(x, y, s, f, dr = 0) {               // x, y = linke untere Ecke
  if (!klotzBild[f]) { const c = document.createElement("canvas"); c.width = c.height = 128; const a = g; g = c.getContext("2d");
    farbe([[6, 14], [14, 6], [114, 6], [122, 14], [122, 114], [114, 122], [14, 122], [6, 114]], f, { still: true, lw: 6, seed: f.charCodeAt(2), flecken: 5, amp: 1 });
    strich([[18, 24], [18, 16], [100, 16]], "rgba(255,255,255,.55)", 6, false); kreis(64, 64, 25, 25, f, { still: true, lw: 5, flecken: 0, amp: .8 }); g.fillStyle = "rgba(255,250,220,.5)"; g.beginPath(); g.arc(64, 64, 22, 0, 7); g.fill();
    g = a; klotzBild[f] = c; }
  g.save(); g.translate(x + s / 2, y - s / 2); if (dr) g.rotate(dr); g.drawImage(klotzBild[f], -s / 2 - s * .02, -s / 2 - s * .02, s * 1.04, s * 1.04); g.restore();
}
/* Klotz fällt von oben und setzt weich auf; t0 = Landung */
function fall(x, y, s, f, t, t0) { const p = an(t, t0 - .35, .35); if (p <= 0) return; const n = an(t, t0, .25); klotz(x, y - (1 - p * p) * 260 - Math.sin(n * Math.PI) * s * .1, s, f); }
function boden(y, f = "#b98455") { farbe([[-40, y], [960, y - 5], [1960, y], [1960, 950], [-40, 950]], f, { still: true, seed: 12, flecken: 14 }); }
function zimmer(a, b, f, seed) { himmel(a, b, seed); for (let i = 0; i < 60; i++) { g.globalAlpha = .16; kasten(70 + (i % 12) * 160 + (Math.floor(i / 12) % 2) * 80, 90 + Math.floor(i / 12) * 130, 20, 20, "#7a5a92", { still: true, linie: null, flecken: 0 }); } g.globalAlpha = 1; boden(760, f); }
const RAND = { rand: "#fff8e6" };

/* ---------- Seiten ---------- */
const S = [], ereig = [];
const ton = (t, art, v = 0) => ereig.push([S.length, t, art, v]);
const kette = (n, x, y, a, b, r, bis = n) => { for (let i = 0; i < Math.min(n, bis); i++) { const w = -Math.PI / 2 + (i + .5) / n * 6.2832; const px = x + Math.cos(w) * a, py = y + Math.sin(w) * b; g.fillStyle = TINTE; g.beginPath(); g.arc(px, py, r + 2.5, 0, 7); g.fill(); g.fillStyle = i % 27 === 0 ? "#e9694f" : i % 2 ? "#c98a55" : "#dca468"; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.fillStyle = "rgba(255,245,215,.6)"; g.beginPath(); g.arc(px - r * .3, py - r * .3, r * .3, 0, 7); g.fill(); } };

/* 1 Titel */
ton(1, "plopp"); ton(1.25, "plopp", 2); ton(1.5, "plopp", 4);
S.push({ d: 6, texte: [], voll: true, bg() {
  himmel("#f0a98a", "#fdebc0", 3); schein(960, 560, 900, .55, "255,240,190"); wolke(300, 250, 1.4); wolke(1640, 280, 1.5); wolke(1330, 150, .7);
  huegel(760, 40, "#c0cc7a", 4); huegel(860, 30, "#8db56a", 9); baum(190, 850, 1.4, "#e59ab0"); baum(1760, 860, 1.6, "#e8a5b8", 7); baum(1600, 835, .8, "#d98aa5", 3);
  for (let i = 0; i < 15; i++) blume(130 + i * 124, 985 + (i * 37) % 40, ["#e9694f", "#fff6e0", "#c78bc0"][i % 3]);
}, draw(t) {
  figur("108", 960, 930, 380, t, { rechts: 2, sprung: (i) => Math.sin(an(t, 1 + i * .25, .7) * Math.PI) * 70 });
  mit(960, 270, feder(an(t, .5, .9)), -.02, () => wort("Die 108", 0, 0, 210, "#b8447a", { rand: "#fff8e6", rb: 34 }));
  g.globalAlpha = an(t, 1.7); wort("Eine Zahl voller Geheimnisse", 960, 405, 66, TINTE, { rand: "#fff8e6", rb: 18 }); g.globalAlpha = 1;
} });

/* 2 Perlen und Glocke */
const GONG = [9, 11.6, 14.2]; for (let i = 0; i < 12; i++) ton(1.2 + i * .45, "holz", i % 6); GONG.forEach((t) => ton(t, "gong"));
S.push({ d: 17, texte: [[0, "Im Hinduismus und Buddhismus ist die 108 heilig.", "Viele Gebetsketten haben 108 Perlen."], [8, "In Japan läuten zum neuen Jahr die Tempelglocken,", "nach altem Brauch genau 108-mal."]], bg() {
  himmel("#232d5c", "#a37a9c", 19); sterneBg(9, 120); mond(1010, 150, 40); farbe([[560, 660], [860, 400], [960, 340], [1060, 400], [1360, 660]], "#5a6a9c", { still: true, seed: 3 }); farbe([[865, 398], [960, 340], [1055, 398], [1010, 420], [960, 400], [910, 422]], "#f3f0ea", { still: true, seed: 4 });
  huegel(680, 24, "#5d7a9a", 12); huegel(780, 14, "#dfe4ea", 15);
  // Glockenturm
  for (const x of [1270, 1690]) kasten(x - 20, 300, 40, 490, "#a34a3a", { still: true, seed: x }); kasten(1240, 330, 480, 34, "#a34a3a", { still: true });
  farbe([[1130, 300], [1230, 250], [1330, 150], [1480, 120], [1630, 150], [1730, 250], [1830, 300], [1700, 296], [1480, 285], [1260, 296]], "#4d5a6e", { still: true, seed: 9, flecken: 10 });
}, draw(t) {
  const n = Math.floor(108 * kl((t - 1.1) / 5.6)); strich(ell(400, 330, 236, 226, 24).concat([[636, 330]]), "#7a4a3a", 4); kette(108, 400, 330, 236, 226, 6.2, n);
  strich([[400, 556], [400, 600]], "#b8447a", 9); strich([[400, 598], [382, 650]], "#b8447a", 6); strich([[400, 598], [400, 656]], "#b8447a", 6); strich([[400, 598], [418, 650]], "#b8447a", 6);
  wort(n, 400, 365, 120, "#ffe7a0", { rand: "#3a3560", rb: 24 });
  let sch = 0, st = 0; GONG.forEach((q) => { const u = t - q; if (u > 0) sch = Math.sin(u * 5) * .06 * Math.exp(-u * .9); const v = t - q + .5; if (v > 0 && v < 1.4) st = v < .5 ? weich(v / .5) : 1 - weich((v - .5) / .9); if (u > 0 && u < 2.2) for (let i = 0; i < 3; i++) { const p = u / 2.2 - i * .14; if (p > 0) { g.globalAlpha = (1 - p) * .55; farbe(ell(1480, 530, 120 + p * 280, 130 + p * 210, 22), null, { rund: true, linie: "#ffe7a0", lw: 6 }); g.globalAlpha = 1; } } });
  g.save(); g.translate(1480, 362); g.rotate(sch); strich([[0, 0], [0, 40]], TINTE, 10); farbe([[-70, 60], [-40, 36], [40, 36], [70, 60], [86, 170], [104, 300], [-104, 300], [-86, 170]], "#7f9c88", { seed: 6, flecken: 9, lw: 5 }); strich([[-80, 110], [80, 110]], "rgba(50,60,55,.6)", 5); strich([[-94, 240], [94, 240]], "rgba(50,60,55,.6)", 5); kreis(-20, 200, 24, 24, "#a8bfa4"); g.restore();
  const bx = 1230 + st * 118 - 60; strich([[bx - 40, 300], [bx - 40, 560]], "#6b4a3a", 5); strich([[bx + 60, 300], [bx + 60, 560]], "#6b4a3a", 5); kasten(bx - 100, 545, 210, 34, "#b98455", { seed: 4 });
  figur("108", 860, 815, 230, t, { blick: [t < 8 ? -1 : 1, -.6], rechts: t > 9 ? 2 : 1, mund: t > 9 && t < 10 ? "oh" : "" });
} });

/* 3 1 hoch 1 mal 2 hoch 2 mal 3 hoch 3 */
const isoBild = {};
function wuerfel(ox, oy, x, y, z, s, f, dy = 0) {
  if (!isoBild[f]) { const c = document.createElement("canvas"); c.width = 220; c.height = 240; const a = g; g = c.getContext("2d"); const u = 100, X = 110, Y = 118, q = u * .866, h = u / 2;
    farbe([[X, Y - u], [X + q, Y - h], [X, Y], [X - q, Y - h]], f, { still: true, lw: 5, seed: 3, flecken: 3, amp: .8 }); g.save(); pfad([[X, Y - u], [X + q, Y - h], [X, Y], [X - q, Y - h]], true); g.fillStyle = "rgba(255,255,240,.35)"; g.fill(); g.restore();
    farbe([[X - q, Y - h], [X, Y], [X, Y + u], [X - q, Y + h]], f, { still: true, lw: 5, seed: 5, flecken: 3, amp: .8 });
    farbe([[X + q, Y - h], [X, Y], [X, Y + u], [X + q, Y + h]], f, { still: true, lw: 5, seed: 7, flecken: 3, amp: .8 }); pfad([[X + q, Y - h], [X, Y], [X, Y + u], [X + q, Y + h]], true); g.fillStyle = "rgba(60,25,50,.2)"; g.fill(); g = a; isoBild[f] = c; }
  const k = s / 100, px = ox + (x - y) * s * .866, py = oy + (x + y) * s * .5 - z * s - dy; g.drawImage(isoBild[f], px - 110 * k, py - 118 * k, 220 * k, 240 * k);
}
const bau = (ox, oy, nx, ny, nz, s, f, t, t0) => { for (let z = 0; z < nz; z++) for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) { const p = an(t, t0 + z * .7 + (x + y) * .07, .35); if (p > 0) wuerfel(ox, oy, x, y, z, s, typeof f === "string" ? f : f[z], (1 - p * p) * 260); } };
ton(1.35, "holz"); ton(3.3, "holz", 2); [5.2, 5.9, 6.6].forEach((t, i) => ton(t + .35, "holz", 3 + i)); ton(1.9, "glocke", 1); ton(3.9, "glocke", 4); ton(7.6, "glocke", 7); ton(11.4, "tusch");
S.push({ d: 16, texte: [[0, "Ein Klotz, ein Quadrat aus 2 mal 2 Klötzen", "und ein Würfel aus 3 mal 3 mal 3 Klötzen."], [8.6, "Nimm die drei Zahlen mal:", "1 · 4 · 27 = 108!"]], bg() { zimmer("#cfe0d2", "#f6e8c4", "#c08a5c", 14); }, draw(t) {
  bau(300, 660, 1, 1, 1, 84, "#e9694f", t, 1); bau(640, 630, 2, 2, 1, 84, "#f2b23e", t, 2.9); bau(1090, 572, 3, 3, 3, 84, ["#5fb0b0", "#6d8fd0", "#b57cc0"], t, 5.2);
  const hoch = (x, y, b, e, w, t0, c) => { const p = an(t, t0, .7); if (p > 0) mit(x, y, feder(p), 0, () => { wort(b, -14, 0, 110, c, RAND); wort(e, 38, -48, 62, c, RAND); wort("= " + w, 18, 72, 60, TINTE, RAND); }); };
  hoch(300, 390, "1", "1", 1, 1.9, "#c9452f"); hoch(640, 390, "2", "2", 4, 3.9, "#c98a1a"); hoch(1100, 178, "3", "3", 27, 7.6, "#5a6fb8");
  ["1", "·", "4", "·", "27", "=", "108"].forEach((s, i) => plopp(s, [190, 270, 350, 430, 530, 640, 790][i], 200, i === 6 ? 130 : 104, t, 9.4 + i * .3 + (i > 4 ? .2 : 0), ["#c9452f", TINTE, "#c98a1a", TINTE, "#5a6fb8", TINTE, "#b8447a"][i], RAND));
  figur("108", 1595, 808, 235, t, { blick: [-1, -.4], links: t > 11.4 ? 2 : 1, sprung: (i) => t > 11.4 && t < 13.4 ? Math.abs(Math.sin((t - 11.4) * 4.71 + i * .3)) * 30 * (1 - an(t, 12.8, .6)) : 0 });
} });

/* 4 Teilerregenbogen */
const TEIL = [1, 2, 3, 4, 6, 9, 12, 18, 27, 36, 54, 108], RF = ["#d9564a", "#ee8a4a", "#f2c04a", "#7fb862", "#5a9fd0", "#9a7bc8"], TX = (i) => 168 + i * 144, TB = (k) => 1.4 + k * .85;
for (let k = 0; k < 6; k++) ton(TB(k), "glocke", k * 2); [9.6, 11.4].forEach((t) => ton(t, "tusch"));
S.push({ d: 17.5, texte: [[0, "Zwölf Zahlen teilen die 108 ohne Rest.", "Immer zwei davon ergeben malgenommen 108."], [8.4, "Ihre Quersumme ist 9. Und 108 geteilt durch 9 ist 12:", "genau so viele Teiler hat sie!"]], bg() { himmel("#8ccbdc", "#fdebc4", 31); wolke(180, 190, 1); wolke(1740, 180, 1.1); huegel(690, 18, "#b3cc7c", 32); huegel(800, 12, "#8db56a", 35); }, draw(t) {
  const blass = 1 - .72 * weich(an(t, 8.4, .8));
  for (let k = 0; k < 6; k++) { const p = weich(an(t, TB(k), 1)); if (p <= 0) continue; const rx = (TX(11 - k) - TX(k)) / 2, ry = rx * .72, m = 960, q = []; for (let i = 0; i <= 40 * p; i++) { const w = Math.PI + i / 40 * Math.PI; q.push([m + Math.cos(w) * rx, 720 + Math.sin(w) * ry]); } g.globalAlpha = blass; if (q.length > 1) { strich(q, TINTE, 40); strich(q, RF[k], 32); } g.globalAlpha = 1; }
  for (let k = 0; k < 6; k++) { const rx = (TX(11 - k) - TX(k)) / 2; g.globalAlpha = blass; if (blass > .5) plopp(TEIL[k] + " · " + TEIL[11 - k], 960, 720 - rx * .72 + 16, 44, t, TB(k) + .8, TINTE, RAND); g.globalAlpha = 1; }
  TEIL.forEach((n, i) => { const k = Math.min(i, 11 - i), p = an(t, i < 6 ? TB(k) - .3 : TB(k) + .7, .5); if (p > 0) mit(TX(i), 740 - (t > 11.4 ? Math.sin(kl((t - 11.6 - i * .16) / .5) * Math.PI) * 26 : 0), feder(p), 0, () => { kreis(0, 0, 58, 54, RF[k], { seed: i + 2 }); wort(n, 0, 19, n > 99 ? 48 : 56, "#fffaf0", { rand: TINTE, rb: 9 }); }); });
  const o = { rand: "#fff8e6", rb: 28 }; plopp("1 + 0 + 8 = 9", 960, 330, 120, t, 9.6, "#b8447a", o); plopp("108 : 9 = 12", 960, 500, 130, t, 11.4, "#2f7f98", o);
} });

/* 5 Waage */
const GEW = [54, 36, 27, 18, 12, 9, 6, 4, 3, 2, 1], GT = (i) => 2 + i * .62, GORT = [[-120, 0], [0, 0], [118, 0], [-150, -78], [-62, -84], [30, -84], [118, -78], [-88, -156], [-10, -160], [68, -156], [-8, -226]];
GEW.forEach((_, i) => ton(GT(i), "holz", i % 6)); ton(3.6, "plopp"); ton(9.4, "tusch");
S.push({ d: 15, texte: [[0, "Ihre echten Teiler sind alle außer der 108 selbst.", "Die kommen jetzt zusammen auf die Waage."], [8.8, "172 ist mehr als 108!", "So eine überreiche Zahl nennt man abundant."]], bg() { zimmer("#e6cfe0", "#f8e9cc", "#ad7c55", 41); }, draw(t) {
  const kipp = (n) => { let s = 0; for (let i = 0; i < n; i++) s += GEW[i]; return kl((s - 108) / 64, -1, 1) * .15; }; let w = kipp(0); GEW.forEach((_, i) => { w = misch(w, kipp(i + 1), weich(an(t, GT(i), .5))); }); w += Math.sin(t * 2.2) * .006;
  const mx = 830, my = 250, L = 430; farbe([[mx - 130, 780], [mx - 100, 740], [mx + 100, 740], [mx + 130, 780]], "#b98230", { seed: 3 }); kasten(mx - 16, my, 32, 495, "#d9a441", { seed: 4 });
  const e = (s) => [mx + s * L * Math.cos(w), my + s * L * Math.sin(w)]; mit(mx, my, 1, w, () => kasten(-L - 14, -15, 2 * L + 28, 30, "#d9a441", { seed: 5 })); kreis(mx, my, 30, 30, "#e9694f", { seed: 6 });
  const schale = (s, f) => { const [x, y] = e(s); strich([[x, y], [x - 170, y + 330]], TINTE, 4); strich([[x, y], [x + 170, y + 330]], TINTE, 4); g.save(); g.translate(x, y + 330); f(); farbe([[-215, 0], [215, 0], [150, 48], [-150, 48]], "#d9a441", { seed: 8 }); g.restore(); };
  schale(-1, () => { figur("108", 0, 0, 190, t, { mund: w > .03 ? "oh" : "", links: w > .03 ? 2 : 1, rechts: w > .03 ? 2 : 1, blick: [1, 0] }); });
  schale(1, () => GEW.forEach((n, i) => { const p = an(t, GT(i) - .3, .35); if (p > 0) mit(GORT[i][0], GORT[i][1] - 42 - (1 - p * p) * 260, 1, 0, () => { kreis(0, 0, 54 - i * 1.4, 43 - i * .6, KF[i % 7], { seed: i + 2 }); wort(n, 0, 17, 48, "#fffaf0", { rand: TINTE, rb: 9 }); }); }));
  let sum = 0, tl = 0; GEW.forEach((n, i) => { if (t > GT(i)) { sum += n; tl = GT(i); } }); if (sum) mit(1650, 380, 1 + .2 * Math.sin(an(t, tl, .35) * Math.PI), 0, () => wort(sum, 0, 0, 170, sum > 108 ? "#c9452f" : TINTE, { rand: "#fff8e6", rb: 28 }));
  plopp("172 > 108", 1650, 540, 80, t, 9.4, "#b8447a", RAND);
} });

/* 6 Achilles */
const ACH = [2, 2, 3, 3, 3]; ACH.forEach((_, i) => ton(1.2 + i * .6, "stempel")); ton(4.6, "tusch"); ton(9.6, "tock"); ton(10.6, "tock"); ton(13.4, "zauber");
function schildrund(x, y, r, n, f, p) { if (p <= 0) return; mit(x, y, feder(p), 0, () => { kreis(0, 0, r, r, "#d9a441", { seed: 4, lw: 5 }); kreis(0, 0, r * .8, r * .8, f, { seed: 5 }); wort(n, 0, r * .32, r * .95, "#fffaf0", { rand: TINTE, rb: 12 }); }); }
S.push({ d: 18, texte: [[0, "2 · 2 · 3 · 3 · 3 = 108. Jeder Primfaktor ist", "mindestens doppelt da. Das macht sie stark!"], [8.4, "Doch sie ist keine Quadratzahl und keine andere Potenz.", "Stark, aber mit einer Schwäche: wie der Held Achilles!"], [13, "Darum nennt man sie Achilles-Zahl.", "Nur die 72 ist noch kleiner."]], bg() {
  himmel("#8fc6de", "#fbe6bc", 61); kreis(1660, 150, 62, 62, "#ffdf7a", { still: true }); wolke(1250, 130, .9); farbe([[-40, 560], [1960, 552], [1960, 950], [-40, 950]], "#5fa8c8", { still: true, seed: 5 }); huegel(700, 16, "#e6d3a0", 65);
  // griechischer Tempel
  farbe([[90, 300], [360, 180], [630, 300]], "#f1e6cc", { still: true, seed: 7 }); kasten(100, 300, 520, 36, "#f1e6cc", { still: true }); for (let i = 0; i < 5; i++) { kasten(120 + i * 108, 336, 46, 330, "#faf1dc", { still: true, seed: i }); strich([[136 + i * 108, 350], [136 + i * 108, 650]], "rgba(120,95,80,.35)", 4); strich([[150 + i * 108, 350], [150 + i * 108, 650]], "rgba(120,95,80,.35)", 4); } kasten(70, 664, 580, 40, "#f1e6cc", { still: true });
}, draw(t) {
  figur("108", 420, 805, 330, t, { rechts: 2, links: 1, blick: [1, 0], mund: t > 9.6 && t < 12 ? "traurig" : "" });
  // Helm auf der 0
  const hy = 805 - 330 - Math.sin(t * 2.4 + 1.3) * 330 * .008; mit(415, hy + 2, 1, 0, () => { farbe([[-74, -18], [-66, -84], [-10, -132], [62, -110], [96, -44], [70, -58], [20, -76], [-34, -58]], "#c9452f", { rund: true, seed: 5 }); farbe([[-62, 8], [-58, -40], [-20, -72], [28, -68], [58, -34], [62, 8], [40, -2], [0, -8], [-40, -2]], "#d9a441", { rund: true, seed: 6, lw: 5 }); });
  ACH.forEach((n, i) => schildrund(830 + i * 215 + (i > 1 ? 30 : 0), 330, 92, n, i < 2 ? "#5a9fb8" : "#c9563f", an(t, 1.2 + i * .6, .6)));
  const kl2 = (x0, x1, b, e, t0) => { const p = an(t, t0, .5); if (p > 0) { g.globalAlpha = p; strich([[x0, 440], [x0, 462], [x1, 462], [x1, 440]], TINTE, 6, false); wort(b, (x0 + x1) / 2 - 12, 560, 92, "#b8447a", RAND); wort(e, (x0 + x1) / 2 + 34, 520, 54, "#b8447a", RAND); g.globalAlpha = 1; } };
  kl2(750, 1125, "2", "2", 4.8); kl2(1210, 1800, "3", "3", 5.4); plopp("·", 1168, 550, 90, t, 5.8, TINTE, RAND);
  [["Quadratzahl", 9.6, 1040], ["Kubikzahl", 10.6, 1530]].forEach(([s, t0, x]) => { g.globalAlpha = an(t, t0 - .4, .4); wort(s, x + 40, 668, 58, TINTE, RAND); g.globalAlpha = 1; kreuz(x - (s[0] === "Q" ? 200 : 178), 650, 1.2, an(t, t0)); });
  const p = an(t, 13.4, .6); if (p > 0) { g.globalAlpha = p; [[72, 900], [108, 1130], [200, 1360], ["…", 1540]].forEach(([n, x], i) => { if (i === 1) kreis(x, 772, 92, 50, "#ffe07a", { seed: 4 }); wort(n, x, 795, i === 1 ? 72 : 60, i === 1 ? "#b8447a" : TINTE, i === 1 ? {} : RAND); }); g.globalAlpha = 1; }
} });

/* 7 Drei Quadrate, ein Klotz wandert */
const QB = 54, QX = [130, 535, 940], QY = 750; [0, 1, 2].forEach((q) => { for (let r = 0; r < 6; r += 2) ton(1.2 + q * 1.1 + r * .12, "holz", r); ton(2.2 + q * 1.1, "glocke", q + 2); }); ton(5.4, "tusch"); ton(9.2, "plopp", 2); ton(10.4, "holz", 6); ton(11.6, "tusch");
S.push({ d: 16, texte: [[0, "Drei gleiche Quadrate aus 6 mal 6 Klötzen,", "das sind zusammen 108 Klötze."], [8, "Ein Klotz hüpft hinüber: 35 + 36 + 37.", "Drei Zahlen hintereinander, und immer noch 108!"]], bg() { zimmer("#c7d8ec", "#f3e7d0", "#b98455", 31); }, draw(t) {
  const p = weich(an(t, 9.2, 1.2)), f = ["#e9694f", "#8dbb62", "#6d8fd0"];
  QX.forEach((x, q) => { for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (!(q === 0 && r === 5 && c === 5 && p > 0)) fall(x + c * QB, QY - r * QB, QB, f[q], t, 1.2 + q * 1.1 + r * .12 + c * .02); });
  if (p > 0) klotz(misch(QX[0] + 5 * QB, QX[2], p), misch(QY - 5 * QB, QY - 6 * QB, p) - Math.sin(p * Math.PI) * 170, QB, f[0], p * Math.PI * 2);
  const neu_ = t > 10.4; QX.forEach((x, q) => plopp(q === 1 || !neu_ ? 36 : q ? 37 : 35, x + (q === 2 && neu_ ? 200 : 162), QY - 6 * QB - 30, 76, neu_ && q !== 1 ? t - 8.2 : t, 2.2 + q * 1.1, neu_ && q !== 1 ? "#c9452f" : TINTE, RAND));
  const zeile = (teile, t0, xs) => teile.forEach((s, i) => plopp(s, xs[i], 200, 104, t, t0 + i * .15, i === 6 ? "#b8447a" : i % 2 ? TINTE : f[i / 2], { rand: "#fff8e6", rb: 24 }));
  const xs = [290, 460, 630, 800, 970, 1140, 1330]; if (t < 11.4) { g.globalAlpha = 1 - an(t, 8.4, .4); if (t < 8.8) zeile(["6²", "+", "6²", "+", "6²", "=", "108"], 5.2, xs); g.globalAlpha = 1; } if (t > 11) zeile(["35", "+", "36", "+", "37", "=", "108"], 11.1, xs);
  figur("108", 1570, 808, 250, t, { blick: [-1, -.3], links: t > 11.6 ? 2 : 1, mund: t > 9.2 && t < 10.6 ? "oh" : "" });
} });

/* 8 Zwillinge */
ton(3, "plopp", 2); ton(3.8, "plopp", 2); ton(4.6, "plopp", 2); ton(7.4, "tusch");
S.push({ d: 12, texte: [[0, "Links und rechts von der 108 wohnen", "zwei Primzahlen: die 107 und die 109."], [6.4, "Primzahlen mit nur einer Zahl dazwischen", "heißen Primzahlzwillinge."]], bg() {
  himmel("#a8d0d8", "#fce3b8", 71); wolke(620, 130, .9); wolke(1330, 150, 1); huegel(620, 20, "#b7cf86", 72);
  [[370, "#e9a58d", "#5f7f94", 107], [1550, "#e9a58d", "#5f7f94", 109], [960, "#f3d9a4", "#b5533f", 108]].forEach(([x, a, b, n]) => { const h = n === 108 ? 1.12 : 1; mit(x, 690, h, 0, () => { kasten(-190, -270, 380, 270, a, { still: true, seed: 4, flecken: 9 }); farbe([[-235, -262], [0, -440], [235, -262]], b, { still: true, seed: 5 }); kreis(0, -330, 58, 46, "#fff6dc", { still: true }); wort(n, 0, -312, 54, "#b8447a"); for (const wx of [-150, 70]) kasten(wx, -225, 80, 80, "#ffe07a", { still: true }); }); });
  huegel(700, 8, "#8db56a", 75); for (let i = 0; i < 12; i++) blume(110 + i * 155, 836, ["#e9694f", "#fff6e0", "#c78bc0"][i % 3]);
}, draw(t) {
  const hop = () => [3, 3.8, 4.6].reduce((m, q) => m + Math.sin(an(t, q, .5) * Math.PI) * 60, 0), z = { links: t > 3 ? 2 : 1, rechts: t > 3 ? 2 : 1, sprung: hop };
  figur("107", 370, 812, 260, t, z); figur("109", 1550, 812, 260, t, z); figur("108", 960, 812, 290, t, { blick: [Math.sin(t * 1.6) > 0 ? 1 : -1, 0] });
  // Zwillingsschleifen
  for (const x of [370, 1550]) mit(x - 156, 812 - 276 - hop(), 1, 0, () => { farbe([[0, 0], [-34, -22], [-34, 20]], "#e0564f", { seed: 3 }); farbe([[0, 0], [34, -22], [34, 20]], "#e0564f", { seed: 4 }); kreis(0, 0, 9, 9, "#ffd866"); });
  plopp("prim", 370, 150, 76, t, 5.4, "#4f8a4a", RAND); plopp("prim", 1550, 150, 76, t, 5.6, "#4f8a4a", RAND);
} });

/* 9 Tetranacci-Zug */
const TETRA = [1, 1, 2, 4, 8, 15, 29, 56, 108], ZX = (i) => 396 + i * 166, ZT = (i) => 4.6 + (i - 4) * 2.1;
ton(.4, "tock"); for (let i = 4; i < 9; i++) { ton(ZT(i), "glocke", i); ton(ZT(i) + 1.1, "stempel"); } ton(14.6, "tusch");
S.push({ d: 18, texte: [[0, "In diesem Zug zählt man immer vier Wagen zusammen,", "dann kommt der nächste."], [12.6, "8 + 15 + 29 + 56 = 108!", "Diese Reihe heißt Tetranacci-Folge."]], bg() {
  himmel("#9fd0d2", "#f7eac0", 81); wolke(1650, 130, 1); wolke(800, 120, .8); huegel(560, 40, "#c0d48c", 82); huegel(650, 22, "#a2c376", 85); kasten(-40, 772, 2000, 16, "#7a6a68", { still: true }); for (let i = 0; i < 26; i++) kasten(20 + i * 76, 788, 40, 18, "#8a5a45", { still: true, lw: 3 }); kasten(-40, 806, 2000, 80, "#c9b48c", { still: true, linie: null });
}, draw(t) {
  const zug = (1 - weich(an(t, .1, 2.2))) * 1900, rad = (x, y, r, w) => { kreis(x, y, r, r, "#5d6484", { seed: 3 }); strich([[x - Math.cos(w) * r * .7, y - Math.sin(w) * r * .7], [x + Math.cos(w) * r * .7, y + Math.sin(w) * r * .7]], "#dfe3ea", 5); };
  mit(200 + zug, 0, 1, 0, () => { kasten(-90, 600, 150, 130, "#c9452f", { seed: 4 }); kasten(10, 520, 90, 210, "#c9452f", { seed: 5 }); kasten(26, 545, 58, 60, "#ffe9b0", { seed: 6 }); kasten(-4, 500, 118, 26, "#4d5a6e", { seed: 6 }); farbe([[-72, 600], [-80, 530], [-28, 530], [-36, 600]], "#4d5a6e", { seed: 7 }); rad(-56, 744, 28, -zug / 28); rad(0, 744, 28, -zug / 28); rad(64, 744, 28, -zug / 28); for (let i = 0; i < 4; i++) { const p = (t * .5 + i / 4) % 1; g.globalAlpha = (1 - p) * .8; kreis(-54 + p * 90 + Math.sin(p * 6 + i) * 12, 512 - p * 190, 16 + p * 34, 14 + p * 28, "#fffaf0", { lw: 3, seed: i }); g.globalAlpha = 1; } });
  TETRA.forEach((n, i) => { const v = i < 4 ? zug : (1 - weich(an(t, ZT(i) + .1, 1))) * 1500; if (i > 3 && t < ZT(i)) return; const x = ZX(i) + v; strich([[x - 90, 716], [x - 66, 716]], TINTE, 9); kasten(x - 70, 590, 140, 140, i === 8 ? "#dd7fa8" : KF[i % 7], { seed: i + 3 }); rad(x - 38, 748, 24, -v / 24); rad(x + 38, 748, 24, -v / 24); wort(n, x, 684, n > 99 ? 70 : 78, "#fffaf0", { rand: TINTE, rb: 12 }); });
  for (let i = 4; i < 9; i++) { const al = Math.min(an(t, ZT(i) - .5, .4), i < 8 ? 1 - an(t, ZT(i) + 1.35, .25) : 1); if (al <= 0) continue; g.globalAlpha = al; const a = ZX(i - 4) - 72, b = ZX(i - 1) + 72; strich([[a, 575], [a, 548], [b, 548], [b, 575]], "#c9452f", 9, false); const s = TETRA.slice(i - 4, i).join(" + "); wort(s + " = " + TETRA[i], kl((a + b) / 2, 640, 1420), 490, i === 8 ? 88 : 72, i === 8 ? "#b8447a" : TINTE, { rand: "#fff8e6", rb: 20 }); g.globalAlpha = 1; }
  figur("108", 340, 415, 220, t, { rechts: t > 14.6 || t < 2.4 ? 2 : 1, blick: [1, .7], sprung: (i) => t > 14.6 ? Math.abs(Math.sin((t - 14.6) * 4.71 + i * .3)) * 26 * (1 - an(t, 16.4, .6)) : 0 }); farbe([[130, 420], [340, 408], [560, 420], [520, 446], [160, 446]], "#a2c376", { rund: true, seed: 8 });
} });

/* 10 Fünfeck */
const FE = Array.from({ length: 5 }, (_, i) => { const w = -Math.PI / 2 + i * Math.PI * .4; return [610 + Math.cos(w) * 330, 460 + Math.sin(w) * 330]; });
for (let i = 0; i < 5; i++) { ton(1 + i * .5, "plopp", i); ton(4 + i * .4, "glocke", i * 2); } ton(9.4, "zauber"); ton(12, "plopp"); ton(13, "plopp", 3); ton(15, "tusch");
S.push({ d: 19, texte: [[0, "In jeder Ecke eines regelmäßigen Fünfecks", "steckt ein Winkel von genau 108 Grad."], [8.6, "Jede Diagonale ist etwa 1,618-mal so lang wie eine Seite.", "Das ist der berühmte Goldene Schnitt!"]], bg() {
  g.fillStyle = "#a8764c"; g.fillRect(0, 0, W, 900); kasten(76, 62, 1770, 776, "#a8764c", { still: true, lw: 6, flecken: 14 }); kasten(112, 96, 1698, 706, "#2f5a50", { still: true, seed: 5, lw: 6, flecken: 14 }); const F = zuf(8); g.globalAlpha = .05; for (let i = 0; i < 40; i++) { const x = 160 + F() * 1500, y = 140 + F() * 600; strich([[x, y], [x + 140, y - 20]], "#fff", 22); } g.globalAlpha = 1;
}, draw(t) {
  const KR = "#fdf6e3", seg = (a, b, p, c, lw) => { if (p > 0) strich([a, [misch(a[0], b[0], p), misch(a[1], b[1], p)]], c, lw); };
  FE.forEach((a, i) => { const m = [610, 460], b = FE[(i + 1) % 5], v = FE[(i + 4) % 5], p = an(t, 4 + i * .4, .5); if (p > 0) { let w0 = Math.atan2(b[1] - a[1], b[0] - a[0]), w1 = Math.atan2(v[1] - a[1], v[0] - a[0]); while (w1 < w0) w1 += 6.28318; g.globalAlpha = p; g.beginPath(); g.moveTo(a[0], a[1]); g.arc(a[0], a[1], 74, w0, w0 + (w1 - w0) * p); g.closePath(); g.fillStyle = "rgba(242,178,62,.75)"; g.fill(); g.strokeStyle = "#ffe07a"; g.lineWidth = 5; g.stroke(); const k = .36; g.globalAlpha = p * (1 - .0 * t); wort("108°", misch(a[0], m[0], k), misch(a[1], m[1], k) + 16, 46, "#ffe07a", { rand: "#2f5a50", rb: 12 }); g.globalAlpha = 1; } });
  for (let i = 0; i < 5; i++) seg(FE[i], FE[(i + 2) % 5], weich(an(t, 9.4 + i * .3, .6)), i === 4 ? "#ff9a7a" : "rgba(253,246,227,.5)", i === 4 ? 10 : 6);
  FE.forEach((a, i) => seg(a, FE[(i + 1) % 5], weich(an(t, 1 + i * .5, .5)), i === 0 && t > 11 ? "#8fd0f0" : KR, 10));
  const s = 2 * 330 * Math.sin(Math.PI / 5), di = s * 1.6180339887, X = 1090, p1 = weich(an(t, 12, .8)), p2 = weich(an(t, 13, .8));
  if (p1 > 0) { seg([X, 250], [X + s, 250], p1, "#8fd0f0", 20); wort("Seite", X, 215, 50, "#8fd0f0", { seite: "left" }); } if (p2 > 0) { seg([X, 370], [X + di, 370], p2, "#ff9a7a", 20); wort("Diagonale", X, 335, 50, "#ff9a7a", { seite: "left" }); }
  g.globalAlpha = p2; for (const x of [X + s]) { strich([[x, 262], [x, 395]], "rgba(253,246,227,.6)", 4); } g.globalAlpha = an(t, 14.2, .5); wort("2 · sin(108° : 2)", X, 470, 60, KR, { seite: "left" }); g.globalAlpha = 1; plopp("≈ 1,618", X + 160, 580, 100, t, 15, "#ffe07a");
  figur("108", 1600, 800, 190, t, { links: t > 15 || t < 4 ? 2 : 1, blick: [-1, -.4] });
} });

/* 11 Heptominos */
const formen = (n) => { let m = new Map([["0,0", [[0, 0]]]]); const norm = (c) => { let b = null, bc; for (let s = 0; s < 2; s++) { for (let d = 0; d < 4; d++) { c = c.map(([x, y]) => [y, -x]); const x0 = Math.min(...c.map((q) => q[0])), y0 = Math.min(...c.map((q) => q[1])), e = c.map(([x, y]) => [x - x0, y - y0]).sort((p, q) => p[0] - q[0] || p[1] - q[1]), k = e.join(";"), quer = Math.max(...e.map((q) => q[0])) >= Math.max(...e.map((q) => q[1])); if (quer && (b === null || k < b)) { b = k; bc = e; } } c = c.map(([x, y]) => [-x, y]); } return [b, bc]; };
  for (let i = 1; i < n; i++) { const z = new Map(); for (const c of m.values()) for (const [x, y] of c) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = [x + a, y + b]; if (c.some((e) => e[0] === q[0] && e[1] === q[1])) continue; const [k, e] = norm([...c, q]); z.set(k, e); } m = z; } return [...m.values()]; };
const FUENF = formen(5), SIEBEN = formen(7); if (FUENF.length !== 12 || SIEBEN.length !== 108) throw new Error("Formen " + FUENF.length + " " + SIEBEN.length);
const HT = (i) => 8 + i * .062; for (let i = 0; i < 12; i++) ton(1.2 + i * .28, "holz", i % 6); for (let i = 0; i < 108; i += 4) ton(HT(i), "holz", (i / 4) % 8); ton(HT(108) + .3, "tusch");
function form(c, x, y, s, f, p) { const b = Math.max(...c.map((q) => q[0])) + 1, h = Math.max(...c.map((q) => q[1])) + 1; mit(x, y, feder(p), 0, () => c.forEach(([a, d]) => klotz((a - b / 2) * s, (d + 1 - h / 2) * s, s, f))); }
S.push({ d: 19, texte: [[0, "Aus fünf Quadraten kann man 12 Figuren legen.", "Sie heißen Pentominos."], [7, "Mit sieben Quadraten heißen sie Heptominos.", "Und davon gibt es genau 108. Hier sind sie alle!"]], bg() { himmel("#f0dcc0", "#f8ecd2", 91); kasten(88, 74, 1420, 748, "#fdf8ea", { still: true, seed: 9, flecken: 12, lw: 5 }); huegel(800, 8, "#d9b98a", 95); kasten(88, 74, 1420, 748, "#fdf8ea", { still: true, seed: 9, flecken: 12, lw: 5 }); }, draw(t) {
  const weg = 1 - an(t, 6.8, .5); if (weg > 0) { g.globalAlpha = weg; FUENF.forEach((c, i) => { const p = an(t, 1.2 + i * .28, .5); if (p > 0) form(c, 270 + (i % 4) * 352, 200 + Math.floor(i / 4) * 248, 62, KF[i % 7], p); }); g.globalAlpha = 1; }
  let n = 0; SIEBEN.forEach((c, i) => { const p = an(t, HT(i), .45); if (p > 0) { n = i + 1; const wo = i % 12, re = Math.floor(i / 12); form(c, 150 + wo * 117.5, 122 + re * 81.5 - (t > 16 ? Math.sin(kl((t - 16 - (wo + re) * .06) / .5) * Math.PI) * 14 : 0), 15.6, KF[(wo + re * 2) % 7], p); } });
  if (t > 1.2 && t < 7) { const k = FUENF.filter((_, i) => t > 1.2 + i * .28).length; wort(k, 1680, 330, 170, "#2f7f98", { rand: "#fff8e6", rb: 28 }); } else if (n) wort(n, 1680, 330, 150, n === 108 ? "#b8447a" : TINTE, { rand: "#fff8e6", rb: 28 });
  figur("108", 1682, 805, 185, t, { links: t > HT(108) ? 2 : 1, rechts: t > HT(108) ? 2 : 1, blick: [-1, -.4], sprung: (i) => t > HT(108) + .3 ? Math.abs(Math.sin((t - HT(108)) * 4.71 + i * .4)) * 26 * (1 - an(t, 17.4, .8)) : 0 });
} });

/* 12 Schluss */
ton(1.2, "zauber"); ton(3.2, "tusch");
S.push({ d: 11, texte: [[0, "Die 73, die 42 und die 108:", "drei Freunde, jeder auf seine Art besonders."]], bg() {
  himmel("#232d5c", "#8f79a8", 101); sterneBg(21, 150); mond(1600, 180, 74); huegel(640, 40, "#4a6690", 63); huegel(735, 24, "#3b6158", 66); baum(130, 770, 1.3, "#3f6a55"); baum(1830, 780, 1.1, "#35604f", 5);
}, draw(t) {
  const q = weich(an(t, .2, 2.4)), hop = (i) => t > 3.2 && t < 5.4 ? Math.abs(Math.sin((t - 3.2) * 4.71 + i * .4)) * 34 * (1 - an(t, 4.7, .6)) : 0, z = { geh: q < 1, sprung: q < 1 ? undefined : hop };
  figur("73", misch(-300, 400, q), 795, 280, t, { ...z, links: 2, blick: [1, 0], eng: .56 }); figur("108", 960, 800, 340, t, { links: 2, rechts: 2, blick: [0, -.5], sprung: hop }); figur("42", misch(2220, 1530, q), 795, 280, t, { ...z, rechts: 2, blick: [-1, 0], eng: .56, ph0: 1 });
  const p = an(t, 6, .9); if (p > 0) mit(960, 320, feder(p), -.02, () => wort("Ende", 0, 0, 170, "#ffe7a0", { rand: "#3a3560", rb: 30 }));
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
