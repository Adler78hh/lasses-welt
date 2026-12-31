# Übergabe: Sokoban-Spiele der Familie

Diese Datei fasst alles zusammen, was ein neuer Chat braucht, um an den Spielen weiterzuarbeiten.
Erste Nachricht im neuen Chat zum Beispiel: **„Lies `uebergabe/UEBERGABE.md` und arbeite danach weiter.“**

## Die Spiele

| Spiel | Ordner | Web-App | Vorschau in Claude |
|---|---|---|---|
| Lasses Welt (Teil 1) | `index.html` | https://adler78hh.github.io/lasses-welt/ | https://claude.ai/artifact/934pBrSNoQyKhwSwPCREDt |
| Lasses große Welt (Teil 2) | `grosse-welt/` | https://adler78hh.github.io/lasses-welt/grosse-welt/ | https://claude.ai/artifact/YbHsF1cWwRdrx9WGTuHp1h |
| Schristians Welt | `christians-welt/` | https://adler78hh.github.io/lasses-welt/christians-welt/ | https://claude.ai/artifact/N1f811HDJbVsYRGJp22efM |
| Schristians große Welt | `christians-grosse-welt/` | https://adler78hh.github.io/lasses-welt/christians-grosse-welt/ | https://claude.ai/artifact/WXKb9weUcaR3rnLW8dC28b |
| Idas Welt | `idas-welt/` | https://adler78hh.github.io/lasses-welt/idas-welt/ | https://claude.ai/artifact/1nvrSSJ4nBxGxAmVbQ8wCf |

Weitere Seiten: Übersicht aller Welten der Christian-Spiele https://claude.ai/artifact/5ywBJtudkXU6J8BDZZa9mz ·
Download-Seite https://claude.ai/artifact/Rx4FyxmazweiSnHAvez2Se (alle fünf Spiele) ·
Lösungsbuch https://claude.ai/artifact/7YRP6eXCUmSYjsqSM67Txq

Repository: GitHub `Adler78hh/lasses-welt`, Branch `main`, veröffentlicht über GitHub Pages.
Commits als `Adler78hh` mit der E-Mail des Kontoinhabers.

## Wichtige Absprachen

- **Immer nur das Spiel bearbeiten, um das es gerade geht.** Änderungen an Idas Welt, Christians Spielen oder Lasses Spielen
  niemals von selbst auf ein anderes Spiel übertragen. Lasses Welt (Teil 1) und Lasses große Welt (Teil 2) werden nur geändert,
  wenn ausdrücklich darum gebeten wird. Achtung: Idas Welt wird aus Lasses Welt gebaut (`build5.py`) und übernimmt deshalb
  Änderungen an `index.html` beim nächsten Bauen; ob Idas Welt die Änderung bekommen soll, vorher klären.
- Antworten auf Deutsch, am Ende Screenshots und Links.
- Wenn um Besprechen oder Warten gebeten wird: erst fragen, dann bauen.
- Jede Person höchstens einmal pro Level an der Wand (geprüft mit `werkzeug/check2.js`).
- Alle geschobenen Gegenstände in einem Level haben verschiedene Farben.
- Keine Schrift auf Wandkacheln, außer wo ein Schauplatz es erlaubt (`allowText`).
- Keine echten Markenlogos selbst zeichnen. Logos, die der Nutzer schickt, dürfen als Bild eingesetzt werden
  (z. B. Nacht des Wissens, PriMa).
- Idas Welt ist auf Lasses Welt aufgebaut (nicht auf Christians Spiel) und übernimmt Lasses Taschenmonster unverändert. Ausdrücklicher Wunsch.
- Lösungsbuch nur im Cheat-Profil. In Christians Spielen und Idas Welt kommen die Lösungen beim Bauen aus `t3-`, `t4-` bzw. `t5-levels.json` (über den Levelnamen zugeordnet).

## So werden die Spiele gebaut

Alle Werkzeuge liegen in `werkzeug/` (siehe auch `werkzeug/LIESMICH.md`).

