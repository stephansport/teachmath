// TeachMath – gemeinsames Einlesen von Zahleneingaben (deutsche Schreibweise)
//
//   "604.800"   → 604800   (Punkt als Tausendertrenner)
//   "1.100.000" → 1100000
//   "1 100 000" → 1100000  (Leerzeichen als Tausendertrenner)
//   "4,5"       → 4.5      (Komma als Dezimaltrenner)
//   "1.234,5"   → 1234.5
//   "4.5"       → 4.5      (Punkt ohne Dreiergruppen = Dezimalpunkt)
//   "-12"       → -12
//   "abc", ""   → NaN
(function (global) {
    function parseNumber(input) {
        if (typeof input === 'number') return input;
        var s = String(input == null ? '' : input)
            .trim()
            .replace(/[\s  ']/g, '')   // Leerzeichen, geschützte Leerzeichen, Apostroph
            .replace(/^[−–]/, '-');              // typografisches Minus
        if (s === '') return NaN;

        if (s.indexOf(',') !== -1) {
            // Komma = Dezimaltrenner, alle Punkte = Tausendertrenner
            if (s.split(',').length > 2) return NaN;
            s = s.replace(/\./g, '').replace(',', '.');
        } else if (/^[+-]?\d{1,3}(\.\d{3})+$/.test(s)) {
            // nur Punkte in Dreiergruppen → Tausendertrenner
            s = s.replace(/\./g, '');
        }

        if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
        return Number(s);
    }

    function numbersEqual(a, b) {
        if (typeof a !== 'number' || typeof b !== 'number' || !isFinite(a) || !isFinite(b)) return false;
        return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
    }

    // ---------- Größen mit Einheiten ----------
    // Jede Einheit gehört zu einer Größenart und hat einen Faktor zur kleinsten Einheit.
    var UNITS = {
        mm: ['length', 1], cm: ['length', 10], dm: ['length', 100], m: ['length', 1000], km: ['length', 1000000],
        mg: ['mass', 1], g: ['mass', 1000], kg: ['mass', 1000000], t: ['mass', 1000000000],
        s: ['time', 1], sek: ['time', 1], sekunde: ['time', 1], sekunden: ['time', 1],
        min: ['time', 60], minute: ['time', 60], minuten: ['time', 60],
        h: ['time', 3600], std: ['time', 3600], stunde: ['time', 3600], stunden: ['time', 3600],
        d: ['time', 86400], tag: ['time', 86400], tage: ['time', 86400], tagen: ['time', 86400],
        ct: ['money', 1], cent: ['money', 1], '€': ['money', 100], euro: ['money', 100], eur: ['money', 100]
    };

    function unitInfo(unit) {
        return UNITS[String(unit).toLowerCase()] || null;
    }

    // Liest eine Größe wie "23 m 38 cm", "2,15 m", "70 € 3 ct", "1 h 20 min" oder "5:55" (Dauer).
    // Eine Zahl ohne Einheit gilt in defaultUnit.
    // Ergebnis: { value: Wert in der kleinsten Einheit, kind: Größenart, units: [verwendete Einheiten] } oder null.
    function parseQuantity(input, defaultUnit) {
        var def = unitInfo(defaultUnit);
        var s = String(input == null ? '' : input).trim().replace(/ | /g, ' ').replace(/€/g, ' € ');
        if (s === '') return null;

        // Dauer im Uhrzeit-Format: 5:55 = 5 h 55 min
        var colon = /^(\d{1,3}):(\d{2})\s*(h|std)?$/i.exec(s);
        if (colon && def && def[0] === 'time') {
            var mins = Number(colon[2]);
            if (mins > 59) return null;
            return { value: Number(colon[1]) * 3600 + mins * 60, kind: 'time', units: ['h', 'min'] };
        }

        var re = /(\d+(?:[.\s]\d{3})*(?:,\d+)?|,\d+)\s*([a-zA-ZäöüÄÖÜ€]*)/g;
        var m, total = 0, kind = null, units = [], rest = s, count = 0, bare = false;
        while ((m = re.exec(s))) {
            count++;
            var n = parseNumber(m[1]);
            var unit = m[2] ? m[2].toLowerCase() : '';
            if (!unit) bare = true;
            var info = unit ? unitInfo(unit) : def;
            if (isNaN(n) || !info) return null;
            if (kind && info[0] !== kind) return null;
            kind = info[0];
            total += n * info[1];
            units.push(unit || String(defaultUnit).toLowerCase());
            rest = rest.replace(m[0], ' ');
        }
        // Erlaubt sind dazwischen nur Leerzeichen, "und" und "+".
        if (!count || /\S/.test(rest.replace(/\bund\b|\+/gi, ' '))) return null;
        // Eine Zahl ohne Einheit nur, wenn sie allein steht ("23 m 38" ist unklar).
        if (count > 1 && bare) return null;
        return { value: total, kind: kind, units: units };
    }

    // Wandelt einen Wert in einer Einheit in die kleinste Einheit um.
    function toBase(value, unit) {
        var info = unitInfo(unit);
        return info ? value * info[1] : NaN;
    }

    // Liest eine Uhrzeit: "17:12", "17.12", "17.12 Uhr", "17 Uhr 12", "8 Uhr". Ergebnis: Minuten seit Mitternacht oder NaN.
    function parseClock(input) {
        var s = String(input == null ? '' : input).trim().toLowerCase().replace(/\s+/g, ' ');
        var m = /^(\d{1,2})\s*[:.,]\s*(\d{2})\s*(uhr)?$/.exec(s) || /^(\d{1,2})\s*uhr\s*(\d{1,2})?$/.exec(s);
        if (!m) return NaN;
        var h = Number(m[1]), min = m[2] ? Number(m[2]) : 0;
        if (h > 24 || min > 59) return NaN;
        return (h * 60 + min) % 1440;
    }

    var api = {
        parseNumber: parseNumber,
        numbersEqual: numbersEqual,
        parseQuantity: parseQuantity,
        parseClock: parseClock,
        unitInfo: unitInfo,
        toBase: toBase
    };
    global.TMNumber = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
