// ===================== Idas Welt: Begleiter, Reaktionen, Animationen (ganz am Ende) =====================
// 1. Im Kinderzimmer läuft in allen Leveln ein Hamster hinter Ida her (Taschenmonster und Dinos haben schon Begleiter).
// 2. Ida reagiert: lacht beim Treffer, staunt beim Anstoßen, jubelt passend zur Welt (Hula, Drehung, Ding hochwerfen).
// 3. Weltkarte: kleine Szenen an den Inseln (Boot, Schwan, schlüpfendes Ei, Hubschrauber, Würfel, Glitzer …).
// 4. Level: sanfte Bewegung im Hintergrund (Schnee, Blüten, Blätter, Seifenblasen, Herzen, Glitzer, Glühwürmchen, Konfetti).
{
  const INK5 = "#4a3728";
  const css = document.createElement("style");
  css.textContent = `
/* Idas Gesichter */
#lasse .i5f-froh, #lasse .i5f-oops, .i5f-froh, .i5f-oops { display: none; }
#lasse.m-happy .i5f-n, #lasse.cheer .i5f-n, #lasse.m-oops .i5f-n { display: none; }
#lasse.m-happy .i5f-froh, #lasse.cheer .i5f-froh { display: inline; }
#lasse.m-oops:not(.cheer):not(.m-happy) .i5f-oops { display: inline; }
#lasse.m-oops:not(.cheer):not(.m-happy) .i5f-n { display: none; }
/* Jubel je Welt */
#lasse.cheer.i5j-hula .body { animation: i5hula .46s ease-in-out infinite alternate; }
#lasse.cheer.i5j-dreh .body { animation: i5dreh 1.1s ease-in-out infinite; }
#lasse.cheer.i5j-huepf .body { animation: i5huepf .5s cubic-bezier(.3, 1.4, .5, 1) infinite; }
@keyframes i5hula { from { transform: rotate(-7deg) translateX(-4%); } to { transform: rotate(7deg) translateX(4%); } }
@keyframes i5dreh { 0% { transform: scaleX(1) translateY(0); } 25% { transform: scaleX(0) translateY(-10%); } 50% { transform: scaleX(-1) translateY(-14%); } 75% { transform: scaleX(0) translateY(-10%); } 100% { transform: scaleX(1) translateY(0); } }
@keyframes i5huepf { 0%, 100% { transform: translateY(0) scale(1.06, .94); } 45% { transform: translateY(-24%) scale(.95, 1.06); } }
.i5prop { position: absolute; left: calc(var(--x) * var(--t)); top: calc(var(--y) * var(--t)); width: var(--t); height: var(--t); pointer-events: none; z-index: 6; }
.i5prop svg { width: 62%; height: 62%; margin: 0 19%; display: block; overflow: visible; animation: i5wurf 1.4s cubic-bezier(.3, .9, .5, 1) forwards, i5schweb 1.6s ease-in-out 1.4s infinite alternate; }
.i5prop.krone svg { width: 46%; height: 46%; margin: 0 27%; animation: i5krone .7s cubic-bezier(.3, 1.4, .5, 1) forwards; }
@keyframes i5wurf { 0% { transform: translateY(20%) scale(.4) rotate(0); opacity: 0; } 15% { opacity: 1; } 55% { transform: translateY(-140%) scale(1) rotate(320deg); } 100% { transform: translateY(-78%) scale(.9) rotate(360deg); opacity: 1; } }
@keyframes i5schweb { from { transform: translateY(-78%) scale(.9) rotate(360deg); } to { transform: translateY(-92%) scale(.9) rotate(372deg); } }
@keyframes i5krone { 0% { transform: translateY(-160%) scale(.5); opacity: 0; } 100% { transform: translateY(-30%) scale(1); opacity: 1; } }
.i5herzchen { position: absolute; left: calc((var(--x) + .5) * var(--t)); top: calc(var(--y) * var(--t)); width: calc(var(--t) * .32); height: calc(var(--t) * .32); pointer-events: none; z-index: 6; animation: i5steig 1.3s ease-out forwards; animation-delay: var(--d); opacity: 0; }
@keyframes i5steig { 0% { transform: translate(-50%, 0) scale(.4); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(calc(-50% + var(--dx)), -160%) scale(1); opacity: 0; } }
/* Hintergrund-Teilchen im Level */
.i5t { position: absolute; left: var(--x); top: -6%; width: var(--s); height: var(--s); pointer-events: none; animation: i5fall var(--dur) linear var(--delay) infinite; }
.i5t svg { width: 100%; height: 100%; display: block; overflow: visible; }
.i5t.steig { top: auto; bottom: -6%; animation-name: i5aufwaerts; }
.i5t.funkel { top: var(--y); animation: i5funkel var(--dur) ease-in-out var(--delay) infinite; }
.i5t.gluehw { top: var(--y); animation: i5gluehw var(--dur) ease-in-out var(--delay) infinite alternate; }
@keyframes i5fall { 0% { transform: translate(0, 0) rotate(0); opacity: 0; } 8% { opacity: .9; } 50% { transform: translate(var(--sw), 55vh) rotate(180deg); } 92% { opacity: .9; } 100% { transform: translate(0, 110vh) rotate(360deg); opacity: 0; } }
@keyframes i5aufwaerts { 0% { transform: translate(0, 0) scale(.6); opacity: 0; } 10% { opacity: .85; } 50% { transform: translate(var(--sw), -50vh) scale(1); } 90% { opacity: .7; } 100% { transform: translate(0, -100vh) scale(1.05); opacity: 0; } }
@keyframes i5funkel { 0%, 100% { transform: scale(.2) rotate(0); opacity: 0; } 50% { transform: scale(1) rotate(45deg); opacity: 1; } }
@keyframes i5gluehw { 0% { transform: translate(0, 0); opacity: .2; } 50% { opacity: 1; } 100% { transform: translate(var(--sw), -30px); opacity: .3; } }
/* Weltkarte: kleine Szenen */
.i5m { position: absolute; transform: translate(-50%, -50%); pointer-events: none; z-index: 1; }
.i5m svg { width: 100%; height: 100%; display: block; overflow: visible; }
.i5m .wipp { animation: i5wipp 2.6s ease-in-out infinite; transform-origin: 50% 90%; transform-box: fill-box; }
.i5m .schwimm { animation: i5schwimm 9s ease-in-out infinite alternate; }
.i5m .flieg { animation: i5flieg 7s ease-in-out infinite alternate; }
.i5m .rotor { animation: i5rotor .35s linear infinite; transform-origin: 50% 50%; transform-box: fill-box; }
.i5m .ei { animation: i5ei 3.4s ease-in-out infinite; transform-origin: 50% 95%; transform-box: fill-box; }
.i5m .guck { animation: i5guck 3.4s ease-in-out infinite; }
.i5m .wuerfel { animation: i5wuerfel 2.8s cubic-bezier(.3, 1.4, .5, 1) infinite; transform-origin: 50% 50%; transform-box: fill-box; }
.i5m .stern { animation: i5funkel 2.2s ease-in-out infinite; transform-origin: 50% 50%; transform-box: fill-box; }
.i5m .oben { animation: i5stapel 2.4s cubic-bezier(.3, 1.4, .5, 1) infinite; }
.i5m .wackel { animation: i5wackel 3s ease-in-out infinite; transform-origin: 50% 90%; transform-box: fill-box; }
.i5m .wimpel { animation: i5wimpel 1.8s ease-in-out infinite alternate; transform-origin: 50% 0; transform-box: fill-box; }
.i5m .schweb { animation: i5ufo 3s ease-in-out infinite alternate; }
.i5m .strahl { animation: i5strahl 3s ease-in-out infinite alternate; }
.i5m .falter { animation: i5falter 5s ease-in-out infinite alternate; }
.i5m .fluegel { animation: i5fluegel .3s ease-in-out infinite alternate; transform-origin: 50% 50%; transform-box: fill-box; }
@keyframes i5wipp { 0%, 100% { transform: rotate(-5deg) translateY(0); } 50% { transform: rotate(5deg) translateY(2px); } }
@keyframes i5schwimm { from { transform: translateX(-14px); } to { transform: translateX(14px); } }
@keyframes i5flieg { 0% { transform: translate(-18px, 0); } 50% { transform: translate(0, -8px); } 100% { transform: translate(18px, 0); } }
@keyframes i5rotor { from { transform: scaleX(1); } 50% { transform: scaleX(.15); } to { transform: scaleX(1); } }
@keyframes i5ei { 0%, 55%, 100% { transform: rotate(0); } 60% { transform: rotate(-12deg); } 66% { transform: rotate(12deg); } 72% { transform: rotate(-8deg); } 78% { transform: rotate(6deg); } }
@keyframes i5guck { 0%, 78%, 100% { transform: translateY(14px); opacity: 0; } 84%, 94% { transform: translateY(0); opacity: 1; } }
@keyframes i5wuerfel { 0%, 60%, 100% { transform: translateY(0) rotate(0); } 75% { transform: translateY(-16px) rotate(180deg); } 88% { transform: translateY(0) rotate(360deg); } }
@keyframes i5stapel { 0%, 50%, 100% { transform: translateY(0); } 70% { transform: translateY(-12px); } 85% { transform: translateY(0); } }
@keyframes i5wackel { 0%, 70%, 100% { transform: rotate(0); } 76% { transform: rotate(-14deg); } 82% { transform: rotate(12deg); } 88% { transform: rotate(-8deg); } 94% { transform: rotate(4deg); } }
@keyframes i5wimpel { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
@keyframes i5ufo { from { transform: translateY(0); } to { transform: translateY(-8px); } }
@keyframes i5strahl { from { opacity: .25; } to { opacity: .7; } }
@keyframes i5falter { 0% { transform: translate(-12px, 4px); } 33% { transform: translate(6px, -10px); } 66% { transform: translate(14px, 2px); } 100% { transform: translate(-4px, -6px); } }
@keyframes i5fluegel { from { transform: scaleX(1); } to { transform: scaleX(.3); } }
@media (prefers-reduced-motion: reduce) {
  #lasse.cheer.i5j-hula .body, #lasse.cheer.i5j-dreh .body, #lasse.cheer.i5j-huepf .body, .i5prop svg, .i5herzchen { animation: none !important; }
  .i5t, .i5herzchen { display: none; }
  .i5m * { animation: none !important; }
}`;
  document.head.appendChild(css);

  // ---------- 1. Hamster als Begleiter im Kinderzimmer (ein goldgelber, keiner der geschobenen) ----------
  THEMES.familie.levelScenes.forEach(s => { if (s) s.companion = `<use href="#i5hamster-3" width="100" height="100"/>`; });

  // ---------- 2. Reaktionen ----------
  const KRONE = `<path d="M10 70L4 22l24 22L50 8l22 36 24-22-6 48z" fill="#f2c94c" stroke="${INK5}" stroke-width="4" stroke-linejoin="round"/><rect x="10" y="66" width="80" height="16" rx="5" fill="#e8b23a" stroke="${INK5}" stroke-width="4"/><circle cx="50" cy="74" r="6" fill="#c2387a" stroke="${INK5}" stroke-width="2.4"/><circle cx="28" cy="74" r="4" fill="#ffffff" stroke="${INK5}" stroke-width="2"/><circle cx="72" cy="74" r="4" fill="#ffffff" stroke="${INK5}" stroke-width="2"/>`;
  const HERZ = (c = "#e0569a") => `<path d="M50 88C14 62 6 34 26 22c12-7 20 0 24 8 4-8 12-15 24-8 20 12 12 40-24 66z" fill="${c}" stroke="${INK5}" stroke-width="5" stroke-linejoin="round"/>`;
  const use = (id, style = "") => `<use href="#${id}" width="100" height="100" style="${style}"/>`;
  // Jubel je Welt: Tanz und was Ida hochwirft
  // Tanz je Welt; hochgeworfen wird der Gegenstand des Levels (bei der Prinzessin setzt sie sich eine Krone auf)
  const TANZ = { i5w5: "dreh", i5w6: "dreh", i5w10: "hula", garten: "dreh" };
  const wurf = () => { const T = THEMES[L.theme], id = T.levelBox ? T.levelBox(curLevel) : T.box, c = T.boxColors && T.boxColors[0];
    return use(id, c ? `--c1:${c[0]};--c2:${c[1]}` : ""); };
  const board5 = () => document.getElementById("board");
  const ruhig = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const aufraeumen = () => { document.querySelectorAll(".i5prop").forEach(e => e.remove()); const el = document.getElementById("lasse"); if (el) el.classList.remove("i5j-hula", "i5j-dreh", "i5j-huepf"); };
  const baseWin = FX.win, basePlace = FX.place;
  FX.win = function (...a) {
    baseWin.apply(this, a);
    const th = L && L.theme; if (!th || !THEMES[th] || L.custom || !player) return;
    const el = document.getElementById("lasse"); aufraeumen(); if (el) el.classList.add("i5j-" + (TANZ[th] || "huepf"));
    const krone = th === "i5w6", d = document.createElement("div"); d.className = "i5prop" + (krone ? " krone" : "");
    d.style.cssText = `--x:${player[0]};--y:${player[1]}`;
    d.innerHTML = `<svg viewBox="0 0 100 100">${krone ? KRONE : wurf()}</svg>`;
    board5().appendChild(d);
  };
  // Treffer: dazu drei kleine Herzchen
  FX.place = function (x, y, ...r) {
    basePlace.call(this, x, y, ...r);
    if (ruhig()) return;
    for (let i = 0; i < 3; i++) { const h = document.createElement("div"); h.className = "i5herzchen";
      h.style.cssText = `--x:${x};--y:${y};--d:${i * 120}ms;--dx:${(i - 1) * 60}%`;
      h.innerHTML = `<svg viewBox="0 0 100 100" style="width:100%;height:100%;overflow:visible">${HERZ(["#e0569a", "#f28dbb", "#c2387a"][i])}</svg>`;
      board5().appendChild(h); setTimeout(() => h.remove(), 1700); }
  };
  // Neues Level oder Zurück: Jubel-Sachen weg
  { const baseRender = render;
    render = function (...a) { const r = baseRender(...a); const el = document.getElementById("lasse"); if (el && !el.classList.contains("cheer")) aufraeumen(); return r; }; }

  // ---------- 4. Hintergrund-Teilchen in den Leveln ----------
  const zz = (i, k, m) => ((i * 73 + k * 37 + 11) % m);
  const T5 = {
    schnee: (i) => `<circle cx="50" cy="50" r="${30 + zz(i, 1, 20)}" fill="${i % 3 ? "#ffffff" : "#e6e1e8"}" stroke="#c9c2cc" stroke-width="4"/>`,
    glitzer: () => `<path d="M50 4l10 36 36 10-36 10-10 36-10-36L4 50l36-10z" fill="#ffffff" stroke="#d9bccb" stroke-width="4" stroke-linejoin="round"/>`,
    bluete: (i) => `<path d="M50 10q30 20 0 80Q20 30 50 10z" fill="${["#f7c6d9", "#ff8fb1", "#ffffff", "#e0569a"][i % 4]}" stroke="${INK5}" stroke-width="4"/>`,
    blatt: (i) => `<path d="M50 6q36 30 0 88Q14 36 50 6z" fill="${["#8fc46a", "#b7d47a", "#d9a35a"][i % 3]}" stroke="${INK5}" stroke-width="4"/><path d="M50 14v72" stroke="${INK5}" stroke-width="3"/>`,
    blase: () => `<circle cx="50" cy="50" r="44" fill="#ffffff55" stroke="#c9b8d8" stroke-width="5"/><path d="M30 34q8-12 20-12" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none"/>`,
    herz: (i) => HERZ(["#f28dbb", "#e0569a", "#f7c6d9"][i % 3]),
    konfetti: (i) => `<rect x="20" y="34" width="60" height="32" rx="6" fill="${["#c2387a", "#1f6b78", "#6f7f2e", "#d4711f", "#6e2a5a", "#c9a227"][i % 6]}" stroke="${INK5}" stroke-width="4"/>`,
    gluehw: () => `<circle cx="50" cy="50" r="40" fill="#fff6a8" opacity=".35"/><circle cx="50" cy="50" r="18" fill="#fff38a" stroke="#d9c24a" stroke-width="4"/>`
  };
  const teilchen = (art, n, opt = {}) => Array.from({ length: n }, (_, i) => {
    const s = opt.s || 14 + zz(i, 2, 10), dur = (opt.dur || 11) + zz(i, 3, 7), cls = opt.cls || "";
    return `<div class="i5t ${cls}" style="--x:${4 + zz(i, 4, 92)}%;--y:${6 + zz(i, 5, 80)}%;--s:${s}px;--dur:${dur}s;--delay:${-zz(i, 6, dur * 10) / 10}s;--sw:${zz(i, 7, 60) - 30}px"><svg viewBox="0 0 100 100">${T5[art](i)}</svg></div>`; }).join("");
  const falter = (...c) => c.map((f, i) => butterflyHTML(f, i)).join("");
  const SZENE = {
    "An der Warnow": () => falter("#f7c6d9", "#ffffff"),
    "Weihnachten zu Haus": () => teilchen("schnee", 10, { s: 10, dur: 13 }) + teilchen("glitzer", 6, { cls: "funkel", dur: 3, s: 14 }),
    "Garten mit Rehen": () => falter("#f7c6d9", "#d8c2f2") + teilchen("bluete", 6, { dur: 14 }),
    "Stiftskirche": () => teilchen("blatt", 5, { dur: 15 }), "Rathaus am Markt": () => teilchen("blatt", 5, { dur: 15 }), "Krummes Haus": () => teilchen("blatt", 5, { dur: 15 }),
    "Klassenzimmer": () => teilchen("glitzer", 7, { cls: "funkel", dur: 4, s: 12 }), "Schulhof": () => falter("#f7c6d9", "#ffe066"), "Miniaturstadt": () => falter("#d8c2f2"),
    "Pflanzenfresser": () => falter("#f7c6d9", "#b7d47a") + teilchen("blatt", 5, { dur: 15 }), "Flugsaurier": () => teilchen("blatt", 6, { dur: 13 }), "Fleischfresser": () => teilchen("blatt", 5, { dur: 15 }),
    "Feuerwache": () => teilchen("blase", 7, { cls: "steig", dur: 10 }), "Polizeiwache": () => teilchen("glitzer", 6, { cls: "funkel", dur: 3.4, s: 12 }), "Rettungsteam": () => teilchen("blase", 7, { cls: "steig", dur: 10 }),
    "Blaue Hunde": () => teilchen("blase", 6, { cls: "steig", dur: 11 }) + falter("#cfe0f4"), "Pinker Hubschrauber": () => teilchen("herz", 6, { cls: "steig", dur: 12 }),
    "Klassiker": () => teilchen("konfetti", 9, { dur: 12, s: 12 }), "Tempo, kleine Schnecke": () => falter("#f7c6d9", "#ffe066"), "Maskenball der Käfer": () => teilchen("konfetti", 9, { dur: 12, s: 12 }),
    "Schnappt den Geist": () => teilchen("gluehw", 7, { cls: "gluehw", dur: 4 }), "Wer war es?": () => teilchen("glitzer", 6, { cls: "funkel", dur: 3.6, s: 12 }), "Meeple-Zirkus": () => teilchen("konfetti", 10, { dur: 11, s: 12 }),
    "Schlossgarten": () => teilchen("herz", 5, { cls: "steig", dur: 13 }) + teilchen("glitzer", 6, { cls: "funkel", dur: 3, s: 14 }),
    "Thronsaal": () => teilchen("glitzer", 9, { cls: "funkel", dur: 3, s: 14 }), "Wolkenreich": () => teilchen("glitzer", 8, { cls: "funkel", dur: 3, s: 16 }) + teilchen("herz", 4, { cls: "steig", dur: 14 }),
    "Duplo-Zoo": () => falter("#f7c6d9"), "Duplo-Bauernhof": () => falter("#ffe066"), "Duplo-Traumhaus": () => teilchen("herz", 6, { cls: "steig", dur: 12 }),
    "Idas Kinderzimmer": () => teilchen("blase", 8, { cls: "steig", dur: 11 }), "Hamsterparadies": () => teilchen("herz", 7, { cls: "steig", dur: 11 }),
    "Strand von Hawaii": () => falter("#f7c6d9", "#ffe066") + teilchen("bluete", 5, { dur: 14 }), "Ohana-Haus": () => teilchen("bluete", 8, { dur: 13 }),
    "Alien-Nacht": () => teilchen("gluehw", 9, { cls: "gluehw", dur: 4 }) + teilchen("glitzer", 6, { cls: "funkel", dur: 3.4, s: 10 }),
    "Idas Garten": () => teilchen("bluete", 7, { dur: 14 })
  };
  { const done = new Set();
    WORLDS.forEach(w => { if (w.custom || w.theme === "pokemon") return; const T = THEMES[w.theme]; if (!T) return;
      (T.levelScenes || []).forEach(s => { if (!s || done.has(s) || !SZENE[s.name]) return; done.add(s);
        const base = s.extras; s.extras = () => (base ? base() : "") + SZENE[s.name](); }); }); }

  // ---------- 3. Weltkarte: kleine Szenen an den Inseln ----------
  const R = "#b86b7e", R2 = "#8e4a5a", P1 = "#f2c4d0", P2 = "#e0569a", G1 = "#cfc6cc", W5 = "#ffffff";
  const k = `stroke="${INK5}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
  const MAPANI = [
    // Warnowblick: Segelboot schaukelt auf dem Wasser
    `<g class="schwimm"><g class="wipp"><path d="M18 66h64l-10 14H28z" fill="${R}" ${k}/><path d="M50 14v52" ${k}/><path d="M52 18l26 42H52z" fill="${W5}" ${k}/><path d="M48 26L28 60h20z" fill="${P1}" ${k}/><path d="M50 14l12 4-12 4" fill="${P2}" ${k}/></g><path d="M8 86q10-6 20 0t20 0 20 0 20 0" stroke="#cac0c7" stroke-width="3" fill="none"/></g>`,
    // Bützow: Schwan gleitet über den See
    `<g class="schwimm"><g class="wipp"><path d="M24 70q-6-22 18-20 14 2 26 0 14-2 14 12-2 16-24 16H34q-8 0-10-8z" fill="${W5}" ${k}/><path d="M66 56q-2-20 4-30 6-8 12-2 3 4-2 8-6 4-6 24" fill="${W5}" ${k}/><path d="M80 28l10 3-9 4z" fill="#e8a23a" ${k}/><circle cx="76" cy="28" r="1.8" fill="${INK5}"/><path d="M36 62q10 6 22 0" fill="none" stroke="${G1}" stroke-width="3"/></g></g>`,
    // Dinosaurier: Ei wackelt, ein kleiner Triceratops guckt heraus
    `<g class="guck"><path d="M36 42q-2-14 14-14t14 14z" fill="#8fc46a" ${k}/><path d="M40 30l-6-10 10 6M60 30l6-10-10 6" fill="#f2e6d2" ${k}/><circle cx="45" cy="36" r="2" fill="${INK5}"/><circle cx="55" cy="36" r="2" fill="${INK5}"/></g><g class="ei"><path d="M50 30c18 0 26 22 26 36 0 14-12 22-26 22S24 80 24 66c0-14 8-36 26-36z" fill="${P1}" ${k}/><path d="M26 58l8-6 6 6 8-6 6 6 8-6 6 6 8-6" fill="none" ${k}/><circle cx="40" cy="72" r="4" fill="${W5}"/><circle cx="60" cy="66" r="3" fill="${W5}"/></g>`,
    // Helden: pinker Hubschrauber fliegt hin und her
    `<g class="flieg"><path d="M50 22v8" ${k}/><rect class="rotor" x="16" y="16" width="68" height="6" rx="3" fill="${G1}" ${k}/><path d="M22 54q0-22 26-22h8q18 0 18 18v8q0 10-12 10H34q-12 0-12-14z" fill="${P2}" ${k}/><path d="M56 38h8q8 0 8 10h-16z" fill="#dff0fa" ${k}/><path d="M22 50H6l-2-8 6 2" fill="${P2}" ${k}/><path d="M30 76h40M38 68v8M62 68v8" ${k}/></g>`,
    // Brettspiele: Würfel hüpft und rollt
    `<g class="wuerfel"><rect x="22" y="22" width="56" height="56" rx="12" fill="${W5}" ${k}/><circle cx="36" cy="36" r="5" fill="${P2}"/><circle cx="64" cy="64" r="5" fill="${P2}"/><circle cx="50" cy="50" r="5" fill="${P2}"/><circle cx="64" cy="36" r="5" fill="${P2}"/><circle cx="36" cy="64" r="5" fill="${P2}"/></g>`,
    // Prinzessin: Glitzersterne funkeln
    [[30, 30, 1], [70, 24, .7], [56, 64, .9], [22, 70, .6]].map(([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="stern" style="animation-delay:${-i * .55}s" d="M0-18l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="${i % 2 ? P1 : W5}" stroke="${R}" stroke-width="2.4" stroke-linejoin="round"/></g>`).join(""),
    // Duplo: Turm aus Steinen, der oberste hüpft
    `<rect x="24" y="66" width="52" height="20" rx="5" fill="${R}" ${k}/><rect x="28" y="46" width="44" height="20" rx="5" fill="${P1}" ${k}/><g class="oben"><rect x="32" y="26" width="36" height="20" rx="5" fill="${P2}" ${k}/><circle cx="42" cy="24" r="5" fill="${P2}" ${k}/><circle cx="58" cy="24" r="5" fill="${P2}" ${k}/></g>`,
    // Taschenmonster: Fangball wackelt
    `<g class="wackel"><circle cx="50" cy="56" r="30" fill="${W5}" ${k}/><path d="M20 56a30 30 0 0 1 60 0z" fill="${R}" ${k}/><path d="M20 56h60" ${k}/><circle cx="50" cy="56" r="9" fill="${W5}" ${k}/><circle cx="50" cy="56" r="4" fill="${G1}" ${k}/></g>`,
    // Idas Kinderzimmer: Wimpelkette weht
    `<path d="M6 24q44 22 88 0" fill="none" stroke="${INK5}" stroke-width="2.4"/>${[[16, 29, P2], [33, 36, P1], [50, 38, R], [67, 36, W5], [84, 29, P2]].map(([x, y, c], i) => `<path class="wimpel" style="animation-delay:${-i * .3}s" d="M${x - 8} ${y - 2}h16l-8 18z" fill="${c}" ${k}/>`).join("")}`,
    // Ohana: Ufo schwebt mit Lichtstrahl
    `<g class="schweb"><path class="strahl" d="M40 54L26 92h48L60 54z" fill="#fff3b0"/><ellipse cx="50" cy="48" rx="34" ry="12" fill="${G1}" ${k}/><path d="M32 44q0-22 18-22t18 22z" fill="#cfe0f4" ${k}/><circle cx="50" cy="34" r="6" fill="#8cc4f0" ${k}/><circle cx="34" cy="50" r="3" fill="${P2}"/><circle cx="50" cy="53" r="3" fill="${P2}"/><circle cx="66" cy="50" r="3" fill="${P2}"/></g>`,
    // Idas Garten: zwei Schmetterlinge
    [[34, 40, P2, 0], [66, 62, P1, 1]].map(([x, y, c, i]) => `<g class="falter" style="animation-delay:${-i * 2}s"><g transform="translate(${x} ${y})"><g class="fluegel"><path d="M0 0q-18-20-22 0 4 14 22 0zM0 0q18-20 22 0-4 14-22 0z" fill="${c}" ${k}/></g><path d="M0-8v16" ${k}/></g></g>`).join("")
  ];
  // Lage neben der Insel: auf der freien Wasserseite (gegenüber der Inselmitte), [Abstand in %, dy in px, Größe];
  // Welt 1 links unten (rechts liegt der Werkzeugkoffer), Welt 2 rechts oben (links stehen Arne und Matze)
  const MAPPOS = [[-1, 20, 70, 54], [1, 28, -50, 50], [1, 38, -14, 56], [-1, 38, -14, 58], [1, 38, -14, 50], [-1, 38, -14, 58], [1, 38, -14, 52], [-1, 38, -14, 50], [1, 38, 34, 62], [-1, 38, -14, 60], [1, 38, -14, 56]];
  { const baseDeco = mapDeco;
    mapDeco = function (shown, open, pts) {
      let html = baseDeco(shown, open, pts);
      shown.forEach((w, i) => { const wi = WORLDS.indexOf(w); if (!pts[i] || !MAPANI[wi] || !MAPPOS[wi]) return;
        const [side, dx, dy, s] = MAPPOS[wi], sgn = wi < 2 ? side : pts[i][0] < 50 ? 1 : -1, x = Math.max(7, Math.min(93, pts[i][0] + sgn * dx));
        html += `<div class="i5m" style="left:${x}%;top:${pts[i][1] + dy}px;width:${s}px;height:${s}px"><svg viewBox="0 0 100 100">${MAPANI[wi]}</svg></div>`; });
      return html;
    }; }
}

