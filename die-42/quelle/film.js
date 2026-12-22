/* Die 42 – Bilderbuchfilm. Jedes Bild entsteht allein aus der Zeit t: male(t). */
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
  6: [[...bog(.46, .62, .4, .58, -70, -172), ...bog(.32, .7, .26, .26, 180, -165, 16)], true],
  4: [[[.45, 1], [.45, .04], [.03, .68], [.64, .68]], false],
  2: [[...bog(.3, .28, .25, .24, -165, 38, 24), [.06, .96], [.6, .96]], false],
  1: [[[.1, .24], [.34, .04], [.34, 1]], false], 
  7: [[[.02, .04], [.6, .04], [.24, 1]], false],
  3: [[...bog(.29, .27, .25, .23, -160, 85), ...bog(.27, .74, .31, .26, -80, 155)], true],
};
const GESICHT = { 6: [.33, .47], 4: [.42, .2], 2: [.31, .07], 1: [.34, .17], 7: [.33, .06], 3: [.32, .07] };
const FARBE = { 6: "#9a7bc8", 4: "#4f9fb5", 2: "#ee8a4a", 7: "#e9694f", 3: "#f2b23e", 1: "#5a9fb8" };
function figurZiffer(z, x, y, h, t, o = {}) {
  /* x = Mitte, y = Boden */
  const bein = h * .2, k = h - bein, ph = (o.geh ? t * 9 : 0) + (o.ph || 0), c = o.farbe || FARBE[z];
  const hops = (o.geh ? Math.abs(Math.sin(ph)) * h * .04 : Math.sin(t * 2.4 + (o.ph || 0)) * h * .008) + (o.sprung || 0);
  const X = x - k * .3, Y = y - h - hops, P = ([a, b]) => [X + a * k, Y + b * k], fx = z === 4 ? .45 : z === 1 || z === 2 ? .33 : .26;
  const aus = o.sprung > 4 ? .06 : 0;
  // Beine
  [-1, 1].forEach((s) => {
    const sw = o.geh ? Math.sin(ph + (s > 0 ? Math.PI : 0)) * h * .07 : 0, hx = X + (fx + s * .07) * k, fy = y - (o.sprung || 0) - (o.geh ? Math.max(0, Math.cos(ph + (s > 0 ? Math.PI : 0))) * h * .04 : 0);
    const fu = hx + sw + s * k * aus; strich([[hx, Y + k * .97], [(hx + fu) / 2 + 2, (Y + k + fy) / 2], [fu, fy - 6]], TINTE, h * .026);
    kreis(fu + h * .022, fy - h * .018, h * .05, h * .028, o.schuh || "#5b7f58", { lw: 3, seed: 4 + s, flecken: 2, amp: .7 });
  });
  // Arme
  const arm = (s, hoch) => {
    const ax = X + (z === 6 ? (s < 0 ? .08 : .56) : z === 4 ? (s < 0 ? .1 : .62) : s < 0 ? (z === 7 ? .4 : z === 1 ? .3 : .1) : z === 7 ? .44 : z === 1 ? .38 : .52) * k, ay = Y + k * (z === 6 ? .72 : z === 4 ? .66 : z === 7 ? .5 : z === 2 ? .44 : .52);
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

/* 1 Titel */
ton(1, "plopp"); ton(1.6, "plopp", 2);
S.push({ d: 6, texte: [], voll: true, bg() {
  himmel("#86c0d6", "#fdeac2", 3); schein(960, 560, 800, .5, "255,240,190"); wolke(330, 240, 1.5); wolke(1610, 290, 1.6); wolke(1290, 140, .8);
  huegel(760, 40, "#b3cc7c", 4); huegel(860, 30, "#86b46a", 9); baum(200, 850, 1.4); baum(1770, 860, 1.6, "#86ad58", 7);
  for (let c = 0; c < 4; c++) for (let r = 0; r <= c; r++) { klotz(400 + c * 62, 925 - r * 62, 62, KF[c]); klotz(1460 - c * 62, 925 - r * 62, 62, KF[c + 2]); }
  for (let i = 0; i < 15; i++) blume(130 + i * 124, 985 + (i * 37) % 40, ["#e9694f", "#fff6e0", "#c78bc0"][i % 3]);
}, draw(t) {
  figur("42", 960, 930, 390, t, { rechts: 2, sprung: (i) => Math.sin(an(t, 1 + i * .25, .7) * Math.PI) * 70 });
  mit(960, 270, feder(an(t, .5, .9)), -.02, () => wort("Die 42", 0, 0, 210, "#2f7f98", { rand: "#fff8e6", rb: 34 }));
  g.globalAlpha = an(t, 1.7); wort("Die Antwort auf alles", 960, 405, 66, TINTE, { rand: "#fff8e6", rb: 18 }); g.globalAlpha = 1;
} });

/* 2 Per Anhalter durch die Galaxis */
for (let i = 0; i < 8; i++) ton(6.9 + i * .3, "tock", i); ton(9.6, "tusch");
S.push({ d: 14, texte: [[0, "In „Per Anhalter durch die Galaxis“ suchen alle die Antwort", "„nach dem Leben, dem Universum und dem ganzen Rest“."], [6.6, "Ein riesiger Computer rechnet und rechnet.", "Und die Antwort ist: 42!"]], bg() {
  himmel("#1d2550", "#6a5a9a", 19); sterneBg(9, 170); huegel(745, 26, "#6b6fa8", 12);
  kreis(1690, 200, 82, 82, "#e9a05a", { still: true, seed: 4 }); farbe(ell(1690, 205, 142, 26, 20), null, { rund: true, still: true, linie: "#f7dc92", lw: 9 }); kreis(200, 190, 44, 44, "#7fc0b0", { still: true, seed: 8 });
  kasten(850, 170, 680, 600, "#8fa3b0", { still: true, seed: 5, flecken: 12, lw: 6 }); kasten(900, 215, 580, 270, "#2c3a4a", { still: true, seed: 6, lw: 6 }); kasten(815, 750, 750, 36, "#6d7f8c", { still: true });
  kasten(1230, 525, 250, 190, "#dfe3d8", { still: true, seed: 7 }); for (let i = 0; i < 12; i++) kasten(1250 + i % 4 * 54, 545 + Math.floor(i / 4) * 54, 42, 40, KF[i % 7], { still: true, lw: 3, flecken: 2 });
  strich([[1190, 170], [1190, 95]], TINTE, 7); kreis(1190, 90, 18, 18, "#e9694f", { still: true });
}, draw(t) {
  const da = t > 9.6, re = t > 6.7 && !da;
  for (let i = 0; i < 12; i++) { const an_ = da || (re ? Math.sin(t * 13 + i * 2.4) > 0 : Math.sin(t * 2 + i * 1.9) > .6); const x = 925 + i % 6 * 48, y = 560 + Math.floor(i / 6) * 70; if (an_) schein(x, y, 44, .7); kreis(x, y, 15, 15, an_ ? "#ffe07a" : "#5d6d7a", { lw: 3, flecken: 0, amp: .6 }); }
  if (da) { schein(1190, 350, 420, .4); mit(1190, 425, feder(an(t, 9.6, .8)), 0, () => wort("42", 0, 0, 230, "#ffe07a")); }
  else if (re) wort(["·", "· ·", "· · ·"][Math.floor(t * 3) % 3], 1190, 385, 150, "#8fe0b0"); else wort("?", 1190, 425, 220, "#8fe0b0");
  figur("42", 480, 790, 330, t, { rechts: da ? 2 : 1, links: da ? 2 : 1, blick: [1, -.6], mund: re ? "oh" : "", sprung: (i) => da ? Math.abs(Math.sin((t - 9.6) * 5 + i * .5)) * 36 * (1 - an(t, 11.6, .6)) : 0 });
  ["?", "?", "?"].forEach((c, i) => { const v = Math.min(an(t, 1.4 + i * .5), 1 - an(t, 6.4)); if (v > 0) { g.globalAlpha = v; mit(300 + i * 170, 330 - (i % 2) * 70 + Math.sin(t * 2 + i) * 10, 1, Math.sin(t * 1.5 + i) * .15, () => wort(c, 0, 0, 120, KF[i], { rand: "#fff8e6" })); g.globalAlpha = 1; } });
} });

/* 3 Rechteckzahlen */
const RB = 48, RX = (n) => 155 + (n - 1) * 66 + RB * ((n * (n + 1)) / 2 - 1), RT = (n) => 1.4 + (n - 1) * 1.75;
for (let n = 1; n < 7; n++) { for (let r = 0; r < n; r++) ton(RT(n) + r * .16, "holz", r); ton(RT(n) + n * .16 + .1, "glocke", n + 2); }
S.push({ d: 18, texte: [[0, "Aus Bauklötzen baut die 42 lauter Rechtecke.", "Jedes ist genau eine Spalte breiter als hoch."], [8, "2, 6, 12, 20, 30, 42: Das sind Rechteckzahlen.", "Die 42 ist die sechste, denn 6 mal 7 ist 42."]], bg() { zimmer("#cfe0d2", "#f6e8c4", "#c08a5c", 14); }, draw(t) {
  for (let n = 1; n < 7; n++) { const x = RX(n), m = x + (n + 1) * RB / 2;
    for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) fall(x + c * RB, 745 - r * RB, RB, KF[n - 1], t, RT(n) + r * .16 + c * .012);
    const q = RT(n) + n * .16 + .1; plopp(n * (n + 1), m, 745 - n * RB - 62, 76, t, q, n === 6 ? "#c9452f" : TINTE, RAND); plopp(n + " · " + (n + 1), m, 745 - n * RB - 20, 34, t, q + .1, TINTE, { ...RAND, fett: 500 }); 
    plopp(n + ".", m, 806, 40, t, q + .2, n === 6 ? "#c9452f" : "#fff3d6", n === 6 ? RAND : {}); }
  const q = weich(an(t, .1, 1.3)); 
  const h = an(t, 12.6, .7); if (h > 0) { g.globalAlpha = h; farbe(ell(RX(6) + 168, 745 - 190, 232, 262, 22), null, { rund: true, linie: "#c9452f", lw: 9, amp: 4 }); g.globalAlpha = 1; }
  kasten(150, 470, 385, 22, "#9a6b45", { seed: 3 }); strich([[190, 492], [190, 530]], "#7a5236", 12); strich([[495, 492], [495, 530]], "#7a5236", 12);
  figur("42", misch(-150, 340, q), 470, 280, t, { geh: q < 1, blick: [1, .8], rechts: t > 12 ? 2 : 1 });
} });

/* 4 Das große Rechteck */
const GB = 84, GX = 666, GY = 748;
for (let r = 0; r < 6; r++) { ton(1.4 + r * .8, "holz", r); ton(1.75 + r * .8, "glocke", r); } ton(6.8, "tusch"); ton(9.6, "plopp"); ton(10.4, "plopp", 3);
S.push({ d: 16, texte: [[0, "Sechs Reihen mit je sieben Klötzen.", "Das sind 42 Punkte!"], [8.4, "Eine Spalte mehr als Reihen:", "So sieht die Form einer Rechteckzahl aus."]], bg() { zimmer("#f0cdb8", "#f8e8c6", "#a87850", 22); }, draw(t) {
  const s = weich(an(t, 9.2, .8));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const x = GX + c * GB + (c === 6 ? Math.sin(an(t, 9.2, 2.6) * Math.PI) * 70 : 0); fall(x, GY - r * GB, GB, KF[r], t, 1.4 + r * .8 + c * .04); if (c === 6 && s > 0) { g.globalAlpha = s * .3; g.fillStyle = "#fff6d0"; g.fillRect(x, GY - r * GB - GB, GB, GB); g.globalAlpha = 1; } }
  let n = 0; for (let r = 0; r < 6; r++) if (t > 1.75 + r * .8) n = (r + 1) * 7;
  if (n) { const r = n / 7 - 1; mit(1580, 380, 1 + .25 * Math.sin(an(t, 1.75 + r * .8, .4) * Math.PI), 0, () => wort(n, 0, 0, 200, n === 42 ? "#c9452f" : TINTE, { rand: "#fff8e6", rb: 30 })); }
  plopp("6 · 7 = 42", 1580, 540, 80, t, 6.8, "#2f7f98", RAND);
  const klam = (p, t0, txt, tx, ty) => { const a = an(t, t0, .5); if (a > 0) { g.globalAlpha = a; strich(p, "#c9452f", 8, false); wort(txt, tx, ty, 54, "#c9452f", RAND); g.globalAlpha = 1; } };
  klam([[GX, 200], [GX, 178], [GX + 7 * GB, 178], [GX + 7 * GB, 200]], 11.8, "7 breit", GX + 294, 150); klam([[GX - 22, GY - 6 * GB], [GX - 44, GY - 6 * GB], [GX - 44, GY], [GX - 22, GY]], 12.4, "6 hoch", GX - 158, GY - 330);
  figur("42", 330, 800, 270, t, { rechts: t > 6.8 && t < 9 ? 2 : 1, blick: [1, -.6], sprung: (i) => t > 6.8 && t < 8.4 ? Math.abs(Math.sin((t - 6.8) * 3.93 + i * .0)) * 34 : 0 });
} });

