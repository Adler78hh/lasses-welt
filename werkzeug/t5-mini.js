// ---------- Idas Welt, Bützow Level 6: „Miniaturstadt“ ----------
// Kleine Modellhäuser auf Rasenplatten (Fachwerk, Backstein, Kirche, Rathaus, Mühle, Leuchtturm), Zypressen-Labyrinth,
// Spielplatz, Besucher-Wegweiser ohne Schrift. Geschoben werden Modellhäuschen mit verschiedenfarbigen Dächern auf leere Bauplätze.
const MINISTADT = (() => {
  const K = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const platte = (inner) => `<path d="M8 74l42-16 42 16-42 16z" fill="#7cc84a" ${K}/><path d="M8 74v6l42 16 42-16v-6" fill="#5aa83a" ${K1}/>${inner}`;
  const ziegel = (x, y, w, h, c = "#b5533c") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${K1}/>${Array.from({ length: Math.floor(h / 4) }, (_, i) => `<path d="M${x} ${y + 4 + i * 4}h${w}" stroke="#00000020" stroke-width=".8"/>`).join("")}`;
  // Modellhaus (für die Schiebe-Steine und die Wände)
  const haus = (dach, wand = "#f4ead2", fach = true) => `<ellipse cx="50" cy="86" rx="30" ry="5" fill="#00000024"/><rect x="24" y="44" width="52" height="40" fill="${wand}" ${K}/>
    ${fach ? `<path d="M24 58h52M24 70h52M38 44v40M62 44v40M24 44l14 14M62 58l14-14" stroke="#6b4a3a" stroke-width="2.4"/>` : ""}
    <path d="M18 46L50 18l32 28z" fill="${dach}" ${K}/><path d="M28 40l22-18 22 18" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".4"/>
    <rect x="44" y="66" width="12" height="18" fill="#8a5a2b" ${K1}/>${[[29, 49], [65, 49]].map(([x, y]) => `<rect x="${x}" y="${y}" width="6" height="6" fill="#bfe3f5" ${K1}/>`).join("")}`;
  const fachwerkReihe = () => platte(`<g transform="translate(16 42) scale(.36)">${haus("#c46a4e")}</g><g transform="translate(34 32) scale(.36)">${haus("#5a6aa8")}</g><g transform="translate(56 44) scale(.32)">${haus("#7a8a3a", "#ffffff")}</g>`);
  const kirche = () => platte(`${ziegel(40, 26, 16, 44)}<path d="M38 28l10-22 10 22z" fill="#5fae8f" ${K1}/>${ziegel(22, 46, 22, 24)}<path d="M20 48l13-10 13 10z" fill="#6b4a3a" ${K1}/><path d="M46 40q2-4 4 0v8h-4z" fill="#bfe3f5"/>`);
  const rathaus = () => platte(`${ziegel(26, 36, 48, 32, "#d9a066")}${[26, 68].map(x => `${ziegel(x - 2, 28, 8, 40, "#c98a4a")}<path d="M${x - 2} 28v-4h2v2h4v-2h2v4" fill="#c98a4a" ${K1}/>`).join("")}${[34, 46, 58].map(x => `<rect x="${x}" y="44" width="6" height="9" rx="3" fill="#ffe9a8" ${K1}/>`).join("")}`);
  const muehle = () => platte(`<path d="M40 70l4-34h12l4 34z" fill="#f4ead2" ${K}/><path d="M38 38l12-10 12 10z" fill="#6b4a3a" ${K1}/><g class="kf-dreh" style="transform-origin:50px 34px">${[0, 90, 180, 270].map(a => `<rect x="48" y="8" width="4" height="26" fill="#8a5a2b" ${K1} transform="rotate(${a} 50 34)"/><rect x="52" y="10" width="7" height="16" fill="#ffffff" ${K1} transform="rotate(${a} 50 34)"/>`).join("")}</g><circle cx="50" cy="34" r="2.4" fill="#2a2a32"/>`);
  const leuchtturm = () => platte(`<path d="M42 72l3-44h10l3 44z" fill="#ffffff" ${K}/><path d="M43.4 48h13.2M44.6 36h10.8M42.6 60h14.8" stroke="#e2402f" stroke-width="5"/><rect x="43" y="20" width="14" height="9" rx="2" fill="#ffe9a8" ${K1}/><path d="M42 20l8-8 8 8z" fill="#e2402f" ${K1}/>`);
  // Zypressen-Labyrinth (von oben, auf einer Platte)
  const labyrinth = () => `<rect x="10" y="12" width="80" height="76" rx="6" fill="#cfe8b8" ${K}/>${["M16 18h68v64H16zM16 50h20M30 30h40v40H30M44 30v24M56 46v24M70 50h14"].map(d => `<path d="${d}" fill="none" stroke="#2f6a3a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}${[[24, 26], [76, 26], [24, 74], [76, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#3f7a45" ${K1}/>`).join("")}`;
  const zypresse = () => `${[30, 50, 70].map((x, i) => `<path d="M${x} 86q-10-30 0-${58 - (i % 2) * 8}q10 ${28 - (i % 2) * 8} 0 ${58 - (i % 2) * 8}z" fill="${i % 2 ? "#3f7a45" : "#2f6a3a"}" ${K1}/><path d="M${x} 84v-${46 - (i % 2) * 8}" stroke="#5a9a5a" stroke-width="1.2"/>`).join("")}`;
  // Spielplatz der Miniaturstadt
  const spielplatz = () => `<path d="M12 86L24 30h20l12 56" fill="none" stroke="#e2402f" stroke-width="4"/><path d="M24 30h20" stroke="#e2402f" stroke-width="5"/><path d="M50 44Q76 50 86 86" stroke="#ffd23a" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="42" y="40" width="12" height="6" fill="#2b5fd9" ${K1}/><path d="M28 30v-10l6-6 6 6v10" fill="#3fae4a" ${K1}/>`;
  // Besucher-Wegweiser (ohne Schrift, mit Pfeilen in Farben)
  const wegweiser = () => `<path d="M50 88V24" stroke="#8a5a2b" stroke-width="5"/><path d="M50 30h30l6 6-6 6H50z" fill="#e2402f" ${K1}/><path d="M50 46H20l-6 6 6 6h30z" fill="#2b5fd9" ${K1}/><path d="M50 62h30l6 6-6 6H50z" fill="#3fae4a" ${K1}/><circle cx="50" cy="20" r="4" fill="#8a5a2b" ${K1}/>`;
  // Besucher (kleine Familie) und Modelleisenbahn
  const bahn = () => platte(`<path d="M18 78l64-10" stroke="#8a8f99" stroke-width="3"/><path d="M18 74l64-10" stroke="#8a8f99" stroke-width="3"/><g transform="translate(30 58) rotate(-9)"><rect x="0" y="0" width="22" height="12" rx="2" fill="#e2402f" ${K1}/><rect x="24" y="2" width="16" height="10" rx="2" fill="#2b5fd9" ${K1}/><circle cx="6" cy="14" r="2.4" fill="#2a2a32"/><circle cx="16" cy="14" r="2.4" fill="#2a2a32"/><circle cx="30" cy="14" r="2.4" fill="#2a2a32"/><rect x="2" y="-6" width="5" height="6" fill="#2a2a32"/></g>`);
  return { platte, haus, fachwerkReihe, kirche, rathaus, muehle, leuchtturm, labyrinth, zypresse, spielplatz, wegweiser, bahn };
})();
