// ============================================================================
//  layout.js – baut Seitenleiste und Kopfzeile um den Inhalt jeder Seite
// ----------------------------------------------------------------------------
//  Jede Seite braucht nur:
//    <body data-seite="start" data-titel="Start">
//      <main id="inhalt"> … dein Inhalt … </main>
//  Die Einträge der Seitenleiste stehen in js/navigation.js.
// ============================================================================
(function () {
    'use strict';
    const icon = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${(window.ICONS || {})[n] || ICONS.datei}"/></svg>`;
    const initialen = p => ((p.vorname || '')[0] || '') + ((p.nachname || '')[0] || '') || ((App.nutzer && App.nutzer.email) || '?')[0].toUpperCase();

    function aufbauen() {
        if (document.querySelector('.shell')) return;
        const seite = document.body.dataset.seite || '', titel = document.body.dataset.titel || document.title;
        const inhalt = document.getElementById('inhalt') || document.querySelector('main');
        const p = App.profil || {}, name = [p.vorname, p.nachname].filter(Boolean).join(' ') || (App.nutzer ? App.nutzer.email : '');
        document.title = titel + ' · ' + (window.APP_NAME || 'Dashboard');

        // Navigation nach Gruppen
        const gruppen = [];
        (window.NAVIGATION || []).forEach(e => { let g = gruppen.find(x => x.name === (e.gruppe || '')); if (!g) gruppen.push(g = { name: e.gruppe || '', eintraege: [] }); g.eintraege.push(e); });
        const nav = gruppen.map(g => `${g.name ? `<div class="nav-gruppe">${App.esc(g.name)}</div>` : ''}${g.eintraege.map(e =>
            `<a class="nav-link${e.id === seite ? ' aktiv' : ''}" href="${App.url(e.link)}" title="${App.esc(e.titel)}">${icon(e.icon)}<span>${App.esc(e.titel)}</span></a>`).join('')}`).join('');

        const shell = document.createElement('div'); shell.className = 'shell';
        shell.innerHTML = `
            <aside class="seitenleiste" id="seitenleiste">
                <div class="marke"><div class="logo">${App.esc((window.APP_NAME || 'D')[0])}</div><span>${App.esc(window.APP_NAME || 'Dashboard')}</span>
                    <button class="knopf-icon nur-pc" id="einklappen" title="Seitenleiste ein-/ausklappen" aria-label="Seitenleiste ein-/ausklappen">${icon('links')}</button></div>
                <nav>${nav}</nav>
                <div class="leiste-fuss">
                    <a class="nutzer" href="${App.url('profil.html')}" title="Profil"><div class="avatar">${App.esc(initialen(p))}</div><div class="nutzer-text"><b>${App.esc(name)}</b><small>${App.esc(App.nutzer ? App.nutzer.email : '')}</small></div></a>
                </div>
            </aside>
            <div class="abdunkeln" id="abdunkeln"></div>
            <div class="hauptbereich">
                <header class="kopf">
                    <button class="knopf-icon nur-handy" id="menue-auf" aria-label="Menü öffnen">${icon('menue')}</button>
                    <h1>${App.esc(titel)}</h1>
                    <div class="kopf-rechts">
                        <button class="knopf-icon" id="farbschema" title="Hell / Dunkel" aria-label="Hell oder dunkel">${icon(document.documentElement.dataset.theme === 'light' ? 'mond' : 'sonne')}</button>
                        <button class="knopf-icon" id="abmelden" title="Abmelden" aria-label="Abmelden">${icon('aus')}</button>
                    </div>
                </header>
            </div>`;
        document.body.prepend(shell);
        if (inhalt) { inhalt.classList.add('inhalt'); shell.querySelector('.hauptbereich').appendChild(inhalt); }

        // Bedienung
        const html = document.documentElement;
        if (localStorage.getItem('leiste-klein') === '1') html.classList.add('leiste-klein');
        shell.querySelector('#einklappen').onclick = () => { html.classList.toggle('leiste-klein'); localStorage.setItem('leiste-klein', html.classList.contains('leiste-klein') ? '1' : '0'); };
        const zu = () => html.classList.remove('menue-offen');
        shell.querySelector('#menue-auf').onclick = () => html.classList.add('menue-offen');
        shell.querySelector('#abdunkeln').onclick = zu;
        addEventListener('keydown', e => { if (e.key === 'Escape') zu(); });
        shell.querySelector('#farbschema').onclick = e => {
            const neu = html.dataset.theme === 'light' ? 'dark' : 'light'; html.dataset.theme = neu; localStorage.setItem('farbschema', neu);
            e.currentTarget.innerHTML = icon(neu === 'light' ? 'mond' : 'sonne');
        };
        shell.querySelector('#abmelden').onclick = () => App.abmelden();
    }

    window.Layout = { aufbauen, icon };
})();