/* 5 Gerade Zahlen: Treppe wird zum Rechteck */
const EB = 62, EM = 560, EY = 750, EX = 1090, ET = (k) => 1.2 + (k - 1) * .75, EF = (k) => 8.2 + (k - 1) * 1.15;
for (let k = 1; k < 7; k++) { ton(ET(k), "holz", k); ton(EF(k) + .8, "glocke", k + 1); } ton(6.2, "tusch"); ton(15.6, "tusch");
S.push({ d: 19.5, texte: [[0, "Nun eine Treppe aus geraden Zahlen:", "2 + 4 + 6 + 8 + 10 + 12 = 42."], [7.4, "Jede Stufe legt sich wie ein Winkel um die vorige.", "Und schon ist es wieder unser Rechteck!"]], bg() { zimmer("#c7d8ec", "#f3e7d0", "#b98455", 31); }, draw(t) {
  const L = (k) => { const z = []; for (let r = 0; r < k - 1; r++) z.push([k, r]); for (let c = k; c >= 0; c--) z.push([c, k - 1]); return z; };
  for (let k = 1; k < 7; k++) { const y = EY - (6 - k) * EB, p0 = an(t, EF(k), .8), ziel = L(k); 
    for (let i = 0; i < 2 * k; i++) { const x = EM + (i - k) * EB;
      if (p0 > 0) { g.globalAlpha = .3 * Math.min(1, p0 * 2); farbe(eck(x + 5, y - EB + 5, EB - 10, EB - 10), null, { still: true, lw: 3, amp: .5 }); g.globalAlpha = 1; } }
    plopp(2 * k, EM - k * EB - 46, y - 12, 52, t, ET(k) + .15, KF[k - 1], RAND); }
  for (let k = 1; k < 7; k++) { const y = EY - (6 - k) * EB, ziel = L(k);
    for (let i = 0; i < 2 * k; i++) { const x = EM + (i - k) * EB, p = weich(an(t, EF(k) + i * .02, .8)); if (p <= 0) fall(x, y, EB, KF[k - 1], t, ET(k)); else { const [c, r] = ziel[i]; klotz(misch(x, EX + c * EB, p), misch(y, EY - r * EB, p) - Math.sin(p * Math.PI) * 190, EB, KF[k - 1], p < 1 ? Math.sin(p * Math.PI) * .5 : 0); } } }
  const teile = ["2", "+", "4", "+", "6", "+", "8", "+", "10", "+", "12"]; teile.forEach((s, i) => plopp(s, 400 + i * 96, 180, 88, t, ET(1 + Math.floor((i + 1) / 2)) + .2, i % 2 ? TINTE : KF[i / 2], RAND)); plopp("= 42", 1545, 180, 100, t, 6.2, "#c9452f", RAND);
  const q = an(t, 15.4, .6); if (q > 0) { g.globalAlpha = q; farbe(eck(EX - 8, EY - 6 * EB - 8, 7 * EB + 16, 6 * EB + 16), null, { linie: "#c9452f", lw: 9, amp: 2 }); wort("6 · 7", EX + 217, EY - 6 * EB - 36, 64, "#c9452f", RAND); g.globalAlpha = 1; }
  figur("42", 1685, 808, 190, t, { links: t > 15.4 ? 2 : 1, blick: [-1, -.4] });
} });

