// ============================================================================
//  app.js – das Grundgerüst, das jede Seite lädt
// ----------------------------------------------------------------------------
//  Stellt bereit:
//    auth, db            → Firebase Anmeldung und Datenbank (Firestore)
//    App.nutzer          → angemeldeter Nutzer (uid, email) – nach App.start()
//    App.profil          → Profil aus Firestore (users/<uid>): vorname, nachname …
//    App.start(fn)       → Seite schützen: nur angemeldet, dann fn(nutzer, profil)
//    App.meldung(text)   → kleine Einblendung unten rechts (zweiter Wert true = Fehler)
//    App.fehlertext(err) → Firebase-Fehler als verständlicher deutscher Satz
//    App.esc(text)       → Text sicher in HTML einsetzen
// ============================================================================
(function () {
    'use strict';

    // ---------- Farbschema (hell / dunkel) sofort setzen, damit nichts aufblitzt ----------
    const gespeichert = localStorage.getItem('farbschema');
    document.documentElement.dataset.theme = gespeichert || 'dark';   // Standard: dunkel. Hell wird über den Knopf oben rechts gewählt und gemerkt.

    // ---------- Firebase starten ----------
    const cfg = window.FIREBASE_CONFIG || {};
    const eingerichtet = !!cfg.apiKey && cfg.apiKey !== 'HIER_EINFUEGEN';
    if (eingerichtet && window.firebase && !firebase.apps.length) firebase.initializeApp(cfg);
    const auth = eingerichtet && window.firebase ? firebase.auth() : null;
    const db = eingerichtet && window.firebase ? firebase.firestore() : null;
    window.auth = auth; window.db = db;

    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

    const FEHLER = {
        'auth/invalid-email': 'Die E-Mail-Adresse ist ungültig.',
        'auth/user-disabled': 'Dieses Konto wurde gesperrt.',
        'auth/user-not-found': 'E-Mail oder Passwort ist falsch.',
        'auth/wrong-password': 'E-Mail oder Passwort ist falsch.',
        'auth/invalid-credential': 'E-Mail oder Passwort ist falsch.',
        'auth/invalid-login-credentials': 'E-Mail oder Passwort ist falsch.',
        'auth/email-already-in-use': 'Mit dieser E-Mail gibt es schon ein Konto.',
        'auth/weak-password': 'Das Passwort ist zu kurz (mindestens 6 Zeichen).',
        'auth/too-many-requests': 'Zu viele Versuche. Bitte warte kurz und versuche es dann noch einmal.',
        'auth/network-request-failed': 'Keine Verbindung. Bitte Internet prüfen.',
        'auth/requires-recent-login': 'Bitte melde dich aus Sicherheitsgründen neu an und versuche es dann noch einmal.',
        'auth/operation-not-allowed': 'Die Anmeldung mit E-Mail und Passwort ist in Firebase noch nicht eingeschaltet (siehe README, Schritt 2).',
        'auth/unauthorized-domain': 'Diese Adresse ist in Firebase nicht freigegeben (siehe README, Schritt 2: autorisierte Domains).',
        'permission-denied': 'Keine Berechtigung. Prüfe die Firestore-Regeln (siehe README, Schritt 3).',
        'unavailable': 'Die Datenbank ist gerade nicht erreichbar.'
    };
    const fehlertext = e => FEHLER[e && e.code] || (e && e.message) || 'Unbekannter Fehler.';

    // ---------- Einblendung ----------
    function meldung(text, fehler) {
        let box = document.getElementById('meldungen');
        if (!box) { box = document.createElement('div'); box.id = 'meldungen'; document.body.appendChild(box); }
        const el = document.createElement('div'); el.className = 'meldung' + (fehler ? ' fehler' : ''); el.textContent = text;
        box.appendChild(el); requestAnimationFrame(() => el.classList.add('da'));
        setTimeout(() => { el.classList.remove('da'); setTimeout(() => el.remove(), 300); }, fehler ? 5000 : 3000);
    }

    // ---------- Pfade: funktioniert auch, wenn die Seite in einem Unterordner liegt (z. B. GitHub Pages /mein-repo/) ----------
    const basis = (() => { const s = document.querySelector('script[src*="js/app.js"]'); return s ? s.src.replace(/js\/app\.js.*$/, '') : location.origin + '/'; })();
    const url = p => basis + String(p).replace(/^\//, '');

    // ---------- Seite schützen ----------
    function start(fn) {
        if (!auth) { location.replace(url('index.html')); return; }
        auth.onAuthStateChanged(async u => {
            if (!u) { location.replace(url('index.html') + '?weiter=' + encodeURIComponent(location.pathname + location.search)); return; }
            App.nutzer = u;
            try { const d = await db.collection('users').doc(u.uid).get(); App.profil = d.exists ? d.data() : {}; }
            catch (e) { App.profil = {}; console.warn('Profil konnte nicht geladen werden:', e); }
            document.documentElement.classList.add('bereit');
            if (window.Layout) Layout.aufbauen();
            if (fn) fn(u, App.profil);
        });
    }

    async function abmelden() { if (auth) await auth.signOut(); location.replace(url('index.html')); }

    window.App = { eingerichtet: !!auth, konfiguriert: eingerichtet, start, abmelden, meldung, fehlertext, esc, url, nutzer: null, profil: {} };
})();
