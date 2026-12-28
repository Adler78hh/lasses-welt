# Idas Welt: Grundlage ist Lasses Welt (Teil 1, index.html) mit Rahmen, Weltkarte, Knöpfen und Schauplätzen von Lasse.
# Ida (8 Jahre) im Zeichenstil von Lasse, Arne und Matze als Onkel (je einmal pro Level an der Wand),
# 60 leichte Level aus Microban I, II und III (6 je Welt, nach Bestwert sortiert).
# Welten 1–6 und 10 schlicht (t5.js), 7 Duplo, 8 Taschenmonster, 9 Idas Kinderzimmer aus Lasses Welt (t5-lasse.js),
# am Ende Ida statt Lasse und die Onkel in allen Schauplätzen (t5-ende.js).
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(D, "../index.html")
OUT = os.path.join(D, "../idas-welt/index.html")
LV = json.load(open(os.path.join(D, "t5-levels.json")))
s = open(SRC, encoding="utf-8").read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (a[:70], c); s = s.replace(a, b)

# ---- Kopf, Titel, Spielstand ----
rep('<meta name="theme-color" content="#2a6ae0">', '<meta name="theme-color" content="#ff8fb1">')
rep('<meta name="apple-mobile-web-app-title" content="Lasses Welt">', '<meta name="apple-mobile-web-app-title" content="Idas Welt">')
rep('<link rel="apple-touch-icon" href="icon-192.png">', '<link rel="apple-touch-icon" href="icon-192.png?v=2">')
rep('<link rel="icon" href="icon-192.png">', '<link rel="icon" href="icon-192.png?v=2">')
rep("<title>Lasses Welt</title>", "<title>Idas Welt</title>")
import re as _re
_h1 = _re.search(r'<h1 class="logo".*?</h1>', s).group(0)  # Lasses gestalteter Schriftzug -> Idas schlichte Überschrift
rep(_h1, "<h1>Idas Welt</h1>")
rep('<h2 id="map-title">Lasse<small>', '<h2 id="map-title">Ida<small>')
rep("Level: Microban von David W. Skinner, frei weitergegeben mit Nennung des Autors.", "Level: Microban I, II und III von David W. Skinner, frei weitergegeben mit Nennung des Autors.")
rep('const STORE = "lasses-welt-v1";', 'const STORE = "idas-welt-v1";')
rep('let store = { players: [{ id: "lasse", name: "Lasse", solved: {}, seen: 1 }], current: null };', 'let store = { players: [{ id: "ida", name: "Ida", solved: {}, seen: 1 }], current: null };')
rep('${p.id === "lasse" ? "" :', '${p.id === "ida" ? "" :')
# Lasses Umrechnung alter Spielstände (9 Level je Welt) gilt hier nicht
rep("if (!store.v6) {", "if (false) {")

# ---- Startseite und Weltkarte: Grautöne, Pink und sehr dunkles Fuchsia ----
rep('const DEFAULT_PAL = { "--bg": "#dcecff", "--bg-2": "#f3f8ff", "--ink": "#4a3728", "--muted": "#6a7fa8", "--accent": "#2a6ae0", "--accent-dark": "#1a4bae", "--soft": "#e3edff", "--edge": "#c9daf5",',
    'const DEFAULT_PAL = { "--bg": "#e4e1e4", "--bg-2": "#f7f5f7", "--ink": "#3a3439", "--muted": "#7a7178", "--accent": "#6e0f4c", "--accent-dark": "#430630", "--soft": "#f6dce8", "--edge": "#d6cbd2",')