/* 6 Zwei Dreiecke werden ein Rechteck */
const DB = 70, DY = 750, DA = 930, DL = 200, C1 = "#f2b23e", C2 = "#5fa9d0", DT = (c) => 1.2 + c * .55, DU = (c) => 6.6 + c * .22, DREHT = 10.4;
for (let c = 0; c < 6; c++) { ton(DT(c), "holz", c); ton(DT(c) + .1, "glocke", c); ton(DU(c), "holz", c); } ton(5.1, "plopp", 2); ton(DREHT, "zauber"); ton(DREHT + 4.7, "stempel"); ton(DREHT + 5.2, "tusch");
S.push({ d: 23, texte: [[0, "Eine Treppe mit 1 + 2 + 3 + 4 + 5 + 6 Klötzen:", "Das ist die Dreieckszahl 21."], [6.2, "Daneben steht noch so eine Treppe.", "Pass auf, sie dreht sich um!"], [DREHT + 3, "Zwei Dreiecke passen genau zusammen.", "Sie ergeben ein Rechteck: 2 mal 21 ist 42!"]], bg() { zimmer("#d9cfe6", "#f8e9cc", "#ad7c55", 41); }, draw(t) {
  const umriss = (x, y, f) => { const p = [[x, y]]; for (let c = 0; c < 6; c++) p.push([x + c * DB, y - (c + 1) * DB], [x + (c + 1) * DB, y - (c + 1) * DB]); p.push([x + 6 * DB, y]); farbe(p, null, { linie: f, lw: 9, amp: 1 }); };
  // feste Treppe rechts
  for (let c = 0; c < 6; c++) { for (let r = 0; r <= c; r++) fall(DA + c * DB, DY - r * DB, DB, C1, t, DT(c) + r * .05); const w = 1 - an(t, DREHT + 1.6, .5); if (w > 0) { g.globalAlpha = w; plopp(c + 1, DA + c * DB + DB / 2, DY - (c + 1) * DB - 16, 50, t, DT(c) + .25, "#a8641a", RAND); g.globalAlpha = 1; } }
  if (t > 5) { g.globalAlpha = an(t, 5, .5); umriss(DA, DY, "#8a4a1a"); g.globalAlpha = 1; }
  // zweite Treppe: heben, drehen, schräg hineinrutschen
  const u = t - DREHT, h = weich(kl(u / 1.1)), dr = weich(kl((u - .7) / 1.5)), v = weich(kl((u - 2.4) / 1.2)), ein = kl((u - 3.9) / .8) ** 2;
  let mx = misch(DL + 210, 440, h), my = misch(DY - 210, 420, h); const zx = DA - DB + 210, zy = DY - 210; mx = misch(mx, zx - 150, v); my = misch(my, zy - 150, v); mx = misch(mx, zx, ein); my = misch(my, zy, ein);
  if (t > 6) mit(mx, my, 1, dr * Math.PI, () => { for (let c = 0; c < 6; c++) for (let r = 0; r <= c; r++) fall(-210 + c * DB, 210 - r * DB, DB, C2, t, DU(c) + r * .03); if (t > 8.4) { g.globalAlpha = an(t, 8.4, .4); umriss(-210, 210, "#24557a"); g.globalAlpha = 1; } });
  const weg = 1 - an(t, DREHT + 3.6, .4), da = t > DREHT + 4.7;
  if (weg > 0) { g.globalAlpha = weg; plopp("21", DA + 90, DY - 330, 130, t, 5.1, "#c07a14", RAND); g.globalAlpha = weg * (1 - an(t, DREHT, .3)); plopp("21", DL + 90, DY - 330, 130, t, 8.4, "#2f6f98", RAND); g.globalAlpha = 1; }
  if (da) { const x = DA - DB, p = an(t, DREHT + 5, .5); g.globalAlpha = p; farbe(eck(x - 9, DY - 6 * DB - 9, 7 * DB + 18, 6 * DB + 18), null, { linie: "#c9452f", lw: 10, amp: 2 }); wort("7 breit", x + 245, DY - 6 * DB - 32, 50, "#c9452f", RAND); wort("6 hoch", x - 120, DY - 195, 50, "#c9452f", RAND); g.globalAlpha = 1;
    const T = DREHT + 6; plopp("21", 390, 190, 120, t, T, "#c07a14", RAND); plopp("+", 520, 190, 120, t, T + .25, TINTE, RAND); plopp("21", 650, 190, 120, t, T + .5, "#2f6f98", RAND); plopp("=", 790, 190, 120, t, T + .8, TINTE, RAND); plopp("42", 940, 190, 140, t, T + 1.1, "#c9452f", RAND); }
  figur("42", 1625, 805, 270, t, { links: da ? 2 : 1, rechts: da ? 2 : 1, blick: [-1, u > 0 && !da ? -.7 : 0], mund: u > .4 && !da ? "oh" : "", sprung: (i) => da ? Math.abs(Math.sin((t - DREHT - 4.7) * 4.5 + i * .5)) * 30 * (1 - an(t, DREHT + 7, .8)) : 0 });
} });