1. `python3 werkzeug/build3.py` – baut **Schristians Welt** aus `grosse-welt/index.html` + `t3.js` + `t3.css`.
2. `python3 werkzeug/build4.py` – baut **Schristians große Welt** aus Schristians Welt + `t4.js` + `t4.css`.
3. `python3 werkzeug/build5.py` – baut **Idas Welt** aus **Lasses Welt** (`index.html`) + `t5.js` + `t5-w12.js` + `t5-w3.js` + `t5-hunde.js` + `t5-figuren.js` + `t5-w456.js` + `t5-lasse.js` + `t5-ende.js` (Level: `t5-levels.json`).
   Rahmen, Weltkarte, Knöpfe und Schauplätze 7–9 kommen direkt von Lasse; Lasses Datei selbst wird dabei nicht verändert.

`build3.py` ersetzt dabei den übernommenen Figuren-Code durch eigene Fantasie-Monster.
Änderungen an Christians Spielen also immer in `t3.js` (gilt für beide Christian-Teile) bzw. `t4.js`,
danach beide Bauschritte der Reihe nach ausführen.

Level: `t3-levels.json` (Schristians Welt), `t4-levels.json` (große Welt), jeweils
mit Bestwert und Lösung. Sammlungen: `microban1.json`, `microban2.json`, `microban3.json`. Löser: `solve.cpp`
(`g++ -O2 -o solve solve.cpp`, Level über stdin, Ende mit Leerzeile).

## Prüfen

Playwright ist nötig (`require('playwright')`).

```
node werkzeug/durchspiel3.js $PWD/christians-welt/index.html werkzeug/t3-levels.json
node werkzeug/durchspiel3.js $PWD/christians-grosse-welt/index.html werkzeug/t4-levels.json
node werkzeug/durchspiel3.js $PWD/idas-welt/index.html werkzeug/t5-levels.json
node werkzeug/check2.js $PWD/<ordner>/index.html
```

`durchspiel3.js` spielt jedes Level mit seiner Lösung durch (alle müssen „gewonnen“ melden).
`check2.js` prüft die Personen-Regeln (`"out": []` heißt in Ordnung).

## Veröffentlichen

1. In `<ordner>/sw.js` die erste Zeile auf einen neuen Cache-Namen setzen (z. B. `christians-welt-<md5 der index.html>`),
   damit Handys die neue Fassung laden.
2. Commit und `git push origin main`. GitHub Pages ist nach ein bis zwei Minuten aktuell.
3. Vorschau in Claude (und Download-Seite): Einzeldatei ohne Manifest-, Icon- und Service-Worker-Zeilen erzeugen
   (`grep -v 'rel="manifest"\|rel="apple-touch-icon"\|rel="icon"\|serviceWorker' <ordner>/index.html > datei.html`)
   und mit dem Artifact-Werkzeug unter der jeweiligen URL oben neu veröffentlichen.
4. Übersicht der Christian-Welten neu erzeugen: `werkzeug/overview.js` (Screenshots und `data.json`), danach
   `werkzeug/uebersicht-gen.py` mit `uebersicht-vorlage.html`. Im Skript den Ausgabeordner anpassen.

## Stand der Welten

**Lasses Welt (Teil 1)**, Änderungen Dezember 2026: Weltkarte als blaue Kinder-Landkarte (Ozean mit Wellen, Inseln und Landmassen,
Brücken, Schiff und Auto; `mapLand` in `index.html`, Farben über `body.mapmode`-Variablen, Gruppen in `MAP_GROUPS`).
Gefängnisinsel (Lego-Welt, Level 4): Güterzug nach Lasses Set (`GZ` in `index.html`: Diesellok, Kranwagen, Gefangenenwagen,
Flachwagen) fährt durchs Gleis und hängt als Wandbilder; Leiter und Lok von vorn entfernt.