k = s.index("</style>")
s = s[:k] + """/* Idas Welt: Startseite und Weltkarte in Grau, Pink und dunklem Fuchsia */
html { background: #dcd8dc; }
body[class=""] { background: radial-gradient(60% 40% at 12% 4%, #f8d3e3 0%, transparent 70%), radial-gradient(55% 40% at 95% 30%, #ffffff 0%, transparent 70%),
  radial-gradient(70% 45% at 30% 100%, #ead0dd 0%, transparent 70%), linear-gradient(#efecef, #dcd8dc); background-attachment: scroll; min-height: 100vh; }
body[class=""] .title h1 { color: #6e0f4c; text-shadow: 0 3px 0 #f2b8d0; }
body[class=""] .player .face { background: #f6dce8; }
body[class=""] .world button, body.mapmode .world button { box-shadow: 0 6px 0 #c9bcc4, 0 10px 24px #6e0f4c1f; }
body[class=""] .world .wname, body.mapmode .world .wname { color: #430630; }
body[class=""] .world.current button::after, body.mapmode .world.current button::after { border-color: #c2187a; }
body[class=""] .topbar h2, body.mapmode .topbar h2 { color: #6e0f4c; }
/* Weltkarte als Landkarte in Idas Farben, Ton in Ton: graues Meer, zart rosa Inseln, gedämpftes Altrosa an den Küsten */
body.mapmode { --sea: #dcd6db; --sea-light: #e4dde2; --wave: #ebe5e9; --wave-dark: #cac0c7; --land: #ecdfe6; --land-2: #e2cdd8; --shore: #c49ab2; --bridge: #f2e9ee;
  background: radial-gradient(60% 40% at 12% 4%, #efd2e0 0%, transparent 70%), radial-gradient(55% 40% at 95% 60%, #e9e5e9 0%, transparent 70%), var(--sea); background-attachment: fixed; }
body.mapmode::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Cpath d='M10 20q6-6 12 0t12 0M70 65q6-6 12 0t12 0' fill='none' stroke='%23ebe5e9' stroke-width='2.2' stroke-linecap='round'/%3E%3Cpath d='M78 22q5-5 10 0M22 70q5-5 10 0' fill='none' stroke='%23cac0c7' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E"); }
""" + s[k:]

# Wolken auf der Weltkarte: rosa-graue Kontur statt Hellblau
a = s.index('<symbol id="wolke"'); b = s.index("</symbol>", a)
s = s[:a] + s[a:b].replace("#c7d6ee", "#d9bccb").replace("#eef4ff", "#f8e8ef") + s[b:]

# Werkzeugkoffer in Rosenholz (Altrosa) statt Rot, passend zu den Welten-Symbolen
a = s.index('<symbol id="werkzeugkoffer"'); b = s.index("</symbol>", a)
s = s[:a] + s[a:b].replace("#e2402f", "#b86b7e").replace("#f2604a", "#c98393") + s[b:]

# Buchstaben-Klötze I, D, A im Kinderzimmer: kräftig, aber gebrochen (Petrol, Fuchsia, Moos, Kürbis)
a = s.index('<symbol id="klotz-I"'); b = s.index("</symbol>", s.index('<symbol id="klotz-I2"'))
k = s[a:b]
for x, y in [("#078bc9", "#1f6b78"), ("#05608c", "#134650"), ("#c870a0", "#c2387a"), ("#8f4a72", "#8a2356"), ("#bbe90b", "#6f7f2e"), ("#86a808", "#4a561c"), ("#ffa70b", "#d4711f"), ("#c27a00", "#9a4f12")]:
    k = k.replace(x, y)
s = s[:a] + k + s[b:]

# Lösungsbuch: Auslöser ist Arne auf der Weltkarte (statt Mama Anna)
rep('.mapfig[data-who="ANNA"] { pointer-events: auto;', '.mapfig[data-who="ARNE"] { pointer-events: auto;')
rep('''const t = e.target.closest('[data-who="ANNA"], .lb-spot');''', '''const t = e.target.closest('[data-who="ARNE"], .lb-spot');''')

# (Siegkarte nach 1,5 s kommt seit dem Jubel-Einbau direkt aus Lasses Welt)
# Duplo-Stein: ohne eigene Farbe Fuchsia statt Knallrot (Kopfzeile, Siegkarte)
a = s.index('<symbol id="duplostein"'); b = s.index("</symbol>", a)
s = s[:a] + s[a:b].replace("var(--c1, #e3000b)", "var(--c1, #c2387a)").replace("var(--c2, #9a0b0c)", "var(--c2, #8a2356)") + s[b:]

