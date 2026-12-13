# Aufgabentypen – Vollständige Übersicht

Alle Aufgaben werden zufällig erzeugt (`exerciseGenerators` in `app.js`).
Die Schwierigkeitsstufe (Leicht / Mittel / Schwer) verschiebt bei den meisten Generatoren den Zahlenbereich:
**Leicht** nutzt die untere Hälfte, **Schwer** die obere Hälfte, **Mittel** den ganzen Bereich.

> **Zahlen eingeben:** Überall gilt die deutsche Schreibweise.
> `604.800`, `604800` und `604 800` sind gleich. Das Komma ist das Dezimalzeichen: `3,308`.
> (`4.5` ohne Dreiergruppe wird als 4,5 gelesen.)

---

## 1. Grundrechenarten

| Aufgabe | Beispiel | Zahlenbereich | Antwort |
|---|---|---|---|
| Addition | `456 + 789 = ?` | 100–999 | Eingabe |
| Subtraktion | `823 - 456 = ?` | 100–999, Ergebnis ≥ 0 | Eingabe |
| Multiplikation | `12 × 14 = ?` | 3–15 | Auswahl (4 Möglichkeiten) |
| Division | `144 : 12 = ?` | immer ohne Rest | Eingabe |

---

## 2. Rechenregeln

#### Punkt vor Strich
- **Beispiel:** `5 + 3 × 4 = ?` → 5 + 12 = **17**
- **Hinweis:** „Denk an: Punkt vor Strich!“

#### Klammern
- **Beispiel:** `(7 + 3) × 2 = ?` → 10 × 2 = **20**
- Bei `( … - … ) × …` steht die größere Zahl immer vorne – es gibt **keine negativen Ergebnisse**.
- **Hinweis:** „Klammer zuerst ausrechnen!“

#### Runden
- **Beispiel:** `Runde 4567 auf Hunderter` → **4600**
- **Varianten:** Zehner, Hunderter, Tausender

#### Zahlenstrahl
- **Beispiel:** „Auf dem Zahlenstrahl startest du bei 50. Du gehst 4 Schritte à 10 nach rechts. Wo bist du dann?“ → 50 + 4 × 10 = **90**
- Einige Varianten werden direkt auf einem gezeichneten Zahlenstrahl gelöst (Zahlen anklicken).

---

## 3. Größen umrechnen

#### Längen
- `5 m = ? cm` → 500
- `25 cm = ? mm` → 250
- `3 km = ? m` → 3000
- `3308 m = ? km` → **3,308** (Kommazahl!)

#### Gewicht
- `3 kg = ? g` → 3000
- `2 t = ? kg` → 2000
- `4 g = ? mg` → 4000

#### Zeit
- `5 min = ? s` → 300
- `3 h = ? min` → 180
- `2 d = ? h` → 48

---

## 4. Geometrie

| Aufgabe | Formel | Beispiel |
|---|---|---|
| Umfang Rechteck | U = 2 × (l + b) | 12 cm × 8 cm → 2 × (12 + 8) = **40 cm** |
| Flächeninhalt Rechteck | A = l × b | 12 cm × 8 cm → **96 cm²** |
| Volumen Quader | V = l × b × h | 5 × 4 × 3 → **60 cm³** |

Auf der Startseite gibt es dazu ein **Geometrie-Erklärmodul** (`geometry-module.js`) mit Formeln, Beispielen und Merksätzen.

---

## 5. Sachaufgaben

#### Einfach
- **Einkaufen:** „Lisa kauft 8 Äpfel für je 45 Cent. Wie viel zahlt sie insgesamt?“ → 8 × 45 = **360 Cent**
- **Personen:** „Ein Bus fährt mit 42 Personen los. 15 steigen aus. Wie viele sind noch im Bus?“ → **27**
- **Geld:** „Max hat 35 Euro und bekommt 20 Euro geschenkt.“ → **55 Euro**

#### Komplex
- **Buch:** „Ein Buch hat 240 Seiten, je 42 Zeilen mit je 60 Buchstaben. Wie viele Buchstaben etwa?“ → 240 × 42 × 60 = **604.800**
- **Parkhaus:** „6 Etagen mit je 45 Parkplätzen.“ → **270**
- **Schule:** „24 Klassen mit je 28 Schülern.“ → **672**

---

