// ============================================================================
//  login.js – Anmelden, Registrieren, Passwort vergessen
// ----------------------------------------------------------------------------
//  Beim Registrieren wird zusätzlich ein Profil in Firestore angelegt:
//    users/<uid> = { vorname, nachname, email, erstelltAm }
//  Dort kannst du später weitere Felder ergänzen (z. B. rolle, einstellungen).
// ============================================================================
(function () {
    'use strict';
    const $ = id => document.getElementById(id);
    const name = window.APP_NAME || 'Mein Dashboard';
    $('login-name').textContent = name; $('login-logo').textContent = name[0]; document.title = 'Anmelden · ' + name;

    // Wohin nach dem Anmelden? (Wer eine geschützte Seite öffnen wollte, landet wieder dort.)
    const weiter = () => { const w = new URLSearchParams(location.search).get('weiter'); return w && w.startsWith('/') && !w.startsWith('//') ? w : App.url('dashboard.html'); };

    if (App.konfiguriert && !App.eingerichtet) $('nicht-eingerichtet').innerHTML = '<b>Firebase konnte nicht geladen werden.</b> Bitte Internetverbindung prüfen und die Seite neu laden.';
    if (!App.eingerichtet) { $('nicht-eingerichtet').hidden = false; document.querySelectorAll('form button[type=submit]').forEach(b => b.disabled = true); }
    else auth.onAuthStateChanged(u => { if (u && !sessionStorage.getItem('registriert-gerade')) location.replace(weiter()); });

    // Reiter und Formulare umschalten
    const zeige = id => {
        ['anmelden', 'registrieren', 'vergessen'].forEach(f => { $('form-' + f).hidden = f !== id; });
        document.querySelectorAll('[data-reiter]').forEach(b => b.classList.toggle('aktiv', b.dataset.reiter === id));
        document.querySelector('.reiter').hidden = id === 'vergessen';
        $('login-unter').textContent = id === 'registrieren' ? 'Erstelle dein Konto.' : id === 'vergessen' ? 'Passwort zurücksetzen' : 'Melde dich an, um weiterzumachen.';
        const erstes = $('form-' + id).querySelector('input'); if (erstes) erstes.focus();
    };
    document.querySelectorAll('[data-reiter]').forEach(b => b.onclick = () => zeige(b.dataset.reiter));
    $('vergessen').onclick = () => { $('v-mail').value = $('a-mail').value; zeige('vergessen'); };
    $('zurueck').onclick = () => zeige('anmelden');
    document.querySelectorAll('.zeigen').forEach(b => b.onclick = () => { const i = b.previousElementSibling, an = i.type === 'password'; i.type = an ? 'text' : 'password'; b.textContent = an ? 'verbergen' : 'anzeigen'; });

    const laden = (form, an) => { const b = form.querySelector('button[type=submit]'); b.disabled = an; b.classList.toggle('laedt', an); };
    const fehler = (id, text) => { $(id).textContent = text || ''; };

    // Anmelden
    $('form-anmelden').onsubmit = async e => {
        e.preventDefault(); fehler('a-fehler');
        const mail = $('a-mail').value.trim(), pw = $('a-pw').value;
        if (!mail || !pw) return fehler('a-fehler', 'Bitte E-Mail und Passwort eingeben.');
        laden(e.target, true);
        try {
            await auth.setPersistence($('a-merken').checked ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION);
            await auth.signInWithEmailAndPassword(mail, pw);
            location.replace(weiter());
        } catch (x) { fehler('a-fehler', App.fehlertext(x)); laden(e.target, false); }
    };

    // Registrieren
    $('form-registrieren').onsubmit = async e => {
        e.preventDefault(); fehler('r-fehler');
        const vor = $('r-vor').value.trim(), nach = $('r-nach').value.trim(), mail = $('r-mail').value.trim(), pw = $('r-pw').value;
        if (!vor) return fehler('r-fehler', 'Bitte gib deinen Vornamen ein.');
        if (!mail) return fehler('r-fehler', 'Bitte gib deine E-Mail ein.');
        if (pw.length < 6) return fehler('r-fehler', 'Das Passwort braucht mindestens 6 Zeichen.');
        laden(e.target, true); sessionStorage.setItem('registriert-gerade', '1');
        try {
            const { user } = await auth.createUserWithEmailAndPassword(mail, pw);
            await db.collection('users').doc(user.uid).set({ vorname: vor, nachname: nach, email: mail, erstelltAm: firebase.firestore.FieldValue.serverTimestamp() });
            sessionStorage.removeItem('registriert-gerade');
            location.replace(App.url('dashboard.html'));
        } catch (x) { sessionStorage.removeItem('registriert-gerade'); fehler('r-fehler', App.fehlertext(x)); laden(e.target, false); }
    };

    // Passwort vergessen
    $('form-vergessen').onsubmit = async e => {
        e.preventDefault(); fehler('v-fehler');
        const mail = $('v-mail').value.trim(); if (!mail) return fehler('v-fehler', 'Bitte gib deine E-Mail ein.');
        laden(e.target, true);
        try { auth.languageCode = 'de'; await auth.sendPasswordResetEmail(mail); App.meldung('Falls es ein Konto mit dieser E-Mail gibt, ist der Link unterwegs. Schau auch im Spam-Ordner nach.'); zeige('anmelden'); }
        catch (x) { if (x && x.code === 'auth/user-not-found') { App.meldung('Falls es ein Konto mit dieser E-Mail gibt, ist der Link unterwegs.'); zeige('anmelden'); } else fehler('v-fehler', App.fehlertext(x)); }
        laden(e.target, false);
    };
})();