/* 7 Six, seven! */
const SECHS7 = [.9, 2.75, 4.6]; SECHS7.forEach((t) => { ton(t, "plopp", 1); ton(t + .6, "plopp", 5); }); ton(7.4, "glocke", 3); ton(8, "glocke", 5); ton(8.8, "tusch");
function blase(x, y, txt, c, p) { if (p <= 0) return; mit(x, y, p, 0, () => { farbe([[-150, 0], [-125, -62], [0, -84], [125, -62], [150, 0], [120, 58], [30, 76], [4, 122], [-22, 78], [-120, 58]], "#fffaf0", { rund: true, seed: 6 }); wort(txt, 0, 26, 76, c); }); }
S.push({ d: 13.5, texte: [[0, "„Six, seven!“ Das rufen Kinder überall,", "seit das Meme im Internet bekannt wurde."], [6.8, "Und 6 mal 7 ist 42!", "So wurde die 42 noch berühmter."]], bg() {
  himmel("#8ccbdc", "#fdebc4", 51); wolke(240, 170, 1.1); wolke(1690, 160, 1.2); huegel(640, 24, "#b3cc7c", 52);
  // Schule
  kasten(560, 330, 800, 350, "#e9b58d", { still: true, seed: 5, flecken: 12 }); farbe([[520, 335], [640, 215], [1280, 215], [1400, 335]], "#b5533f", { still: true, seed: 6 }); kasten(880, 130, 160, 90, "#f3d9a4", { still: true }); farbe([[860, 134], [960, 66], [1060, 134]], "#b5533f", { still: true }); kreis(960, 176, 30, 30, "#fffaf0", { still: true }); strich([[960, 176], [960, 156]], TINTE, 4); strich([[960, 176], [975, 182]], TINTE, 4);
  for (const x of [600, 730, 1100, 1230]) kasten(x, 400, 88, 110, "#bfe0e4", { still: true, seed: x }); kasten(890, 470, 140, 210, "#9a6b45", { still: true }); wort("Schule", 960, 298, 56, "#fff3d6");
  farbe([[-40, 690], [960, 678], [1960, 690], [1960, 950], [-40, 950]], "#d9c08f", { rund: true, still: true, seed: 8, flecken: 14 }); baum(170, 720, 1.4); baum(1790, 720, 1.3, "#86ad58", 7);
}, draw(t) {
  const da = t > 8.8, w = t < 7;
  const hop = (t0) => () => da ? Math.abs(Math.sin((t - 8.8) * 5)) * 30 * (1 - an(t, 11.2, .7)) : SECHS7.reduce((m, q) => m + Math.sin(an(t, q + t0, .4) * Math.PI) * 26, 0);
  figur("6", 440, 810, 370, t, { wiegen: w, blick: [w ? 0 : 1, 0], rechts: da ? 2 : 1, links: da ? 2 : 1, sprung: hop(0) });
  figur("7", 850, 810, 370, t, { wiegen: w, blick: [w ? 0 : 1, 0], rechts: da ? 2 : 1, links: da ? 2 : 1, ph0: 1.1, sprung: hop(.6) });
  SECHS7.forEach((q) => { const zu = 1 - an(t, q + 1.6, .2); blase(440, 270, "Six!", "#7a55b0", feder(an(t, q, .5)) * zu); blase(850, 270, "Seven!", "#c9452f", feder(an(t, q + .6, .5)) * zu); });
  const o = { rand: "#fff8e6", rb: 30 }; plopp("·", 650, 670, 200, t, 7.4, TINTE, o); plopp("=", 1105, 680, 170, t, 8, TINTE, o);
  const p = weich(an(t, 8.1, .8)); if (p > 0) figur("42", misch(2150, 1450, p), 810, 370, t, { geh: p < 1, links: da ? 2 : 1, rechts: da ? 2 : 1, blick: [da ? 0 : -1, 0], sprung: (i) => p < 1 ? 0 : hop(0)() });
} });