## 6. Knobelaufgaben 🏆

#### Überschlagsrechnung
- **Beispiel:** `Führe eine Überschlagsrechnung durch: 475 · 2219 ≈ ?`
- **Vorgehen:** Beide Zahlen auf die **erste Stelle** runden: 500 · 2000 = **1.000.000**
- Jeder sinnvolle Überschlag wird akzeptiert: höchstens **30 %** vom genauen Ergebnis entfernt
  (hier also auch 500 · 2200 = 1.100.000).

#### Zahlenfolgen (Operatorketten)
- **Beispiel:** `Ergänze die Zahlenfolge: 24 → +10 → :2 → ·3 → ?`
  - 24 + 10 = 34 → 34 : 2 = 17 → 17 · 3 = **51**
- Mögliche Schritte: `+10`, `+20`, `-10`, `-5`, `·2`, `·3`, `:2`, `:3`, `:5`
- Die Divisionen gehen **immer ohne Rest** auf.

#### Fehler finden
- **Beispiel:** `Die Rechnung "3234 · 24 = 1931" ist falsch. Was ist das richtige Ergebnis?` → **77.616**
- **Hinweis:** beschreibt den typischen Fehler (z. B. Stellenwert, vergessene Null)

#### Platzhalter
- `17 · □ = 85` → **5**
- `□ - 23 = 42` → **65**
- `144 : □ = 12` → **12**
- **Hinweis:** „Division hilft!“, „Addition hilft!“ usw.

---

## 7. Boss-Kampf 👹

Gemischte Aufgaben mit mehreren Rechenschritten. 5 von 5 richtig → Erfolg „Boss-Champion“.

| Aufgabe | Beispiel |
|---|---|
| Boss: Arena | `23 × 14 + 9 = ?`, `23 × (14 + 11) - 2 = ?` |
| Boss: Geometrie | „Ein Rechteck hat die Seiten 7 cm und 15 cm. Wie groß ist der Flächeninhalt?“ |
| Boss: Logik | `57 + 32 - 41 = ?` |
| Boss: Mehrschritt | `(17 × 24) : 6 = ?` |

---

## 8. Klassenarbeit üben 📝

Zwei feste Sätze mit je 6 Aufgaben wie in der ersten Klassenarbeit der 5. Klasse:

| Aufgabe | Inhalt |
|---|---|
| Runden | `Runde 3.427 auf Tausender.` oder Auswahl: „Welche Zahlen ergeben auf Zehner gerundet 1000?“ |
| Zahlwörter | `Schreibe in Ziffern: Vierhundertachtunddreißig Millionen …` (bis in die Milliarden) |
| Umkehraufgaben | „Wie viel fehlt von 987 bis zu einer Million?“ |
| Grundrechenarten | `Berechne schriftlich: 95 234 + 20 767` |
| Zahlengerade | passende Zahlengerade wählen und Zahlen eintragen |
| Sachaufgabe | „Wie viele Busse mit je 50 Plätzen werden für 100 000 Zuschauer benötigt?“ |

**Klassenarbeit** stellt die Aufgaben aus dem Schulbuch (mit Seitenangabe),
**Klassenarbeit üben** ähnliche Aufgaben mit anderen Zahlen.

---

## 9. Klassenarbeit 2: Größen und Maßstab 📏

108 Aufgaben vom Übungsblatt „Übungen für die KA 2 (2026)“ und aus dem Buch (Kapitel II Messen, S. 63 und S. 65),
Datei `ka2-aufgaben.js`. Pro Runde kommen 10 Aufgaben; erst wenn alle drankamen, wiederholt sich eine.

| Bereich | Beispiel | Eingabe |
|---|---|---|
| Umrechnen in vorgegebene Einheit | `2512 g = ? kg` → 2,512 | Zahl (oder Zahl mit genau dieser Einheit) |
| Rechnen mit Größen | `9 m 12 cm + 14 m 26 cm` → 23 m 38 cm | jede passende Schreibweise: `23 m 38 cm`, `2338 cm`, `23,38 m` |
| Zeitspannen | Abfahrt 8.00, Ankunft 13.55 → 5 h 55 min | `5 h 55 min`, `355 min` oder `5:55` |
| Uhrzeiten | Abfahrt 9.47 Uhr + 7 h 25 min → 17.12 Uhr | `17:12`, `17.12` oder `17.12 Uhr` |
| Maßstab | 1 : 10 000, 30 cm auf der Karte → 3 km | Größe |
| Sachaufgaben | Lastwagen, Euro-Münzen, Flug nach Tokio, Waben, Ponyhof … | Zahl oder Uhrzeit |
| Größen ordnen | 330 000 mm, 2 km, 3540 m … | Auswahl |

