# Mein Dashboard – Grundgerüst

Ein schlankes Dashboard mit Login, auf dem du deine eigenen Seiten aufbaust.

**Was schon fertig ist:**
- Anmelden, Registrieren, „Passwort vergessen“, „Angemeldet bleiben“
- Geschützte Seiten: Wer nicht angemeldet ist, landet beim Login
- Seitenleiste mit Menü (einklappbar am PC, ausklappbar am Handy), Kopfzeile, Abmelden
- Hell- und Dunkelmodus (merkt sich die Wahl)
- Startseite mit Begrüßung und Platz für deine Kacheln
- Profilseite (Name ändern, Passwort zurücksetzen)
- Eine Vorlage-Seite, die zeigt, wie man Daten speichert und live anzeigt

Es gibt keine Module, kein Build-Tool und kein npm. Es sind nur HTML-, CSS- und JavaScript-Dateien. Die Anmeldung und die Datenbank laufen über **Firebase** (kostenlos für private Projekte).

---

## Ordner

```
index.html            Login (Anmelden, Registrieren, Passwort vergessen)
dashboard.html        Startseite nach dem Login
profil.html           Profil
seiten/vorlage.html   Vorlage für neue Seiten – kopieren und loslegen
css/style.css         Aussehen (Farben ganz oben als Variablen)
js/firebase-config.js DEINE Firebase-Daten + Name des Dashboards
js/navigation.js      Einträge der Seitenleiste + Symbole
js/app.js             Grundgerüst: Firebase, Anmeldung prüfen, Meldungen
js/layout.js          baut Seitenleiste und Kopfzeile auf jeder Seite
js/login.js           Logik der Login-Seite
firestore.rules       Datenbank-Regeln (wer darf was)
```

---

## Einrichten (einmalig, ca. 10 Minuten)

### 1. Firebase-Projekt anlegen
1. <https://console.firebase.google.com> öffnen und mit einem Google-Konto anmelden
2. **Projekt hinzufügen**, Namen eingeben. Google Analytics kannst du ausschalten.
3. Auf der Projektseite auf das **`</>`-Symbol** klicken („Web-App hinzufügen“) und einen beliebigen Namen eingeben. Hosting brauchst du nicht.
4. Firebase zeigt einen Block `const firebaseConfig = { … }`. Kopiere die Werte in **`js/firebase-config.js`**.
5. In derselben Datei kannst du auch `APP_NAME` ändern, also den Namen deines Dashboards.

### 2. Anmeldung einschalten
1. Links **Build → Authentication → Jetzt starten**
2. Unter **Sign-in method** den Anbieter **E-Mail/Passwort** aktivieren und speichern
3. Unter **Einstellungen → Autorisierte Domains** die Adresse eintragen, unter der die Seite später läuft, z. B. `deinname.github.io`. `localhost` ist schon drin.
4. Optional: Unter **Templates** die E-Mail-Sprache auf Deutsch stellen

### 3. Datenbank anlegen
1. Links **Build → Firestore Database → Datenbank erstellen**
2. Standort **europe-west3 (Frankfurt)** wählen und im **Produktionsmodus** starten
3. Tab **Regeln**: Den Inhalt von **`firestore.rules`** komplett hineinkopieren und auf **Veröffentlichen** klicken

### 4. Ausprobieren
Die Seite muss über einen kleinen Webserver laufen. Per Doppelklick auf die HTML-Datei funktioniert die Anmeldung nicht.
- **VS Code:** Erweiterung „Live Server“ installieren, dann Rechtsklick auf `index.html` → „Open with Live Server“
- **oder Python:** im Ordner `python -m http.server 8000` ausführen und <http://localhost:8000> öffnen

Dann auf **Registrieren** klicken, ein Konto anlegen, und du bist im Dashboard. 🎉

