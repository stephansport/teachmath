// TeachMath – Gebirgs-Abenteuer „Verirrt im Zahlengebirge“
// Die Spiel-Logik steckt in explore-engine.js, die Daten in mountain-data.js.
var MG = createExploreGame({
    key: "mountain",
    items: M_ITEMS,
    challenges: M_CHALLENGES,
    locations: M_LOCATIONS,
    scenes: M_SCENES,
    startLoc: "crash",
    startScene: "gipfel",
    hudIcon: "🧗",
    restButton: "😴 Auf der Pritsche ausruhen (einmalig: alle ❤️ zurück)",
    restMessage: "😴 Du schläfst eine Stunde auf der Pritsche. Ausgeruht hast du wieder alle ❤️!",
    exitsLabel: "🚪 Wege aus dem Gebirge"
});

document.addEventListener("DOMContentLoaded", function () { MG.init(); });
