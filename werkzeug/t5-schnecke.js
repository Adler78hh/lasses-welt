// ---------- Idas Welt, Brettspiele Level 2: „Tempo, kleine Schnecke“ ----------
// Holzschnecken (flache, dicke Holzfiguren: langer Fuß, hohes rundes Haus, aufgerichteter Kopf mit zwei Fühlern),
// weiße Farbwürfel mit farbigen Seiten, Wände aus dem Gemüsebeet.
const SCHNECKE = (() => {
  const K = `stroke="#3a2a1e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#3a2a1e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  // kräftig, aber gebrochen: Fuchsia, Moos, Kürbis, Burgund, Petrol, Senf
  const FARBEN = { pink: "#c2387a", gruen: "#6f7f2e", orange: "#d4711f", rot: "#8e1f30", blau: "#1f6b78", gelb: "#c9a227" };
  const hell = (c, k = 28) => `color-mix(in srgb, ${c} ${100 - k}%, #fff)`, dunkel = (c, k = 32) => `color-mix(in srgb, ${c} ${100 - k}%, #000)`;
  // Umriss der Holzschnecke (Seitenansicht, Kopf rechts)
  const FORM = "M12 80Q6 80 6 74Q6 68 14 68L20 68C16 62 16 56 18 48C22 28 34 18 48 18C64 18 74 30 74 46C74 52 73 56 71 60L76 60L76 36C76 28 80 24 85 24C90 24 94 28 94 36L94 70C94 76 90 80 84 80Z";
  const schnecke = (c) => `<ellipse cx="50" cy="88" rx="38" ry="5" fill="#00000026"/>
    <path d="${FORM}" transform="translate(3 4)" fill="${dunkel(c, 38)}" ${K}/>
    <path d="${FORM}" fill="${c}" ${K}/>
    <path d="M26 50q0-22 22-24" stroke="${hell(c, 45)}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
    <path d="M30 62q10-4 22-2M12 74h60" stroke="${dunkel(c, 18)}" stroke-width="1.2" fill="none" opacity=".5"/>
    <path d="M81 26l-3-12M89 26l4-11" stroke="#3a2a1e" stroke-width="2.4" stroke-linecap="round"/><circle cx="78" cy="13" r="3" fill="${c}" ${K1}/><circle cx="93.4" cy="14" r="3" fill="${c}" ${K1}/>
    <circle cx="88" cy="36" r="2" fill="#3a2a1e"/><circle cx="88.6" cy="35.4" r=".7" fill="#ffffff"/><path d="M85 44q3 2 6 0" stroke="#3a2a1e" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  // Farbwürfel (schräg von oben: drei sichtbare Seiten in verschiedenen Farben, weiße Kanten)
  const wuerfel = (a, b, c, s = 1, x = 0, y = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M50 14l32 14-32 14-32-14z" fill="#ffffff" ${K}/><path d="M18 28v36l32 16V42z" fill="#ffffff" ${K}/><path d="M82 28v36L50 80V42z" fill="#ffffff" ${K}/>
    <path d="M50 19l23 9-23 9-23-9z" fill="${a}"/><path d="M23 33v27l23 12V44z" fill="${b}"/><path d="M77 33v27L54 72V44z" fill="${c}"/>
    <path d="M30 26l8-3" stroke="#ffffff" stroke-width="2" opacity=".6" stroke-linecap="round"/></g>`;
  // Gemüsebeet
  const erde = (inner) => `<rect x="6" y="56" width="88" height="30" rx="8" fill="#7a5232" ${K1}/>${[18, 34, 50, 66, 82].map(x => `<circle cx="${x}" cy="72" r="2" fill="#5a3a20"/>`).join("")}${inner}`;
  const salat = (x = 50, y = 54, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${[[-14, 4, 13], [14, 4, 13], [0, -2, 16], [-8, -10, 11], [8, -10, 11]].map(([dx, dy, r], i) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="${["#7cc84a", "#7cc84a", "#9ad860", "#b6e47a", "#b6e47a"][i]}" ${K1}/>`).join("")}<path d="M-8 -2q8 6 16 0M0 -10v12" stroke="#4f9a32" stroke-width="1.4" fill="none"/></g>`;
  const moehren = () => erde([30, 50, 70].map(x => `<path d="M${x} 56q-14-14-4-22M${x} 56q0-18 4-24M${x} 56q12-12 10-20" stroke="#3aa84a" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M${x - 7} 58q7-6 14 0l-4 10h-6z" fill="#f08a1a" ${K1}/><path d="M${x - 4} 62h8" stroke="#c8650a" stroke-width="1.2"/>`).join(""));
  const radieschen = () => erde([28, 50, 72].map(x => `<circle cx="${x}" cy="56" r="8" fill="#e0306a" ${K1}/><path d="M${x} 64v6" stroke="#f0d0d8" stroke-width="2"/><path d="M${x} 48q-8-12-4-18 4 6 4 18zM${x} 48q8-12 4-18-4 6-4 18z" fill="#5aae3a" ${K1}/>`).join(""));
  const kohlrabi = () => erde(`<circle cx="50" cy="56" r="14" fill="#c8b0e8" ${K}/><path d="M42 50q8-4 16 0" stroke="#ffffff" stroke-width="2" fill="none" opacity=".6"/>${[-40, -10, 20].map(a => `<g transform="rotate(${a} 50 44)"><path d="M50 44V22" stroke="#9a80c0" stroke-width="2"/><ellipse cx="50" cy="20" rx="7" ry="5" fill="#7cc84a" ${K1}/></g>`).join("")}`);
  const kohl = () => erde(`<circle cx="50" cy="52" r="20" fill="#a8d890" ${K}/><path d="M36 52q14-12 28 0M40 60q10-8 20 0M50 32v40" stroke="#7ab860" stroke-width="1.6" fill="none"/>`);
  const keimlinge = () => erde([20, 36, 52, 68, 84].map(x => `<path d="M${x} 62v-10" stroke="#4f9a32" stroke-width="2"/><path d="M${x} 54q-6-6-8 0 4 3 8 0zM${x} 54q6-6 8 0-4 3-8 0z" fill="#7cc84a"/>`).join(""));
  const salatbeet = () => erde(`${salat(30, 56, .62)}${salat(68, 54, .7)}`);
  const kanne = `<path d="M26 44h36l-4 38H30z" fill="#3aa84a" ${K}/><path d="M62 52l20-14" stroke="#3aa84a" stroke-width="6" stroke-linecap="round"/><ellipse cx="84" cy="36" rx="6" ry="3.4" fill="#3aa84a" ${K1}/><path d="M26 50q-12 0-12-12 0-8 12-8" fill="none" stroke="#3a2a1e" stroke-width="3"/>${[86, 90, 82].map((x, i) => `<path d="M${x} ${42 + i * 4}l2 7" stroke="#7ab8ff" stroke-width="2"/>`).join("")}`;
  const zaun = `${[16, 34, 52, 70, 88].map(x => `<path d="M${x - 6} 86V36l6-8 6 8v50z" fill="#e8c890" ${K1}/>`).join("")}<rect x="6" y="46" width="88" height="7" rx="2" fill="#d4ac6a" ${K1}/><rect x="6" y="66" width="88" height="7" rx="2" fill="#d4ac6a" ${K1}/>`;
  const spur = `${erde("")}<path d="M10 40q20-10 40 0t40-4" stroke="#e8eef4" stroke-width="5" fill="none" opacity=".75" stroke-linecap="round"/><g transform="translate(28 23) scale(.42)">${schnecke(FARBEN.gelb)}</g>`;
  return { FARBEN, schnecke, wuerfel, salat, moehren, radieschen, kohlrabi, kohl, keimlinge, salatbeet, kanne, zaun, spur };
})();
