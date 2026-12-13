// TeachMath – Weltraum-Abenteuer
// Die Spiel-Logik steckt in explore-engine.js, die Daten in space-data.js.
var S = createExploreGame({
    key: "space",
    items: S_ITEMS,
    challenges: S_CHALLENGES,
    locations: S_LOCATIONS,
    scenes: S_SCENES,
    startLoc: "start",
    startScene: "planet",
    hudIcon: "🚀",
    restButton: "😴 Auf der Pritsche ausruhen (einmalig: alle ❤️ zurück)",
    restMessage: "😴 Du schläfst eine Stunde auf der Pritsche. Ausgeruht hast du wieder alle ❤️!",
    exitsLabel: "🚀 Wege zur Erde"
});

document.addEventListener("DOMContentLoaded", function () { S.init(); });