**Schristians Welt / große Welt** (je 10 Welten × 6 Level):
1. Fußball & HSV: Schulhof-Kicker · Bolzplatz · Volksparkstadion · Bengalo Fankurve · Superbowl · Deutscher Meister 2037
2. Musikalische Hunde: Who Let The Dogs Out · Chihuahua · Claudia hat 'nen Schäferhund · Hundi · Young, Wild & Free · Time of Our Lives
3. Reihenendhaus: Renovieren · Einzug in Langenhorn · Garten anlegen · Gartenhaus · Grillabend · Hanf-Ecke
4. Bauernhof (nur 4-Kisten-Level, Scrabble HANF, HAND, HALS, HERZ, HAUT, NASE – Startbuchstaben so gesetzt, dass das Wort am Ende lesbar liegt)
5. Lego: Schiffe · Markt · City · Football · Farm-Simulator · Piepmatz
6. Pinguine: Kuschelecke · Zoo · Traum von der Antarktis
7. Urlaub: Kreta (Schilder „Doppelpups und Hitze“, „Daddy Package“) · Klong! auf Kreta · Schrein oder Grill · Fuerteventura · Gran Canaria? · Showabend mit Cats (Darsteller in Katzenkostümen)
8. Atschibella: Der letzte Lude · Biedermannplatz · Nacht des Wissens · Englischlehrerin · Hochzeit im Hafen · Party im weißen Zelt
9. Atributschi: Spieleabend · Gemeinsam kochen · Prost-Runde · Absacker · Jungle Party · Silvester in Dänemark
10. Enni: Duplo-Turm · Duplo-Bauernhof · Tanzparty · Spielplatz · Planschen · Gute Nacht

Teil 1 im Y2K-Look, Teil 2 im ruhigen Stil 2026 (Hemd und Chino, Strich-Symbole, Atelier, dunkler Modus).

**Idas Welt** (10 Welten × 6 Level aus Microban I, II, III, nach Bestwert sortiert, leichteste zuerst), gebaut auf **Lasses Welt (Teil 1)**:
gleicher Rahmen, gleiche Weltkarte und Knöpfe wie bei Lasse. Ida (8 J., blonder Bauernzopf, Grau und blasses Pink) im Zeichenstil von Lasse
(Lasses Körper, eigener Kopf; in Lasses Schauplätzen trägt sie Lasses Outfits). Arne und Matze als Onkel (je einmal pro Level an der Wand).
Welten mit eigenem Thema (Zeichenstil von Lasses Welt, Kacheln mit `pad`):
1. Warnowblick (`t5-w12.js`): An der Warnow · Weihnachten zu Haus (`t5-weihnacht.js`: Idas weiß-graues Zuhause, Fellkissen,
   Kamin unter dem Fernseher, silberner Hirsch, Adventskranz, Baum mit Kugeln in Silber und Altrosa, Federn, Geschenke, Weihnachtsmann;
   Geschenke unter den Baum) · Garten mit Rehen (je 2 Level), sonst Blumentöpfe auf Beete
2. Bützow (`t5-w12.js`): Stiftskirche · Rathaus am Markt · Krummes Haus (Backsteine), dann Schulkind in Bützow: Klassenzimmer · Schulhof (Schulranzen); zuletzt Miniaturstadt
   (`t5-mini.js`, global `MINISTADT`: Modellhäuser, Kirche, Rathaus, Mühle, Leuchtturm, Bahn, Zypressen-Labyrinth, Spielplatz; Modellhäuschen auf Bauplätze)
3. Dinosaurier (`t5-w3.js`): Pflanzenfresser · Flugsaurier · Fleischfresser (je 2 Level), Dino-Eier in Nester; Idas Lieblingsdino
   Triceratops ist überall (Wände, Begleiter, groß am Rand, Emblem), Ida als Dino-Forscherin
4. Helden (`t5-w456.js`, Hunde in `t5-hunde.js`, alle als Welpen mit gemeinsamem Welpenkopf): angelehnt an Paw Patrol, Welpen in
   deutschen Uniformen: Feuerwache (Dalmatiner, Feuerwehr) · Polizeiwache (Schäferhund, Polizei) · Rettungsteam (Bulldogge THW,
   Labrador Wasserrettung, Mischling Stadtreinigung, Cockapoo Luftrettung) · Blaue Hunde (2 Level, angelehnt an Bluey: richtig
   blaue Welpen mit dunkelblauen Ohren und gelber Schnauze, eigene runde Form, Garten und Spielzimmer) · Pinker Hubschrauber (Cocker-Spaniel-Welpe mit pinkem Hubschrauber, Ida als
   Pilotin). Knochen zum Napf.
