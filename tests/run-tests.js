#!/usr/bin/env node
// TeachMath – automatische Tests (ohne Abhängigkeiten)
//
//   node tests/run-tests.js            alle Tests
//   node tests/run-tests.js --runs 50  weniger Durchläufe pro Generator
//
// Geprüft wird:
//   1. Zahleneingabe (number-input.js) mit deutscher Schreibweise
//   2. Jeder Aufgaben-Generator der Haupt-App, in jeder Schwierigkeitsstufe, viele Male
//   3. Jede Rätselfunktion aller Abenteuer, viele Male
//   4. Die Ortskarten der Erkundungs-Abenteuer (Wege, Gegenstände, Rätsel, Ziele)
//   5. Das zentrale Speicher-Verzeichnis (teachmath-common.js)
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const runsArg = process.argv.indexOf('--runs');
const RUNS = runsArg !== -1 ? Number(process.argv[runsArg + 1]) : 300;

// ---------- Mini-Testframework ----------
let passed = 0;
const failures = [];
function check(name, cond, detail) {
    if (cond) { passed++; return true; }
    failures.push(name + (detail !== undefined ? ' → ' + detail : ''));
    return false;
}
function section(title) { console.log('\n▶ ' + title); }
function short(v) {
    const s = typeof v === 'string' ? v : JSON.stringify(v);
    return s && s.length > 140 ? s.slice(0, 140) + '…' : s;
}

// ---------- Browser-Attrappe ----------
function makeContext() {
    const store = new Map();
    const noop = () => {};
    const element = () => new Proxy({}, {
        get: (t, p) => (p in t ? t[p] : (p === 'classList' ? { add: noop, remove: noop, toggle: noop, contains: () => false } : (p === 'style' ? {} : noop))),
        set: (t, p, v) => { t[p] = v; return true; }
    });
    const ctx = {
        console,
        Math, JSON, Number, String, Array, Object, Date, Set, Map, RegExp, Error, isNaN, isFinite, parseFloat, parseInt,
        setTimeout: noop, clearTimeout: noop,
        alert: noop, confirm: () => true,
        localStorage: {
            getItem: k => (store.has(k) ? store.get(k) : null),
            setItem: (k, v) => store.set(k, String(v)),
            removeItem: k => store.delete(k),
            clear: () => store.clear(),
            _store: store
        },
        document: {
            addEventListener: noop,
            getElementById: element,
            querySelector: element,
            querySelectorAll: () => [],
            createElement: element
        },
        location: { href: '' }
    };
    ctx.window = ctx;
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    return ctx;
}
function load(ctx, ...files) {
    files.forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }));
}
function evalIn(ctx, code) { return vm.runInContext(code, ctx); }

// So würde ein Kind die Lösung eintippen: mit deutschen Tausenderpunkten bzw. Dezimalkomma.
function typedGerman(n) {
    return n.toLocaleString('de-DE', { maximumFractionDigits: 10 });
}

