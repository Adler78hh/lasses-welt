/* node bilder.js <zielordner> <teil> <teile>   oder   node bilder.js <zielordner> zeiten 1.5 20 …
   oder   node bilder.js <zielordner> bereich <erstes Bild> <letztes Bild + 1> */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [, , ziel, a, ...r] = process.argv; fs.mkdirSync(ziel, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", (e) => { console.error("FEHLER", e.message); process.exitCode = 1; });
  await p.goto("file://" + path.join(__dirname, "film.html") + "#aus"); await p.evaluate(() => FILM.bereit);
  const bild = async (t, n) => { const d = await p.evaluate((t) => { FILM.male(t); return document.getElementById("c").toDataURL("image/jpeg", .95); }, t); fs.writeFileSync(path.join(ziel, n), Buffer.from(d.split(",")[1], "base64")); };
  if (a === "zeiten") for (const t of r) await bild(+t, `t${t}.jpg`);
  else if (a === "bereich") for (let i = +r[0]; i < +r[1]; i++) await bild(i / 24, String(i).padStart(5, "0") + ".jpg");
  else { const { D, F, k } = await p.evaluate(() => ({ D: FILM.DAUER, F: FILM.FPS, k: FILM.klang })); if (a === "0") fs.writeFileSync(path.join(ziel, "klang.json"), JSON.stringify({ dauer: D, klang: k }));
    const n = Math.round(D * F), q = Math.ceil(n / +r[0]); for (let i = q * +a; i < Math.min(n, q * (+a + 1)); i++) await bild(i / F, String(i).padStart(5, "0") + ".jpg"); }
  await b.close();
})();
