// ---------- Idas Welt, Brettspiele Level 3: „Maskenball der Käfer“ ----------
// Rote Holz-Marienkäfer (kreisrunde Kuppeln, fünf bunte Stifte, jeder Käfer mit eigener Farbmischung), Ameisen, gedeckter Tisch, Spielplan mit Drehpfeil,
// bunte Punkt-Stäbchen, Ballmasken, Lampions, Wiese als Ballsaal.
const KAEFER = (() => {
  const K = `stroke="#2a1e18" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#2a1e18" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const PUNKTE = ["#ffd23a", "#2b6ae0", "#3aa84a", "#ffffff", "#8b5cf6", "#ff8a1a", "#ff8fc8", "#4fd1c5"];
  // Marienkäfer wie im Spiel: von oben kreisrunde rote Holzkuppel, vorn schwarzes Gesicht mit zwei weißen Augen,
  // keine Fühler und Beine, fünf bunte Holzstifte als Punkte (jeder Käfer mit eigener Farbmischung)
  const MISCHUNG = [[0, 1, 2, 5, 6], [1, 3, 4, 0, 2], [2, 5, 7, 6, 1], [3, 0, 6, 7, 4], [4, 2, 1, 3, 7], [5, 6, 0, 4, 3], [6, 7, 3, 1, 5], [7, 4, 5, 2, 0]];
  const kaefer = (n = 0, s = 1, x = 0, y = 0) => { const m = MISCHUNG[n % MISCHUNG.length];
    return `<g transform="translate(${x} ${y}) translate(50 50) scale(${s}) translate(-50 -50)">
    <ellipse cx="52" cy="86" rx="32" ry="5" fill="#00000026"/>
    <circle cx="51" cy="53" r="35" fill="#a81218" ${K}/><circle cx="50" cy="50" r="35" fill="#e0242a" ${K}/>
    <circle cx="50" cy="50" r="35" fill="url(#kfglanz)"/>
    <path d="M22 70a35 35 0 0 0 56 0q-28 10-56 0z" fill="#1d1416" ${K1}/>
    <ellipse cx="40" cy="74" rx="5" ry="3.6" fill="#ffffff"/><ellipse cx="60" cy="74" rx="5" ry="3.6" fill="#ffffff"/><circle cx="41" cy="74.6" r="2" fill="#1d1416"/><circle cx="59" cy="74.6" r="2" fill="#1d1416"/>
    ${[[36, 34], [64, 34], [50, 46], [34, 56], [66, 56]].map(([px, py], i) => { const c = PUNKTE[m[i]];
      return `<circle cx="${px + 1}" cy="${py + 2.4}" r="6.4" fill="#00000040"/><circle cx="${px}" cy="${py + 1.6}" r="6" fill="color-mix(in srgb, ${c} 70%, #000)" ${K1}/><circle cx="${px}" cy="${py - .6}" r="6" fill="${c}" ${K1}/><circle cx="${px - 2}" cy="${py - 2.6}" r="1.8" fill="#ffffff" opacity=".6"/>`; }).join("")}
    <path d="M26 36q6-16 22-20" stroke="#ffffff" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/></g>`; };
  document.querySelector("svg defs").insertAdjacentHTML("beforeend", `<radialGradient id="kfglanz" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff" stop-opacity=".28"/><stop offset=".6" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity=".18"/></radialGradient>`);
  // Ameise von der Seite (läuft nach rechts)
  const ameise = (x = 50, y = 56, s = 1) => `<g transform="translate(${x} ${y}) scale(${s}) translate(-50 -56)">
    ${[34, 46, 56].map((lx, i) => `<path d="M${lx + 4} 58l${-6 + i * 2} 14M${lx + 4} 58l${4 + i * 2} 14" stroke="#2a1e18" stroke-width="2" stroke-linecap="round"/>`).join("")}
    <ellipse cx="28" cy="54" rx="14" ry="10" fill="#4a2a1e" ${K1}/><ellipse cx="48" cy="54" rx="8" ry="6" fill="#4a2a1e" ${K1}/><circle cx="64" cy="48" r="9" fill="#4a2a1e" ${K1}/>
    <path d="M68 40q4-10 12-12M64 40q0-10 4-14" stroke="#2a1e18" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="67" cy="46" r="2.4" fill="#ffffff"/><circle cx="67.6" cy="46.4" r="1.2" fill="#2a1e18"/>
    <path d="M66 53q3 2 6 0" stroke="#ffffff" stroke-width="1.2" fill="none"/><ellipse cx="24" cy="50" rx="5" ry="2.6" fill="#ffffff" opacity=".25"/></g>`;
  const ameisenreihe = () => [10, 40, 70].map((x, i) => ameise(x + 14, 60 - (i % 2) * 6, .42)).join("") + `<path d="M4 76q46-8 92 0" stroke="#7a5a3a" stroke-width="2" stroke-dasharray="3 4" fill="none"/>`;
  // gedeckter Tisch (Tableau): Blatt als Tischdecke, kleine Teller und Becher
  const tisch = () => `<path d="M10 52q40-30 80 0-40 30-80 0z" fill="#7cc84a" ${K}/><path d="M10 52h80M30 40l8 12M50 34v18M70 40l-8 12M30 64l8-12M50 70V52M70 64l-8-12" stroke="#5aa83a" stroke-width="1.6"/>
    ${[[30, 46], [50, 42], [70, 46], [40, 60], [60, 60]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.4" fill="#ffffff" ${K1}/><circle cx="${x}" cy="${y - 1}" r="2" fill="${PUNKTE[i]}"/>`).join("")}
    <rect x="46" y="22" width="8" height="10" rx="2" fill="#ffd23a" ${K1}/><path d="M54 25q4 0 4 3t-4 3" fill="none" stroke="#2a1e18" stroke-width="1.2"/>`;
  // Spielplan mit Drehpfeil
  const drehpfeil = () => `<circle cx="50" cy="52" r="34" fill="#fff4dc" ${K}/>${PUNKTE.slice(0, 8).map((c, i) => `<path d="M50 52L${50 + 34 * Math.cos(i * Math.PI / 4)} ${52 + 34 * Math.sin(i * Math.PI / 4)}A34 34 0 0 1 ${50 + 34 * Math.cos((i + 1) * Math.PI / 4)} ${52 + 34 * Math.sin((i + 1) * Math.PI / 4)}z" fill="${c}" opacity=".85"/>`).join("")}<circle cx="50" cy="52" r="34" fill="none" ${K}/>
    <g class="kf-dreh"><path d="M50 52L50 24" stroke="#2a1e18" stroke-width="4" stroke-linecap="round"/><path d="M44 28l6-10 6 10z" fill="#2a1e18"/></g><circle cx="50" cy="52" r="5" fill="#e0242a" ${K1}/>`;
  // Punkt-Stäbchen (runde Holzstäbchen) in allen Farben
  const staebchen = () => `${PUNKTE.map((c, i) => `<g transform="rotate(${-30 + i * 9} 50 70)"><rect x="${22 + i * 7}" y="${32 + (i % 3) * 4}" width="6" height="34" rx="3" fill="${c}" ${K1}/><ellipse cx="${25 + i * 7}" cy="${32 + (i % 3) * 4}" rx="3" ry="1.6" fill="#ffffff" opacity=".5"/></g>`).join("")}<ellipse cx="50" cy="80" rx="30" ry="6" fill="#c9935a" ${K1}/>`;
  // Ballmaske mit Feder
  const maske = (c = "#8b5cf6") => `<path d="M14 48q4-14 18-12 10 2 18 8 8-6 18-8 14-2 18 12-2 16-16 16-10 0-20-8-10 8-20 8-14 0-16-16z" fill="${c}" ${K}/><ellipse cx="34" cy="50" rx="8" ry="5" fill="#ffffff"/><ellipse cx="66" cy="50" rx="8" ry="5" fill="#ffffff"/>
    ${[22, 40, 60, 78].map(x => `<circle cx="${x}" cy="${x < 50 ? 44 : 44}" r="1.6" fill="#ffd23a"/>`).join("")}<path d="M80 36q10-24 4-30-8 10-6 30" fill="#ff8fc8" ${K1}/><path d="M80 34l4-24" stroke="#ffffff" stroke-width="1" opacity=".7"/><path d="M84 60l6 26" stroke="#c9a032" stroke-width="3" stroke-linecap="round"/>`;
  const lampions = () => `<path d="M4 20q46 18 92 0" stroke="#3aa84a" stroke-width="2" fill="none"/>${[[20, "#ff8a1a"], [50, "#ff8fc8"], [80, "#ffd23a"]].map(([x, c], i) => `<path d="M${x} ${24 + (i === 1 ? 6 : 0)}v6" stroke="#2a1e18" stroke-width="1.4"/><ellipse cx="${x}" cy="${44 + (i === 1 ? 6 : 0)}" rx="11" ry="14" fill="${c}" ${K1}/><path d="M${x - 11} ${44 + (i === 1 ? 6 : 0)}h22M${x} ${30 + (i === 1 ? 6 : 0)}v28" stroke="#00000030" stroke-width="1.4"/><circle cx="${x}" cy="${44 + (i === 1 ? 6 : 0)}" r="4" fill="#fff6a0" opacity=".8"/>`).join("")}${[[30, 78, "#e0242a"], [64, 82, "#3aa84a"]].map(([x, y, c]) => `<path d="M${x} ${y}l4 4-4 4-4-4z" fill="${c}"/>`).join("")}`;
  const pilz = () => `<path d="M40 86q-2-22 4-30h12q6 8 4 30z" fill="#fff4e0" ${K}/><path d="M14 58q0-34 36-34t36 34q-36 10-72 0z" fill="#e0242a" ${K}/>${[[30, 44, 5], [52, 34, 6], [70, 46, 4.4], [44, 52, 3.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff"/>`).join("")}`;
  const wiese = () => `${[14, 26, 40, 54, 68, 82].map((x, i) => `<path d="M${x} 88q${i % 2 ? 4 : -4}-26 ${i % 2 ? 2 : -2}-${40 + (i % 3) * 8}" stroke="#4f9a32" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="30" cy="40" r="6" fill="#ffffff" ${K1}/><circle cx="30" cy="40" r="2.4" fill="#ffd23a"/><circle cx="70" cy="34" r="6" fill="#ff8fc8" ${K1}/><circle cx="70" cy="34" r="2.4" fill="#ffd23a"/>`;
  return { PUNKTE, kaefer, ameise, ameisenreihe, tisch, drehpfeil, staebchen, maske, lampions, pilz, wiese };
})();
