// ===================== Idas Welt: Überraschung am Ende – Idas Garten =====================
// Wie Lasses Garten: ein großes Level nach allen zehn Welten. Am Rand stehen Wandbilder aus allen Welten
// von Idas Welt, innen blüht ein rosa Garten (Rosenhecke, Hortensien, Kirschblütenbaum).
// Ida ist Gärtnerin, geschoben werden Blumentöpfe in Pink, Altrosa, Flieder und Weiß.
{
  // Wandbilder aller Ida-Welten: jede Liste, die eine Ida-Welt an feierWalls gegeben hat, ist eine Gruppe
  const GRUPPEN = FEIER_DECOR.slice(I5_FEIER_START).filter(g => g && g.length);
  // Taschenmonster und Kinderzimmer kommen aus Lasses Welt
  GRUPPEN.push([() => pokeTile(voltPad, BLITZI), () => pokeTile(waterPad, PANZERLI), () => pokeTile(bushPad, KNOLLO), () => pokeTile(lavaPad, FLAMMI), () => pokeTile(psyPad, ROSALI)]);
  GRUPPEN.push([() => teddy, doll]);

  // Innen: Grünes in Idas Farben
  const ROSA = ["#ff8fb1", "#e0569a", "#f7c6d9", "#ffffff", "#c86b9a"];
  const rosen = (x, y) => [[24, 30], [56, 22], [76, 46], [36, 58], [64, 72], [22, 76]].map(([cx, cy], k) => {
    const c = ROSA[(pick(x, y, 20 + k, ROSA.length))];
    return `<circle cx="${cx}" cy="${cy}" r="6" fill="${c}" stroke="#4a3728" stroke-width="1.4"/><path d="M${cx - 3} ${cy}q3-4 6 0q-3 3-6 0" fill="none" stroke="#4a3728" stroke-width="1" opacity=".55"/>`; }).join("");
  const rosenhecke = (x, y) => hedge.replace("</svg>", `${rosen(x, y)}</svg>`);
  const hortensie = (x, y) => { const c = [["#f7b6d2", "#e58fb8"], ["#d8c2f2", "#b99ae0"], ["#ffd0e2", "#f2a6c6"]][pick(x, y, 30, 3)];
    const dolde = (cx, cy) => `<g>${[[-7, -4], [0, -8], [7, -4], [-5, 4], [5, 4], [0, 0]].map(([dx, dy], k) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="5.4" fill="${k % 2 ? c[0] : c[1]}" stroke="#4a3728" stroke-width="1.1"/>`).join("")}</g>`;
    return svgT(`${bushPad}${dolde(30, 36)}${dolde(68, 30)}${dolde(50, 66)}`); };
  const kirschbaum = (x, y) => yardPad(`<rect x="44" y="56" width="12" height="34" rx="4" fill="#8a5a2b" ${SC_OL}/><circle cx="50" cy="38" r="28" fill="#f7c6d9" ${SC_OL}/>
    ${[[34, 30], [52, 20], [66, 36], [44, 46], [60, 52], [30, 46]].map(([cx, cy]) => flower(cx, cy, pick(x, y, cx, 2) ? "#ffffff" : "#ff8fb1", 3.4)).join("")}<circle cx="40" cy="26" r="8" fill="#ffffff" opacity=".3"/>`);
  const beet = () => svgT(`${bushPad}${flower(30, 34, "#ff8fb1", 6)}${flower(68, 30, "#ffffff", 6)}${flower(50, 66, "#e0569a", 6)}${flower(24, 70, "#d8c2f2", 4)}${flower(78, 70, "#ffd0e2", 4)}`);
  const GRUEN = [rosenhecke, hortensie, kirschbaum, rosenhecke, beet, () => meadowBush];
  const innen = (x, y) => GRUEN[pick(x, y, 12, GRUEN.length)](x, y);

  // Rand und Innen. Jede Figur (Hund, Alien, Dino …) höchstens einmal, keine Schrift,
  // Arne und Matze genau einmal am Rand
  const tafel = IDA5.padTile("#ffe3f1", "#f2b6d3");
  let ref = null, plan = null;
  const planen = () => {
    plan = new Map(); const used = new Set(), gesehen = new Set();
    const rand = [...walls].map(k => k.split(",").map(Number)).filter(([x, y]) => isBorderWall(x, y)).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const onkel = IDA5.onkel(tafel), n = rand.length;
    [Math.floor(n * .2), Math.floor(n * .65)].forEach((i, k) => plan.set(key(...rand[i]), onkel[k]));
    rand.forEach(([x, y]) => { const k = key(x, y); if (plan.has(k)) return;
      for (let s = 0; s < 40; s++) {
        const g = GRUPPEN[pick(x, y, 11 + s * 7, GRUPPEN.length)], h = g[pick(x, y, 13 + s * 7, g.length)](x, y);
        if (/data-onkel|<text\b/.test(h)) continue;
        const ids = [...h.matchAll(/data-person="([^"]+)"/g)].map(m => m[1]);
        if (ids.some(i => used.has(i)) || (s < 36 && gesehen.has(h))) continue;
        ids.forEach(i => used.add(i)); gesehen.add(h); plan.set(k, h); return; }
      plan.set(k, innen(x, y)); });
  };
  const wand = (x, y) => { if (ref !== walls) { ref = walls; planen(); } return plan.get(key(x, y)) || innen(x, y); };

  // Ida als Gärtnerin: weißes Shirt, rosa Latzhose, pinke Gummistiefel, Strohhut mit pinkem Band, pinke Gießkanne
  LASSE.i5_gaertnerin = IDA5.ida("#ffffff", "#f28dbb", "#e0569a",
    `<path d="M36 60h28v16H36z" fill="#f28dbb" stroke="${INK}" stroke-width="2"/><path d="M38 50v10M62 50v10" stroke="#f28dbb" stroke-width="4"/><path d="M50 70c-5-4-5-8-2-8 1 0 2 1 2 1s1-1 2-1c3 0 3 4-2 8z" fill="#ffffff" stroke="${INK}" stroke-width="1"/>
     <g class="pick"><path d="M70 70h16l-2 16H72z" fill="#e0569a" stroke="${INK}" stroke-width="2"/><path d="M86 72l10-10" stroke="#e0569a" stroke-width="4" stroke-linecap="round"/><path d="M72 70q6-10 12 0" fill="none" stroke="${INK}" stroke-width="2"/></g>`,
    `<ellipse cx="50" cy="14" rx="30" ry="7" fill="#f2d27a" stroke="${INK}" stroke-width="2.2"/><path d="M34 14q0-14 16-14t16 14z" fill="#f2d27a" stroke="${INK}" stroke-width="2.2"/><path d="M34 11q16 5 32 0" stroke="#e0569a" stroke-width="4" fill="none"/>${flower(64, 9, "#ff8fb1", 3)}`);

  // Pinke Gießkanne als Zeichen oben im Spiel
  { const g = document.getElementById("giesskanne");
    if (g) document.querySelector("svg defs").insertAdjacentHTML("beforeend", g.outerHTML.replace('id="giesskanne"', 'id="i5giesskanne"').replace(/#5fbf4a/g, "#e0569a")); }
  // Pinke Blumentöpfe mit weißem Herz statt Terrakotta
  { const t = document.getElementById("setzling");
    if (t) document.querySelector("svg defs").insertAdjacentHTML("beforeend", t.outerHTML.replace('id="setzling"', 'id="i5setzling"')
      .replace("#d9773f", "#e0569a").replace("#e88a52", "#f28dbb")
      .replace("</symbol>", '<path d="M50 80c-6-4.6-6-9.4-2.4-9.4 1.2 0 2.4 1.2 2.4 1.2s1.2-1.2 2.4-1.2c3.6 0 3.6 4.8-2.4 9.4z" fill="#ffffff" stroke="#4a3728" stroke-width="1.2"/></symbol>')); }
  const G = THEMES.garten;
  Object.assign(G, {
    worldName: "Idas Garten", emblem: "i5giesskanne", box: "i5setzling",
    boxColors: [["#ff8fb1", "#ffffff"], ["#e0569a", "#ffe3f1"], ["#d8c2f2", "#ffffff"], ["#ffffff", "#ff8fb1"], ["#f7c6d9", "#e0569a"], ["#c86b9a", "#ffe3f1"]],
    levelName: () => "Idas Garten",
    levelVars: () => ({ "--g1": "#e0569a", "--g2": "#8e2a5f", "--g3": "#f7c6d9" }),
    hint: "Überraschung! Schieb den Blumentopf in das freie Pflanzloch. Blumentöpfe lassen sich nur schieben, nicht ziehen.",
    winTitle: "Alles blüht!", winText: (m, p) => `Idas Garten blüht! ${m} Schritte, ${p} Schübe.`,
    confetti: ["#ff8fb1", "#e0569a", "#f7c6d9", "#d8c2f2", "#ffffff"],
    prize: { symbol: "goldgiesskanne", title: "Goldene Gießkanne!", text: (m) => `Du hast alle Welten und die Überraschung geschafft! Garten in ${m} Schritten.` },
    pal: { ...G.pal, "--accent": "#d6458c", "--accent-dark": "#a8306c", "--soft": "#fdeef5", "--edge": "#f2cfe0", "--on-bg": "#8a5a72", "--bg": "#fbeef4", "--bg-2": "#fff9fc" },
    scenes: [{ name: "Idas Garten" }]
  });
  const S = G.levelScenes[0];
  Object.assign(S, {
    name: "Idas Garten", lasse: "i5_gaertnerin", i5own: true, pal: { "--bg": "#fbeef4", "--bg-2": "#fff9fc" },
    floor: (x, y) => svgT(`<rect width="100" height="100" fill="${(x + y) % 2 ? "#9ed680" : "#a8e08a"}"/>
      ${pick(x, y, 1, 4) === 0 ? flower(30 + pick(x, y, 2, 40), 30 + pick(x, y, 3, 40), ["#ffffff", "#ff8fb1", "#f7c6d9", "#d8c2f2"][pick(x, y, 4, 4)], 4) : ""}
      ${pick(x, y, 5, 4) === 0 ? tufts("#7cc46a") : ""}
      ${pick(x, y, 6, 9) === 0 ? `<ellipse cx="50" cy="52" rx="20" ry="13" fill="#e8dfe3" stroke="#c9b8c0" stroke-width="2"/>` : ""}`),
    wall: wand,
    extras: () => butterflyHTML("#ff8fb1", 0) + butterflyHTML("#ffffff", 1) + butterflyHTML("#d8c2f2", 2) + birdHTML()
  });
}
