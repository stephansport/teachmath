# TeachMath – Mathe-Lern-Abenteuer

Eine Mathe-Übungs-App für die **5. Klasse**: zufällig erzeugte Aufgaben in drei Schwierigkeitsstufen,
Punkte, Level, Tages- und Wochenziele, Erfolge – und sieben Text-Abenteuer, in denen Matheaufgaben
den Weg weiterführen.

Reines HTML/CSS/JavaScript, **ohne Build-Schritt, ohne Server, ohne Abhängigkeiten**.
Alle Daten bleiben im Browser (`localStorage`).

## Starten

`index.html` im Browser öffnen – fertig. Alternativ über einen beliebigen statischen Webserver
(z. B. GitHub Pages) ausliefern.

## Inhalt

- **Training** – Grundrechenarten, Rechenregeln, Größen, Geometrie, Sachaufgaben, Knobelaufgaben,
  Klassenarbeit 1 und 2 üben und Boss-Kampf. Alle Aufgabentypen: [AUFGABENTYPEN.md](AUFGABENTYPEN.md)
- **Lernhilfen** – Geometrie erklärt; **Größen & Maßstab erklärt** (`groessen-erklaert.html`): Einheiten-Treppen,
  Vorstellungshilfen, Fallen, Modellauto/Landkarte, Treppen-Umrechner, Modell-Rechner und Quiz
- **Erfolge** – Level, Streak, Serien, Themen-Erfolge, Abenteuer-Erfolge
- **Abenteuer** – Schatz der Zahleninsel, Rätsel der Bachglocke, Klassenarbeits-Schloss,
  Zahlendschungel, Zahlengebirge, Weltraum, Nachts im Museum
- **Einstellungen** (`settings.html`) – Statistiken, Bestenlisten aller Abenteuer, Zurücksetzen

**Zahlen eingeben:** deutsche Schreibweise. `604.800` = `604800` = `604 800`, Komma als Dezimalzeichen (`3,308`).
Größen mit Einheiten: `23 m 38 cm`, `2,5 kg`, `1 h 20 min`; Uhrzeiten: `17:12` oder `17.12 Uhr`.

## Aufbau

| Datei(en) | Aufgabe |
|---|---|
| `index.html`, `app.js`, `styles.css` | Haupt-App: Dashboard, Training, Erfolge, Aufgaben-Generatoren |
| `geometry-module.js` | Erklärkarten Umfang / Fläche / Volumen |
| `settings.html` | Einstellungen, Bestenlisten, Zurücksetzen |
| `number-input.js` | **gemeinsam:** Eingaben lesen – Zahlen in deutscher Schreibweise, Größen mit Einheiten (`23 m 38 cm`), Uhrzeiten (`TMNumber`) |
| `ka2-aufgaben.js` | Aufgaben „Vorbereitung Klassenarbeit 2“ (Größen und Maßstab) |
| `groessen-erklaert.*` | Lernseite „Größen & Maßstab erklärt“ (Seite, Stil, Rechner und Quiz) |
| `groessen-logik.js` | Rechenlogik der Lernseite: Umrechnungsschritte, Maßstab, Schreibweise „4 m 50 cm“ |
| `teachmath-common.js` | **gemeinsam:** alle Speicherschlüssel, Abenteuer-Siege zählen, Zurücksetzen (`TeachMath`) |
| `explore-engine.js` | **gemeinsam:** Spiel-Engine für Dschungel, Gebirge und Weltraum |
| `jungle.*`, `mountain.*`, `space.*` | je Welt: Seite, Farben (`.css`), Daten (`-data.js`) und kurze Konfiguration (`.js`) |
| `museum.*` | Museums-Abenteuer (eigene Logik mit Routen und Stempeln) |
| `adventure.*`, `forest-adventure.*`, `classwork-adventure.*` | Geschichten-Abenteuer |
| `tests/run-tests.js` | automatische Tests |
| `test.html` | schneller Browser-Test der Knobelaufgaben |

### Ein neues Erkundungs-Abenteuer anlegen

1. `welt-data.js` mit `W_ITEMS`, `W_CHALLENGES`, `W_LOCATIONS`, `W_SCENES` anlegen (Vorlage: `jungle-data.js`).
2. `welt.html` und `welt.css` von `jungle.html` / `jungle.css` kopieren und anpassen.
3. `welt.js`:
   ```js
   var WG = createExploreGame({
       key: "welt", items: W_ITEMS, challenges: W_CHALLENGES, locations: W_LOCATIONS, scenes: W_SCENES,
       startLoc: "start", startScene: "start", hudIcon: "🧭",
       restButton: "😴 Ausruhen (einmalig: alle ❤️ zurück)",
       restMessage: "😴 Ausgeruht hast du wieder alle ❤️!",
       exitsLabel: "🚪 Wege nach Hause"
   });
   document.addEventListener("DOMContentLoaded", function () { WG.init(); });
   ```
4. In `teachmath-common.js` unter `GAMES` eintragen – dann erscheint die Welt in den Einstellungen
   und wird beim Zurücksetzen gelöscht.
5. In `tests/run-tests.js` unter `WORLDS` eintragen und eine Karte in `index.html` verlinken.

## Tests

```bash
node tests/run-tests.js            # alle Tests (ca. 460.000 Prüfungen)
node tests/run-tests.js --runs 50  # schneller
```

Geprüft wird u. a.:

- Zahleneingabe (`604.800`, `4,5`, ungültige Eingaben)
- jeder Aufgaben-Generator in jeder Schwierigkeitsstufe, viele Male: Antwort ist eine Zahl, nicht negativ,
  ganzzahlig (wo erwartet), ohne Rundungsfehler, Text ohne `undefined`/`NaN`, genau eine richtige
  Auswahlmöglichkeit, und die richtige Lösung – deutsch eingetippt – wird akzeptiert
- alle Aufgaben „Klassenarbeit 2“: Lösung passt zum Wert, reine Umrechnungen werden nachgerechnet,
  Ordnungsaufgaben werden nachsortiert, nicht umgerechnete Antworten werden abgelehnt
- die Lernseite „Größen & Maßstab“: jede Umrechnung auf den Treppen, alle Beispiele und Quiz-Lösungen
- jedes Rätsel aller Abenteuer
- die Ortskarten: Wege, Gegenstände und Rätsel existieren, alle Ziele sind erreichbar
- jeder verwendete Speicherschlüssel ist in `teachmath-common.js` eingetragen

Benötigt nur Node.js (ab Version 18).

Ein Training lässt sich direkt per Link starten: `index.html#ueben-ka2`, `index.html#ueben-conversions` usw.
