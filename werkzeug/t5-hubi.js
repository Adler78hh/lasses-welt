// ---------- Idas Welt, Brettspiele Level 4: „Schnappt den Geist“ (angelehnt an „Schnappt Hubi!“) ----------
// Altes Bauernhaus: blassblaue Spukwände mit Rissen, Geistertüren, Fenster, Mauselöcher; Mäuse (gelb, rot), Hasen (grün, blau)
// als Spielfiguren, die schwarze Eule mit Hinweisen, die weiße Kröte. Geschoben wird der Geist (eigene Figur, je Geist eine Schleife in anderer Farbe).
const HUBI = (() => {
  const K = `stroke="#2a2a3a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#2a2a3a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const hell = (c, k = 30) => `color-mix(in srgb, ${c} ${100 - k}%, #fff)`, dunkel = (c, k = 30) => `color-mix(in srgb, ${c} ${100 - k}%, #000)`;
  // Spukwand: blassblauer Putz mit Rissen und Spinnweben
  const putz = (inner = "") => `<rect x="6" y="6" width="88" height="84" rx="6" fill="#d8e6f4" ${K1}/><path d="M14 16q10 8 8 18M80 70l-6 6 4 6M70 14l-4 8" stroke="#9fb4cc" stroke-width="1.4" fill="none"/>
    <path d="M6 22q8 0 10-14M6 14l8 2M10 8l2 8" stroke="#ffffff" stroke-width="1" fill="none" opacity=".9"/>${inner}`;
  // Geistertür: alte Holztür mit Flicken, leuchtendem Schlüsselloch
  const tuer = () => putz(`<path d="M30 88V30q0-14 20-14t20 14v58z" fill="#8a6a4a" ${K}/><path d="M38 88V34q0-8 12-8t12 8v54" fill="none" stroke="#6a4a30" stroke-width="1.4"/>${[44, 56, 68, 80].map(y => `<path d="M32 ${y}h36" stroke="#6a4a30" stroke-width="1.2"/>`).join("")}
    <rect x="34" y="50" width="10" height="8" fill="#b8d0ea" ${K1} transform="rotate(-8 39 54)"/><circle cx="62" cy="58" r="2.4" fill="#ffd23a" ${K1}/><path d="M62 60v4" stroke="#2a2a3a" stroke-width="1.6"/><path d="M50 22q-4-6 0-10" stroke="#ffffff" stroke-width="2" fill="none" opacity=".8"/>`);
  // Fenster mit Mond und Fensterladen
  const fenster = () => putz(`<rect x="24" y="22" width="52" height="46" rx="3" fill="#2a3a6a" ${K}/><circle cx="62" cy="36" r="8" fill="#fff6c8"/><circle cx="66" cy="33" r="7" fill="#2a3a6a"/>
    <path d="M50 22v46M24 45h52" stroke="#8a6a4a" stroke-width="4"/><rect x="24" y="22" width="52" height="46" rx="3" fill="none" ${K}/><path d="M20 70h60" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round"/>${[[30, 30], [40, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#ffffff"/>`).join("")}`);
  // Mauseloch mit Käse davor
  const mauseloch = () => putz(`<path d="M6 88h88" stroke="#8a6a4a" stroke-width="6"/><path d="M34 86V70q0-14 16-14t16 14v16z" fill="#1d1820" ${K}/><circle cx="44" cy="72" r="1.8" fill="#ffd23a"/><circle cx="54" cy="72" r="1.8" fill="#ffd23a"/>
    <path d="M72 86l14-8v8z" fill="#ffd23a" ${K1}/><circle cx="80" cy="84" r="1.2" fill="#e0b020"/>`);
  // Standuhr (Bauernhaus)
  const uhr = () => putz(`<rect x="38" y="16" width="24" height="72" rx="3" fill="#8a6a4a" ${K}/><circle cx="50" cy="30" r="9" fill="#fff4dc" ${K1}/><path d="M50 30v-6M50 30l4 3" stroke="#2a2a3a" stroke-width="1.4"/><rect x="44" y="46" width="12" height="30" rx="2" fill="#6a4a30" ${K1}/><g class="sway" style="transform-origin:50px 46px"><path d="M50 46v20" stroke="#c9a032" stroke-width="1.6"/><circle cx="50" cy="68" r="4" fill="#ffd23a" ${K1}/></g>`);
  // Balken und Bruchstein (altes Bauernhaus)
  const balken = () => `<rect x="6" y="6" width="88" height="84" rx="6" fill="#c9b8a0" ${K1}/>${[[14, 14, 30, 18], [48, 12, 38, 20], [14, 36, 22, 18], [40, 40, 26, 16], [70, 36, 18, 20], [12, 60, 32, 22], [48, 62, 40, 20]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#b0a08a" stroke="#8a7a64" stroke-width="1.2"/>`).join("")}<path d="M6 32h88" stroke="#6a4a30" stroke-width="7"/><path d="M50 6v84" stroke="#6a4a30" stroke-width="6"/>`;
  // Spielfiguren: Maus (seitlich), Hase (aufrecht sitzend), glänzender Kunststoff
  const maus = (c) => `<ellipse cx="52" cy="84" rx="32" ry="4" fill="#00000026"/><path d="M80 78q14 0 14-14" stroke="${dunkel(c)}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M10 70Q22 46 52 44Q82 46 84 74Q84 80 76 80H24Q14 80 10 70Z" fill="${c}" ${K}/>
    <ellipse cx="38" cy="48" rx="9" ry="11" fill="${c}" ${K} transform="rotate(-20 38 48)"/><ellipse cx="38" cy="49" rx="5" ry="7" fill="${hell(c, 45)}" transform="rotate(-20 38 49)"/>
    <circle cx="10" cy="70" r="3" fill="#2a2a3a"/><circle cx="25" cy="62" r="2.2" fill="#2a2a3a"/><circle cx="25.6" cy="61.4" r=".7" fill="#ffffff"/>
    <path d="M14 66l-8-4M14 70h-9" stroke="#2a2a3a" stroke-width=".8"/><path d="M48 54q14-4 26 4" stroke="#ffffff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
  const hase = (c) => `<ellipse cx="50" cy="90" rx="26" ry="4" fill="#00000026"/><ellipse cx="50" cy="86" rx="24" ry="5" fill="${dunkel(c, 20)}" ${K1}/>
    <path d="M42 10q-6 18 2 28M58 10q6 18-2 28" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M42 10q-6 18 2 28M58 10q6 18-2 28" stroke="#2a2a3a" stroke-width="1.4" fill="none" opacity=".6"/>
    <path d="M36 84q-6-18 4-30 2-10 10-10t10 10q10 12 4 30z" fill="${c}" ${K}/><circle cx="50" cy="44" r="11" fill="${c}" ${K}/>
    <circle cx="45" cy="42" r="1.8" fill="#2a2a3a"/><circle cx="55" cy="42" r="1.8" fill="#2a2a3a"/><path d="M48 48l2 2 2-2" stroke="#2a2a3a" stroke-width="1.2" fill="none"/>
    <path d="M42 62q4-10 10-12" stroke="#ffffff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>`;
  // Hinweisgebende schwarze Eule, weiße Kröte
  const eule = () => `<path d="M50 88q-24 0-24-28 0-30 24-32 24 2 24 32 0 28-24 28z" fill="#2a2a3a" ${K}/><path d="M30 34l-4-14 12 8M70 34l4-14-12 8" fill="#2a2a3a" ${K1}/>
    <circle cx="40" cy="44" r="9" fill="#ffffff" ${K1}/><circle cx="60" cy="44" r="9" fill="#ffffff" ${K1}/><circle cx="41" cy="45" r="4.4" fill="#ffd23a"/><circle cx="59" cy="45" r="4.4" fill="#ffd23a"/><circle cx="41" cy="45" r="2" fill="#1d1820"/><circle cx="59" cy="45" r="2" fill="#1d1820"/>
    <path d="M46 54l4 6 4-6z" fill="#f0a030" ${K1}/><path d="M38 66q12 6 24 0M40 74q10 5 20 0" stroke="#5a5a6a" stroke-width="1.6" fill="none"/><path d="M38 88l-4 4M44 88v5M56 88v5M62 88l4 4" stroke="#f0a030" stroke-width="2.4" stroke-linecap="round"/>
    <g class="float"><path d="M74 20h18v10H80l-6 6z" fill="#ffffff" ${K1}/><circle cx="80" cy="25" r="1.4" fill="#2a2a3a"/><circle cx="86" cy="25" r="1.4" fill="#2a2a3a"/></g>`;
  const kroete = () => `<ellipse cx="50" cy="86" rx="34" ry="5" fill="#00000026"/><path d="M14 80q-4-18 12-24M86 80q4-18-12-24" stroke="#e8ecf0" stroke-width="10" stroke-linecap="round" fill="none"/>
    <ellipse cx="50" cy="64" rx="32" ry="22" fill="#f4f6f8" ${K}/><circle cx="36" cy="44" r="10" fill="#f4f6f8" ${K}/><circle cx="64" cy="44" r="10" fill="#f4f6f8" ${K}/>
    <circle cx="36" cy="44" r="5" fill="#2a2a3a"/><circle cx="64" cy="44" r="5" fill="#2a2a3a"/><circle cx="34" cy="42" r="1.6" fill="#ffffff"/><circle cx="62" cy="42" r="1.6" fill="#ffffff"/>
    <path d="M32 66q18 10 36 0" stroke="#2a2a3a" stroke-width="2" fill="none" stroke-linecap="round"/>${[[30, 76], [64, 78], [50, 56], [74, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#d4dae2"/>`).join("")}<ellipse cx="58" cy="74" rx="4" ry="2.4" fill="#ffb3c6" opacity=".5"/>`;
  // Spielchips: Karotte und Käse
  const chip = (art) => `<circle cx="50" cy="52" r="26" fill="#3a9ad4" ${K}/><circle cx="50" cy="52" r="20" fill="#5ab4e4"/>${art === "kaese" ? `<path d="M34 60l32-16v16z" fill="#ffd23a" ${K1}/><circle cx="50" cy="56" r="2" fill="#e0b020"/>` : `<path d="M36 62l24-18 4 4-22 18z" fill="#f08a1a" ${K1}/><path d="M60 44q4-8 10-6M62 46q8-2 10 2" stroke="#3aa84a" stroke-width="2.4" fill="none"/>`}`;
  // Der Geist (eigene Figur): rundlicher, blassblauer Geist mit Schwänzchen und Schleife
  const geist = (schleife = "#e2402f") => `<ellipse cx="50" cy="90" rx="24" ry="4" fill="#00000020"/><g class="float">
    <path d="M24 54q-2-36 28-38 26 2 26 34 2 18-10 26-10 6-6 16-14-4-14-12-12 6-18-6-6-8-6-20z" fill="#eef6ff" ${K}/>
    <path d="M30 44q2-18 18-22" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 76q10-4 14-14" stroke="#c8daf0" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M24 56q-12 0-14-10 8 2 12-4M76 52q12-2 14-12-8 2-12-4" fill="#eef6ff" ${K1}/>
    <ellipse cx="42" cy="44" rx="4.4" ry="6" fill="#2a2a3a"/><ellipse cx="60" cy="44" rx="4.4" ry="6" fill="#2a2a3a"/><circle cx="41" cy="42" r="1.6" fill="#ffffff"/><circle cx="59" cy="42" r="1.6" fill="#ffffff"/>
    <path d="M44 54q7 6 14 0" stroke="#2a2a3a" stroke-width="2" fill="#ffffff" stroke-linecap="round"/><ellipse cx="36" cy="52" rx="3.4" ry="2" fill="#ffb3c6" opacity=".6"/><ellipse cx="66" cy="52" rx="3.4" ry="2" fill="#ffb3c6" opacity=".6"/>
    <path d="M40 64l10 4 10-4-2 8-8-3-8 3z" fill="${schleife}" ${K1}/><circle cx="50" cy="68" r="2.6" fill="${schleife}" ${K1}/></g>`;
  return { tuer, fenster, mauseloch, uhr, balken, maus, hase, eule, kroete, chip, geist, putz };
})();
