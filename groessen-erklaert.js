// TeachMath – Lernseite „Größen & Maßstab erklärt“: Treppen, Umrechner, Modell-Rechner, Quiz
(function () {
    var G = window.Groessen;
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (t) {
        return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
    };
    var UNIT_NAMES = {
        km: 'Kilometer', m: 'Meter', dm: 'Dezimeter', cm: 'Zentimeter', mm: 'Millimeter',
        t: 'Tonne', kg: 'Kilogramm', g: 'Gramm', mg: 'Milligramm',
        d: 'Tag', h: 'Stunde', min: 'Minute', s: 'Sekunde',
        '€': 'Euro', ct: 'Cent'
    };

    // ---------- Einheiten-Treppen ----------
    function renderLadder(el) {
        var ladder = G.LADDERS[el.dataset.kind];
        var html = '';
        ladder.units.forEach(function (u, i) {
            html += '<div class="ge-step" style="--i:' + i + '"><b>' + esc(u) + '</b><small>' + UNIT_NAMES[u] + '</small></div>';
            if (i < ladder.factors.length) {
                var f = G.fmt(ladder.factors[i]);
                html += '<div class="ge-step-arrow" style="--i:' + i + '"><span class="down">· ' + f + ' ↘</span><span class="up">↖ : ' + f + '</span></div>';
            }
        });
        el.innerHTML = html;
    }

    // ---------- Treppen-Umrechner ----------
    var ALL_UNITS = [
        ['Länge', G.LADDERS.length.units],
        ['Gewicht', G.LADDERS.mass.units],
        ['Zeit', G.LADDERS.time.units],
        ['Geld', G.LADDERS.money.units]
    ];

    function fillUnitSelect(sel, kind, selected) {
        sel.innerHTML = '';
        ALL_UNITS.forEach(function (group) {
            if (kind && G.kindOf(group[1][0]) !== kind) return;
            var og = document.createElement('optgroup');
            og.label = group[0];
            group[1].forEach(function (u) {
                var o = document.createElement('option');
                o.value = u;
                o.textContent = u + ' (' + UNIT_NAMES[u] + ')';
                if (u === selected) o.selected = true;
                og.appendChild(o);
            });
            sel.appendChild(og);
        });
    }

    function updateConverter() {
        var from = $('conv-from').value;
        var kind = G.kindOf(from);
        // Zieleinheit muss zur gleichen Größenart gehören
        if (G.kindOf($('conv-to').value) !== kind) {
            var units = G.LADDERS[kind].units;
            fillUnitSelect($('conv-to'), kind, units[Math.min(units.indexOf(from) + 1, units.length - 1)]);
        }
        var to = $('conv-to').value;
        var value = TMNumber.parseNumber($('conv-value').value);
        var out = $('conv-result');
        if (isNaN(value)) { out.innerHTML = '<span class="ge-bad">Bitte gib eine Zahl ein, z. B. 3 oder 2,5.</span>'; return; }

        var r = G.conversionSteps(value, from, to);
        if (r.op === '=') { out.innerHTML = 'Gleiche Einheit – da gibt es nichts umzurechnen: <b>' + G.fmt(value) + ' ' + esc(from) + '</b>'; return; }

        var html = '<div class="ge-path">';
        r.steps.forEach(function (s) {
            html += '<span class="ge-chip">' + esc(s.from) + '</span><span class="ge-op ' + (s.op === '·' ? 'down' : 'up') + '">' + s.op + ' ' + G.fmt(s.factor) + '</span>';
        });
        html += '<span class="ge-chip">' + esc(to) + '</span></div>';
        html += '<p>' + (r.op === '·' ? '⬇️ Treppe <b>runter</b> → <b>mal</b>' : '⬆️ Treppe <b>rauf</b> → <b>geteilt</b>') +
            (r.steps.length > 1 ? ' – zusammen <b>' + r.op + ' ' + G.fmt(r.factor) + '</b>' : '') + '</p>';
        html += '<div class="ge-big">' + G.fmt(value) + ' ' + esc(from) + ' ' + r.op + ' ' + G.fmt(r.factor) +
            ' = <b>' + G.fmt(r.result) + ' ' + esc(to) + '</b></div>';
        var mixed = G.formatMixed(TMNumber.toBase(value, from), kind);
        if (mixed !== G.fmt(r.result) + ' ' + to && mixed !== G.fmt(value) + ' ' + from) {
            html += '<p class="ge-small">Anders geschrieben: <b>' + esc(mixed) + '</b></p>';
        }
        if (kind === 'time' && r.result % 1 !== 0) {
            html += '<p class="ge-warn-inline">⚠️ Bei Zeiten sind Kommazahlen tückisch – schreib lieber <b>' + esc(mixed) + '</b>.</p>';
        }
        out.innerHTML = html;
    }

    // ---------- Auto-Vergleich (Modell neben echtem Auto) ----------
    function carSvg(widthPx, color) {
        var w = Math.max(widthPx, 2), h = w * 0.36;
        return '<svg class="ge-car" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">' +
            '<path d="M6 24 L10 15 L30 13 L42 4 L70 4 L82 13 L95 15 L97 24 Z" fill="' + color + '"/>' +
            '<path d="M44 7 L68 7 L77 13 L36 13 Z" fill="#dbeafe"/>' +
            '<circle cx="25" cy="27" r="8" fill="#1e293b"/><circle cx="25" cy="27" r="3.5" fill="#cbd5e1"/>' +
            '<circle cx="78" cy="27" r="8" fill="#1e293b"/><circle cx="78" cy="27" r="3.5" fill="#cbd5e1"/>' +
            '</svg>';
    }

    function renderCars(el, modelCm, realCm) {
        if (!el) return;
        var maxPx = Math.min(el.clientWidth || 320, 420) - 10;
        var realPx = maxPx;
        var modelPx = realPx * modelCm / realCm;
        el.innerHTML =
            '<div class="ge-car-row"><span>🧸 Modell: ' + esc(G.formatMixed(modelCm * 10, 'length')) + '</span><div class="ge-car-box">' + carSvg(modelPx, '#f97316') + '</div></div>' +
            '<div class="ge-car-row"><span>🌍 In echt: ' + esc(G.formatMixed(realCm * 10, 'length')) + '</span><div class="ge-car-box">' + carSvg(realPx, '#6366f1') + '</div></div>' +
            (modelPx < 4 ? '<p class="ge-small">Das Modell ist so klein, dass man es hier kaum noch sieht! 🔬</p>' : '');
    }

    // ---------- Modell-Rechner ----------
    function updateScale() {
        var x = Number($('scale-select').value);
        var dir = $('scale-dir').value;
        var unit = $('scale-unit').value;
        var value = TMNumber.parseNumber($('scale-value').value);
        var out = $('scale-result');
        var cars = $('car-live');
        if (isNaN(value) || value <= 0) { out.innerHTML = '<span class="ge-bad">Bitte gib eine Länge größer als 0 ein.</span>'; cars.innerHTML = ''; return; }

        var cm = TMNumber.toBase(value, unit) / 10;
        var r = G.scaleLength(cm, { left: 1, right: x }, dir);
        var given = G.fmt(value) + ' ' + unit;
        var steps = [];
        if (unit !== 'cm') steps.push('In cm umrechnen: ' + given + ' = ' + G.fmt(cm) + ' cm');
        steps.push((dir === 'toReal' ? 'Modell → Wirklichkeit: <b>mal ' : 'Wirklichkeit → Modell: <b>geteilt durch ') + G.fmt(x) + '</b>');
        steps.push(G.fmt(cm) + ' cm ' + r.op + ' ' + G.fmt(x) + ' = <b>' + G.fmt(r.result) + ' cm</b>');
        var mixed = G.formatMixed(r.result * 10, 'length');
        if (mixed !== G.fmt(r.result) + ' cm') steps.push('Schöner geschrieben: <b>' + esc(mixed) + '</b>');

        out.innerHTML = '<ol>' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
        var modelCm = dir === 'toReal' ? cm : r.result;
        var realCm = dir === 'toReal' ? r.result : cm;
        // Der Auto-Vergleich passt nur bei Autos und Loks
        if (x <= 100) renderCars(cars, modelCm, realCm); else cars.innerHTML = '';
    }

    // ---------- Quiz ----------
    var QUIZ = [
        { q: '3 km = ? m', type: 'quantity', value: 3000, unit: 'm', why: 'km → m: Treppe runter, mal 1000 → 3 · 1000 = 3000 m' },
        { q: '4500 g = ? kg', type: 'quantity', value: 4.5, unit: 'kg', why: 'g → kg: Treppe rauf, geteilt durch 1000 → 4500 : 1000 = 4,5 kg' },
        { q: '2 h 15 min = ? min', type: 'quantity', value: 135, unit: 'min', why: '2 h = 120 min, dazu 15 min → 135 min' },
        { q: '7,50 € = ? ct', type: 'quantity', value: 750, unit: 'ct', why: '€ → ct: mal 100 → 750 ct' },
        { q: '2,5 km = ? m (Vorsicht, Falle!)', type: 'quantity', value: 2500, unit: 'm', why: '2,5 km = 2,500 km = 2 km 500 m = 2500 m' },
        { q: 'Ein Modellauto im Maßstab 1 : 43 ist 10 cm lang. Wie lang ist das echte Auto?', type: 'quantity', value: 430, unit: 'cm', anyUnit: true, why: '10 cm · 43 = 430 cm = 4 m 30 cm' },
        { q: 'Auf einer Karte im Maßstab 1 : 50 000 ist ein Weg 6 cm lang. Wie lang ist er in Wirklichkeit?', type: 'quantity', value: 3, unit: 'km', anyUnit: true, why: '6 cm · 50 000 = 300 000 cm = 3000 m = 3 km' },
        { q: 'Ein Turm ist 60 m hoch, sein Modell 30 cm. Welcher Maßstab ist das? Gib x in 1 : x an.', type: 'number', value: 200, why: '60 m = 6000 cm; 6000 cm : 30 cm = 200 → 1 : 200' }
    ];

    function renderQuiz() {
        var list = $('quiz-list');
        list.innerHTML = '';
        QUIZ.forEach(function (item, i) {
            var row = document.createElement('div');
            row.className = 'ge-quiz-item';
            row.innerHTML =
                '<div class="ge-quiz-q"><span class="ge-quiz-n">' + (i + 1) + '</span>' + esc(item.q) + '</div>' +
                '<div class="ge-quiz-a">' +
                '<input type="text" autocomplete="off" inputmode="' + (item.anyUnit ? 'text' : 'decimal') + '" placeholder="' +
                (item.anyUnit ? 'z. B. 4 m 30 cm' : item.type === 'number' ? 'Zahl' : 'Zahl in ' + esc(item.unit)) + '">' +
                '<button type="button" class="ge-btn ge-btn-small">Prüfen</button></div>' +
                '<div class="ge-quiz-fb" aria-live="polite"></div>';
            var input = row.querySelector('input');
            var fb = row.querySelector('.ge-quiz-fb');
            var check = function () {
                var raw = input.value.trim();
                if (!raw) { input.focus(); return; }
                var ok;
                if (item.type === 'number') {
                    var n = TMNumber.parseNumber(raw);
                    ok = isNaN(n) ? null : TMNumber.numbersEqual(n, item.value);
                } else {
                    ok = checkKa2Answer({ type: 'quantity', targetUnit: item.unit, value: item.value, anyUnit: !!item.anyUnit }, raw);
                }
                if (ok === null) {
                    fb.className = 'ge-quiz-fb bad';
                    fb.textContent = item.anyUnit ? 'Das konnte ich nicht lesen. Schreib z. B. 4 m 30 cm.' : 'Bitte gib eine Zahl ein.';
                    return;
                }
                row.dataset.result = ok ? 'right' : 'wrong';
                fb.className = 'ge-quiz-fb ' + (ok ? 'good' : 'bad');
                fb.textContent = (ok ? '🎉 Richtig! ' : '❌ Noch nicht. ') + item.why;
                updateScore();
            };
            row.querySelector('button').addEventListener('click', check);
            input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
            list.appendChild(row);
        });
    }

    function updateScore() {
        var rows = document.querySelectorAll('.ge-quiz-item');
        var done = 0, right = 0;
        rows.forEach(function (r) { if (r.dataset.result) { done++; if (r.dataset.result === 'right') right++; } });
        var box = $('quiz-score');
        if (!done) { box.textContent = ''; return; }
        box.textContent = right + ' von ' + rows.length + ' richtig' +
            (done === rows.length ? (right === rows.length ? ' – super, du bist ein Größen-Profi! 🏆' : ' – schau dir die Erklärungen oben nochmal an und versuch es erneut. 💪') : '');
    }

    // ---------- Start ----------
    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.ge-ladder').forEach(renderLadder);

        fillUnitSelect($('conv-from'), null, 'km');
        fillUnitSelect($('conv-to'), 'length', 'cm');
        ['conv-value', 'conv-from', 'conv-to'].forEach(function (id) {
            $(id).addEventListener('input', updateConverter);
            $(id).addEventListener('change', updateConverter);
        });
        updateConverter();

        // Beim Richtungswechsel ein passendes Startbeispiel eintragen
        $('scale-dir').addEventListener('change', function () {
            var toReal = $('scale-dir').value === 'toReal';
            $('scale-value').value = toReal ? '25' : '4,5';
            $('scale-unit').value = toReal ? 'cm' : 'm';
        });
        ['scale-select', 'scale-dir', 'scale-value', 'scale-unit'].forEach(function (id) {
            $(id).addEventListener('input', updateScale);
            $(id).addEventListener('change', updateScale);
        });
        updateScale();

        renderCars($('car-example'), 25, 450);
        window.addEventListener('resize', function () { renderCars($('car-example'), 25, 450); updateScale(); });

        renderQuiz();
    });

    // Für Tests
    window.GroessenSeite = { QUIZ: QUIZ };
})();