// ---------- 1. Zahleneingabe ----------
section('Zahleneingabe (number-input.js)');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js');
    const { parseNumber, numbersEqual } = ctx.TMNumber;
    const cases = [
        ['604.800', 604800], ['1.100.000', 1100000], ['1 100 000', 1100000], ['1.234,5', 1234.5],
        ['4,5', 4.5], ['4.5', 4.5], ['0,25', 0.25], ['-12', -12], ['−7', -7], ['  42 ', 42],
        ['12.30', 12.3], ['1.5', 1.5], ['1.500', 1500], ['77616', 77616], ['3,14', 3.14]
    ];
    cases.forEach(([input, expected]) =>
        check('parseNumber("' + input + '")', numbersEqual(parseNumber(input), expected), parseNumber(input) + ' statt ' + expected));
    ['', 'abc', '1,2,3', '12a', '1..2', '.', '-'].forEach(input =>
        check('parseNumber("' + input + '") ist ungültig', Number.isNaN(parseNumber(input)), parseNumber(input)));
    check('numbersEqual(0.1 + 0.2, 0.3)', numbersEqual(0.1 + 0.2, 0.3));

    // Größen
    const base = (s, unit) => { const q = ctx.TMNumber.parseQuantity(s, unit); return q ? q.value : null; };
    [
        ['23 m 38 cm', 'cm', 23380], ['2338', 'cm', 23380], ['23,38 m', 'cm', 23380], ['2,512 kg', 'g', 2512000],
        ['70 € 3 ct', '€', 7003], ['70,03 €', '€', 7003], ['5,48€', 'ct', 548], ['1 h 20 min', 'min', 4800],
        ['5:55', 'min', 21300], ['50 000', 'm', 50000000], ['3.000.000', 'mg', 3000000], ['2 km und 200 m', 'm', 2200000],
        ['10 Stunden 10 Minuten', 'min', 36600], ['1 t 600 kg', 'kg', 1600000000]
    ].forEach(([input, unit, expected]) =>
        check('parseQuantity("' + input + '", ' + unit + ')', numbersEqual(base(input, unit), expected), base(input, unit) + ' statt ' + expected));
    [['23 m 38', 'cm'], ['5 kg 3 m', 'kg'], ['abc', 'm'], ['12 äpfel', 'm'], ['', 'm'], ['5:75', 'min'], ['5:55', 'm']].forEach(([input, unit]) =>
        check('parseQuantity("' + input + '", ' + unit + ') ist ungültig', base(input, unit) === null, base(input, unit)));
    // Uhrzeiten
    [['17:12', 1032], ['17.12', 1032], ['17.12 Uhr', 1032], ['17 Uhr 12', 1032], ['8 Uhr', 480], ['24:40', 40], ['0:40', 40]].forEach(([input, expected]) =>
        check('parseClock("' + input + '")', ctx.TMNumber.parseClock(input) === expected, ctx.TMNumber.parseClock(input)));
    ['25:00', '8:7', 'abc', '17:60'].forEach(input =>
        check('parseClock("' + input + '") ist ungültig', Number.isNaN(ctx.TMNumber.parseClock(input))));
    check('numbersEqual(5, 6) ist falsch', !numbersEqual(5, 6));
    check('numbersEqual(NaN, NaN) ist falsch', !numbersEqual(NaN, NaN));
}

// ---------- Prüfung einer einzelnen Rätsel-Aufgabe ----------
// Erwartet { text|question, answer, hint?, accept? }.
function checkTask(label, t, { textKey = 'text', requireInteger = true, TMNumber }) {
    if (!check(label + ': liefert ein Objekt', t && typeof t === 'object', short(t))) return;
    check(label + ': hat Aufgabentext', typeof t[textKey] === 'string' && t[textKey].trim().length > 0, short(t));
    check(label + ': Text ohne "undefined"/"NaN"', !/undefined|NaN/.test(t[textKey] || ''), short(t[textKey]));
    if (t.hint !== undefined) check(label + ': Tipp ohne "undefined"/"NaN"', !/undefined|NaN/.test(String(t.hint)), short(t.hint));

    if (typeof t.answer !== 'number') {
        check(label + ': Antwort ist Text', typeof t.answer === 'string' && t.answer.length > 0, short(t.answer));
        return;
    }
    if (!check(label + ': Antwort ist eine endliche Zahl', Number.isFinite(t.answer), t.answer)) return;
    check(label + ': Antwort ist nicht negativ', t.answer >= 0, t.answer + ' bei ' + short(t[textKey]));
    check(label + ': Antwort ohne Rundungsfehler', Number(t.answer.toPrecision(12)) === t.answer, t.answer + ' bei ' + short(t[textKey]));
    if (requireInteger) {
        check(label + ': Antwort ist ganzzahlig', Number.isInteger(t.answer), t.answer + ' bei ' + short(t[textKey]));
    }
    // Die Lösung – so eingetippt, wie ein Kind sie schreibt – muss als richtig gelten.
    const typed = typedGerman(t.answer);
    const parsed = TMNumber.parseNumber(typed);
    const ok = typeof t.accept === 'function' ? t.accept(parsed) : TMNumber.numbersEqual(parsed, t.answer);
    check(label + ': Eingabe "' + typed + '" wird akzeptiert', ok, 'gelesen als ' + parsed);
}

