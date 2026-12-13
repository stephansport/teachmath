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

    var api = { parseNumber: parseNumber, numbersEqual: numbersEqual };
    global.TMNumber = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
