// TeachMath – Dschungel-Abenteuer „Verirrt im Zahlendschungel“
// Die Spiel-Logik steckt in explore-engine.js, die Daten in jungle-data.js.
var JG = createExploreGame({
    key: "jungle",
    items: J_ITEMS,
    challenges: J_CHALLENGES,
    locations: J_LOCATIONS,
    scenes: J_SCENES,
    startLoc: "lager",
    startScene: "ruine",
    hudIcon: "🌿",
    restButton: "😴 In der Hängematte ausruhen (einmalig: alle ❤️ zurück)",
    restMessage: "😴 Du schläfst eine Stunde in der Hängematte. Ausgeruht hast du wieder alle ❤️!",
    exitsLabel: "🚪 Wege aus dem Dschungel"
});

document.addEventListener("DOMContentLoaded", function () { JG.init(); });