// ---------- 2. Aufgaben der Haupt-App ----------
section('Aufgaben-Generatoren der Haupt-App (app.js)');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'teachmath-common.js', 'ka2-aufgaben.js', 'app.js');
    const gens = evalIn(ctx, 'exerciseGenerators');
    const state = evalIn(ctx, 'state');
    const TMNumber = ctx.TMNumber;
    const names = Object.keys(gens);
    const KNOWN_TYPES = ['input', 'choice', 'expression', 'numberLineTargets'];
    // Generatoren, bei denen Kommazahlen gewollt sind (z. B. 3308 m = 3,308 km)
    const DECIMAL_OK = ['lengthConversion'];
    const counts = {};

    ['leicht', 'mittel', 'schwer'].forEach(level => {
        state.currentDifficulty = level;
        names.forEach(name => {
            for (let i = 0; i < RUNS; i++) {
                const label = name + ' [' + level + ']';
                let ex;
                try { ex = gens[name](i % 2 === 1); } catch (e) { check(label + ': läuft ohne Fehler', false, e.message); break; }
                counts[name] = (counts[name] || 0) + 1;
                if (!check(label + ': liefert ein Objekt', ex && typeof ex === 'object')) break;
                check(label + ': bekannter Typ', KNOWN_TYPES.includes(ex.type), ex.type);
                check(label + ': hat Thema', typeof ex.topic === 'string' && ex.topic.length > 0);

                if (ex.type === 'choice') {
                    check(label + ': hat Frage', typeof ex.question === 'string' && !/undefined|NaN/.test(ex.question), short(ex.question));
                    check(label + ': mind. 2 Auswahlmöglichkeiten', Array.isArray(ex.choices) && ex.choices.length >= 2, short(ex.choices));
                    check(label + ': Auswahl ohne Doppelte', new Set((ex.choices || []).map(String)).size === (ex.choices || []).length, short(ex.choices));
                    // So liest checkAnswer() eine gewählte Antwort ein:
                    const readBack = c => { const n = Number(String(c).trim()); return Number.isFinite(n) ? n : String(c).trim(); };
                    const correct = (ex.choices || []).filter(c => {
                        const v = readBack(c);
                        return typeof ex.accept === 'function' ? ex.accept(v) : v === ex.answer;
                    });
                    check(label + ': genau eine Auswahl ist richtig', correct.length === 1, 'richtig: ' + short(correct) + ' von ' + short(ex.choices) + ', Antwort ' + short(ex.answer));
                } else if (ex.type === 'numberLineTargets') {
                    check(label + ': hat Zielwerte', Array.isArray(ex.targetValues) && ex.targetValues.length > 0, short(ex));
                    check(label + ': Zielwerte sind Zahlen', (ex.targetValues || []).every(Number.isFinite), short(ex.targetValues));
                } else {
                    checkTask(label, ex, { textKey: 'question', requireInteger: !DECIMAL_OK.includes(name), TMNumber });
                    if (ex.type === 'expression') {
                        check(label + ': hat Rechenausdruck', typeof ex.expression === 'string' && ex.expression.length > 0, short(ex));
                    }
                }
            }
        });
    });
    console.log('  ' + names.length + ' Generatoren, ' + Object.values(counts).reduce((a, b) => a + b, 0) + ' Aufgaben erzeugt');

    // Aufgabensätze für alle Themen
    const topics = ['mixed', 'addition', 'multiplication', 'conversions', 'geometry', 'advanced', 'wordProblems', 'challenge', 'boss', 'testPrep', 'testPrepPractice', 'ka2'];
    ['leicht', 'mittel', 'schwer'].forEach(level => {
        state.currentDifficulty = level;
        topics.forEach(topic => {
            let set;
            try { set = ctx.generateExerciseSet(topic, 10); } catch (e) { check('Aufgabensatz ' + topic + ' [' + level + ']', false, e.message); return; }
            check('Aufgabensatz ' + topic + ' [' + level + '] ist nicht leer', Array.isArray(set) && set.length > 0, short(set));
        });
    });
    // Jeder Generator aus den Pools existiert
    const pools = evalIn(ctx, 'topicDifficultyPools');
    const diffPools = evalIn(ctx, 'difficultyPools');
    const referenced = new Set();
    Object.values(pools).forEach(p => Object.values(p).forEach(list => list.forEach(n => referenced.add(n))));
    Object.values(diffPools).forEach(list => list.forEach(n => referenced.add(n)));
    referenced.forEach(n => check('Pool-Eintrag "' + n + '" hat einen Generator', typeof gens[n] === 'function'));
}

