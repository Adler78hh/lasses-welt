// ---------- Idas Welt, Warnowblick Level 3–4: „Weihnachten zu Haus“ ----------
// Idas Zuhause im Weiß-Grau-Stil um 2020: plüschige Fellkissen, großer Elektrokamin unter dem Fernseher, silberner Hirschkopf,
// Adventskranz in Silbertönen, echter Weihnachtsbaum mit Kugeln in Silber und Altrosa, Glitzer und buschigen Federn,
// Geschenke und ein Weihnachtsmann. Geschoben werden Geschenke in sanften Farben.
const WEIHNACHT = (() => {
  const K = `stroke="#5a5660" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#5a5660" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const SILBER = "#c9ccd4", SILBER2 = "#e8eaee", ROSA = "#d9a3ae", ROSA2 = "#ecc8ce", GRAU = "#a8a6ae", WEISS = "#fbfbfc";
  const glitzer = (pts) => pts.map(([x, y, r]) => `<path class="twinkle-d" d="M${x} ${y - r}l${r * .25} ${r * .75} ${r * .75} ${r * .25}-${r * .75} ${r * .25}-${r * .25} ${r * .75}-${r * .25}-${r * .75}-${r * .75}-${r * .25} ${r * .75}-${r * .25}z" fill="#ffffff"/>`).join("");
  const kugel = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${K1}/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .3}" fill="#ffffff" opacity=".7"/><rect x="${x - 1.6}" y="${y - r - 2.4}" width="3.2" height="2.6" fill="${SILBER}"/>`;
  // Feder: buschig, weiß
  const feder = (x, y, a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0q-8-10-2-24 6 10 2 24zM0 0q8-12 2-24" fill="#ffffff" stroke="#d8d6dc" stroke-width="1"/>${[-6, -12, -18].map(t => `<path d="M0 ${t}l-5-3M0 ${t}l5-3" stroke="#e4e2e8" stroke-width="1.6"/>`).join("")}</g>`;
  // Fellkissen: plüschig mit Fellsträhnen
  const fell = (x, y, w, h, c) => { const rand = []; const n = Math.round((w + h) / 5);
    for (let i = 0; i < n * 2; i++) { const t = i / (n * 2), p = t * 2 * (w + h); let px, py;
      if (p < w) { px = x + p; py = y; } else if (p < w + h) { px = x + w; py = y + p - w; } else if (p < 2 * w + h) { px = x + w - (p - w - h); py = y + h; } else { px = x; py = y + h - (p - 2 * w - h); }
      rand.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(3.4 + (i % 3)).toFixed(1)}" fill="${c}" stroke="#00000022" stroke-width="1"/>`); }
    return `${rand.join("")}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 3}" fill="${c}"/>${Array.from({ length: 18 }, (_, i) => { const fx = x + 5 + (i * 7.3) % (w - 10), fy = y + 5 + (i * 5.1) % (h - 10); return `<path d="M${fx.toFixed(1)} ${fy.toFixed(1)}q2.4 3 0 6" stroke="#00000016" stroke-width="1.4" fill="none"/>`; }).join("")}`; };
  const kissen = () => `${fell(10, 40, 46, 38, WEISS)}${fell(44, 30, 46, 40, "#dddce2")}${fell(30, 54, 40, 30, "#efeef2")}`;
  const sofa = () => `<rect x="8" y="46" width="84" height="32" rx="8" fill="#cfcdd4" ${K}/><rect x="14" y="32" width="72" height="22" rx="8" fill="#dcdae0" ${K}/><rect x="4" y="44" width="14" height="30" rx="6" fill="#cfcdd4" ${K}/><rect x="82" y="44" width="14" height="30" rx="6" fill="#cfcdd4" ${K}/>${fell(20, 30, 26, 22, WEISS)}${fell(54, 32, 24, 20, ROSA2)}<path d="M16 78v8M84 78v8" stroke="#8a8892" stroke-width="3"/>`;
  // großer Elektrokamin unter dem Fernseher (weißes Wandmöbel)
  const kamin = () => `<rect x="8" y="10" width="84" height="34" rx="2" fill="#2a2a32" ${K}/><path d="M14 16l20 22M30 14l18 20" stroke="#ffffff" stroke-width="2" opacity=".14"/>
    <rect x="6" y="48" width="88" height="40" rx="3" fill="${WEISS}" ${K}/><rect x="14" y="56" width="72" height="24" rx="2" fill="#1d1d24" ${K1}/>
    <g class="flame">${[22, 34, 46, 58, 70].map((x, i) => `<path d="M${x} 79q-6-8 0-14 2 4 4 0 4 8-4 14z" fill="${i % 2 ? "#ffb02e" : "#ff7a1a"}"/>`).join("")}</g><path d="M16 79h68" stroke="#e8eaee" stroke-width="2.4" stroke-dasharray="3 4"/>
    ${glitzer([[88, 14, 4]])}`;
  // silberner Hirschkopf (Wanddeko)
  const hirsch = () => `<ellipse cx="50" cy="82" rx="16" ry="6" fill="${SILBER}" ${K}/>
    <path d="M38 34Q30 18 22 12M30 22l-8 2M26 16l2-8M62 34q8-16 16-22M70 22l8 2M74 16l-2-8" stroke="${SILBER}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M38 34Q30 18 22 12M62 34q8-16 16-22" stroke="#9a9ca6" stroke-width="1.2" fill="none"/>
    <path d="M36 40l-14-4 6 12zM64 40l14-4-6 12z" fill="${SILBER2}" ${K1}/>
    <path d="M40 36q10-6 20 0l4 20q-4 22-14 24-10-2-14-24z" fill="${SILBER2}" ${K}/><path d="M44 46q6 4 12 0" stroke="${GRAU}" stroke-width="1.4" fill="none"/>
    <circle cx="44" cy="48" r="2" fill="#4a4852"/><circle cx="56" cy="48" r="2" fill="#4a4852"/><ellipse cx="50" cy="76" rx="5" ry="3.4" fill="#8a8892"/>
    <path d="M42 40q8 4 16 0" stroke="#ffffff" stroke-width="3" opacity=".7" fill="none"/>${glitzer([[30, 60, 5], [72, 66, 4], [52, 28, 3.4]])}`;
  // Adventskranz in Silbertönen
  const kranz = () => `<ellipse cx="50" cy="66" rx="38" ry="16" fill="#9aa69a" ${K}/>${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2; return `<ellipse cx="${(50 + Math.cos(a) * 34).toFixed(1)}" cy="${(66 + Math.sin(a) * 13).toFixed(1)}" rx="7" ry="4" fill="${i % 2 ? "#b8c4b8" : "#d4dcd4"}" transform="rotate(${(a * 57).toFixed(0)} ${(50 + Math.cos(a) * 34).toFixed(1)} ${(66 + Math.sin(a) * 13).toFixed(1)})"/>`; }).join("")}
    ${[[28, 64], [72, 64], [42, 74], [58, 74]].map(([x, y], i) => `<rect x="${x - 5}" y="${y - 26}" width="10" height="26" rx="2" fill="${WEISS}" ${K1}/>${i < 2 ? `<path class="flame" d="M${x} ${y - 36}q4 5 0 9-4-4 0-9z" fill="#ffb02e"/>` : ""}`).join("")}
    ${kugel(18, 70, 4, SILBER)}${kugel(84, 70, 4, ROSA)}${kugel(50, 82, 4, SILBER)}${glitzer([[36, 52, 3], [66, 54, 3]])}`;
  // echter Weihnachtsbaum: Kugeln in Silber und Altrosa, Glitzer, buschige Federn, Stern
  const baum = () => `<rect x="44" y="80" width="12" height="10" fill="#8a6a4a" ${K1}/><path d="M30 90h40l-4-6H34z" fill="${WEISS}" ${K1}/>
    <path d="M50 8L24 42h10L18 64h12L10 84h80L70 64h12L66 42h10z" fill="#2f6a4a" ${K}/><path d="M50 8L36 30M50 8l14 22M30 50l20-8 20 8M22 72l28-8 28 8" stroke="#3f8a5a" stroke-width="2" fill="none"/>
    ${feder(34, 40, -30, .7)}${feder(68, 56, 30, .75)}${feder(28, 74, -20, .8)}${feder(62, 30, 20, .6)}
    ${[[44, 30, 4, SILBER], [58, 40, 4.4, ROSA], [38, 52, 5, ROSA], [58, 60, 5, SILBER], [30, 70, 5, SILBER], [48, 72, 5.4, ROSA], [72, 76, 5, SILBER], [64, 48, 3.6, SILBER2]].map(([x, y, r, c]) => kugel(x, y, r, c)).join("")}
    <path d="M50 2l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill="${SILBER2}" ${K1}/>${glitzer([[40, 20, 3.4], [66, 68, 3], [24, 60, 3], [54, 54, 2.6], [78, 40, 4]])}`;
  // Geschenkestapel in Weiß, Grau und Altrosa
  const geschenk = (x, y, w, h, c, band) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}" ${K1}/><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${band}" stroke-width="3"/><path d="M${x + w / 2} ${y}q-8-8-10-2 4 4 10 2zM${x + w / 2} ${y}q8-8 10-2-4 4-10 2z" fill="${band}" ${K1}/>`;
  const geschenke = () => `${geschenk(12, 54, 34, 30, WEISS, ROSA)}${geschenk(46, 46, 40, 38, ROSA2, SILBER)}${geschenk(24, 30, 26, 24, "#d8d6dc", "#ffffff")}${glitzer([[80, 30, 4]])}`;
  // Weihnachtsmann (Brustbild)
  const santa = () => `<path d="M16 100q2-28 34-30 32 2 34 30z" fill="#c8282e" ${K}/><path d="M42 72h16v28H42z" fill="#ffffff" opacity=".9"/><circle cx="50" cy="82" r="2" fill="#2a2a32"/><circle cx="50" cy="92" r="2" fill="#2a2a32"/>
    <path d="M28 46q-2 34 22 34t22-34z" fill="#ffffff" ${K}/>${Array.from({ length: 8 }, (_, i) => `<path d="M${32 + i * 5} ${60 + (i % 2) * 4}q2 6 0 12" stroke="#e4e2e8" stroke-width="1.4" fill="none"/>`).join("")}
    <circle cx="50" cy="42" r="15" fill="#f4cdb0" ${K}/><path d="M36 30q2-22 26-16 12 4 18 22l-4 4q-6-12-14-14-14 0-22 8z" fill="#c8282e" ${K}/><circle cx="80" cy="40" r="5" fill="#ffffff" ${K1}/>
    <path d="M34 32q16-6 32 0" stroke="#ffffff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M34 32q16-6 32 0" stroke="#e4e2e8" stroke-width="1" fill="none"/>
    <circle cx="44" cy="42" r="2" fill="#2a2a32"/><circle cx="56" cy="42" r="2" fill="#2a2a32"/><ellipse cx="50" cy="48" rx="4" ry="3" fill="#e8a08a"/>
    <path d="M40 54q10-6 20 0-4 6-10 4-6 2-10-4z" fill="#ffffff" ${K1}/><ellipse cx="38" cy="48" rx="3" ry="2" fill="#ff9a8a" opacity=".5"/><ellipse cx="62" cy="48" rx="3" ry="2" fill="#ff9a8a" opacity=".5"/>`;
  // Vase mit buschigen Federn
  const federvase = () => `<path d="M38 88q-6-20 4-30h16q10 10 4 30z" fill="${SILBER2}" ${K}/>${feder(46, 58, -28, 1.3)}${feder(54, 58, 24, 1.3)}${feder(50, 58, 0, 1.5)}${glitzer([[70, 30, 4]])}`;
  // Laterne mit Kerze und Lichterkette
  const laterne = () => `<path d="M4 16q46 20 92 0" stroke="#8a8892" stroke-width="1.4" fill="none"/>${[14, 32, 50, 68, 86].map((x, i) => `<circle cx="${x}" cy="${20 + Math.sin(i) * 4 + 4}" r="2.6" fill="#fff2b0"/>`).join("")}
    <rect x="34" y="40" width="32" height="46" rx="3" fill="#ffffff" fill-opacity=".5" ${K}/><path d="M34 40l16-10 16 10" fill="${GRAU}" ${K1}/><rect x="44" y="62" width="12" height="20" rx="2" fill="${WEISS}" ${K1}/><path class="flame" d="M50 52q4 5 0 9-4-4 0-9z" fill="#ffb02e"/>`;
  // Schale mit Kugeln
  const schale = () => `<path d="M18 62h64q-4 22-32 22T18 62z" fill="${WEISS}" ${K}/>${[[32, 56, ROSA], [46, 52, SILBER], [60, 56, ROSA2], [72, 58, SILBER2], [40, 62, SILBER]].map(([x, y, c]) => kugel(x, y, 8, c)).join("")}${glitzer([[24, 40, 3.6], [78, 38, 3]])}`;
  return { SILBER, SILBER2, ROSA, ROSA2, GRAU, WEISS, kissen, sofa, kamin, hirsch, kranz, baum, geschenke, santa, federvase, laterne, schale, glitzer, geschenk };
})();