### 5. Online stellen (z. B. GitHub Pages, kostenlos)
1. Auf GitHub ein neues Repository anlegen und alle Dateien hochladen
2. Im Repository auf **Settings → Pages**, Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)` wählen und speichern
3. Nach etwa einer Minute läuft die Seite unter `https://deinname.github.io/repo-name/`
4. Die Domain `deinname.github.io` in Firebase unter **Autorisierte Domains** eintragen (siehe Schritt 2)

Die Seite funktioniert auch in einem Unterordner wie `/repo-name/`, die Pfade passen sich selbst an.

---

## Eine neue Seite bauen

1. **`seiten/vorlage.html` kopieren**, z. B. nach `seiten/notizen.html`
2. In der neuen Datei im `<body>` anpassen:
   ```html
   <body data-seite="notizen" data-titel="Notizen">
   ```
3. In **`js/navigation.js`** einen Eintrag ergänzen (gleiche `id` wie `data-seite`):
   ```js
   { id: 'notizen', titel: 'Notizen', link: '/seiten/notizen.html', icon: 'notiz', gruppe: 'Meine Seiten' },
   ```
4. Den Inhalt in `<main id="inhalt">` und das Skript unten nach Belieben umbauen.

Die Seite erscheint jetzt links im Menü und ist automatisch nur für angemeldete Personen sichtbar.

### Kachel auf die Startseite
In `dashboard.html` im Bereich `<section class="raster">` einfach eine weitere Kachel einfügen:
```html
<article class="karte">
    <h3>Meine Kachel</h3>
    <p>Inhalt …</p>
</article>
```

### Was jede Seite nutzen kann
| Was | Wofür |
|---|---|
| `App.start((nutzer, profil) => { … })` | Startet deine Seite, sobald jemand angemeldet ist |
| `nutzer.uid`, `nutzer.email` | ID und E-Mail der angemeldeten Person |
| `profil.vorname`, `profil.nachname` | aus `users/<uid>` in Firestore |
| `db` | die Firestore-Datenbank |
| `App.meldung('Gespeichert.')` | kleine Einblendung (zweiter Wert `true` = rot für Fehler) |
| `App.fehlertext(fehler)` | Firebase-Fehler als deutscher Satz |
| `App.esc(text)` | Text sicher in HTML einsetzen (immer bei Nutzereingaben!) |
| `Layout.icon('stern')` | ein Symbol aus `js/navigation.js` als SVG |

### Daten speichern – das Muster
```js
const sammlung = db.collection('users').doc(nutzer.uid).collection('notizen');
await sammlung.add({ text: 'Hallo', erstelltAm: firebase.firestore.FieldValue.serverTimestamp() });  // anlegen
sammlung.orderBy('erstelltAm', 'desc').onSnapshot(snap => { /* snap.docs → anzeigen */ });          // live lesen
await sammlung.doc(id).update({ text: 'Neu' });                                                     // ändern
await sammlung.doc(id).delete();                                                                     // löschen
```
Alles unter `users/<deine-uid>/…` ist durch die Regeln automatisch privat. Mehr dazu steht in der Firebase-Dokumentation: <https://firebase.google.com/docs/firestore>

---

## Aussehen anpassen
Die Farben stehen ganz oben in `css/style.css`:
```css
--akzent: #7c6cff;     /* Hauptfarbe */
--akzent-2: #22d3ee;   /* zweite Farbe für Verläufe */
--hg: #070b17;         /* Hintergrund (dunkel) */
```
Darunter folgt der Block `[data-theme="light"]` für das helle Farbschema.

## Häufige Probleme
- **„Firebase ist noch nicht eingerichtet“** → `js/firebase-config.js` ausfüllen (Schritt 1)
- **„Die Anmeldung mit E-Mail und Passwort ist … nicht eingeschaltet“** → Schritt 2
- **„Diese Adresse ist in Firebase nicht freigegeben“** → Domain unter Autorisierte Domains eintragen
- **„Keine Berechtigung“** → Regeln aus `firestore.rules` veröffentlichen (Schritt 3)
- **Nach einer Änderung sieht die Seite gleich aus** → Strg+F5 (Browser-Zwischenspeicher)
