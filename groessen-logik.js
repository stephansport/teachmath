// TeachMath – Rechenlogik für die Lernseite „Größen & Maßstab erklärt“
// Ohne DOM, damit sie auch in tests/run-tests.js geprüft werden kann. Benötigt number-input.js.
(function (global) {
    // Die "Einheiten-Treppen": von groß nach klein, mit der Zahl zur nächsten Stufe.
    var LADDERS = {
        length: { units: ['km', 'm', 'dm', 'cm', 'mm'], factors: [1000, 10, 10, 10] },
        mass: { units: ['t', 'kg', 'g', 'mg'], factors: [1000, 1000, 1000] },
        time: { units: ['d', 'h', 'min', 's'], factors: [24, 60, 60] },
        money: { units: ['€', 'ct'], factors: [100] }
    };

    // Für gemischte Schreibweise ("4 m 50 cm") – dm wird im Alltag kaum benutzt.
    var MIXED_UNITS = {
        length: ['km', 'm', 'cm', 'mm'],
        mass: ['t', 'kg', 'g', 'mg'],
        time: ['d', 'h', 'min', 's'],
        money: ['€', 'ct']
    };

    function kindOf(unit) {
        var info = TMNumber.unitInfo(unit);
        return info ? info[0] : null;
    }

    // Schulschreibweise: 1000, 42 000, 100 000, 2,5 (Tausendergruppen ab 5 Stellen mit Leerzeichen)
    function fmt(n) {
        var s = Number(n.toPrecision(12)).toLocaleString('de-DE', { maximumFractionDigits: 6 });
        var whole = s.split(',')[0].replace(/\./g, '');
        if (whole.replace('-', '').length <= 4) return s.replace(/\./g, '');
        return s.replace(/\./g, '\u00a0');
    }

    // Weg über die Treppe von einer Einheit zur anderen.
    // Ergebnis: { steps: [{ from, to, op: '·' | ':', factor }], op, factor, result } oder null.
    function conversionSteps(value, from, to) {
        var kind = kindOf(from);
        if (!kind || kind !== kindOf(to)) return null;
        var ladder = LADDERS[kind];
        var i = ladder.units.indexOf(from), j = ladder.units.indexOf(to);
        if (i === -1 || j === -1) return null;
        var steps = [], factor = 1;
        if (i < j) {
            for (var k = i; k < j; k++) {
                steps.push({ from: ladder.units[k], to: ladder.units[k + 1], op: '·', factor: ladder.factors[k] });
                factor *= ladder.factors[k];
            }
        } else {
            for (var k2 = i; k2 > j; k2--) {
                steps.push({ from: ladder.units[k2], to: ladder.units[k2 - 1], op: ':', factor: ladder.factors[k2 - 1] });
                factor *= ladder.factors[k2 - 1];
            }
        }
        var op = i < j ? '·' : (i > j ? ':' : '=');
        var result = op === '·' ? value * factor : op === ':' ? value / factor : value;
        return { steps: steps, op: op, factor: factor, result: Number(result.toPrecision(12)) };
    }

    // Wert in der kleinsten Einheit → "4 m 50 cm", "1 h 30 min", "4,50 €"
    function formatMixed(baseValue, kind) {
        if (kind === 'money') {
            var euro = baseValue / 100;
            return (baseValue % 100 ? fmt(Math.floor(euro)) + ',' + String(Math.round(baseValue % 100)).padStart(2, '0') : fmt(euro)) + ' €';
        }
        var units = MIXED_UNITS[kind];
        var rest = Math.round(baseValue * 1000) / 1000;
        var parts = [];
        units.forEach(function (u, idx) {
            var f = TMNumber.unitInfo(u)[1];
            var isLast = idx === units.length - 1;
            var n = isLast ? rest / f : Math.floor(rest / f + 1e-9);
            if (n > 0 || (isLast && !parts.length)) {
                parts.push(fmt(n) + ' ' + u);
                rest = Math.round((rest - n * f) * 1000) / 1000;
            }
        });
        return parts.join(' ');
    }

    // Maßstab 1 : x (Verkleinerung) oder x : 1 (Vergrößerung).
    //   toReal: Länge im Modell/Bild → Wirklichkeit
    //   toModel: Wirklichkeit → Modell/Bild
    // Werte in cm. Ergebnis in cm.
    function scaleLength(lengthCm, scale, direction) {
        var shrink = scale.left === 1; // 1 : x
        var x = shrink ? scale.right : scale.left;
        var toReal = direction === 'toReal';
        var multiply = shrink ? toReal : !toReal;
        return { result: Number((multiply ? lengthCm * x : lengthCm / x).toPrecision(12)), op: multiply ? '·' : ':', factor: x };
    }

    // Maßstab aus zwei Längen (gleiche Einheit!): Wirklichkeit : Modell
    function findScale(realCm, modelCm) {
        if (!(realCm > 0) || !(modelCm > 0)) return null;
        if (realCm >= modelCm) return { left: 1, right: Number((realCm / modelCm).toPrecision(12)) };
        return { left: Number((modelCm / realCm).toPrecision(12)), right: 1 };
    }

    var api = {
        LADDERS: LADDERS,
        kindOf: kindOf,
        fmt: fmt,
        conversionSteps: conversionSteps,
        formatMixed: formatMixed,
        scaleLength: scaleLength,
        findScale: findScale
    };
    global.Groessen = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