// ---------- Klassenarbeit 2 (ka2-aufgaben.js) ----------
section('Klassenarbeit 2: Größen und Maßstab (ka2-aufgaben.js)');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'teachmath-common.js', 'ka2-aufgaben.js', 'app.js');
    const T = ctx.TMNumber;
    const tasks = evalIn(ctx, 'KA2_TASKS');
    const build = evalIn(ctx, 'buildKa2Exercise');
    const answerOk = evalIn(ctx, 'checkKa2Answer');
    const de = n => n.toLocaleString('de-DE', { maximumFractionDigits: 6 });
    const counts = {};
    check('Es gibt Aufgaben', tasks.length > 0);
    const seen = new Set();

    tasks.forEach((t, i) => {
        const label = 'KA2 #' + (i + 1) + ' (' + t.src + ')';
        counts[t.kind] = (counts[t.kind] || 0) + 1;
        check(label + ': Frage ist eindeutig', !seen.has(t.question), t.question);
        seen.add(t.question);
        const ex = build(t);
        check(label + ': hat Frage und Thema', !!ex.question && ex.topic.startsWith('KA 2'));
        check(label + ': Texte ohne undefined/NaN', !/undefined|NaN/.test([ex.question, ex.hint, ex.solution, ex.display].join(' ')));

        if (ex.type === 'quantity') {
            const u = ex.targetUnit;
            check(label + ': Einheit "' + u + '" ist bekannt', !!T.unitInfo(u));
            // Richtige Antworten
            check(label + ': "' + de(ex.value) + '" wird akzeptiert', answerOk(ex, de(ex.value)) === true);
            check(label + ': "' + de(ex.value) + ' ' + u + '" wird akzeptiert', answerOk(ex, de(ex.value) + ' ' + u) === true);
            // Die angezeigte Lösung passt zum Wert (z. B. "23 m 38 cm" = 2338 cm)
            const shown = ex.display.split(' (')[0];
            const q = T.parseQuantity(shown, u);
            check(label + ': Lösung "' + shown + '" passt zum Wert ' + de(ex.value) + ' ' + u,
                q && T.numbersEqual(q.value, T.toBase(ex.value, u)), q && q.value);
            if (ex.anyUnit) check(label + ': Lösung "' + shown + '" wird akzeptiert', answerOk(ex, shown) === true);
            // Falsche Antworten
            check(label + ': falscher Wert wird abgelehnt', answerOk(ex, de(ex.value + 1) + ' ' + u) === false);
            // Bei reinen Umrechnungen "X = ? u" die linke Seite selbst ausrechnen
            const conv = /^([^=]+?) = \? (\S+)$/.exec(t.question);
            if (conv && conv[2] === u) {
                const left = T.parseQuantity(conv[1], u);
                if (left) {
                    check(label + ': ' + t.question + ' → ' + de(ex.value) + ' stimmt', T.numbersEqual(left.value, T.toBase(ex.value, u)),
                        'richtig wäre ' + de(left.value / T.unitInfo(u)[1]));
                    // In der Ausgangseinheit abschreiben gilt nicht
                    if (!ex.anyUnit && left.units.some(x => T.unitInfo(x)[1] !== T.unitInfo(u)[1])) {
                        check(label + ': "' + conv[1] + '" (nicht umgerechnet) wird abgelehnt', answerOk(ex, conv[1]) === false);
                    }
                }
            }
        } else if (ex.type === 'clock') {
            check(label + ': "' + ex.time + '" wird akzeptiert', answerOk(ex, ex.time) === true);
            check(label + ': "' + ex.time.replace(':', '.') + ' Uhr" wird akzeptiert', answerOk(ex, ex.time.replace(':', '.') + ' Uhr') === true);
            const [h, m] = ex.time.split(':').map(Number);
            const wrong = h + ':' + String((m + 1) % 60).padStart(2, '0');
            check(label + ': "' + wrong + '" wird abgelehnt', answerOk(ex, wrong) === false);
        } else if (ex.type === 'choice') {
            check(label + ': Lösung ist genau einmal auswählbar', ex.choices.filter(c => c === ex.answer).length === 1, short(ex.choices));
            check(label + ': Auswahl ohne Doppelte', new Set(ex.choices).size === ex.choices.length);
            // Größen ordnen: nur die richtige Lösung ist wirklich aufsteigend sortiert
            if (ex.choices.every(c => c.includes(' < '))) {
                const sorted = c => {
                    const vals = c.split(' < ').map(x => { const q = T.parseQuantity(x, 'm'); return q ? q.value : NaN; });
                    return vals.every((v, k) => !isNaN(v) && (k === 0 || vals[k - 1] < v));
                };
                ex.choices.forEach(c => check(label + ': "' + c + '" ist ' + (c === ex.answer ? '' : 'nicht ') + 'aufsteigend',
                    sorted(c) === (c === ex.answer)));
            }
        } else {
            check(label + ': Antwort ist eine Zahl', Number.isFinite(ex.answer), ex.answer);
            check(label + ': "' + de(ex.answer) + '" wird gelesen', T.numbersEqual(T.parseNumber(de(ex.answer)), ex.answer));
            check(label + ': Lösungstext nennt die Antwort', String(ex.display).replace(/[\s.]/g, '').includes(String(ex.answer)), ex.display);
        }
    });
    console.log('  ' + tasks.length + ' Aufgaben: ' + Object.entries(counts).map(([k, v]) => k + ' ' + v).join(', '));

    // Runden: 10 verschiedene Aufgaben, und nach genug Runden kam jede Aufgabe dran
    const shownQuestions = new Set();
    const rounds = Math.ceil(tasks.length / 10);
    for (let r = 0; r < rounds; r++) {
        const set = ctx.generateExerciseSet('ka2', 10);
        check('KA2-Runde ' + (r + 1) + ': 10 verschiedene Aufgaben', set.length === 10 && new Set(set.map(e => e.question)).size === 10);
        set.forEach(e => shownQuestions.add(e.question));
    }
    check('KA2: nach ' + rounds + ' Runden kam jede Aufgabe dran', shownQuestions.size === tasks.length, shownQuestions.size + ' von ' + tasks.length);
}