5. Brettspiele (`t5-w456.js`, Figuren in `t5-figuren.js`, `t5-schnecke.js`, `t5-kaefer.js`, `t5-hubi.js`):
   Klassiker (Pöppel; Wände: Würfel, Spielbrett und Spielkarten wie UNO, ohne Logo) · Tempo, kleine Schnecke (Holzschnecken in Pink, Grün,
   Orange, Rot, Blau, Gelb auf Salatköpfe; Gemüsebeet mit Farbwürfeln) · Maskenball der Käfer (runde rote Holz-Marienkäfer ohne Fühler,
   fünf bunte Stifte je Käfer, Ameisen, gedeckter Tisch, Drehpfeil) · Schnappt den Geist (angelehnt an „Schnappt Hubi!“: Geister auf
   Spielchips, altes Bauernhaus mit Geistertüren, Fenstern, Mauselöchern, Mäusen gelb/rot, Hasen grün/blau, schwarzer Eule, weißer Kröte) ·
   „Wer war es?“ (Spukschloss, Gespenst, Truhen) · Meeple-Zirkus
6. Prinzessin (`t5-w456.js`): Schlossgarten · Thronsaal · Wolkenreich; Diamanten auf Samtkissen, fliegende Einhörner, Krönchen, Schlösser
10. Ohana (`t5-ohana.js`): Hawaii, Aliens und Freundschaft, Anspielung auf Stitch ohne Kopie (eigene blaue und rosa Aliens):
   Strand von Hawaii · Ohana-Haus · Alien-Nacht (je 2 Level), Hibiskusblüten auf Blumenkränze, Ida im Hula-Outfit.
Welten 7–9 direkt aus Lasses Welt (Themen `lego`, `pokemon`, `familie` werden in `t5-lasse.js` angepasst):
7. Duplo: Duplo-Zoo (wie bei Lasse) · Duplo-Bauernhof · Duplo-Traumhaus (beide neu im gleichen Duplo-Stil), je 2 Level
8. Taschenmonster: Lasses Welt mit allen sechs Schauplätzen und Lasses Monstern (Panzerli, Apfelbrumm, Blitzi, Kiesel, Gedankling, Glutdrache), ein Schauplatz pro Level
9. Idas Kinderzimmer (aus Lasses Familien-Welt): Teddy, Puppen und Lasses Zusatzbilder; Papa Sören, Mama Anna, Arne und Matze je einmal als Bild;
   geschoben werden die Buchstaben-Klötze I, D, A; Level 5–6 Hamsterparadies (`t5-hamster.js`: knuffige Hamster in Pastell auf Nester,
   Laufrad, Häuschen, Tunnel, Kletterbrücke, Körner, Wasserflasche, Heu)
Überraschung: Idas Garten (`t5-garten.js`, wie Lasses Garten, öffnet nach allen 60 Leveln): Lasses großes Level Nr. 155,
   Rand aus Wandbildern aller Ida-Welten (gesammelt über `FEIER_DECOR`, jede Figur höchstens einmal, keine Schrift, möglichst
   kein Bild doppelt), innen Rosenhecke, Hortensien, Kirschblütenbaum, Blumenbeet; Ida als Gärtnerin (rosa Latzhose, Strohhut),
   pinke Gießkanne, pinke Blumentöpfe mit weißem Herz (`i5setzling`); Arne und Matze je einmal. Theme-Schlüssel bleibt `garten` (in Idas Build überschrieben, Lasses Welt unberührt).

## Offene Punkte

- Download-Seite: alle fünf Spiele am 30.12.2026 auf den aktuellen Stand gebracht (HTML und Web-App-ZIP, LIESMICH aus dem alten ZIP übernommen).


