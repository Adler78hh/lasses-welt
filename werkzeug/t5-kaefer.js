// ---------- Idas Welt, Brettspiele Level 3: „Maskenball der Käfer“ ----------
// Rote Holz-Marienkäfer (alle rot, Punkte je Käfer in einer eigenen Farbe), Ameisen, gedeckter Tisch, Spielplan mit Drehpfeil,
// bunte Punkt-Stäbchen, Ballmasken, Lampions, Wiese als Ballsaal.
const KAEFER = (() => {
  const K = `stroke="#2a1e18" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`, K1 = `stroke="#2a1e18" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  const PUNKTE = ["#ffd23a", "#2b6ae0", "#3aa84a", "#ffffff", "#8b5cf6", "#ff8a1a", "#ff8fc8", "#4fd1c5"];
  // Marienkäfer von oben, Kopf oben
  const kaefer = (p = "#ffd23a", s = 1, x = 0, y = 0, dreh = 0) => `<g transform="translate(${x} ${y}) rotate(${dreh} 50 52) translate(50 52) scale(${s}) translate(-50 -52)">
    <ellipse cx="51" cy="88" rx="26" ry="4" fill="#00000026"/>
    <path d="M40 18q-6-10-12-10M60 18q6-10 12-10" stroke="#2a1e18" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="28" cy="8" r="2.6" fill="#2a1e18"/><circle cx="72" cy="8" r="2.6" fill="#2a1e18"/>
    ${[[24, 44], [20, 58], [24, 72], [76, 44], [80, 58], [76, 72]].map(([lx, ly]) => `<path d="M${lx < 50 ? lx + 8 : lx - 8} ${ly}L${lx} ${ly + 4}" stroke="#2a1e18" stroke-width="3" stroke-linecap="round"/>`).join("")}
    <ellipse cx="50" cy="56" rx="28" ry="31" fill="#b8161c" ${K}/><ellipse cx="50" cy="54" rx="27" ry="30" fill="#e0242a"/>
    <path d="M50 26v58" stroke="#2a1e18" stroke-width="2.2"/>
    <path d="M32 18q18-14 36 0l-2 10H34z" fill="#2a1e18" ${K1}/><circle cx="42" cy="21" r="3" fill="#ffffff"/><circle cx="58" cy="21" r="3" fill="#ffffff"/><circle cx="42" cy="21.6" r="1.4" fill="#2a1e18"/><circle cx="58" cy="21.6" r="1.4" fill="#2a1e18"/>
    ${[[37, 40, 6], [63, 40, 6], [34, 60, 5.4], [66, 60, 5.4], [40, 76, 4.6], [60, 76, 4.6]].map(([px, py, r]) => `<circle cx="${px}" cy="${py}" r="${r}" fill="${p}" ${K1}/><circle cx="${px - r * .3}" cy="${py - r * .35}" r="${r * .3}" fill="#ffffff" opacity=".55"/>`).join("")}
    <path d="M30 36q4-10 14-12" stroke="#ffffff" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/></g>`;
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