Bei „Gib in der angegebenen Einheit an“ zählt nur die verlangte Einheit – `50 km` als Antwort auf
`50 km = ? m` ist falsch.

Nicht enthalten, weil sie auf Papier gelöst werden: Achsenspiegelung (Blatt Nr. 10), Balken- und
Säulendiagramme (S. 63 Nr. 6, S. 65 R2 Nr. 5), Münzwaage (S. 63 Nr. 8), T-Rex (S. 65 R1 Nr. 4).

---

## 🎯 Themen und Schwierigkeitsstufen

So werden die Aufgaben auf der Startseite gemischt (`topicDifficultyPools` in `app.js`):

| Thema | Leicht | Mittel | Schwer |
|---|---|---|---|
| Addition & Subtraktion | Addition, Subtraktion | wie Leicht | wie Leicht |
| Multiplikation & Division | Multiplikation, Division | wie Leicht | wie Leicht |
| Rechenregeln | Punkt vor Strich, Runden, Zahlenstrahl | + Klammern, Zahlenfolgen | Klammern, Zahlenfolgen, Fehler finden, Platzhalter, Überschlag |
| Größen umrechnen | Längen, Zeit | Längen, Gewicht, Zeit | wie Mittel |
| Geometrie | Umfang | Umfang, Fläche | Fläche, Volumen |
| Sachaufgaben | einfach | einfach + komplex | komplex |
| Knobelaufgaben 🏆 | Zahlenstrahl, Platzhalter | Überschlag, Zahlenfolgen, Platzhalter, komplexe Sachaufgaben | + Fehler finden |
| Boss-Kampf 👹 | Logik, Geometrie | + Arena | Arena, Geometrie, Logik, Mehrschritt |

---

## 🗺️ Abenteuer

In den Abenteuern sind die Aufgaben in eine Geschichte eingebettet. Jeder Sieg zählt für den Erfolg
**„Abenteuer-Entdecker“** (3 Abenteuer beendet).

| Abenteuer | Datei | Art |
|---|---|---|
| Der Schatz der Zahleninsel | `adventure.html` | Geschichte mit festem Ablauf |
| Das Rätsel der Bachglocke | `forest-adventure.html` | Geschichte mit Wegwahl |
| Das Klassenarbeits-Schloss | `classwork-adventure.html` | Räume mit Klassenarbeits-Aufgaben |
| Verirrt im Zahlendschungel | `jungle.html` | Erkundung: Orte, Rucksack, 3 Ausgänge |
| Verirrt im Zahlengebirge | `mountain.html` | Erkundung: Orte, Rucksack, 3 Ausgänge |
| Weltraum-Abenteuer | `space.html` | Erkundung (auch Kommazahlen, z. B. mit π ≈ 3,14) |
| Nachts im Museum | `museum.html` | Erkundung mit 3 Routen und Museumsstempeln |

---

## 💡 Tipps für Schüler

### Bei Überschlagsrechnungen
- Runde auf „schöne“ Zahlen (die erste Stelle behalten, Rest Nullen)
- Multipliziere die gerundeten Zahlen
- Das Ergebnis ist eine Schätzung

### Bei Zahlenfolgen
- Arbeite Schritt für Schritt
- Schreibe Zwischenergebnisse auf
- Kontrolliere am Ende nochmal

### Bei Fehler-finden-Aufgaben
- Rechne selbst nach
- Achte auf Stellenwerte
- Prüfe, ob Nullen fehlen

### Bei Platzhalter-Aufgaben
- Überlege: Welche Umkehrung hilft?
- Addition ↔ Subtraktion
- Multiplikation ↔ Division

### Bei komplexen Sachaufgaben
1. Lies genau
2. Unterstreiche wichtige Zahlen
3. Überlege: Was ist gesucht?
4. Rechne Schritt für Schritt
5. Prüfe: Ist das Ergebnis sinnvoll?

---

**Viel Erfolg beim Üben! 🎓**