// ---------- Lernseite Größen & Maßstab (groessen-logik.js, groessen-erklaert.js) ----------
section('Lernseite Größen & Maßstab');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'ka2-aufgaben.js', 'groessen-logik.js', 'groessen-erklaert.js');
    const T = ctx.TMNumber, G = ctx.Groessen;

    // Jede Umrechnung zwischen zwei Einheiten einer Treppe passt zu den Faktoren in number-input.js
    Object.keys(G.LADDERS).forEach(kind => {
        const units = G.LADDERS[kind].units;
        units.forEach((a, i) => {
            check('Treppe ' + kind + ': Faktor ' + a + ' → ' + (units[i + 1] || '-'),
                i === units.length - 1 || T.toBase(1, a) === T.toBase(G.LADDERS[kind].factors[i], units[i + 1]));
            units.forEach(b => {
                const r = G.conversionSteps(7, a, b);
                check('Umrechner 7 ' + a + ' → ' + b, r && T.numbersEqual(T.toBase(r.result, b), T.toBase(7, a)), r && r.result);
            });
        });
    });
    check('Umrechner lehnt verschiedene Größenarten ab', G.conversionSteps(1, 'kg', 'm') === null);

    // Gemischte Schreibweise lässt sich zurücklesen
    [[4500, 'length', '4 m 50 cm'], [42195000, 'length', '42 km 195 m'], [5400, 'time', '1 h 30 min'],
     [2512000, 'mass', '2 kg 512 g'], [1188, 'money', '11,88 €'], [100000, 'money', '1000 €']].forEach(([v, kind, expected]) => {
        const got = G.formatMixed(v, kind);
        check('formatMixed(' + v + ', ' + kind + ') = ' + expected, got === expected, got);
        const back = T.parseQuantity(got, kind === 'money' ? '€' : kind === 'length' ? 'mm' : kind === 'mass' ? 'mg' : 's');
        check('"' + got + '" lässt sich zurücklesen', back && T.numbersEqual(back.value, v), back && back.value);
    });
    check('fmt: Schulschreibweise', ['1000', '42\u00a0000', '2,5'].join('|') === [G.fmt(1000), G.fmt(42000), G.fmt(2.5)].join('|'),
        [G.fmt(1000), G.fmt(42000), G.fmt(2.5)].join('|'));

    // Beispiele von der Seite
    const s = (cm, l, r, dir) => G.scaleLength(cm, { left: l, right: r }, dir).result;
    check('Modellauto 1:18, 25 cm → 450 cm', s(25, 1, 18, 'toReal') === 450);
    check('Lok 1:87, 20 cm → 1740 cm', s(20, 1, 87, 'toReal') === 1740);
    check('Eiffelturm 33 000 cm, 1:1000 → 33 cm', s(33000, 1, 1000, 'toModel') === 33);
    check('Wanderkarte 1:25 000, 4 cm → 100 000 cm', s(4, 1, 25000, 'toReal') === 100000);
    check('Ameise 10:1, 0,5 cm → 5 cm im Bild', s(0.5, 10, 1, 'toModel') === 5);
    check('Ameise 10:1, 5 cm im Bild → 0,5 cm', s(5, 10, 1, 'toReal') === 0.5);
    const f = G.findScale(400, 10);
    check('Maßstab 4 m / 10 cm = 1 : 40', f.left === 1 && f.right === 40, JSON.stringify(f));

    // Quiz: jede Lösung wird akzeptiert, eine falsche nicht
    const answerOk = evalIn(ctx, 'checkKa2Answer');
    ctx.GroessenSeite.QUIZ.forEach((item, i) => {
        const label = 'Quiz ' + (i + 1) + ' (' + item.q + ')';
        if (item.type === 'number') {
            check(label + ': Lösung', T.numbersEqual(T.parseNumber(String(item.value)), item.value));
            return;
        }
        const ex = { type: 'quantity', targetUnit: item.unit, value: item.value, anyUnit: !!item.anyUnit };
        check(label + ': Lösung wird akzeptiert', answerOk(ex, G.fmt(item.value) + ' ' + item.unit) === true);
        check(label + ': Falsche Antwort wird abgelehnt', answerOk(ex, G.fmt(item.value + 1) + ' ' + item.unit) === false);
        check(label + ': Erklärung nennt die Lösung', item.why.replace(/\s/g, '').includes(G.fmt(item.value).replace(/\s/g, '')), item.why);
    });
    // Quiz-Lösungen nachrechnen
    const Q = ctx.GroessenSeite.QUIZ;
    check('Quiz 6: 10 cm · 43 = 430 cm', s(10, 1, 43, 'toReal') === Q[5].value);
    check('Quiz 7: 6 cm · 50 000 = 3 km', T.numbersEqual(T.toBase(s(6, 1, 50000, 'toReal'), 'cm'), T.toBase(Q[6].value, 'km')));
    check('Quiz 8: 6000 cm : 30 cm = 200', G.findScale(6000, 30).right === Q[7].value);
}