/* 8 Ziffernschloss */
for (let i = 0; i < 8; i++) ton(2 + i * .28, "tock", i); for (let i = 0; i < 6; i++) ton(5 + i * .28, "tock", i); ton(7.2, "stempel"); ton(8, "zauber"); ton(9.2, "tusch");
S.push({ d: 14, texte: [[0, "Und die 42 kennt ein Geheimnis:", "Sie öffnet ein geheimes Ziffernschloss."], [7, "Klick!", "Aber pssst, nicht weitersagen."]], bg() {
  himmel("#3a3f6e", "#8a6f92", 61); for (let r = 0; r < 6; r++) for (let c = 0; c < 11; c++) { g.globalAlpha = .35; kasten(-60 + c * 190 + (r % 2) * 95, 40 + r * 116, 184, 110, "#7d749c", { still: true, seed: r * 11 + c, lw: 3, flecken: 3 }); } g.globalAlpha = 1; boden(735, "#6f5a6a"); schein(300, 230, 300, .5); kasten(286, 260, 28, 90, "#7a5236", { still: true });
}, draw(t) {
  farbe([[275, 262], [262, 215], [300, 150 + Math.sin(t * 9) * 10], [336, 212], [325, 262]], "#ffb84a", { rund: true, seed: 3 });
  const o = weich(an(t, 7.9, 1)), X = 1130, Y = 780;
  if (o > 0) schein(X, 480, 620, .75 * o);
  // Deckel klappt hoch
  const dy = -o * 150, sy = 1 - o * .35;
  if (o > 0) { kasten(X - 310, Y - 330, 620, 60, "#4a2f28", { seed: 4 }); [0, 1, 2, 3, 4, 5, 6].forEach((i) => { const q = feder(an(t, 8.2 + i * .1, .8)); if (q > 0) klotz(X - 266 + i * 76, Y - 268 - q * (26 + (i % 3) * 20), 72, KF[i]); }); }
  mit(X, Y - 290 + dy, 1, 0, () => { g.scale(1, sy); farbe([[-330, 0], [-330, -80], [-270, -150], [0, -168], [270, -150], [330, -80], [330, 0]], "#a5633f", { seed: 5, flecken: 9, lw: 5 }); for (const x of [-230, 200]) kasten(x, -152, 34, 152, "#d9a441", { seed: 3 }); });
  kasten(X - 320, Y - 280, 640, 280, "#b8713f", { seed: 6, flecken: 10, lw: 5 }); for (const x of [-230, 200]) kasten(X + x, Y - 280, 34, 280, "#d9a441", { seed: 3 });
  // Schloss mit zwei Rädchen
  const zu = an(t, 7.2, .5), sf = zu * zu * 26; mit(X, Y - 160 + sf, 1, zu > 0 ? .06 * Math.sin(zu * 9) * (1 - zu) : 0, () => {
    farbe([[-70, -80 ], [-70, -140 - zu * 30], [-40, -180 - zu * 30], [40, -180 - zu * 30], [70, -140 - zu * 30], [70, zu > 0 ? -112 : -80]], null, { rund: true, zu: false, linie: TINTE, lw: 30 }); farbe([[-70, -80], [-70, -140 - zu * 30], [-40, -180 - zu * 30], [40, -180 - zu * 30], [70, -140 - zu * 30], [70, zu > 0 ? -112 : -80]], null, { rund: true, zu: false, linie: "#b8c4cc", lw: 20 });
    kasten(-125, -90, 250, 200, "#f0c050", { seed: 9, lw: 5 });
    [[-55, 4, 2, 2.24], [55, 2, 5, 1.68]].forEach(([x, ziel, t0, d]) => { const n = Math.round(d / .28), k = n * kl((t - t0) / d), st = Math.floor(k) + weich(k % 1), z0 = ziel - n;
      kasten(x - 45, -62, 90, 142, "#fffaf0", { seed: 4 }); g.save(); g.beginPath(); g.rect(x - 42, -58, 84, 134); g.clip(); for (let j = -1; j < 2; j++) { const w = Math.floor(st) + j, z = ((z0 + w) % 10 + 10) % 10; wort(z, x, 45 - (w - st) * 118, 104, t > 7.2 ? "#4f8a4a" : TINTE); } g.restore(); });
  });
  if (o > 0) { const F = zuf(5); for (let i = 0; i < 16; i++) { const w = -Math.PI * F(), d = (180 + F() * 330) * weich(an(t, 8, 1.6)), v = (1 - an(t, 11.5, 1.6)); if (v > 0) { g.globalAlpha = v * an(t, 8, .3); stern(X + Math.cos(w) * d * 1.3, 470 + Math.sin(w) * d * .7 + Math.sin(t * 2 + i) * 6, 13 + F() * 16); } } g.globalAlpha = 1; }
  figur("42", 510, 800, 310, t, { rechts: t > 2 && t < 6.8 || t > 8 ? 2 : 1, links: t > 8 ? 2 : 1, blick: [1, 0], mund: t > 7.2 && t < 8.6 ? "oh" : "" });
} });

