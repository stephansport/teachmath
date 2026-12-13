// TeachMath – gemeinsame Hilfsfunktionen für alle Seiten
//
// Zentrales Verzeichnis aller localStorage-Schlüssel. Wer ein neues Spiel
// oder einen neuen Speicherschlüssel einführt, trägt ihn hier ein – dann
// berücksichtigen ihn die Einstellungen (Bestenlisten, Zurücksetzen) automatisch.
(function (global) {
    var KEYS = {
        state: 'teachmath_state',             // Fortschritt der Haupt-App (Punkte, Level, Streak …)
        highscores: 'teachmath_highscores',   // Bestenliste Matheaufgaben
        lastActive: 'lastActive',             // letzter aktiver Tag (für den Streak)
        adventureWins: 'teachmath_adventure_wins', // Anzahl gewonnener Abenteuer (für Erfolge)
        ka2Queue: 'teachmath_ka2_queue'       // Reihenfolge der Aufgaben „Klassenarbeit 2“
    };

    // Alle Abenteuer mit ihren Speicherschlüsseln.
    //   hs    – Bestenliste (Array von { name, score, goal?, date? })
    //   save  – laufender Spielstand
    //   extra – weitere Schlüssel (z. B. entdeckte Ausgänge)
    var GAMES = [
        { id: 'adventure', icon: '🏴‍☠️', name: 'Der Schatz der Zahleninsel', hs: 'adventure_hs', save: null, extra: [] },
        { id: 'jungle', icon: '🌿', name: 'Verirrt im Zahlendschungel', hs: 'jungle_hs', save: 'jungle_save', extra: ['jungle_exits'] },
        { id: 'mountain', icon: '🏔️', name: 'Verirrt im Zahlengebirge', hs: 'mountain_hs', save: 'mountain_save', extra: ['mountain_exits'] },
        { id: 'space', icon: '🚀', name: 'Weltraum-Abenteuer', hs: 'space_hs', save: 'space_save', extra: ['space_exits'] },
        { id: 'museum', icon: '🏛️', name: 'Nachts im Museum', hs: 'museum_hs', save: 'museum_save', extra: ['museum_routes'] }
    ];

    function readJSON(key, fallback) {
        try {
            var v = JSON.parse(localStorage.getItem(key));
            return v === null || v === undefined ? fallback : v;
        } catch (e) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* Speicher voll/gesperrt */ }
    }

    function gameKeys(game) {
        return [game.hs, game.save].concat(game.extra || []).filter(Boolean);
    }

    function allKeys() {
        var keys = Object.keys(KEYS).map(function (k) { return KEYS[k]; });
        GAMES.forEach(function (g) { keys = keys.concat(gameKeys(g)); });
        return keys;
    }

    function resetGame(id) {
        GAMES.forEach(function (g) {
            if (g.id === id) gameKeys(g).forEach(function (k) { localStorage.removeItem(k); });
        });
    }

    function resetAll() {
        allKeys().forEach(function (k) { localStorage.removeItem(k); });
    }

    // Zählt einen Abenteuer-Sieg für die Erfolge der Haupt-App.
    function recordAdventureWin() {
        var wins = Number(localStorage.getItem(KEYS.adventureWins) || '0') + 1;
        localStorage.setItem(KEYS.adventureWins, String(wins));
        return wins;
    }

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    global.TeachMath = {
        KEYS: KEYS,
        GAMES: GAMES,
        readJSON: readJSON,
        writeJSON: writeJSON,
        gameKeys: gameKeys,
        allKeys: allKeys,
        resetGame: resetGame,
        resetAll: resetAll,
        recordAdventureWin: recordAdventureWin,
        escapeHtml: escapeHtml
    };
    // Ältere Abenteuer rufen window.recordAdventureWin() auf.
    global.recordAdventureWin = recordAdventureWin;
})(typeof window !== 'undefined' ? window : globalThis);