### Farbregel Idas Welt (geschobene Gegenstände)
Kräftig, aber gebrochen, keine reinen Grundfarben. Palette `PL` in t5.js, t5-w12.js, t5-w3.js, t5-w456.js, t5-ohana.js:
Fuchsia #c2387a, Petrol #1f6b78, Moos #6f7f2e, Kürbis #d4711f, Brombeere #6e2a5a, Burgund #8e1f30, Senf #c9a227, Taubenblau #4f6d8f.
Ebenso Tempo-Schnecken und ihre Würfel (`SCHNECKE.FARBEN`), Duplo-Steine (`boxColors` in t5-lasse.js) und die Klötze I, D, A (build5.py).
Ausnahmen mit Absicht: Käfer (rot wie im Spiel), Gespenster (weiß), Taschenmonster-Bälle (Lasses), Hamster (Pastell), Garten (Pink), Weihnachten (Silber/Altrosa).

### Lösungsbuch (alle fünf Spiele, für jeden Spieler, Cheat-Profil nicht nötig)
Auf der Weltkarte 3 Sekunden gedrückt halten, dann erscheint ein Ziffernblock; Code **3112** schaltet das Lösungsbuch
15 Minuten frei (auf diesem Gerät, je Spiel; Schlüssel `lb-frei-bis:<Pfad>` im localStorage). In der Zeit öffnet
Gedrückthalten das Buch direkt; nach Ablauf schließt es sich. Auslöser: Lasses Welt Mama Anna (bei Welt 2);
Lasses große Welt, Christians Welt, Christians große Welt unsichtbare Stelle auf dem grünen Häuserquadrat unter Welt 1;
Idas Welt Arne (Arne und Matze bei Welt 2). Cheat-Profil `bock3112` schaltet weiterhin alle Welten frei.

### Idas Welt: Begleiter, Reaktionen, Animationen (`t5-anim.js`, wird nach t5-ende.js eingebaut)
- Begleiter: Kinderzimmer (alle 6 Level) goldgelber Hamster; Taschenmonster je Level ein anderes Monster; Dinos immer der Triceratops (Lieblingsdino, so lassen).
- Idas Gesicht (t5.js `FACE_IDA`): normal / lachend (Treffer, Sieg) / staunend (Anstoßen), umgeschaltet per CSS.
- Treffer: drei Herzchen steigen auf. Sieg: Tanz je Welt (Hula in Ohana, Drehung bei Brettspielen, Prinzessin, Garten, sonst Hüpfen),
  Ida wirft den Gegenstand des Levels hoch, bei der Prinzessin bekommt sie eine Krone. Siegkarte erst nach 1,5 s (build5.py).
- Level-Hintergrund je Schauplatz: Schnee, Blüten, Blätter, Seifenblasen, Herzen, Glitzer, Glühwürmchen, Konfetti, Schmetterlinge (nicht Taschenmonster).
- Weltkarte: kleine Szenen je Insel (Boot, Schwan, schlüpfendes Ei, pinker Hubschrauber, Würfel, Glitzer, Duplo-Turm, Fangball, Wimpelkette, Ufo, Schmetterlinge).
- Alles respektiert „Bewegung reduzieren“. Duplo-Stein und Duplo-Zeichen ohne eigene Farbe jetzt Fuchsia statt Rot.

### Lasses Welt (Teil 1): kleine Jubel-Animationen (Block „Teil 1: kleine Jubel-Animationen“ am Ende von index.html)
- `FACE` hat drei Ausdrücke (l1f-n / l1f-froh / l1f-oops); nur die Spielfigur mit Klasse `l1-jubel` wechselt, sonst überall normal.
- Treffer: Lasse lacht, drei Sternchen steigen auf, der Begleiter hüpft mit. Anstoßen: Lasse staunt.
- Sieg: Tanz je Welt (Drehen bei Reiten, Edelsteine, Tennis, Garten; Trommel-Wackeln beim Schlagzeug; sonst Hüpfen),
  Lasse wirft den Gegenstand des Levels hoch. Siegkarte kommt nach 1,5 s (gilt auch für Idas Welt).
