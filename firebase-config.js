// ============================================================================
//  firebase-config.js – DEINE Firebase-Zugangsdaten
// ----------------------------------------------------------------------------
//  So kommst du an die Werte (einmalig, ca. 5 Minuten – Details in der README):
//  1. https://console.firebase.google.com → „Projekt hinzufügen“
//  2. Im Projekt auf das </>-Symbol („Web-App hinzufügen“) klicken
//  3. Den angezeigten Block „firebaseConfig“ hier unten einfügen
//
//  Diese Werte sind NICHT geheim (sie stehen bei jeder Firebase-Seite im
//  Browser). Geschützt werden deine Daten über die Firestore-Regeln
//  (Datei firestore.rules).
// ============================================================================

window.FIREBASE_CONFIG = {
    apiKey: "HIER_EINFUEGEN",
    authDomain: "dein-projekt.firebaseapp.com",
    projectId: "dein-projekt",
    storageBucket: "dein-projekt.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:0000000000000000"
};

// Name deines Dashboards – erscheint im Login, in der Seitenleiste und im Browser-Tab
window.APP_NAME = "Mein Dashboard";
