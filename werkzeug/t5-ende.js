
// ===================== Idas Welt, Teil B (am Ende, nach Lasses Taschenmonster-Einbau) =====================
{
  // ---------- Idas Kinderzimmer: Lasses Wandbilder, dazu Papa Sören, Mama Anna, Arne und Matze je einmal ----------
  const kz = THEMES.familie.levelScenes[0], ex = EXTRA_WALLS[kz.name] || [];
  delete EXTRA_WALLS[kz.name];
  const rosa = IDA5.padTile("#ffe3f1", "#f2b6d3");
  kz.wall = feierWalls([() => teddy, doll, ...ex], () => [portrait(SOEREN, "#ffe3f1", "#f2b6d3"), portrait(ANNA, "#ffe3f1", "#f2b6d3"), ...IDA5.onkel(rosa)]);
  kz.i5own = true;

  // ---------- Alle Schauplätze von Idas Welt: Ida statt Lasse, Arne und Matze je einmal pro Level ----------
  const scenes = new Set();
  WORLDS.forEach(w => { const T = THEMES[w.theme]; if (!T || w.custom) return; (T.levelScenes || T.scenes || []).forEach(s => s && scenes.add(s)); });
  const done = new Set();
  for (const S of scenes) {
    if (S.lasse && LASSE[S.lasse] && !done.has(S.lasse)) { LASSE[S.lasse] = IDA5.idaify(LASSE[S.lasse]); done.add(S.lasse); }
    if (S.i5own) continue;
    const ex = EXTRA_WALLS[S.name], share = (typeof EXTRA_SHARE !== "undefined" && EXTRA_SHARE[S.name]) || 4, base = S.wall;
    delete EXTRA_WALLS[S.name];
    const wall0 = ex ? (x, y) => pick(x, y, 77, 10) < share ? ex[pick(x, y, 78, ex.length)](x, y) : base(x, y) : base;
    const tile = S.name.startsWith("Duplo") ? (inner) => svgT(`${duploBrick("#ffcd03")}${inner}`) : IDA5.padTile("#fff7ec", "#e4cfb4");
    S.wall = feierWalls([wall0], () => IDA5.onkel(tile));
  }
  LASSE.avatar = LASSE.fussball = LASSE.neutral = LASSE.ida;

  // ---------- Weltkarte: Welten-Symbole in Rosenholz (Altrosa) statt Rot; Farbverläufe bekommen eigene Kennungen ----------
  { const ROSENHOLZ = "#b86b7e";
    WORLDS.forEach((W, i) => { if (W.custom || W.theme === "pokemon" || W.theme === "familie") return; const T = THEMES[W.theme];
      const id = T.mapIcon || (T.box === "kiste" ? "welt" : T.box), sym = document.getElementById(id); if (!sym) return;
      let h = sym.outerHTML.replace(/^<symbol id="[^"]+"/, `<symbol id="i5weltsym-${i}"`).replace(/#e2402f|#e3000b|#e3350d|#ef4b4b|#e0242a|#d8262e/gi, ROSENHOLZ).replace(/#9a0b0c|#a81218|#b8181f/gi, "#8e4a5a");
      h = h.replace(/id="(fg\d+|hg\d+|hk\d+)"/g, `id="$1-k${i}"`).replace(/url\(#(fg\d+|hg\d+|hk\d+)\)/g, `url(#$1-k${i})`);
      document.querySelector("svg defs").insertAdjacentHTML("beforeend", h); T.mapIcon = `i5weltsym-${i}`; }); }
  // Idas Kinderzimmer: der Bauklotz auf der Weltkarte in Rosa statt Blau
  WORLDS.forEach((W, i) => { if (W.theme !== "familie") return; const T = THEMES.familie, sym = document.getElementById(T.mapIcon || T.box); if (!sym) return;
    document.querySelector("svg defs").insertAdjacentHTML("beforeend", sym.outerHTML.replace(/^<symbol id="[^"]+"/, `<symbol id="i5weltsym-${i}"`)
      .replace("#134650", "#c8609a").replace("#1f6b78", "#f28dbb"));
    T.mapIcon = `i5weltsym-${i}`; });

  // ---------- Startbild: Ida ----------
  const baseRP = renderPlayers;
  renderPlayers = function () { baseRP(); const h = document.getElementById("hero"); if (h) { h.classList.remove("family"); h.innerHTML = LASSE.ida; } };

  // ---------- Weltkarte: Arne und Matze, die beiden Onkel, stehen bei Welt 2 (wo bei Lasse Mama Anna steht) ----------
  // Arne ist der Auslöser fürs Lösungsbuch: im Cheat-Profil 3 Sekunden gedrückt halten
  mapDeco = function (shown, open, pts) {
    if (!pts || !pts[1]) return "";
    const left = pts[1][0] < 50;
    return [[ARNE_FULL, "ARNE"], [MATZE_FULL, "MATZE"]].map(([svg, id], k) => {
      const x = pts[1][0] + (left ? 1 : -1) * (22 + k * 11), y = pts[1][1] + 22;
      return `<div class="mapdeco mapfig" data-who="${id}" style="left:${x}%;top:${y}px;width:46px;height:92px;animation-delay:${-(1 + k) * .7}s">${mapIds(svg.replace("<svg ", '<svg overflow="visible" '), "map1" + k)}</div>`; }).join("");
  };
  if (screen === "players") renderPlayers();
}
