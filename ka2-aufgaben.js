// TeachMath – Vorbereitung Klassenarbeit 2: Größen (Länge, Gewicht, Zeit, Geld) und Maßstab
//
// Quellen: Übungsblatt „Übungen für die KA 2 (2026)“, Schulbuch „II Messen“ S. 63 (Training)
// und S. 65 (Test, Runde 1 und 2).
//
// Aufgabenarten:
//   size(...)   Größe in einer vorgegebenen Einheit  – „50 km = ? m“; eine Zahl ohne Einheit zählt in dieser Einheit
//   free(...)   Größe in beliebiger passender Einheit – „9 m 12 cm + 14 m 26 cm“; 23 m 38 cm = 2338 cm = 23,38 m
//   clock(...)  Uhrzeit – 17:12, 17.12 oder 17.12 Uhr
//   num(...)    reine Anzahl – Kisten, Zellen, Tage …
//   pick(...)   Auswahl
//
// Nicht übernommen (lassen sich nicht am Bildschirm eintippen): Blatt Nr. 10 (Achsenspiegelung),
// S. 63 Nr. 6 (Balkendiagramm) und Nr. 8 (Münzwaage), S. 65 R1 Nr. 4 (T-Rex – Angaben fehlen)
// und R2 Nr. 5 (Säulendiagramm).

var KA2_HINTS = {
    length: '1 km = 1000 m · 1 m = 10 dm · 1 dm = 10 cm · 1 cm = 10 mm',
    mass: '1 t = 1000 kg · 1 kg = 1000 g · 1 g = 1000 mg',
    time: '1 d = 24 h · 1 h = 60 min · 1 min = 60 s',
    money: '1 € = 100 ct'
};

var KA2_PLACEHOLDER = {
    length: 'z. B. 2 m 15 cm oder 215 cm',
    mass: 'z. B. 2 kg 500 g oder 2,5 kg',
    time: 'z. B. 1 h 20 min oder 80 min',
    money: 'z. B. 2,65 € oder 265 ct'
};

