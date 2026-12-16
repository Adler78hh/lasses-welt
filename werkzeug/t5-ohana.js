// ---------- Idas Welt, Welt 10 „Ohana“: Hawaii, Aliens und Freundschaft ----------
// Eigene, freundliche Aliens (angelehnt, keine Filmfigur): blau mit großen Ohren und Fühlern, dazu ein rosa Alien-Freund.
// Schauplätze: Strand von Hawaii · Ohana-Haus · Alien-Nacht (je zwei Level). Geschoben werden Hibiskusblüten auf Blumenkränze.
const OHANA = (() => {
  const K = `stroke="#2a2a3a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#2a2a3a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const dunkel = (c, k = 25) => `color-mix(in srgb, ${c} ${100 - k}%, #000)`, hell = (c, k = 35) => `color-mix(in srgb, ${c} ${100 - k}%, #fff)`;
  // Alien: runder Kopf, große Ohren, zwei Fühler mit leuchtenden Spitzen, große dunkle Augen, kleiner Körper
  const alien = (c = "#4f8fe0", o = {}) => { const ohr = (sd) => `<path d="M${50 + sd * 18} 40q${sd * 26} -14 ${sd * 30} -2 ${sd * -4} 14 ${sd * -26} 16z" fill="${c}" ${K}/><path d="M${50 + sd * 22} 40q${sd * 18} -8 ${sd * 22} -1 ${sd * -4} 8 ${sd * -20} 10z" fill="${hell(c, 45)}" opacity=".9"/>`;
    return `<ellipse cx="50" cy="92" rx="22" ry="4" fill="#00000024"/>
    <path d="M38 88v-8M62 88v-8" stroke="${dunkel(c)}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="50" cy="74" rx="16" ry="13" fill="${c}" ${K}/><ellipse cx="50" cy="77" rx="9" ry="8" fill="${hell(c, 50)}"/>
    ${o.winken ? `<path d="M64 70q12-6 14-18" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="78" cy="50" r="4.4" fill="${c}" ${K1}/>` : `<path d="M64 72q8 4 10 10" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>`}
    <path d="M36 72q-8 4-10 10" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"/>
    ${ohr(-1)}${ohr(1)}
    <path d="M44 22q-4-12-10-14M56 22q4-12 10-14" stroke="${dunkel(c)}" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="34" cy="8" r="4" fill="#9cff6a" ${K1}/><circle cx="66" cy="8" r="4" fill="#9cff6a" ${K1}/>
    <ellipse cx="50" cy="42" rx="22" ry="20" fill="${c}" ${K}/>
    ${o.zu ? `<path d="M38 42q5 4 10 0M52 42q5 4 10 0" stroke="#1d1d2e" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : `<ellipse cx="41" cy="40" rx="6" ry="7.4" fill="#1d1d2e"/><ellipse cx="59" cy="40" rx="6" ry="7.4" fill="#1d1d2e"/><circle cx="39" cy="37" r="2.4" fill="#ffffff"/><circle cx="57" cy="37" r="2.4" fill="#ffffff"/><circle cx="43" cy="43" r="1" fill="#ffffff"/><circle cx="61" cy="43" r="1" fill="#ffffff"/>`}
    <ellipse cx="50" cy="50" rx="5" ry="3.4" fill="${dunkel(c, 40)}"/><path d="M42 56q8 6 16 0" stroke="#1d1d2e" stroke-width="2" fill="${o.lachen ? "#e86a8a" : "none"}" stroke-linecap="round"/>
    <ellipse cx="32" cy="50" rx="3.4" ry="2" fill="#ff9fb8" opacity=".6"/><ellipse cx="68" cy="50" rx="3.4" ry="2" fill="#ff9fb8" opacity=".6"/>${o.extra || ""}`; };
  // Hibiskusblüte
  const hibiskus = (c = "#ff5f8f", x = 50, y = 50, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0 0q-12-10-6-24 8-4 14 4 4 12-8 20z" fill="${c}" stroke="${dunkel(c, 30)}" stroke-width="1.2" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="${dunkel(c, 35)}"/><path d="M0 0l8-14" stroke="#ffd23a" stroke-width="2"/><circle cx="8" cy="-14" r="2" fill="#ffd23a"/></g>`;
  const lei = (x = 50, y = 50, r = 26) => Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return hibiskus(["#ff5f8f", "#ffd23a", "#ff8a1a", "#ffffff"][i % 4], x + Math.cos(a) * r, y + Math.sin(a) * r * .8, .34); }).join("");
  // Strand
  const palme = () => `<path d="M48 90q-4-34 6-62" stroke="#8a5a2b" stroke-width="7" fill="none" stroke-linecap="round"/>${[-160, -120, -60, -20, 20].map(a => `<path d="M54 28q${Math.cos(a * Math.PI / 180) * 20} ${Math.sin(a * Math.PI / 180) * 12 - 6} ${Math.cos(a * Math.PI / 180) * 36} ${Math.sin(a * Math.PI / 180) * 14 + 10}" stroke="#3aa84a" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")}${[[50, 32], [58, 34], [54, 38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#8a5a2b" ${K1}/>`).join("")}`;
  const surfbrett = (c = "#ff5f8f", c2 = "#4fd1c5") => `<g transform="rotate(-18 50 50)"><path d="M50 8q14 20 12 50-2 26-12 34-10-8-12-34-2-30 12-50z" fill="${c}" ${K}/><path d="M50 12v76" stroke="${c2}" stroke-width="4"/>${hibiskus("#ffffff", 50, 52, .3)}</g>`;
  const wellen = () => `<rect x="6" y="40" width="88" height="48" rx="6" fill="#3ac0d8" ${K1}/>${[52, 66, 80].map(y => `<path d="M8 ${y}q7-6 14 0t14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#ffffff" stroke-width="3"/>`).join("")}<circle cx="74" cy="22" r="12" fill="#ffd23a" ${K1}/>`;
  const honu = () => `<ellipse cx="50" cy="56" rx="24" ry="18" fill="#5aa86a" ${K}/>${[[42, 50], [58, 50], [50, 62], [40, 62], [60, 62]].map(([x, y]) => `<path d="M${x - 6} ${y}l6-6 6 6-6 6z" fill="#7cc88a"/>`).join("")}<ellipse cx="80" cy="50" rx="9" ry="7" fill="#8ad49a" ${K1}/><circle cx="83" cy="48" r="1.6" fill="#1d1d2e"/>${[[30, 40], [30, 72], [66, 38], [66, 74]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#8ad49a" ${K1}/>`).join("")}`;
  const ananas = () => `${[-30, -12, 0, 12, 30].map(a => `<path d="M50 34q${a / 2} -16 ${a / 1.2} -26" stroke="#3aa84a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cx="50" cy="62" rx="18" ry="24" fill="#ffc83a" ${K}/>${[0, 1, 2, 3, 4].map(i => `<path d="M34 ${46 + i * 8}l32 ${-10}M34 ${36 + i * 8}l32 10" stroke="#d99a1a" stroke-width="1.4"/>`).join("")}`;
  const kokos = () => `<path d="M26 50q24 40 48 0z" fill="#8a5a2b" ${K}/><path d="M28 52q22 8 44 0" stroke="#fff4dc" stroke-width="4"/><path d="M58 50l14-34" stroke="#ff5f8f" stroke-width="3"/>${hibiskus("#ffd23a", 34, 44, .35)}<path d="M66 24l-6 18" stroke="#4fd1c5" stroke-width="2"/>`;
  // Ohana-Haus
  const tiki = () => `<rect x="34" y="16" width="32" height="72" rx="6" fill="#a8743f" ${K}/><path d="M38 34h10M52 34h10" stroke="#2a2a3a" stroke-width="4"/><rect x="40" y="44" width="20" height="12" rx="3" fill="#ffffff" ${K1}/><path d="M42 50h16" stroke="#2a2a3a" stroke-width="1.6"/><path d="M34 66h32M34 76h32" stroke="#8a5a2b" stroke-width="2"/><path d="M30 16l20-10 20 10z" fill="#3aa84a" ${K1}/>`;
  const ukulele = () => `<g transform="rotate(-30 50 50)"><rect x="46" y="6" width="8" height="42" fill="#8a5a2b" ${K1}/><path d="M50 44q-16 0-16 14 0 8 6 10-6 4-6 10 0 12 16 12t16-12q0-6-6-10 6-2 6-10 0-14-16-14z" fill="#e8a858" ${K}/><circle cx="50" cy="64" r="5" fill="#5a3a1a"/>${[47, 49, 51, 53].map(x => `<path d="M${x} 8v74" stroke="#f4ead2" stroke-width=".7"/>`).join("")}</g>`;
  const luau = () => `<rect x="10" y="56" width="80" height="8" rx="3" fill="#a8743f" ${K}/><path d="M18 64v22M82 64v22" stroke="#8a5a2b" stroke-width="4"/>${ananas().replace('<ellipse cx="50" cy="62"', '<ellipse cx="30" cy="44"').replace(/M50 34/g, "M30 24").slice(0, 0)}<ellipse cx="30" cy="48" rx="8" ry="10" fill="#ffc83a" ${K1}/><path d="M30 38q-4-8 0-12 4 4 0 12" fill="#3aa84a"/><path d="M44 54q8-14 18 0z" fill="#ff8a6a" ${K1}/><circle cx="74" cy="48" r="8" fill="#8a5a2b" ${K1}/><path d="M68 46h12" stroke="#fff4dc" stroke-width="2"/>`;
  const ohanaHerz = () => `<path d="M50 84C14 60 12 30 32 24c10-3 15 4 18 10 3-6 8-13 18-10 20 6 18 36-18 60z" fill="#ff8fb1" ${K}/>${lei(50, 50, 30)}`;
  const freunde = (ida = "") => `<g transform="translate(2 18) scale(.6)">${alien("#4f8fe0", { lachen: true })}</g><g transform="translate(40 18) scale(.6)">${alien("#ff8fc8", { winken: true })}</g><path d="M50 30c-5-4-5-9-1.6-9 1 0 1.6 1 1.6 1s.6-1 1.6-1c3.4 0 3.4 5-1.6 9z" fill="#ff5f8f" ${K1}/>`;
  // Alien-Nacht
  const ufo = () => `<g class="float"><ellipse cx="50" cy="52" rx="36" ry="12" fill="#9aa8c4" ${K}/><path d="M28 50q0-24 22-24t22 24" fill="#bfe8ff" fill-opacity=".8" ${K}/>${[24, 38, 50, 62, 76].map(x => `<circle cx="${x}" cy="56" r="2.6" fill="#9cff6a"/>`).join("")}<g transform="translate(36 22) scale(.28)">${alien("#4f8fe0", { winken: true })}</g><path d="M34 64l-8 24h48l-8-24" fill="#fff6a0" opacity=".35"/></g>`;
  const planet = () => `<circle cx="50" cy="50" r="22" fill="#c9a0ff" ${K}/><ellipse cx="50" cy="52" rx="38" ry="8" fill="none" stroke="#ffd23a" stroke-width="4" transform="rotate(-14 50 52)"/><circle cx="42" cy="44" r="4" fill="#b088f0"/><circle cx="58" cy="58" r="3" fill="#b088f0"/>${[[14, 18], [84, 24], [20, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#ffffff"/>`).join("")}`;
  const vulkan = () => `<path d="M10 88l26-50h28l26 50z" fill="#6a5a6a" ${K}/><path d="M36 38q14-8 28 0" fill="#ff7a1a" ${K1}/><path class="lava" d="M44 40l-6 24M56 40l4 20" stroke="#ff7a1a" stroke-width="4" fill="none"/><g class="steam"><circle cx="46" cy="22" r="8" fill="#e6e0ea"/><circle cx="58" cy="16" r="10" fill="#f0ecf4"/></g>`;
  const sternenhimmel = () => `<rect x="6" y="6" width="88" height="84" rx="6" fill="#2a2a5a"/>${[[20, 20, 3], [70, 16, 2.4], [40, 40, 2], [80, 50, 3], [24, 66, 2.4], [60, 74, 2]].map(([x, y, r]) => `<path class="twinkle-d" d="M${x} ${y - r * 2}l${r * .6} ${r * 1.4} ${r * 1.4} ${r * .6}-${r * 1.4} ${r * .6}-${r * .6} ${r * 1.4}-${r * .6}-${r * 1.4}-${r * 1.4}-${r * .6} ${r * 1.4}-${r * .6}z" fill="#ffffff"/>`).join("")}<circle cx="74" cy="72" r="10" fill="#fff6c8"/><circle cx="78" cy="69" r="9" fill="#2a2a5a"/>`;
  return { alien, hibiskus, lei, palme, surfbrett, wellen, honu, ananas, kokos, tiki, ukulele, luau, ohanaHerz, freunde, ufo, planet, vulkan, sternenhimmel };
})();
{
  const O = OHANA, PL = ["#c2387a", "#1f6b78", "#6f7f2e", "#d4711f", "#6e2a5a", "#8e1f30", "#c9a227", "#4f6d8f"]; // Fuchsia, Petrol, Moos, Kürbis, Brombeere, Burgund, Senf, Taubenblau
  const tile = (top, side) => (inner) => svgT(`${pad(top, side)}<g transform="translate(4 4) scale(.92)">${inner}</g>`);
  const tS = tile("#fff4dc", "#e2c48a"), tH = tile("#f6ead8", "#c9a47a"), tN = tile("#3a3a6a", "#22224a");
  const alienTile = (t, c, o, id) => () => asPerson(t(O.alien(c, o)), id);
  const ALIENS = (t) => [alienTile(t, "#4f8fe0", {}, "alien0"), alienTile(t, "#4f8fe0", { winken: true, lachen: true }, "alien1"), alienTile(t, "#ff8fc8", { winken: true }, "alien2"), alienTile(t, "#4f8fe0", { zu: true }, "alien3")];
  const boden = (a, b, extra = () => "") => (x, y) => svgT(`<rect width="100" height="100" fill="${(x + y) % 2 ? a : b}"/>${extra(x, y)}`);
  const szene = (name, pal, floor, list, t, extras = () => "") => ({ name, lasse: "i5_hula", pal, floor, i5own: true, wall: feierWalls(list, () => IDA5.onkel(t)), deco: () => "", extras });
  LASSE.i5_hula = IDA5.ida("#ff8fb1", "#3aa84a", "#f2c4d0", `<path d="M30 66h40l6 14H24z" fill="#3aa84a" stroke="${INK}" stroke-width="1.6"/>${[30, 36, 42, 48, 54, 60, 66].map(x => `<path d="M${x} 68l-2 12" stroke="#2a8a3a" stroke-width="1.6"/>`).join("")}${O.lei(50, 52, 12).replace(/scale\(\.34\)/g, "scale(.2)")}`,
    `${O.hibiskus("#ff5f8f", 72, 18, .36)}`);
  const SZ = [
    szene("Strand von Hawaii", { "--bg": "#dff4fb", "--bg-2": "#f6fcff", "--floor-a": "#f4dca8", "--floor-b": "#eed49c" }, boden("#f4dca8", "#eed49c", (x, y) => pick(x, y, 2, 6) === 0 ? `<path d="M30 60q4-4 8 0" stroke="#d9b878" stroke-width="2" fill="none"/>` : ""),
      [...ALIENS(tS), () => tS(O.palme()), () => tS(O.surfbrett()), () => tS(O.surfbrett("#4fd1c5", "#ffd23a")), () => tile("#c8f0f8", "#7ac8dc")(O.wellen()), () => tS(O.honu()), () => tS(O.ananas()), () => tS(O.kokos()), () => tS(O.hibiskus("#ff5f8f", 50, 50, 1.4))], tS, () => birdHTML()),
    szene("Ohana-Haus", { "--bg": "#fdf0e4", "--bg-2": "#fffaf4", "--floor-a": "#c9935a", "--floor-b": "#c08a52" }, boden("#c9935a", "#c08a52", () => `<path d="M0 33h100M0 66h100" stroke="#a87440" stroke-width="2"/>`),
      [...ALIENS(tH), () => tH(O.tiki()), () => tH(O.ukulele()), () => tH(O.luau()), () => tH(O.ohanaHerz()), () => tH(O.freunde()), () => tH(O.lei()), () => tH(O.ananas())], tH),
    szene("Alien-Nacht", { "--bg": "#2a2a5a", "--bg-2": "#4a3a7a", "--floor-a": "#5a5478", "--floor-b": "#544e72", "--on-bg": "#e6dcff", "--on-bg-strong": "#ffffff" }, boden("#5a5478", "#544e72", (x, y) => pick(x, y, 2, 5) === 0 ? `<circle cx="${20 + pick(x, y, 3, 60)}" cy="${20 + pick(x, y, 4, 60)}" r="1.6" fill="#ffffff" opacity=".6"/>` : ""),
      [...ALIENS(tN), () => tN(O.ufo()), () => tN(O.planet()), () => tN(O.vulkan()), () => tN(O.sternenhimmel()), () => tN(O.freunde()), () => tN(O.palme())], tN)
  ];
  document.querySelector("svg defs").insertAdjacentHTML("beforeend", PL.map((c, i) => `<symbol id="i5hibiskus-${i}" viewBox="0 0 100 100" overflow="visible"><ellipse cx="50" cy="86" rx="26" ry="5" fill="#00000022"/>${O.hibiskus(c, 50, 52, 1.5)}</symbol>`).join(""));
  const ziel = () => `<svg viewBox="0 0 100 100"><ellipse class="glow" cx="50" cy="52" rx="38" ry="34" fill="#fff3b0"/><g opacity=".75">${O.lei(50, 52, 28)}</g><g class="fx" fill="#ffd23a"><path d="M12 8l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/><path d="M86 4l2.5 5.5 6 .8-4.3 4 1 6-5.2-3-5.2 3 1-6-4.3-4 6-.8z"/></g></svg>`;
  const L = [0, 0, 1, 1, 2, 2];
  THEMES.i5w10 = { title: "Ohana", worldName: "Ohana", emblem: "i5hibiskus-0", box: "i5hibiskus-0", rolls: false, squish: true, boxWord: "Blüten", pushWord: "Schübe",
    hint: "Aloha! Bring jede Hibiskusblüte zu einem Blumenkranz. Blüten lassen sich nur schieben, nicht ziehen.",
    winTitle: (l) => ["Aloha!", "Ohana!", "Mahalo!", "Ohana!", "Aloha!", "Ohana heißt Familie!"][l], winText: (m, p) => `Niemand wird zurückgelassen! ${m} Schritte, ${p} Schübe.`,
    confetti: ["#ff5f8f", "#4f8fe0", "#ffd23a", "#3aa84a"],
    prize: { symbol: "i5hibiskus-0", title: "Ohana!", text: (m) => `Welt „Ohana“ geschafft! Finale in ${m} Schritten.` },
    pal: { ...IDA5.PAL5, "--bg": "#dff4fb", "--bg-2": "#f6fcff", "--floor-a": "#f4dca8", "--floor-b": "#eed49c" }, target: ziel,
    scenes: SZ, levelScenes: L.map(i => SZ[i]), levelName: (l) => SZ[L[l]].name, levelNames: ["Strand", "Strand", "Ohana-Haus", "Ohana-Haus", "Alien-Nacht", "Alien-Nacht"],
    levelBox: () => "i5hibiskus-0", boxCycle: () => PL.map((_, i) => `i5hibiskus-${i}`) };
}