// ---------- 3. + 4. Erkundungs-Abenteuer ----------
const WORLDS = [
    { name: 'Dschungel', files: ['jungle-data.js'], prefix: 'J_', start: 'lager', startScene: 'ruine' },
    { name: 'Gebirge', files: ['mountain-data.js'], prefix: 'M_', start: 'crash', startScene: 'gipfel' },
    { name: 'Weltraum', files: ['space-data.js'], prefix: 'S_', start: 'start', startScene: 'planet' },
    { name: 'Museum', files: ['museum-data.js', 'museum-scenes.js'], prefix: 'MU_', start: null, startScene: null }
];
WORLDS.forEach(w => {
    section('Abenteuer: ' + w.name);
    const ctx = makeContext();
    load(ctx, 'number-input.js', ...w.files);
    const TMNumber = ctx.TMNumber;
    const CH = ctx[w.prefix + 'CHALLENGES'];
    const LOC = ctx[w.prefix + 'LOCATIONS'];
    const ITEMS = ctx[w.prefix + 'ITEMS'];
    const SCENES = ctx[w.prefix + 'SCENES'];

    Object.keys(CH).forEach(name => {
        for (let i = 0; i < RUNS; i++) {
            let t;
            try { t = CH[name](); } catch (e) { check(w.name + '/' + name + ': läuft ohne Fehler', false, e.message); break; }
            // Im Weltraum gibt es bewusst Kommazahlen (z. B. π).
            checkTask(w.name + '/' + name, t, { requireInteger: w.prefix !== 'S_', TMNumber });
        }
    });

    // Ortskarte
    const locKeys = Object.keys(LOC);
    if (w.start) check(w.name + ': Startort "' + w.start + '" existiert', !!LOC[w.start]);
    if (w.startScene && SCENES) check(w.name + ': Startbild "' + w.startScene + '" existiert', typeof SCENES[w.startScene] === 'function');
    const challengeRefs = [];
    locKeys.forEach(k => {
        const l = LOC[k];
        if (SCENES && l.scene) check(w.name + '/' + k + ': Bild "' + l.scene + '" existiert', typeof SCENES[l.scene] === 'function');
        (l.exits || []).forEach(e => {
            check(w.name + '/' + k + ': Weg nach "' + e.to + '" führt zu einem Ort', !!LOC[e.to]);
            (e.requires || []).forEach(r => check(w.name + '/' + k + ': benötigter Gegenstand "' + r + '" existiert', !!(ITEMS && ITEMS[r])));
            if (e.challenge) challengeRefs.push([k, e.challenge]);
        });
        (l.items || []).forEach(it => {
            check(w.name + '/' + k + ': Gegenstand "' + it.id + '" existiert', !!(ITEMS && ITEMS[it.id]));
            (it.requires || []).forEach(r => check(w.name + '/' + k + ': benötigter Gegenstand "' + r + '" existiert', !!(ITEMS && ITEMS[r])));
            if (it.challenge) challengeRefs.push([k, it.challenge]);
        });
        if (l.challenge && typeof l.challenge === 'string') challengeRefs.push([k, l.challenge]);
    });
    challengeRefs.forEach(([k, c]) => check(w.name + '/' + k + ': Rätsel "' + c + '" existiert', typeof CH[c] === 'function'));

    if (w.start) {
        // Ziele müssen erreichbar sein (Gegenstände, die man unterwegs findet, öffnen Wege).
        const goals = locKeys.filter(k => LOC[k].goal);
        check(w.name + ': hat mindestens ein Ziel', goals.length > 0);
        const visited = new Set([w.start]);
        const inv = new Set();
        let changed = true;
        while (changed) {
            changed = false;
            visited.forEach(k => {
                (LOC[k].items || []).forEach(it => {
                    if (!inv.has(it.id) && (it.requires || []).every(r => inv.has(r))) { inv.add(it.id); changed = true; }
                });
                (LOC[k].exits || []).forEach(e => {
                    if (!visited.has(e.to) && LOC[e.to] && (e.requires || []).every(r => inv.has(r))) { visited.add(e.to); changed = true; }
                });
            });
        }
        goals.forEach(g => check(w.name + ': Ziel "' + g + '" ist erreichbar', visited.has(g)));
    }
});