// Weltkarte: kein „x von 60 Leveln geschafft“ unter Idas Namen (wie in Lasses Welt)
(() => {
  const base = renderMap;
  renderMap = function (...a) { const r = base.apply(this, a); document.querySelector("#map-title small")?.remove(); return r; };
})();

// Idas Welt: bei rollenden Gegenständen (Dinosaurier, Duplo) bleibt der Schatten unten (nur der Ball dreht sich, nicht sein Schatten) =====
(() => {
  const NS = "http://www.w3.org/2000/svg", fertig = new Map();
  const istSchatten = (e) => /^#0000/i.test(e.getAttribute("fill") || "") && +(e.getAttribute("cy") || 0) >= 80;
  // Aus einem Symbol zwei machen: „…-ohneschatten“ (dreht sich) und „…-schatten“ (bleibt stehen)
  const teile = (id) => { if (fertig.has(id)) return fertig.get(id);
    const sym = document.getElementById(id); let r = null;
    const sh = sym ? [...sym.querySelectorAll("ellipse")].filter(istSchatten) : [];
    if (sh.length) { const ohne = sym.cloneNode(true), nur = document.createElementNS(NS, "symbol");
      ohne.id = id + "-ohneschatten"; [...ohne.querySelectorAll("ellipse")].filter(istSchatten).forEach(e => e.remove());
      nur.id = id + "-schatten"; nur.setAttribute("viewBox", sym.getAttribute("viewBox") || "0 0 100 100"); sh.forEach(e => nur.appendChild(e.cloneNode(true)));
      sym.parentNode.append(ohne, nur); r = { ohne: ohne.id, nur: nur.id }; }
    fertig.set(id, r); return r; };
  const rollt = (b) => T.rollsBox ? T.rollsBox(b) : typeof T.rolls === "function" ? T.rolls(curLevel) : T.rolls;
  const base = loadLevel;
  loadLevel = function (...a) { const r = base.apply(this, a);
    boxes.forEach((b, i) => { const el = boxEls[i], u = el && el.querySelector(".spin use"); if (!u || !rollt(b)) return;
      const t = teile(u.getAttribute("href").slice(1)); if (!t) return;
      u.setAttribute("href", "#" + t.ohne);
      el.querySelector(".squash").insertAdjacentHTML("afterbegin", `<svg class="l1-schatten" viewBox="0 0 100 100"><use href="#${t.nur}"/></svg>`); });
    return r; };
})();

// Idas Welt, Töne: kurzes „Tok“ bei jedem Schritt ohne Schieben, dumpfes „Bonk“ beim Gegenlaufen =====
(() => {
  if (typeof FX === "undefined" || !SND.tok) return;
  const st = FX.step; FX.step = function (from, dx, dy, pushed) { if (!pushed) SND.tok(); return st.apply(this, arguments); };
  if (FX.bump) { const bu = FX.bump; FX.bump = function () { SND.bonk(); return bu.apply(this, arguments); }; }
})();