/* 9 Schluss */
ton(1.2, "zauber"); ton(3, "tusch");
S.push({ d: 10, texte: [[0, "Die 73 kommt zu Besuch und staunt.", "So viel steckt in der 42!"]], bg() {
  himmel("#232d5c", "#8f79a8", 71); sterneBg(21, 150); mond(1600, 190, 74); huegel(640, 40, "#4a6690", 63); huegel(735, 24, "#3b6158", 66); baum(190, 770, 1.5, "#3f6a55"); baum(1780, 780, 1.2, "#35604f", 5);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) klotz(800 + c * 46, 792 - r * 46, 46, c > r ? C1 : C2);
}, draw(t) {
  const q = weich(an(t, .3, 2.2)); figur("42", 540, 795, 320, t, { links: 2, blick: [1, -.2], sprung: (i) => t > 3 && t < 5 ? Math.abs(Math.sin((t - 3) * 4.7 + i * .4)) * 34 * (1 - an(t, 4.3, .7)) : 0 });
  figur("73", misch(2150, 1400, q), 795, 320, t, { geh: q < 1, rechts: 2, blick: [-1, 0], mund: t > 2.4 && t < 5 ? "oh" : "" });
  const p = an(t, 5.8, .9); if (p > 0) mit(960, 300, feder(p), -.02, () => wort("Ende", 0, 0, 170, "#ffe7a0", { rand: "#3a3560", rb: 30 }));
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