// ---------- 3. Geschichten-Abenteuer ----------
function storyChallenges(label, scenes, TMNumber) {
    Object.keys(scenes).forEach(sceneId => {
        (scenes[sceneId].steps || []).forEach((step, i) => {
            if (typeof step.challenge !== 'function') return;
            for (let r = 0; r < RUNS; r++) {
                let t;
                try { t = step.challenge(); } catch (e) { check(label + '/' + sceneId + '#' + i + ': läuft ohne Fehler', false, e.message); break; }
                checkTask(label + '/' + sceneId + '#' + i, t, { requireInteger: false, TMNumber });
            }
        });
    });
}
section('Abenteuer: Schatz der Zahleninsel');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'teachmath-common.js', 'adventure.js');
    storyChallenges('Schatzinsel', evalIn(ctx, 'adventure').scenes, ctx.TMNumber);
}
section('Abenteuer: Rätsel der Bachglocke');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'teachmath-common.js', 'forest-adventure.js');
    storyChallenges('Bachglocke', evalIn(ctx, 'forestAdventure').scenes, ctx.TMNumber);
}
section('Abenteuer: Klassenarbeits-Schloss');
{
    const ctx = makeContext();
    load(ctx, 'number-input.js', 'teachmath-common.js', 'classwork-adventure.js');
    const rooms = evalIn(ctx, 'rooms');
    rooms.forEach((room, i) => {
        for (let r = 0; r < RUNS; r++) {
            const t = room.createTask();
            if (t.type && t.type !== 'input' && typeof t.answer !== 'number') continue; // Zahlenstrahl/Auswahl
            checkTask('Schloss/' + (room.title || i), t, { textKey: 'question', requireInteger: false, TMNumber: ctx.TMNumber });
        }
    });
}