- Idas Welt überspringt den Block (`typeof IDA5`), sie hat eigene Reaktionen (t5-anim.js). Teil 2 unverändert.
- Startbildschirm Teil 1: gestalteter Schriftzug `<h1 class="logo">` (Buchstaben einzeln, dicke dunkelblaue Kontur mit 3D-Kante,
  Regenbogen: jeder der 10 Buchstaben eigener Farbton (Regeln span[style="--i:N"]), La-Ola-Welle, Fußball über dem t, funkelnde Sterne). build5.py ersetzt ihn für Ida durch `<h1>Idas Welt</h1>`.

### Lasses Welt (Teil 1): Geschenk-Extras (Block „Teil 1: Geburtstagsgruß, Grußkarte nach Welt 10, Vollbild-Knopf“)
- Am 31.12. kommt beim Start einmal je Tag und Gerät ein Geburtstagsgruß („Alles Gute zum Geburtstag, Lasse!“, Torte, Konfetti); Schlüssel `lw-geburtstag:<Jahr>`.
- Nach dem letzten Level von Welt 10 (Familie, vor dem Garten) einmal je Spieler (`gruss10`) eine Grußkarte
  „Herzlichen Glückwunsch! Bist du bereit für den zweiten Teil?“, über die Arne und Matze schauen.
- Vollbild-Knopf oben rechts auf dem Startbildschirm, nur im Browser (nicht als installierte App).
- Regenbogen-Buchstaben: Klasse `.rb` nutzt dieselben Regeln wie `h1.logo`. Idas Welt überspringt den Block.
- Garten-Finale (Block „Teil 1: Garten-Finale“): freies Pflanzloch mit goldenen Leuchtringen und wippendem Pfeil; beim Einpflanzen
  sprießen nacheinander sieben Blumen aus dem Topf, Blütenblätter fliegen, Lasse tanzt (Klasse `l1j-garten`), die Kamera zoomt auf
  Loch und Lasse. Siegkarte im Garten erst nach 5 s (`THEMES.garten.winDelay`; allgemein `T.winDelay || 1500`). Idas Welt ohne.
- Welt 4 Level 4 heißt „Polizeizug“ (früher Gefängnisinsel/Insel).
- Block „Teil 1: Stickerheft, Abspann nach dem Garten, Welt-Fanfare“: Knopf „Stickerheft“ auf der Weltkarte (Preis je Welt als Sticker,
  goldene Sterne); Abspann einmal je Spieler (`abspann`) nach Klick auf „Nochmal“/„Fertig!“ der Garten-Siegkarte, endet mit „Zu Teil 2“;
  beim Aufdecken einer Welt (`.world.reveal`) Fanfare (respektiert „lasse-ton“) und Wolken-Puff. Grußkarte Welt 10: „Ja!“ öffnet grosse-welt/, „Später“ schließt.

**Lasses Welt (Teil 1), Töne und Schatten (30.12.2026):** `SND.tok` bei jedem Schritt ohne Schieben, `SND.bonk` beim Gegenlaufen
(beides über Wrapper um `FX.step`/`FX.bump`, nur Lasse). Rollende Bälle (Taschenmonster, Tennis 1–4): Schatten-Ellipsen werden zur
Laufzeit aus dem Symbol gelöst (`…-ohneschatten` dreht sich, `…-schatten` bleibt stehen, Wrapper um `loadLevel`). Idas Welt hat
denselben Schattenfix in `werkzeug/t5-anim.js` (betroffen: Dinosaurier, Taschenmonster). Kinderlachen beim Applaus wurde ausprobiert und auf Wunsch wieder entfernt.

**Alle fünf Spiele (30.12.2026):** Tok beim Gehen und Bonk beim Gegenlaufen gibt es jetzt überall (Methoden `SND.tok`/`SND.bonk`,
Wrapper um `FX.step`/`FX.bump`; in Idas Welt über `werkzeug/t5-anim.js`). Lasses große Welt hat den Schattenfix für rollende Bälle
(Fußball, Taschenmonster, Tennis), ebenso beide Christian-Welten (Fußball-Welt, auch Footballs), als eigenen Block am Ende des Skripts; Schatten dort mit Alpha-Hex-Farbe (`#0003`, `#2d303626`).

