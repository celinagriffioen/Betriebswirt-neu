// ============================================================================
//  navigation.js – die Einträge der Seitenleiste
// ----------------------------------------------------------------------------
//  Neue Seite anlegen:
//    1. seiten/vorlage.html kopieren, z. B. nach seiten/notizen.html
//    2. Im <body> das Attribut data-seite="notizen" setzen
//    3. Hier unten einen Eintrag ergänzen:
//         { id: 'notizen', titel: 'Notizen', link: '/seiten/notizen.html', icon: 'notiz' }
//
//  icon: einer der Namen aus ICONS (unten) – oder einen eigenen SVG-Pfad dazuschreiben.
//  gruppe: Einträge mit derselben Gruppe stehen zusammen unter einer Überschrift.
// ============================================================================

window.NAVIGATION = [
    { id: 'start',   titel: 'Start',   link: '/dashboard.html',       icon: 'haus',    gruppe: 'Übersicht' },
    { id: 'vorlage', titel: 'Vorlage', link: '/seiten/vorlage.html',  icon: 'datei',   gruppe: 'Meine Seiten' },
    // { id: 'notizen', titel: 'Notizen', link: '/seiten/notizen.html', icon: 'notiz', gruppe: 'Meine Seiten' },
    { id: 'profil',  titel: 'Profil',  link: '/profil.html',          icon: 'person',  gruppe: 'Konto' }
];

// Symbole (24×24, nur Linien). Eigene einfach ergänzen: name: 'SVG-Pfad'
window.ICONS = {
    haus:     'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    datei:    'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5',
    notiz:    'M4 4h16v12l-4 4H4zM16 20v-4h4M8 9h8M8 13h5',
    person:   'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    kalender: 'M4 6h16v15H4zM4 10h16M9 3v4M15 3v4',
    liste:    'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    stern:    'm12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z',
    herz:     'M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z',
    zahnrad:  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    // für die Oberfläche selbst
    menue:    'M4 6h16M4 12h16M4 18h16',
    aus:      'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
    mond:     'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
    sonne:    'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
    links:    'M15 18l-6-6 6-6',
    plus:     'M12 5v14M5 12h14',
    code:     'm8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14',
    datenbank:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'
};