// ---------- 5. Speicher-Verzeichnis ----------
section('Speicher-Verzeichnis (teachmath-common.js)');
{
    const ctx = makeContext();
    load(ctx, 'teachmath-common.js');
    const TM = ctx.TeachMath;
    const used = new Set();
    fs.readdirSync(ROOT).filter(f => /\.(js|html)$/.test(f)).forEach(f => {
        const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
        const re = /localStorage\.(?:getItem|setItem|removeItem)\(\s*['"]([^'"]+)['"]/g;
        let m;
        while ((m = re.exec(src))) used.add(m[1]);
    });
    // Schlüssel der Engine: <key>_save/_hs/_exits
    const engineWorlds = ['jungle', 'mountain', 'space'];
    engineWorlds.forEach(w => ['_save', '_hs', '_exits'].forEach(s => used.add(w + s)));
    const known = new Set(TM.allKeys());
    used.forEach(k => check('Schlüssel "' + k + '" ist in teachmath-common.js eingetragen', known.has(k)));

    known.forEach(k => ctx.localStorage.setItem(k, '1'));
    TM.resetAll();
    check('resetAll() löscht alle Schlüssel', ctx.localStorage._store.size === 0, [...ctx.localStorage._store.keys()].join(', '));
    check('recordAdventureWin() zählt hoch', TM.recordAdventureWin() === 1 && TM.recordAdventureWin() === 2);
}

// ---------- Ergebnis ----------
console.log('\n' + '─'.repeat(60));
if (failures.length) {
    // Gleiche Fehler zusammenfassen
    const grouped = new Map();
    failures.forEach(f => {
        const key = f.split(' → ')[0];
        if (!grouped.has(key)) grouped.set(key, { n: 0, example: f });
        grouped.get(key).n++;
    });
    console.log('❌ ' + failures.length + ' Prüfungen fehlgeschlagen (' + grouped.size + ' verschiedene):\n');
    grouped.forEach(g => console.log('  • ' + g.example + (g.n > 1 ? '  (' + g.n + '×)' : '')));
    console.log('\n✅ ' + passed + ' bestanden');
    process.exit(1);
}
console.log('✅ Alle ' + passed + ' Prüfungen bestanden');
