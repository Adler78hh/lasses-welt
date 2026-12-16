// ---------- Hunde für Idas Welt (Welt 4 „Helden“): Welpen mit Schultern, Fell schattiert ----------
// Alle Zeichnungen 100 × 100, Blick nach vorn. Rassen: Dalmatiner, Schäferhund, Englische Bulldogge, Labrador, Mischling,
// Cockapoo, Cocker Spaniel und Australian Cattle Dogs (blau gesprenkelt). Uniformen nach deutschem Vorbild.
const HUND = (() => {
  const L = `stroke="#2b2420" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const LL = `stroke="#2b2420" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"`;
  let gid = 0;
  // Verlauf direkt in der Zeichnung (eindeutige Kennung)
  const grad = (c1, c2, r = false, x = 50, y = 35) => { const id = "hg" + (gid++);
    return [id, r ? `<radialGradient id="${id}" cx="${x}%" cy="${y}%" r="70%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`
      : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`]; };
  const hair = (pts, c, w = .9, op = .55) => pts.map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" opacity="${op}" stroke-linecap="round"/>`).join("");
  // Augen: dunkelbraune Iris, Pupille, Lichtpunkt, Lidrand
  const auge = (x, y, iris = "#5a3418", r = 3.4, zu = false) => zu
    ? `<path d="M${x - 4.4} ${y}q4.4 3 8.8 0" stroke="#1d1714" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="${r + 1.4}" ry="${r + .6}" fill="#1d1714"/><circle cx="${x}" cy="${y + .2}" r="${r}" fill="${iris}"/><circle cx="${x}" cy="${y + .2}" r="${r * .55}" fill="#120d0b"/>
      <circle cx="${x - r * .35}" cy="${y - r * .4}" r="${r * .32}" fill="#ffffff"/><circle cx="${x + r * .4}" cy="${y + r * .35}" r="${r * .14}" fill="#ffffff" opacity=".7"/>`;
  // Nase: breit, feucht glänzend, Nasenlöcher
  const nase = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -2q0-5 7-5t7 5q0 4-3.4 5.4-1.6.6-2.6 2.6h-2q-1-2-2.6-2.6Q-7 2-7 -2z" fill="#1d1714"/>
    <path d="M-4.6 0q1.4-1.6 2.8 0M1.8 0q1.4-1.6 2.8 0" stroke="#000" stroke-width="1.4" fill="none"/><ellipse cx="-2" cy="-4.2" rx="3" ry="1.3" fill="#ffffff" opacity=".35"/></g>`;
  const maul = (x, y, w = 8, zunge = false) => `<path d="M${x} ${y - 4}v4" stroke="#1d1714" stroke-width="1.3"/><path d="M${x - w} ${y + 1}q${w / 2} ${3} ${w} -1q${w / 2} ${4} ${w} 1" fill="none" stroke="#1d1714" stroke-width="1.4" stroke-linecap="round"/>
    ${zunge ? `<path d="M${x - 3.4} ${y + 1.6}q3.4 9 6.8 0z" fill="#e26a7a" stroke="#9a3a4a" stroke-width=".8"/><path d="M${x} ${y + 2}v4" stroke="#b84a5a" stroke-width=".7"/>` : ""}`;

  // ---------- Uniformen (Schultern bis Bildrand), nach deutschem Vorbild ----------
  const schulter = (fill, extra = "") => `<path d="M8 100q2-26 24-31 18-4 36 0 22 5 24 31z" fill="${fill}" ${L}/>${extra}`;
  const streifen = (y) => `<path d="M10 ${y}q40-6 80 0" stroke="#e8ff3a" stroke-width="5" fill="none"/><path d="M10 ${y}q40-6 80 0" stroke="#c9ccd2" stroke-width="1.8" fill="none"/>`;
  const UNIF = {
    // Feuerwehr: dunkelblaue Einsatzjacke mit gelb-silbernen Reflexstreifen, roter Kragenrand
    feuerwehr: () => schulter("#1d2b4f", `${streifen(90)}<path d="M36 70l14 10 14-10" fill="none" stroke="#c8202a" stroke-width="3"/><path d="M50 80v20" stroke="#0f1830" stroke-width="1.6"/>
      <rect x="62" y="84" width="10" height="7" rx="1.4" fill="#c8202a" ${LL}/><path d="M64 87.5h6" stroke="#ffffff" stroke-width="1.2"/>`),
    // Polizei: blaue Jacke, silberner Stern auf der Brust, Schulterklappen
    polizei: () => schulter("#203a72", `<path d="M36 70l14 9 14-9" fill="#e9eef7" ${LL}/><path d="M46 74l4 6 4-6" fill="#203a72"/><path d="M50 80v20" stroke="#142a56" stroke-width="1.6"/>
      <path d="M68 86l1.6 3.4 3.8.4-2.8 2.6.8 3.8-3.4-1.9-3.4 1.9.8-3.8-2.8-2.6 3.8-.4z" fill="#d9dde6" ${LL}/><path d="M16 80l14-6M84 80l-14-6" stroke="#142a56" stroke-width="4" stroke-linecap="round"/>`),
    // Technisches Hilfswerk: blau mit gelben Streifen
    thw: () => schulter("#1c3f9a", `<path d="M10 88q40-6 80 0" stroke="#ffd200" stroke-width="5" fill="none"/><path d="M36 70l14 10 14-10" fill="none" stroke="#ffd200" stroke-width="3"/><path d="M50 80v20" stroke="#122c70" stroke-width="1.6"/>`),
    // Wasserrettung: rot-gelb
    wasser: () => schulter("#d8202a", `<path d="M8 100q2-14 10-20h64q8 6 10 20z" fill="#ffd200" ${LL}/><path d="M36 70l14 9 14-9" fill="none" stroke="#ffd200" stroke-width="3"/><circle cx="66" cy="86" r="5" fill="none" stroke="#ffffff" stroke-width="2.4"/><circle cx="66" cy="86" r="5" fill="none" stroke="#d8202a" stroke-width="2.4" stroke-dasharray="4 4"/>`),
    // Stadtreinigung: orange Warnjacke mit Reflexstreifen
    reinigung: () => schulter("#f57a1a", `${streifen(84)}${streifen(94)}<path d="M50 72v28" stroke="#c45a0a" stroke-width="1.6"/>`),
    // Luftrettung: dunkelblauer Fliegeroverall, Rettungs-Abzeichen
    luft: () => schulter("#2a3446", `<path d="M36 70l14 10 14-10" fill="none" stroke="#9aa3b1" stroke-width="2.4"/><path d="M50 80v20" stroke="#9aa3b1" stroke-width="1.6"/><rect x="60" y="82" width="14" height="10" rx="2" fill="#ffffff" ${LL}/><path d="M67 84v6M64 87h6" stroke="#d8202a" stroke-width="2.2"/>`),
    // Alltag (blaue Hunde): Halstuch oder Halsband
    halsband: (c) => `<path d="M30 70q20 8 40 0" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="50" cy="80" r="3.4" fill="#f2c94c" ${LL}/>`,
    tuch: (c) => `<path d="M30 68q20 10 40 0l-6 8q-14 12-28 0z" fill="${c}" ${L}/><path d="M38 78q12 8 24 0" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-dasharray="2 3"/>`
  };
  // ---------- Kopfbedeckungen ----------
  const HUT = {
    // Feuerwehrhelm (tagesleuchtend gelb, Visier, Reflexstreifen, Nackenleder)
    feuerwehr: () => `<path d="M24 26q2-22 26-22t26 22l3 4H21z" fill="#d9f02a" ${L}/><path d="M28 16q22-8 44 0" stroke="#c9ccd2" stroke-width="3" fill="none"/><path d="M50 4v24" stroke="#b8cc1a" stroke-width="3"/>
      <path d="M22 28h56l-3 6H25z" fill="#2b2b2b" opacity=".85"/><path d="M26 30h48" stroke="#ffffff" stroke-width="1" opacity=".5"/>`,
    // Polizeimütze (dunkelblau, blaues Band, silberner Stern, schwarzer Schirm)
    polizei: () => `<path d="M20 18q30-16 60 0l-4 10H24z" fill="#1d2f5e" ${L}/><rect x="25" y="22" width="50" height="7" fill="#2f5cc8" ${LL}/><path d="M22 29q28 8 56 0l-2 4q-26 6-52 0z" fill="#111" ${LL}/>
      <path d="M50 10l1.8 3.8 4.2.5-3.1 2.9.8 4.2-3.7-2.1-3.7 2.1.8-4.2-3.1-2.9 4.2-.5z" fill="#e3e7ef" ${LL}/>`,
    // THW-Helm (blau)
    thw: () => `<path d="M24 28q0-24 26-24t26 24z" fill="#1c3f9a" ${L}/><path d="M24 28h52l-2 4H26z" fill="#ffd200" ${LL}/><path d="M50 4v24" stroke="#122c70" stroke-width="2.4"/>`,
    // Wasserrettung: gelbe Kappe
    wasser: () => `<path d="M26 24q0-18 24-18t24 18z" fill="#ffd200" ${L}/><path d="M26 24q24 4 48 0l14 4q-30 6-62-2z" fill="#d8202a" ${LL}/>`,
    // Stadtreinigung: orange Strickmütze
    reinigung: () => `<path d="M26 26q0-22 24-22t24 22z" fill="#f57a1a" ${L}/><rect x="24" y="22" width="52" height="8" rx="3" fill="#d9640e" ${LL}/>${[30, 38, 46, 54, 62, 70].map(x => `<path d="M${x} 22v8" stroke="#b85008" stroke-width="1"/>`).join("")}`,
    // Fliegerhelm mit Brille
    luft: () => `<path d="M24 28q0-24 26-24t26 24z" fill="#e9eaee" ${L}/><path d="M24 28h52" stroke="#d8202a" stroke-width="3"/><g transform="translate(0 2)"><ellipse cx="40" cy="18" rx="8" ry="6" fill="#9fd8ff" ${L}/><ellipse cx="60" cy="18" rx="8" ry="6" fill="#9fd8ff" ${L}/><path d="M48 18h4" stroke="#2b2420" stroke-width="2"/><ellipse cx="38" cy="16" rx="3" ry="2" fill="#ffffff" opacity=".7"/><ellipse cx="58" cy="16" rx="3" ry="2" fill="#ffffff" opacity=".7"/></g>`
  };

  // ---------- Welpen ----------
  // Gemeinsamer Welpenkopf: rund und breit, große Augen tief im Gesicht, kurze Stupsschnauze, kleine Nase, Pausbacken.
  // o.zu: Augen zu, o.zunge: Zunge raus. Jede Rasse gibt Fellfarben, Ohren (hinter und vor dem Kopf) und Abzeichen vor.
  const KOPF = "M50 12C29 12 20 26 20 41c0 15 11 26 30 27 19-1 30-12 30-27 0-15-9-29-30-29z";
  function welpe(r, o = {}) {
    const [g, d] = grad(r.hell, r.fell, true, 50, 30);
    const cid = "hk" + (gid++);
    return `<defs>${d}<clipPath id="${cid}"><path d="${KOPF}"/></clipPath></defs>
      ${r.ohrenHinten || ""}
      <path d="${KOPF}" fill="url(#${g})" ${L}/>
      <g clip-path="url(#${cid})">${r.abzeichen || ""}
        <ellipse cx="50" cy="58" rx="16" ry="11" fill="${r.schnauze}" opacity=".95"/>
        <path d="M26 46q4 12 14 16M74 46q-4 12-14 16" stroke="#000" stroke-width="5" fill="none" opacity=".07" stroke-linecap="round"/></g>
      ${r.ohrenVorn || ""}
      ${auge(39, 41, r.iris || "#4a2a12", 4.6, o.zu)}${auge(61, 41, r.iris || "#4a2a12", 4.6, o.zu)}
      ${o.zu ? "" : `<path d="M33 34q5-3 10 0M57 34q5-3 10 0" stroke="${r.braue || "#000"}" stroke-width="1.4" fill="none" opacity=".35" stroke-linecap="round"/>`}
      ${nase(50, 54, .72)}
      <path d="M50 57.6v3" stroke="#1d1714" stroke-width="1.2"/><path d="M44 61q3 2.6 6 0q3 2.6 6 0" fill="none" stroke="#1d1714" stroke-width="1.3" stroke-linecap="round"/>
      ${o.zunge ? `<path d="M47.4 62q2.6 8 5.2 0z" fill="#ee7e8e" stroke="#9a3a4a" stroke-width=".7"/>` : ""}
      <ellipse cx="31" cy="50" rx="4" ry="2.4" fill="#ff9fae" opacity=".35"/><ellipse cx="69" cy="50" rx="4" ry="2.4" fill="#ff9fae" opacity=".35"/>
      ${r.extra || ""}`;
  }
  // Schlappohr links (seite -1) oder rechts (seite 1), gespiegelt an der Mitte
  const spiegel = (d, seite) => seite < 0 ? d : d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${100 - +x} ${y}`);
  const schlappohr = (seite, fell, rand = "") => `<path d="${spiegel("M28 20C10 18 6 40 9 56C11 66 20 68 25 60C29 50 31 36 34 26Z", seite)}" fill="${fell}" ${L}/>${rand}`;
  const stehohr = (seite, fell, innen, h = 0) => { const x = seite < 0 ? 30 : 70, d = seite;
    return `<path d="M${x - d * 4} 26L${x - d * 10} ${2 - h}q${d * 16} 4 ${d * 18} 22z" fill="${fell}" ${L}/><path d="M${x - d * 4} 24L${x - d * 8} ${8 - h}q${d * 10} 4 ${d * 12} 16z" fill="${innen}" opacity=".8"/>`; };
  const locken = (cx, cy, rx, ry, n, c, r = 3.4) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + .5) / n); return `<circle cx="${(cx + Math.cos(a) * rx * q).toFixed(1)}" cy="${(cy + Math.sin(a) * ry * q).toFixed(1)}" r="${r}" fill="${c}" stroke="#00000030" stroke-width=".6"/>`; }).join("");
  // Dalmatiner-Welpe: weiß, wenige Tupfen, Schlappohren mit großem Fleck
  const dalmatiner = (o) => welpe({ fell: "#d9d3c9", hell: "#ffffff", schnauze: "#f7f4ee", iris: "#6a3c1a", braue: "#6a5a4a",
    ohrenHinten: schlappohr(-1, "#f1ece4", `<ellipse cx="14" cy="40" rx="4" ry="6" fill="#1d1714"/>`) + schlappohr(1, "#f1ece4", `<ellipse cx="86" cy="44" rx="3" ry="4" fill="#1d1714"/>`),
    abzeichen: [[36, 24, 2.4], [62, 20, 1.8], [68, 32, 2], [30, 38, 1.4], [56, 26, 1.2], [70, 50, 1.4]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#1d1714"/>`).join("") + [[43, 60], [41, 62], [57, 60], [59, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7" fill="#3a302a"/>`).join("") }, o);
  // Schäferhund-Welpe: flauschig lohfarben, schwarzer Sattel und Maske, große Ohren (eins steht, eins kippt)
  const schaeferhund = (o) => welpe({ fell: "#a8682c", hell: "#e0a862", schnauze: "#2a1d14", iris: "#4a2a12", braue: "#e2b06e",
    ohrenHinten: stehohr(-1, "#2a1e16", "#e8c9a0", 4) + `<path d="M66 24l14-16q6 8 4 14l-6 2 4 10z" fill="#2a1e16" ${L}/><path d="M70 22l9-9q3 4 2 8z" fill="#e8c9a0" opacity=".8"/>`,
    abzeichen: `<path d="M28 24q8-12 22-12t22 12q-8-2-12 2-4 4-10 4t-10-4q-4-4-12-2z" fill="#2a1d14" opacity=".9"/><path d="M44 30q6 4 12 0l2 12H42z" fill="#2a1d14" opacity=".75"/>` + hair([[24, 46, 20, 50], [76, 46, 80, 50], [26, 54, 22, 58], [74, 54, 78, 58]], "#7a4416", 1.4, .7),
    extra: `<path d="M34 36q4-3 8 0M58 36q4-3 8 0" stroke="#e8b87a" stroke-width="2.4" fill="none" stroke-linecap="round"/>` }, o);
  // Bulldoggen-Welpe: breit, Falten auf der Stirn, kleine Rosenohren, dicke Pausbacken
  const bulldogge = (o) => welpe({ fell: "#d2ac80", hell: "#f6e8d6", schnauze: "#f2e2cc", iris: "#5a3418", braue: "#a8845a",
    ohrenHinten: `<path d="M22 26q-12-6-14 6 6 4 14 2z" fill="#b88a5e" ${L}/><path d="M78 26q12-6 14 6-6 4-14 2z" fill="#b88a5e" ${L}/>`,
    abzeichen: `<path d="M50 12v22" stroke="#ffffff" stroke-width="8" opacity=".55"/><path d="M38 26q12-4 24 0M40 30q10-3 20 0" stroke="#a8845a" stroke-width="1.2" fill="none"/><path d="M34 56q16 10 32 0" stroke="#a8845a" stroke-width="1.2" fill="none"/>`,
    extra: `<path d="M46 63l1.4 2 1.4-2M51.2 63l1.4 2 1.4-2" fill="#ffffff" stroke="#2b2420" stroke-width=".4"/>` }, o);
  // Labrador-Welpe (schokobraun): weiche Schlappohren, glänzendes Fell
  const labrador = (o = {}) => welpe({ fell: o.dunkel || "#5a321a", hell: o.hell || "#9a6440", schnauze: o.farbe || "#7a4a2a", iris: "#3a2010", braue: "#2a160a",
    ohrenHinten: schlappohr(-1, o.dunkel || "#4a2a16") + schlappohr(1, o.dunkel || "#4a2a16"),
    abzeichen: `<path d="M50 14v18" stroke="#b98058" stroke-width="6" opacity=".5"/>` }, { zunge: true, ...o });
  // Mischlings-Welpe: grau-weiß, struppig, ein Ohr hoch, eins geknickt
  const mischling = (o) => welpe({ fell: "#8a8680", hell: "#d9d6d0", schnauze: "#f2f0ea", iris: "#4a2c16", braue: "#5a5650",
    ohrenHinten: stehohr(-1, "#7a7670", "#c9b8b0", 2) + `<path d="M66 24l14-10q6 8-2 14z" fill="#7a7670" ${L}/><path d="M76 16l10 6-8 5z" fill="#6a6660" ${LL}/>`,
    abzeichen: `<path d="M40 44q10-6 20 0 6 14-10 26-16-12-10-26z" fill="#f2f0ea"/>` + hair([[30, 22, 26, 17], [40, 15, 38, 10], [60, 15, 62, 10], [70, 22, 74, 17], [22, 44, 17, 46], [78, 44, 83, 46], [24, 54, 19, 58], [76, 54, 81, 58]], "#5a5650", 1.4, .75) }, o);
  // Cockapoo-Welpe: apricotfarben, lockig, Schlappohren aus Locken
  const cockapoo = (o) => welpe({ fell: "#c98a52", hell: "#f6d0a4", schnauze: "#f6d4ac", iris: "#3a2010", braue: "#a8683a",
    ohrenHinten: `<ellipse cx="20" cy="44" rx="11" ry="18" fill="#d99a5e" ${L}/>${locken(20, 44, 9, 15, 16, "#e0a468")}<ellipse cx="80" cy="44" rx="11" ry="18" fill="#d99a5e" ${L}/>${locken(80, 44, 9, 15, 16, "#e0a468")}`,
    extra: locken(50, 18, 20, 8, 22, "#f0be86") }, o);
  // Cocker-Spaniel-Welpe: goldblond, gewölbter Kopf, lange gewellte Schlappohren
  const cocker = (o) => welpe({ fell: "#c98a3a", hell: "#f2c27a", schnauze: "#f2d2a0", iris: "#3a2010", braue: "#9a5e20",
    ohrenHinten: [-1, 1].map(sd => `<path d="${spiegel("M30 20C10 18 4 38 6 58C7 72 10 80 18 82C26 84 30 76 30 66C30 50 34 34 36 26Z", sd)}" fill="#b8742c" ${L}/>` +
      [0, 1, 2, 3, 4, 5].map(k => `<path d="M${sd < 0 ? 12 + k * 2 : 88 - k * 2} ${38 + k * 7}q${sd < 0 ? -4 : 4} 3 0 6" stroke="#8a5418" stroke-width="1.4" fill="none"/>`).join("")).join(""),
    abzeichen: `<path d="M50 12q-10 0-12 10 6-4 12-4t12 4q-2-10-12-10z" fill="#e8b468"/>`,
    extra: [-1, 1].map(sd => `<path d="M${50 + sd * 26} 30q${sd * 6} 10 ${sd * 2} 22" stroke="#e8b468" stroke-width="2" fill="none" opacity=".6"/>`).join("") }, o);
  // Blauer Hund (Australian Cattle Dog) als Welpe: blau gesprenkelt, Stehohren, lohfarbene Abzeichen, dunkle Augenflecken
  function blauerHund(o = {}) {
    const blau = o.blau || "#6f86a6", dunkel = o.dunkel || "#3e4f6a", loh = o.loh || "#c88848";
    const flecken = Array.from({ length: 60 }, (_, i) => { const a = i * 2.39996, r = Math.sqrt((i + .5) / 60); return `<circle cx="${(50 + Math.cos(a) * 27 * r).toFixed(1)}" cy="${(40 + Math.sin(a) * 26 * r).toFixed(1)}" r="${(.5 + (i % 3) * .3).toFixed(1)}" fill="${i % 3 ? "#e6ecf4" : dunkel}" opacity=".5"/>`; }).join("");
    const maske = o.maske === "links" ? `<ellipse cx="38" cy="40" rx="10" ry="9" fill="${dunkel}"/>` : o.maske === "keine" ? "" : `<ellipse cx="38" cy="40" rx="10" ry="9" fill="${dunkel}"/><ellipse cx="62" cy="40" rx="10" ry="9" fill="${dunkel}"/>`;
    const hals = `<path d="M32 60q-8 24-24 40h84q-16-16-24-40z" fill="${blau}" ${L}/>${Array.from({ length: 34 }, (_, i) => `<circle cx="${(24 + (i * 37) % 52).toFixed(0)}" cy="${(68 + (i * 23) % 30).toFixed(0)}" r=".8" fill="${i % 2 ? "#e6ecf4" : dunkel}" opacity=".6"/>`).join("")}<path d="M40 72q10 10 20 0q2 14-10 24-12-10-10-24z" fill="#e6ecf4" opacity=".55"/>`;
    return (o.ohneHals ? "" : hals) + welpe({ fell: blau, hell: o.hell || "#a9bad0", schnauze: "#c9d3e0", iris: "#4a2a12", braue: loh,
      ohrenHinten: stehohr(-1, o.ohr || dunkel, "#e8d2c4") + stehohr(1, o.ohr || dunkel, "#e8d2c4"),
      abzeichen: flecken + `<path d="M48 14q2 10 2 20" stroke="#f2f4f8" stroke-width="5" opacity=".75" stroke-linecap="round"/>` + maske +
        `<path d="M24 50q6 12 16 14M76 50q-6 12-16 14" stroke="${loh}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>`,
      extra: `<path d="M33 34q5-4 9-1M58 33q4-3 9 1" stroke="${loh}" stroke-width="3.6" fill="none" stroke-linecap="round"/>` }, o);
  }
  const RASSEN = { dalmatiner, schaeferhund, bulldogge, labrador, mischling, cockapoo, cocker, blauerHund };
  // Held: Rasse + Uniform + Kopfbedeckung
  const held = (rasse, dienst, o = {}) => `${UNIF[dienst]()}${RASSEN[rasse](o)}${HUT[dienst] && o.hut !== false ? HUT[dienst]() : ""}`;
  const blau = (o = {}) => `${blauerHund(o)}${o.tuch ? UNIF.tuch(o.tuch) : UNIF.halsband(o.band || "#e2402f")}${o.extra || ""}`;
  return { held, blau, RASSEN, UNIF, HUT };
})();