var KA2_TASKS = (function () {
function size(src, question, value, unit, extra) {
    return Object.assign({ src: src, kind: 'size', question: question, value: value, unit: unit }, extra || {});
}
function free(src, question, value, unit, display, extra) {
    return Object.assign({ src: src, kind: 'free', question: question, value: value, unit: unit, display: display }, extra || {});
}
function clock(src, question, time, extra) {
    return Object.assign({ src: src, kind: 'clock', question: question, time: time }, extra || {});
}
function num(src, question, answer, display, extra) {
    return Object.assign({ src: src, kind: 'num', question: question, answer: answer, display: display }, extra || {});
}
// Aufzählung von Größen; innerhalb einer Größe wird nicht umbrochen ("19 900 dm")
function list(items) {
    return items.map(function (x) { return x.replace(/ /g, '\u00a0'); }).join(', ');
}
// Reihenfolge als Text; innerhalb einer Größe wird nicht umbrochen ("19 900 dm")
function order(list) {
    return list.map(function (x) { return x.replace(/ /g, '\u00a0'); }).join(' < ');
}
function pick(src, question, choices, answer, extra) {
    return Object.assign({ src: src, kind: 'pick', question: question, choices: choices, answer: answer }, extra || {});
}

var BLATT = 'Übungsblatt';
var S63 = 'Buch S. 63';
var S65 = 'Buch S. 65';

return [
    // ---------- Übungsblatt Nr. 1: Länge und Gewicht ----------
    size(BLATT + ' 1a', '50 km = ? m', 50000, 'm'),
    size(BLATT + ' 1b', '2700 mm = ? cm', 270, 'cm'),
    size(BLATT + ' 1c', '98 m = ? mm', 98000, 'mm'),
    size(BLATT + ' 1d', '14 000 cm = ? m', 140, 'm'),
    size(BLATT + ' 1e', '2512 g = ? kg', 2.512, 'kg', { hint: '1 kg = 1000 g → 2512 g = 2 kg 512 g = 2,512 kg' }),
    size(BLATT + ' 1f', '3 kg = ? mg', 3000000, 'mg', { hint: '1 kg = 1000 g und 1 g = 1000 mg' }),
    size(BLATT + ' 1g', '110 000 mg = ? g', 110, 'g'),

    // ---------- Übungsblatt Nr. 2: Zeitangaben ----------
    size(BLATT + ' 2a', '8 min = ? s', 480, 's'),
    size(BLATT + ' 2b', '3660 s = ? min', 61, 'min', { hint: '60 s = 1 min → 3660 : 60' }),
    size(BLATT + ' 2c', '6 min 17 s = ? s', 377, 's', { hint: '6 · 60 s + 17 s' }),
    size(BLATT + ' 2d', '2 d 13 h = ? h', 61, 'h', { hint: '2 · 24 h + 13 h' }),
    size(BLATT + ' 2e', '5 h = ? min', 300, 'min'),
    size(BLATT + ' 2f', '7 d = ? h', 168, 'h'),
    size(BLATT + ' 2g', '3 h 45 min = ? min', 225, 'min', { hint: '3 · 60 min + 45 min' }),
    size(BLATT + ' 2h', '14 h 7 min = ? min', 847, 'min', { hint: '14 · 60 min + 7 min' }),

    // ---------- Übungsblatt Nr. 3: Tabelle Abfahrt – Fahrzeit – Ankunft ----------
    free(BLATT + ' 3', 'Abfahrt 8.00 Uhr, Ankunft 13.55 Uhr. Wie lange dauert die Fahrt?', 355, 'min', '5 h 55 min',
        { hint: 'Von 8.00 bis 13.00 Uhr sind es 5 h, dann noch 55 min.' }),
    clock(BLATT + ' 3', 'Abfahrt 9.47 Uhr, Fahrzeit 7 h 25 min. Wann ist die Ankunft?', '17:12',
        { hint: '9.47 Uhr + 7 h = 16.47 Uhr, dann noch 25 min dazu.' }),
    free(BLATT + ' 3', 'Abfahrt 10.45 Uhr, Ankunft 14.32 Uhr. Wie lange dauert die Fahrt?', 227, 'min', '3 h 47 min',
        { hint: 'Von 10.45 bis 14.45 Uhr wären es 4 h – es sind aber 13 min weniger.' }),
    clock(BLATT + ' 3', 'Ankunft 18.05 Uhr, Fahrzeit 6 h 14 min. Wann war die Abfahrt?', '11:51',
        { hint: '18.05 Uhr − 6 h = 12.05 Uhr, dann noch 14 min zurück.' }),

    // ---------- Übungsblatt Nr. 4: Teilen mit Einheiten ----------
    free(BLATT + ' 4a', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n72 m : 40 = ?', 1800, 'mm', '1 m 80 cm (= 180 cm = 1800 mm)',
        { hint: 'In eine kleinere Einheit umwandeln: 72 m = 72 000 mm, dann durch 40 teilen.' }),
    free(BLATT + ' 4b', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n36 dm : 600 = ?', 6, 'mm', '6 mm',
        { hint: '36 dm = 3600 mm' }),
    free(BLATT + ' 4c', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n1 m : 100 = ?', 10, 'mm', '1 cm (= 10 mm)',
        { hint: '1 m = 100 cm' }),
    free(BLATT + ' 4d', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n5 dm 5 mm : 5 = ?', 101, 'mm', '101 mm (= 10 cm 1 mm)',
        { hint: '5 dm 5 mm = 505 mm' }),
    free(BLATT + ' 4e', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n8 m 1 dm : 90 = ?', 90, 'mm', '9 cm (= 90 mm)',
        { hint: '8 m 1 dm = 81 dm = 810 cm = 8100 mm' }),
    free(BLATT + ' 4f', 'Rechne wie im Beispiel 35 cm : 70 = 350 mm : 70 = 5 mm.\n4 km 200 m : 7000 = ?', 600, 'mm', '60 cm (= 600 mm)',
        { hint: '4 km 200 m = 4200 m = 420 000 cm' }),

    // ---------- Übungsblatt Nr. 5: Berechne ----------
    free(BLATT + ' 5a', '9 m 12 cm + 14 m 26 cm = ?', 2338, 'cm', '23 m 38 cm', { hint: 'Meter und Zentimeter getrennt addieren.' }),
    free(BLATT + ' 5b', '58 km 60 m − 11 km 8 m = ?', 47052, 'm', '47 km 52 m', { hint: 'Kilometer und Meter getrennt subtrahieren.' }),
    free(BLATT + ' 5c', '25 m 7 dm · 4 = ?', 1028, 'dm', '102 m 8 dm (= 1028 dm)', { hint: '25 m 7 dm = 257 dm' }),
    free(BLATT + ' 5d', '2 km 600 m · 7 = ?', 18200, 'm', '18 km 200 m (= 18 200 m)', { hint: '2 km 600 m = 2600 m' }),
    free(BLATT + ' 5e', '12 m 50 cm + 380 dm − 657 cm = ?', 4393, 'cm', '43 m 93 cm (= 4393 cm)',
        { hint: 'Alles in cm: 1250 cm + 3800 cm − 657 cm' }),
    free(BLATT + ' 5f', '11 km 1012 m : 6 = ?', 2002, 'm', '2 km 2 m (= 2002 m)', { hint: '11 km 1012 m = 12 012 m' }),

    // ---------- Übungsblatt Nr. 6–9: Sachaufgaben ----------
    num(BLATT + ' 6', 'Ein Lastwagen darf höchstens mit 10 t beladen werden. Es stehen bereits 9 Kisten mit je 480 kg darauf. Wie viele Kisten von 210 kg dürfen noch zugeladen werden?',
        27, '27 Kisten',
        { hint: 'Erst ausrechnen, wie viel noch draufpasst: 10 000 kg − 9 · 480 kg.',
          solution: '9 · 480 kg = 4320 kg; 10 000 kg − 4320 kg = 5680 kg; 5680 : 210 = 27 Rest 10 → 27 Kisten' }),
    num(BLATT + ' 7', 'Großherzog Henri häuft so viele 1-Euro-Münzen auf eine Waage, bis sie gleich viel wiegen wie Mia und Tom zusammen (75 kg). Eine Münze wiegt 7500 mg. Wie viel Euro sind das?',
        10000, '10 000 €',
        { hint: '7500 mg = 7,5 g und 75 kg = 75 000 g',
          solution: '7500 mg = 7,5 g; 75 kg = 75 000 g; 75 000 g : 7,5 g = 10 000 Münzen → 10 000 €' }),
    clock(BLATT + ' 8a', 'Kiki fliegt um 9:50 Uhr von Stuttgart über London nach Tokio. Die Flugzeit beträgt etwa 13 Stunden, dazu kommt eine Zwischenlandung von 1 h 50 min. Tokio ist uns 8 Stunden voraus. Wie spät ist es in Tokio bei der Landung?',
        '8:40',
        { hint: 'Ganze Reise: 13 h + 1 h 50 min = 14 h 50 min. Dann noch 8 h für die Zeitverschiebung dazu.',
          solution: '9:50 Uhr + 14 h 50 min = 0:40 Uhr deutsche Zeit (nächster Tag); + 8 h → 8:40 Uhr in Tokio' }),
    clock(BLATT + ' 8b', 'Kikis Reise dauert insgesamt 14 h 50 min. Wann müsste Kiki losfliegen, wenn sie um 17:30 Uhr deutscher Zeit in Tokio landen möchte?',
        '2:40',
        { hint: 'Rechne rückwärts: 17:30 Uhr − 14 h 50 min',
          solution: '17:30 Uhr − 14 h = 3:30 Uhr; − 50 min = 2:40 Uhr' }),
    free(BLATT + ' 9a', 'Ein Stadtplan hat den Maßstab 1 : 10 000. Von der Schule zum Schwimmbad sind es 30 cm auf der Karte. Wie weit ist es in Wirklichkeit?',
        3000, 'm', '3 km (= 3000 m)',
        { hint: '1 cm auf der Karte sind 10 000 cm in Wirklichkeit.', solution: '30 cm · 10 000 = 300 000 cm = 3000 m = 3 km' }),
    size(BLATT + ' 9b', 'Ein Stadtplan hat den Maßstab 1 : 10 000. Von der Turnhalle zum Sportplatz sind es 2 km 500 m. Wie viele Zentimeter sind das auf der Karte?',
        25, 'cm',
        { hint: '2 km 500 m = 2500 m = 250 000 cm', solution: '250 000 cm : 10 000 = 25 cm' }),

    // ---------- Buch S. 63 Nr. 1: Schreibe in der angegebenen Einheit ----------
    size(S63 + ' Nr. 1a', '12 000 cm = ? m', 120, 'm'),
    size(S63 + ' Nr. 1b', '56 dm = ? cm', 560, 'cm'),
    size(S63 + ' Nr. 1c', '23 t = ? kg', 23000, 'kg'),
    size(S63 + ' Nr. 1d', '12 000 mg = ? g', 12, 'g'),
    size(S63 + ' Nr. 1e', '5478 ct = ? €', 54.78, '€'),
    size(S63 + ' Nr. 1f', '70 € 3 ct = ? €', 70.03, '€', { hint: '3 ct = 0,03 €' }),
    size(S63 + ' Nr. 1g', '120 min = ? h', 2, 'h'),
    size(S63 + ' Nr. 1h', '3000 min = ? h', 50, 'h'),
    size(S63 + ' Nr. 1i', '1300 mm = ? dm', 13, 'dm', { hint: '1 dm = 100 mm' }),
    size(S63 + ' Nr. 1j', '5,48 € = ? ct', 548, 'ct'),
    size(S63 + ' Nr. 1k', '2 d = ? h', 48, 'h'),
    size(S63 + ' Nr. 1l', '72 h = ? d', 3, 'd'),

    // ---------- Buch S. 63 Nr. 2: Berechne, sinnvolle Einheit ----------
    free(S63 + ' Nr. 2a', '22 dm − 50 mm = ?', 2150, 'mm', '2 m 15 cm (= 215 cm)', { hint: '22 dm = 2200 mm' }),
    free(S63 + ' Nr. 2b', '15 · 15 mm = ?', 225, 'mm', '225 mm (= 22 cm 5 mm)'),
    free(S63 + ' Nr. 2c', '3 t + 2450 kg = ?', 5450, 'kg', '5 t 450 kg (= 5450 kg)', { hint: '3 t = 3000 kg' }),
    free(S63 + ' Nr. 2d', '100 · 50 mg = ?', 5000, 'mg', '5 g (= 5000 mg)'),
    free(S63 + ' Nr. 2e', '3,20 € − 55 ct = ?', 265, 'ct', '2,65 €', { hint: '3,20 € = 320 ct' }),
    free(S63 + ' Nr. 2f', '12 · 99 ct = ?', 1188, 'ct', '11,88 €', { hint: '12 · 100 ct − 12 ct' }),
    free(S63 + ' Nr. 2g', '40 min + 30 min = ?', 70, 'min', '1 h 10 min (= 70 min)'),
    free(S63 + ' Nr. 2h', '3 · 1 h 20 min = ?', 240, 'min', '4 h', { hint: '1 h 20 min = 80 min' }),
    free(S63 + ' Nr. 2i', '5 m : 10 = ?', 50, 'cm', '50 cm', { hint: '5 m = 500 cm' }),
    free(S63 + ' Nr. 2j', '4 kg : 50 = ?', 80, 'g', '80 g', { hint: '4 kg = 4000 g' }),
    free(S63 + ' Nr. 2k', '3,50 € : 7 = ?', 50, 'ct', '50 ct', { hint: '3,50 € = 350 ct' }),
    free(S63 + ' Nr. 2l', '5 h : 6 = ?', 50, 'min', '50 min', { hint: '5 h = 300 min' }),

    // ---------- Buch S. 63 Nr. 3: Größenangaben verständlicher schreiben ----------
    size(S63 + ' Nr. 3', 'Muffins: „Für den Teig braucht man 120 000 mg Mehl.“ Wie viel Gramm sind das?', 120, 'g'),
    size(S63 + ' Nr. 3', 'Muffins: „… und 50 000 mg Zucker.“ Wie viel Gramm sind das?', 50, 'g'),
    size(S63 + ' Nr. 3', 'Muffins: „Meine Mutter gab mir 1000 ct mit zum Einkaufen.“ Wie viel Euro sind das?', 10, '€'),
    size(S63 + ' Nr. 3', 'Muffins: „Der Supermarkt ist nur 2500 dm von zuhause entfernt.“ Wie viele Meter sind das?', 250, 'm'),
    size(S63 + ' Nr. 3', 'Muffins: „Ich war in weniger als 900 s zurück.“ Wie viele Minuten sind das?', 15, 'min'),
    size(S63 + ' Nr. 3', 'Muffins: „… mit 502 ct Restgeld.“ Wie viel Euro sind das?', 5.02, '€'),
    size(S63 + ' Nr. 3', 'Muffins: „Alles für 1800 s in den Backofen geben.“ Wie viele Minuten sind das?', 30, 'min'),

    // ---------- Buch S. 63 Nr. 4: Zeitspannen ----------
    free(S63 + ' Nr. 4a', 'Jens schläft um 20:20 Uhr ein. Sein Wecker klingelt um 6:30 Uhr. Wie lange hat er geschlafen?', 610, 'min', '10 h 10 min',
        { hint: 'Von 20:20 Uhr bis Mitternacht sind es 3 h 40 min, dann noch bis 6:30 Uhr.' }),
    clock(S63 + ' Nr. 4b', 'Maries Bus fährt um 7:48 Uhr an der Haltestelle ab und braucht 23 Minuten bis zur Schule. Wann kommt sie an?', '8:11'),
    num(S63 + ' Nr. 4c', 'Heute ist der 8. Oktober. Wie viele Tage sind es noch bis Weihnachten (25.12.)?', 78, '78 Tage',
        { hint: 'Oktober hat 31 Tage, November 30 Tage.', solution: 'Oktober: 31 − 8 = 23 Tage; November: 30 Tage; Dezember: 25 Tage; 23 + 30 + 25 = 78' }),

    // ---------- Buch S. 63 Nr. 5: Maßstab ----------
    free(S63 + ' Nr. 5a', 'Länge in der Wirklichkeit 20 km, Maßstab 1 : 40 000. Wie lang ist das Modell?', 50, 'cm', '50 cm',
        { hint: '20 km = 2 000 000 cm', solution: '2 000 000 cm : 40 000 = 50 cm' }),
    num(S63 + ' Nr. 5b', 'Länge in der Wirklichkeit 350 m, Länge im Modell 70 cm. Welcher Maßstab ist das? Gib die Zahl x in 1 : x an.', 500, '1 : 500',
        { hint: '350 m = 35 000 cm', solution: '35 000 cm : 70 cm = 500 → 1 : 500' }),
    free(S63 + ' Nr. 5c', 'Länge im Modell 14 cm, Maßstab 1 : 70. Wie lang ist es in Wirklichkeit?', 980, 'cm', '9 m 80 cm (= 980 cm)',
        { solution: '14 cm · 70 = 980 cm = 9 m 80 cm' }),
    free(S63 + ' Nr. 5d', 'Länge im Modell 9 cm, Maßstab 1 : 200 000. Wie lang ist es in Wirklichkeit?', 18000, 'm', '18 km',
        { solution: '9 cm · 200 000 = 1 800 000 cm = 18 000 m = 18 km' }),
    num(S63 + ' Nr. 5e', 'Länge in der Wirklichkeit 12 m, Länge im Modell 50 cm. Welcher Maßstab ist das? Gib die Zahl x in 1 : x an.', 24, '1 : 24',
        { hint: '12 m = 1200 cm', solution: '1200 cm : 50 cm = 24 → 1 : 24' }),

    // ---------- Buch S. 63 Nr. 7: Schokolade ----------
    num(S63 + ' Nr. 7a', 'Eine Tafel Schokolade wiegt 100 g. Eine Kuh wiegt rund 600 kg. Wie viele Tafeln Schokolade wiegen so viel wie eine Kuh?', 6000, '6000 Tafeln',
        { hint: '600 kg = 600 000 g' }),
    free(S63 + ' Nr. 7b', 'Wie hoch ist ein Turm aus 6000 Schokoladentafeln, wenn eine Tafel 5 mm dick ist?', 30000, 'mm', '30 m',
        { solution: '6000 · 5 mm = 30 000 mm = 30 m' }),
    free(S63 + ' Nr. 7c', 'Das Empire State Building ist 381 m hoch. Wie viel würde ein Turm aus Schokoladentafeln (je 5 mm dick, 100 g schwer) wiegen, der bis zur Spitze reicht?', 7620, 'kg', '7620 kg (= 7 t 620 kg)',
        { hint: 'Erst die Anzahl der Tafeln: 381 m = 381 000 mm, geteilt durch 5 mm.',
          solution: '381 000 mm : 5 mm = 76 200 Tafeln; 76 200 · 100 g = 7 620 000 g = 7620 kg' }),

    // ---------- Buch S. 65 Test, Runde 1 ----------
    size(S65 + ' R1 Nr. 1a', '3 dm = ? mm', 300, 'mm'),
    size(S65 + ' R1 Nr. 1b', '6 t = ? kg', 6000, 'kg'),
    size(S65 + ' R1 Nr. 1c', '3 h = ? min', 180, 'min'),
    size(S65 + ' R1 Nr. 1d', '2389 ct = ? €', 23.89, '€'),
    size(S65 + ' R1 Nr. 2a', '20 dm − 55 cm = ? cm', 145, 'cm', { hint: '20 dm = 200 cm' }),
    size(S65 + ' R1 Nr. 2b', '5 g + 1780 mg = ? mg', 6780, 'mg', { hint: '5 g = 5000 mg' }),
    size(S65 + ' R1 Nr. 2c', '4 · 75 ct = ? €', 3, '€'),
    size(S65 + ' R1 Nr. 2d', '6 · 80 s = ? min', 8, 'min'),
    num(S65 + ' R1 Nr. 3', 'Die Zelle einer Wabe fasst etwa 400 mg Honig. Wie viele Zellen benötigt man für 1 kg Honig?', 2500, '2500 Zellen',
        { hint: '1 kg = 1 000 000 mg', solution: '1 000 000 mg : 400 mg = 2500' }),
    num(S65 + ' R1 Nr. 5', 'Hannah häkelt in 5 Sekunden 3 Maschen. Für eine Mütze braucht sie 2 Stunden. Aus wie vielen Maschen besteht die Mütze?', 4320, '4320 Maschen',
        { hint: '2 h = 7200 s', solution: '7200 s : 5 s = 1440; 1440 · 3 = 4320 Maschen' }),
    pick(S65 + ' R1 Nr. 6a', 'Frieda und Franz sind im gleichen Jahr geboren. Frieda am 8.9. und Franz am 9.8. Wer von beiden ist älter?', ['Frieda', 'Franz'], 'Franz'),
    num(S65 + ' R1 Nr. 6a', 'Frieda ist am 8.9. geboren, Franz im gleichen Jahr am 9.8. Wie viele Tage Altersunterschied liegen zwischen den beiden?', 30, '30 Tage',
        { hint: 'Der August hat 31 Tage.', solution: '9.8. bis 31.8.: 22 Tage; dazu 8 Tage im September = 30 Tage' }),
    pick(S65 + ' R1 Nr. 6b', 'Fred ist 120 Tage jünger als Frieda (geboren am 8.9.). An welchem Tag hat Fred Geburtstag?',
        ['5. Januar', '6. Januar', '7. Januar', '8. Januar'], '6. Januar',
        { solution: 'Bis 30.9.: 22 Tage; Oktober 31 → 53; November 30 → 83; Dezember 31 → 114; noch 6 Tage → 6. Januar' }),

    // ---------- Buch S. 65 Test, Runde 2 ----------
    size(S65 + ' R2 Nr. 1a', 'Schreibe 480 cm in der nächstgrößeren Einheit.', 48, 'dm'),
    size(S65 + ' R2 Nr. 1a', 'Schreibe 480 cm in der nächstkleineren Einheit.', 4800, 'mm'),
    size(S65 + ' R2 Nr. 1b', 'Schreibe 20 dm in der nächstgrößeren Einheit.', 2, 'm'),
    size(S65 + ' R2 Nr. 1b', 'Schreibe 20 dm in der nächstkleineren Einheit.', 200, 'cm'),
    size(S65 + ' R2 Nr. 1c', 'Schreibe 6000 kg in der nächstgrößeren Einheit.', 6, 't'),
    size(S65 + ' R2 Nr. 1c', 'Schreibe 6000 kg in der nächstkleineren Einheit.', 6000000, 'g'),
    size(S65 + ' R2 Nr. 1d', 'Schreibe 48 h in der nächstgrößeren Einheit.', 2, 'd'),
    size(S65 + ' R2 Nr. 1d', 'Schreibe 48 h in der nächstkleineren Einheit.', 2880, 'min'),
    pick(S65 + ' R2 Nr. 2a', 'Ordne der Größe nach, beginne mit der kleinsten:\n' + list(['330 000 mm', '2 km', '3540 m', '19 900 dm', '19 km 800 m', '200 001 cm']),
        [
            order(['330 000 mm', '19 900 dm', '2 km', '200 001 cm', '3540 m', '19 km 800 m']),
            order(['330 000 mm', '2 km', '19 900 dm', '200 001 cm', '3540 m', '19 km 800 m']),
            order(['330 000 mm', '19 900 dm', '200 001 cm', '2 km', '3540 m', '19 km 800 m']),
            order(['19 900 dm', '330 000 mm', '2 km', '200 001 cm', '3540 m', '19 km 800 m'])
        ],
        order(['330 000 mm', '19 900 dm', '2 km', '200 001 cm', '3540 m', '19 km 800 m']),
        { hint: 'Wandle alles in Meter um: 330 m, 2000 m, 3540 m, 1990 m, 19 800 m, 2000,01 m' }),
    pick(S65 + ' R2 Nr. 2b', 'Ordne der Größe nach, beginne mit der kleinsten:\n' + list(['4 t', '4080 kg', '4 444 444 mg', '54 321 g', '50 kg 3 g', '1 t 600 kg']),
        [
            order(['4 444 444 mg', '50 kg 3 g', '54 321 g', '1 t 600 kg', '4 t', '4080 kg']),
            order(['4 444 444 mg', '54 321 g', '50 kg 3 g', '1 t 600 kg', '4 t', '4080 kg']),
            order(['50 kg 3 g', '4 444 444 mg', '54 321 g', '1 t 600 kg', '4 t', '4080 kg']),
            order(['4 444 444 mg', '50 kg 3 g', '54 321 g', '1 t 600 kg', '4080 kg', '4 t'])
        ],
        order(['4 444 444 mg', '50 kg 3 g', '54 321 g', '1 t 600 kg', '4 t', '4080 kg']),
        { hint: 'Wandle alles in kg um: 4000 kg, 4080 kg, 4,444 kg, 54,321 kg, 50,003 kg, 1600 kg' }),
    num(S65 + ' R2 Nr. 3a', 'Ein Pony frisst am Tag 2 kg 500 g Hafer. Auf dem Ponyhof werden täglich 75 kg Hafer verbraucht. Wie viele Ponys gibt es auf dem Hof?', 30, '30 Ponys',
        { hint: '2 kg 500 g = 2500 g und 75 kg = 75 000 g', solution: '75 000 g : 2500 g = 30' }),
    num(S65 + ' R2 Nr. 3b', 'Es werden zwölf 50-kg-Säcke Hafer geliefert. 100 kg kosten 80 €. Wie viel Euro kostet die Lieferung?', 480, '480 €',
        { solution: '12 · 50 kg = 600 kg; 600 kg sind 6 · 100 kg; 6 · 80 € = 480 €' }),
    num(S65 + ' R2 Nr. 3b', 'Es werden zwölf 50-kg-Säcke Hafer geliefert. Auf dem Hof werden täglich 75 kg verbraucht. Für wie viele Tage reicht die Lieferung?', 8, '8 Tage',
        { solution: '12 · 50 kg = 600 kg; 600 kg : 75 kg = 8' }),
    free(S65 + ' R2 Nr. 4', 'Fahrplan: Stuttgart Hbf ab 07:58, München Hbf an 10:11. Wie lange dauert die Fahrt?', 133, 'min', '2 h 13 min (2:13)'),
    clock(S65 + ' R2 Nr. 4', 'Fahrplan: Stuttgart Hbf ab 08:12, Fahrtdauer 2:20. Wann kommt der Zug in München an?', '10:32'),
    clock(S65 + ' R2 Nr. 4', 'Fahrplan: München Hbf an 11:15, Fahrtdauer 2:27. Wann fährt der Zug in Stuttgart ab?', '8:48')
];
})();