**Updates aufs Handy (alle fünf Spiele, 30.12.2026):** `sw.js` lädt beim Installieren mit `cache: "reload"` (nie aus dem
HTTP-Zwischenspeicher). Die Service-Worker-Zeile in `index.html` lädt die Seite bei `controllerchange` einmal neu, aber nie im Level
(erst beim nächsten Tippen außerhalb). Die Zeile muss einzeilig bleiben (Vorschau-Dateien entfernen alle Zeilen mit „serviceWorker“) und
mit `<script>if ("serviceWorker" in navigator)` beginnen (`build5.py` sucht danach). Eigene Zusatzblöcke nie in dieses Skript schreiben.

**Ida in Lasses Welt (31.12.2026):** Lasses Schwester Ida (`IDA` Brustbild, `IDA_FULL` ganze Figur) trägt jetzt ein goldenes
Paillettenkleid (Helfer `idaKleid`), pinke Strumpfhose, längere Haare und hat oben keine Schneidezähne. Idas Welt wurde dafür
**nicht** neu gebaut (noch offen, ob sie es auch bekommen soll). Achtung: Beim nächsten `build5.py` übernimmt Idas Welt die neue Ida.

**Festlicher Lasse auf dem Titel (31.12.2026):** `LASSE_FEST` (weißes Hemd, schwarze Weste, goldene Glitzerfliege, goldener Glitzer-Partyhut `LASSE_FEST_HUT`) steht jedes Jahr
am 31.12. (Geburtstag) und 1.1. auf dem Titelbild (`lasseFesttag()`), sonst der Fußballer. Nur Lasses Welt; Idas Welt nicht neu gebaut.
Am 31.12. und 1.1. tragen auf dem Titelbild auch Anna (`ANNA_FEST`: goldenes Paillettenkleid, schwarze Strumpfhose, silberner Glitzerhut)
und Sören (`SOEREN_FEST`: weißes Hemd, schwarze Glitzerfliege, schwarze Hosenträger, blauer Glitzerhut) Festliches (`heroFig`, `glitzerHut`).
Opa trägt dann `OPA_FEST`: dunkelblauen Pullover mit Tannenbäumen und roten Kugeln (`HERO_FEST`).
Oma Ilse trägt dann `ILSE_FEST`: hellrosa T-Shirt mit Tannenbaum und goldenen Kugeln, fuchsiafarbene Jacke, rote Hose.
Arne (`ARNE_FEST`: weißes Hemd mit Kirschen, schwarze Krawatte, schwarze Jacke, hellblaue Jeans) und Oma Gobi (`GOBI_FEST`: orange Jacke mit Mistelzweigen, silbernes Glitzer-T-Shirt, oranger Glitzerhut). Glitzer-Helfer (`funkelStern`, `glitzerPunkt`, `glitzerHut`) stehen vor `const LASSE = {`.
Matze (`MATZE_FEST`: weißes Hemd, dunkelrote Jacke, dunkelgrüne Glitzerfliege, dunkelgrüner Glitzerhut statt Basecap).
Christian (`CHRISTIAN_FEST`: weißes Hemd, goldener Glitzerhut) und Alex (`ALEX_FEST`: pinkes Glitzerkleid mit Puffärmeln).
Alex an Silvester zusätzlich: pinke Strumpfhose, pinker Glitzerhut mit drehendem Propeller. Das Familienbild rückt an den Festtagen 30px nach unten (`.hero.family.fest`), damit die Hüte rechts nicht unter den Vollbild-Knopf geraten.
Enni (`ENNI_FEST`: Regenbogen-Glitzerkleid, Regenbogen-Partyhut). Dazu fliegen an Silvester/Neujahr zwei Regenbogen-Einhörner über den Titelhimmel und pupsen Regenbogen (`EINHORN`, `einhornHimmel()`, CSS `.einhorn-himmel`; das Familienbild rückt dafür 64px nach unten). Damit hat die ganze Familie ihr Silvester-Outfit.
Ausnahme 2026/27: `lasseFesttag()` gilt zusätzlich vom 31.12.2026 bis einschließlich 21.1.2027 (Festbild drei Wochen lang).