# ---- Level: 10 Welten mit je 6 Leveln, kein Einstiegslevel von Lasse, kein Bonus-Garten ----
i = s.index("const WORLD_LEVELS = "); j = s.index("\n", i)
s = s[:i] + "const WORLD_LEVELS = " + json.dumps([[{"n": l["n"], "m": l["m"]} for l in LV[w * 6:w * 6 + 6]] for w in range(10)], ensure_ascii=False) + ";" + s[j:]
rep('WORLD_LEVELS[0][0] = { n: "Lasse 1",', '// (kein eigenes Einstiegslevel) WORLD_LEVELS[0][0] = { n: "Lasse 1",')
# Überraschung am Ende: Lasses großes Bonus-Level (Nr. 155) wird zu Idas Garten (t5-garten.js)
GARTEN_OPT = re.search(r'"10-0": (\d+)', s).group(1); GARTEN_SOL = re.search(r'"10-0":"([^"]+)"', s).group(1)
rep("const feierWalls = (decor, people) => { let ref = null, plan = null;", "const FEIER_DECOR = [];\nconst feierWalls = (decor, people) => { FEIER_DECOR.push(decor); let ref = null, plan = null;")
i = s.index("const OPTIMAL = "); j = s.index("\n", i)
s = s[:i] + "const OPTIMAL = " + json.dumps({f"{w}-{k}": LV[w * 6 + k]["opt"] for w in range(10) for k in range(6)} | {"10-0": int(GARTEN_OPT)}) + ";" + s[j:]

# ---- Welten von Idas Welt ----
s, k = re.subn(r'const theme = \[[^\]]*\]\[i\] \|\| "neutral";', 'const theme = ["i5w1", "i5w2", "i5w3", "i5w4", "i5w5", "i5w6", "lego", "pokemon", "familie", "i5w10", "garten"][i] || "neutral";', s); assert k == 1
rep("bonus: i === 10, name: (THEMES[theme] && THEMES[theme].worldName) || [", 'bonus: i === 10, name: ["Warnowblick", "Bützow", "Dinosaurier", "Helden", "Brettspiele", "Prinzessin", "Duplo", "Taschenmonster", "Idas Kinderzimmer", "Ohana", "Idas Garten"][i] || [')

# ---- Ida, schlichte Welten, Welten aus Lasses Welt (vor dem Aufbau der Designs), Abschluss am Ende ----
A = "const I5_FEIER_START = FEIER_DECOR.length;\n" + open(os.path.join(D, "t5.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-weihnacht.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-mini.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-w12.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-w3.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-hunde.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-figuren.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-schnecke.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-kaefer.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-hubi.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-w456.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-ohana.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-hamster.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-lasse.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-garten.js"), encoding="utf-8").read() + "\n"
rep("// ---------- versteckte Welt für eigene Level ----------", A + "// ---------- versteckte Welt für eigene Level ----------")
k = s.index('<script>if ("serviceWorker" in navigator)'); k = s.rindex("</script>", 0, k)
s = s[:k] + open(os.path.join(D, "t5-ende.js"), encoding="utf-8").read() + "\n" + open(os.path.join(D, "t5-anim.js"), encoding="utf-8").read() + s[k:]

# ---- Lösungsbuch: die Lösungen dieses Spiels, über den Levelnamen den Leveln zugeordnet ----
SOL = json.dumps({**{l["n"]: l["sol"] for l in LV}, 155: GARTEN_SOL}, ensure_ascii=False)
s, k = re.subn(r"const LOESUNGEN = \{[^\n]*?\};", lambda m: f"const LOESUNGEN_N = {SOL};\nconst LOESUNGEN = new Proxy({{}}, {{ get: (_, k) => {{ const [w, l] = String(k).split(\"-\").map(Number), lv = WORLDS[w] && WORLDS[w].levels[l]; return lv ? LOESUNGEN_N[lv.n] : undefined; }} }});", s)
assert k == 1, "Lösungsbuch nicht gefunden"
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w", encoding="utf-8").write(s)
print("geschrieben", OUT, len(s))