// Macht aus einer Aufgabe ein Übungsobjekt für app.js.
function buildKa2Exercise(t) {
    var base = { question: t.question, topic: 'KA 2 · ' + t.src, solution: t.solution };
    if (t.kind === 'size' || t.kind === 'free') {
        var kind = TMNumber.unitInfo(t.unit)[0];
        var shown = t.display || (t.value.toLocaleString('de-DE', { maximumFractionDigits: 6 }) + ' ' + t.unit);
        return Object.assign(base, {
            type: 'quantity',
            targetUnit: t.unit,
            value: t.value,
            anyUnit: t.kind === 'free',
            answer: shown,
            display: shown,
            hint: t.hint || KA2_HINTS[kind],
            placeholder: t.kind === 'free' ? KA2_PLACEHOLDER[kind] : 'Ergebnis in ' + t.unit
        });
    }
    if (t.kind === 'clock') {
        return Object.assign(base, {
            type: 'clock',
            time: t.time,
            answer: t.time + ' Uhr',
            display: t.time + ' Uhr',
            hint: t.hint || '1 h = 60 min',
            placeholder: 'Uhrzeit, z. B. 14:30'
        });
    }
    if (t.kind === 'pick') {
        var choices = t.choices.slice();
        for (var i = choices.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = choices[i]; choices[i] = choices[j]; choices[j] = tmp;
        }
        return Object.assign(base, { type: 'choice', choices: choices, answer: t.answer, hint: t.hint });
    }
    return Object.assign(base, {
        type: 'input',
        answer: t.answer,
        display: t.display,
        hint: t.hint,
        placeholder: 'Deine Antwort'
    });
}

// Prüft eine eingegebene Antwort für die Typen 'quantity' und 'clock'.
// Ergebnis: true/false, oder null wenn die Eingabe nicht gelesen werden konnte.
function checkKa2Answer(ex, raw) {
    if (ex.type === 'clock') {
        var got = TMNumber.parseClock(raw);
        if (isNaN(got)) return null;
        return got === TMNumber.parseClock(ex.time);
    }
    var q = TMNumber.parseQuantity(raw, ex.targetUnit);
    if (!q) return null;
    var target = TMNumber.unitInfo(ex.targetUnit);
    if (q.kind !== target[0]) return false;
    if (!ex.anyUnit && q.units.some(function (u) { var i = TMNumber.unitInfo(u); return !i || i[1] !== target[1]; })) return false;
    return TMNumber.numbersEqual(q.value, TMNumber.toBase(ex.value, ex.targetUnit));
}
