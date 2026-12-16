// ---------- Idas Welt, Idas Kinderzimmer Level 5–6: „Hamsterparadies“ ----------
// Extrem niedliche, knuffige Hamster in fließenden Pastelltönen (weiche Verläufe), Laufrad, Hamsterhäuschen, Tunnelröhren,
// Kletterbrücke, Körner, Wasserflasche, Heu. Geschoben werden die Hamster auf kuschelige Nester.
const HAMSTER = (() => {
  const K = `stroke="#6a5560" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#6a5560" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
  const PASTELL = [["#ffc4d6", "#ffe8f0"], ["#c8dcff", "#eef4ff"], ["#cdf0d8", "#f0fbf3"], ["#fff0b8", "#fffae6"], ["#e2d0ff", "#f6f0ff"], ["#ffd8bc", "#fff1e6"], ["#c4f0f0", "#eefcfc"], ["#f4d0f0", "#fdf0fc"]];
  let gid = 0;
  // Hamster: kugelrund, große Pausbacken, kleine runde Ohren, glänzende Knopfaugen, rosa Näschen, Pfötchen mit Sonnenblumenkern
  const hamster = (n = 0, o = {}) => { const [c, h] = PASTELL[n % PASTELL.length], g = "hm" + (gid++);
    return `<defs><radialGradient id="${g}" cx="42%" cy="34%" r="70%"><stop offset="0" stop-color="${h}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="color-mix(in srgb, ${c} 80%, #b08090)"/></radialGradient></defs>
    <ellipse cx="50" cy="88" rx="30" ry="5" fill="#00000020"/>
    <circle cx="30" cy="26" r="9" fill="url(#${g})" ${K}/><circle cx="30" cy="27" r="5" fill="#ffb3c8"/><circle cx="70" cy="26" r="9" fill="url(#${g})" ${K}/><circle cx="70" cy="27" r="5" fill="#ffb3c8"/>
    <path d="M50 18C26 18 14 36 14 56c0 20 16 32 36 32s36-12 36-32c0-20-12-38-36-38z" fill="url(#${g})" ${K}/>
    <ellipse cx="50" cy="66" rx="20" ry="17" fill="#ffffff" opacity=".75"/>
    <ellipse cx="28" cy="56" rx="10" ry="8" fill="#ffffff" opacity=".6"/><ellipse cx="72" cy="56" rx="10" ry="8" fill="#ffffff" opacity=".6"/>
    ${o.zu ? `<path d="M34 46q5 4 10 0M56 46q5 4 10 0" stroke="#3a2a30" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      : `<circle cx="38" cy="46" r="5.4" fill="#2a1e24"/><circle cx="62" cy="46" r="5.4" fill="#2a1e24"/><circle cx="36.4" cy="44" r="2" fill="#ffffff"/><circle cx="60.4" cy="44" r="2" fill="#ffffff"/><circle cx="39.6" cy="48" r=".9" fill="#ffffff"/><circle cx="63.6" cy="48" r=".9" fill="#ffffff"/>`}
    <ellipse cx="28" cy="54" rx="5" ry="3" fill="#ff9fba" opacity=".7"/><ellipse cx="72" cy="54" rx="5" ry="3" fill="#ff9fba" opacity=".7"/>
    <path d="M47 52q3-3 6 0-3 3-6 0z" fill="#ff8fae" ${K1}/><path d="M50 55v2M46 59q4 3 4-2q0 5 4 2" stroke="#6a5560" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <path d="M44 51l-10-2M44 53l-10 2M56 51l10-2M56 53l10 2" stroke="#b8a0a8" stroke-width=".8"/>
    ${o.kern !== false ? `<ellipse cx="50" cy="68" rx="4" ry="6" fill="#4a3a30" ${K1}/><path d="M48 64l2 8" stroke="#e8dcc8" stroke-width="1.2"/>` : ""}
    <ellipse cx="42" cy="70" rx="5" ry="4" fill="#ffd0dc" ${K1}/><ellipse cx="58" cy="70" rx="5" ry="4" fill="#ffd0dc" ${K1}/>
    <ellipse cx="36" cy="86" rx="6" ry="3.4" fill="#ffd0dc" ${K1}/><ellipse cx="64" cy="86" rx="6" ry="3.4" fill="#ffd0dc" ${K1}/>
    <path d="M30 30q8-10 20-11" stroke="#ffffff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>${o.extra || ""}`; };
  // Laufrad
  const laufrad = () => `<path d="M30 90l20-40 20 40" fill="none" stroke="#c9b8d8" stroke-width="5"/><g class="hm-rad" style="transform-origin:50px 46px"><circle cx="50" cy="46" r="34" fill="#f6eefc" stroke="#c9b8d8" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M50 46L${(50 + 31 * Math.cos(i * Math.PI / 6)).toFixed(1)} ${(46 + 31 * Math.sin(i * Math.PI / 6)).toFixed(1)}" stroke="#ddd0ea" stroke-width="2"/>`).join("")}</g><circle cx="50" cy="46" r="5" fill="#c9b8d8" ${K1}/><g transform="translate(34 46) scale(.32)">${hamster(1, { kern: false })}</g>`;
  // Hamsterhäuschen aus Holz mit rundem Eingang
  const haeuschen = () => `<path d="M14 86V48l36-26 36 26v38z" fill="#f4dcc0" ${K}/><path d="M8 50l42-32 42 32" fill="none" stroke="#e8a8b8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="66" r="14" fill="#5a4048" ${K1}/><circle cx="74" cy="54" r="6" fill="#5a4048" ${K1}/><g transform="translate(36 52) scale(.28)">${hamster(3, { kern: false })}</g>`;
  // Tunnelröhren in Pastell
  const tunnel = () => `<path d="M8 70q0-34 34-34h16q34 0 34 34" fill="none" stroke="#c8dcff" stroke-width="20" stroke-linecap="round"/><path d="M8 70q0-34 34-34h16q34 0 34 34" fill="none" stroke="#ffffff" stroke-width="4" opacity=".5" stroke-linecap="round"/>${[[8, 76], [92, 76]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#a8c0ec" ${K1}/><ellipse cx="${x}" cy="${y}" rx="7" ry="3.4" fill="#5a4048"/>`).join("")}<g transform="translate(70 56) scale(.22)">${hamster(0, { kern: false })}</g>`;
  // Kletterbrücke aus Holzstäbchen
  const bruecke = () => `<path d="M8 70q42-34 84 0" fill="none" stroke="#c99a64" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const x = 14 + i * 9, y = 70 - Math.sin((i + .5) / 9 * Math.PI) * 26; return `<rect x="${x - 3}" y="${y - 6}" width="6" height="14" rx="2" fill="#e8c090" ${K1}/>`; }).join("")}<g transform="translate(34 18) scale(.3)">${hamster(5, { zu: true, kern: false })}</g>`;
  // Körnerschale und Sonnenblumenkerne
  const koerner = () => `<path d="M16 62h68q-4 22-34 22T16 62z" fill="#ffd8e4" ${K}/><ellipse cx="50" cy="62" rx="34" ry="8" fill="#e8c890" ${K1}/>${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${24 + (i * 13) % 52}" cy="${58 + (i % 3) * 3}" rx="3" ry="4.6" fill="${i % 2 ? "#4a3a30" : "#c89a5a"}" transform="rotate(${i * 30} ${24 + (i * 13) % 52} ${58 + (i % 3) * 3})"/>`).join("")}<path d="M50 50q-10-20 0-34 10 14 0 34" fill="#ffd23a" ${K1}/>`;
  // Wasserflasche am Gitter
  const flasche = () => `${[20, 36, 52, 68, 84].map(x => `<path d="M${x} 8v84" stroke="#d8d0dc" stroke-width="2"/>`).join("")}<rect x="38" y="12" width="24" height="52" rx="10" fill="#cfeaff" fill-opacity=".85" ${K}/><path d="M40 34h20v20q0 8-10 8t-10-8z" fill="#8ac8f0" opacity=".7"/><rect x="40" y="8" width="20" height="8" rx="3" fill="#ffc4d6" ${K1}/><path d="M50 64v16" stroke="#9aa3b1" stroke-width="4"/><circle cx="50" cy="82" r="2.6" fill="#8ac8f0"/>`;
  // Heu und Kuschelnest
  const heu = () => `${Array.from({ length: 22 }, (_, i) => `<path d="M${14 + (i * 17) % 72} ${84 - (i % 5) * 4}q${(i % 2 ? 1 : -1) * 10} -${20 + (i % 4) * 6} ${(i % 3) * 6 - 6} -${30 + (i % 4) * 6}" stroke="${i % 2 ? "#e8c870" : "#d4b058"}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("")}`;
  const herzchen = () => `${[[34, 40, 12, "#ffc4d6"], [64, 36, 9, "#e2d0ff"], [54, 66, 11, "#c8dcff"]].map(([x, y, r, c]) => `<path class="bob" d="M${x} ${y + r}c-${r * 1.4}-${r}-${r * 1.4}-${r * 2}-${r * .5}-${r * 2}c${r * .3} 0 ${r * .5} ${r * .3} ${r * .5} ${r * .3}s${r * .2}-${r * .3} ${r * .5}-${r * .3}c${r * .9} 0 ${r * .9} ${r}-${r * .5} ${r * 2}z" fill="${c}" ${K1}/>`).join("")}`;
  // zwei kuschelnde Hamster
  const kuscheln = () => `<g transform="translate(-2 22) scale(.6)">${hamster(0, { zu: true, kern: false })}</g><g transform="translate(40 22) scale(.6)">${hamster(4, { zu: true, kern: false })}</g><path d="M50 20c-5-4-5-9-1.6-9 1 0 1.6 1 1.6 1s.6-1 1.6-1c3.4 0 3.4 5-1.6 9z" fill="#ff8fae" ${K1}/>`;
  // Nest als Ziel
  const nest = () => `<ellipse cx="50" cy="60" rx="36" ry="18" fill="#f4e2c0" opacity=".85"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${18 + (i * 9) % 64} ${66 - (i % 3) * 4}q${i % 2 ? 6 : -6} -8 ${i % 2 ? 12 : -12} -4" stroke="#e0c890" stroke-width="2" fill="none"/>`).join("")}<ellipse cx="50" cy="58" rx="20" ry="8" fill="#ffe8f0"/>`;
  return { PASTELL, hamster, laufrad, haeuschen, tunnel, bruecke, koerner, flasche, heu, herzchen, kuscheln, nest };
})();
