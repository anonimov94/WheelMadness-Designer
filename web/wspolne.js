// Wspolna czesc wszystkich stron: jezyk, pasek z menu, stopka i komunikaty. Laduje sie jako pierwszy skrypt, zaraz po <header id="pasek">.
//
//   WM.T(en, pl)               napis w wybranym jezyku; po zmianie jezyka idzie zdarzenie document "wm-lang"
//   WM.powiedz(tekst, blad)    krotki komunikat na dole strony
(function () {
  'use strict';
  const kor = document.documentElement;
  const LOGO = '<svg class="logo" viewBox="0 0 282 40" role="img" aria-label="RIM LAB"><path fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="square" stroke-linejoin="round" d="M4 36V4H35Q42 4 42 11V15Q42 22 35 22H4M27 22L41 36M58 4V36M76 36V4L94 26L112 4V36M146 4V36H173M186 36L204 4L222 36M240 4H268Q275 4 275 12Q275 19 268 19H240M268 19Q278 19 278 28Q278 36 268 36H240V4"/></svg>';
  const WM = window.WM = { wersja: '1.0.0', repo: 'https://github.com/anonimov94/WheelMadness-Designer', strona: 'https://anonimov94.github.io/WheelMadness-Designer/', solo: !!window.WM_SOLO };
  const zapamietaj = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* brak pamieci przegladarki */ } };
  const pamiec = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  WM.pamiec = pamiec; WM.zapamietaj = zapamietaj;

  // ---- jezyk: wybrany wczesniej, potem z adresu (?lang=pl), na koncu angielski ----
  const zAdresu = (location.search.match(/[?&]lang=(en|pl)\b/) || [])[1];
  WM.lang = [pamiec('wm-lang'), pamiec('wheelmadness_lang'), zAdresu].find((x) => x === 'pl' || x === 'en') || 'en';
  WM.T = (en, pl) => (WM.lang === 'pl' ? pl : en);
  WM.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // Napisy stale maja w HTML atrybuty data-en / data-pl (takze -title, -ph, -aria). Dluzsze teksty: <span class="en"> i <span class="pl">.
  WM.napisy = function (w) {
    const l = WM.lang;
    for (const e of w.querySelectorAll('[data-en]')) e.textContent = e.getAttribute('data-' + l);
    for (const [a, c] of [['title', 'title'], ['ph', 'placeholder'], ['aria', 'aria-label']]) for (const e of w.querySelectorAll('[data-en-' + a + ']')) e.setAttribute(c, e.getAttribute('data-' + l + '-' + a));
  };
  WM.ustawJezyk = function (l) {
    WM.lang = l; kor.lang = l; zapamietaj('wm-lang', l); zastosuj(); document.dispatchEvent(new CustomEvent('wm-lang'));
  };
  function zastosuj() {
    kor.lang = WM.lang; WM.napisy(document);
    const t = document.querySelector('title'); if (t && t.dataset.en) document.title = t.dataset[WM.lang];
    for (const b of document.querySelectorAll('#pasek .jez button')) b.setAttribute('aria-pressed', String(b.dataset.l === WM.lang));
  }

  // Ikona karty: felga na granacie, rysowana tutaj, wiec nie potrzeba osobnego pliku.
  document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'icon', href: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -16 32 32"><rect x="-16" y="-16" width="32" height="32" rx="5" fill="#16232e"/><circle r="11" fill="none" stroke="#7fe9f0" stroke-width="3"/><g stroke="#e4f6f8" stroke-width="2.4">' + [0, 72, 144, 216, 288].map((k) => '<path d="M0 0V-8" transform="rotate(' + k + ')"/>').join('') + '</g><circle r="2.6" fill="#7fe9f0"/></svg>') }));

  // ---- pasek ----
  const STRONY = [['index.html', 'Start', 'Start'], ['designer.html', 'Designer', 'Kreator'], ['docs.html', 'Docs', 'Dokumentacja'], ['index.html#download', 'Download', 'Pobierz']];
  const pasek = document.getElementById('pasek');
  if (pasek) {
    const ta = pasek.dataset.strona, linki = WM.solo ? [[WM.strona + 'docs.html', 'Docs', 'Dokumentacja'], [WM.repo, 'GitHub', 'GitHub']] : STRONY;
    pasek.innerHTML = `<a class="znak" href="${WM.solo ? WM.strona : 'index.html'}">${LOGO}</a>` +
      `<nav id="pasek-menu" data-en-aria="Main menu" data-pl-aria="Menu główne">${linki.map((s) => `<a href="${s[0]}"${s[0] === ta ? ' aria-current="page"' : ''} data-en="${s[1]}" data-pl="${s[2]}"></a>`).join('')}</nav>` +
      `<div class="p"><div class="jez" role="group" data-en-aria="Language" data-pl-aria="Język"><button type="button" data-l="en" lang="en" aria-label="English">EN</button><button type="button" data-l="pl" lang="pl" aria-label="Polski">PL</button></div>` +
      `<button type="button" class="men" aria-expanded="false" aria-controls="pasek-menu" data-en="Menu" data-pl="Menu"></button></div>`;
    const men = pasek.querySelector('.men'), otw = (t) => { pasek.classList.toggle('otw', t); men.setAttribute('aria-expanded', String(t)); };
    men.addEventListener('click', () => otw(!pasek.classList.contains('otw')));
    pasek.querySelector('nav').addEventListener('click', (e) => { if (e.target.closest('a')) otw(false); });
    pasek.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pasek.classList.contains('otw')) { otw(false); men.focus(); } });
    for (const b of pasek.querySelectorAll('.jez button')) b.addEventListener('click', () => { if (b.dataset.l !== WM.lang) WM.ustawJezyk(b.dataset.l); });
  }

  // ---- stopka: strony do czytania maja na koncu <footer id="stopka">, kreator nie ----
  function stopka() {
    const s = document.getElementById('stopka'); if (!s) return;
    const a = (l) => l.map((x) => `<a href="${x[0]}" data-en="${x[1]}" data-pl="${x[2]}"></a>`).join('');
    s.innerHTML = `<div class="in"><div><strong class="znak">${LOGO}</strong><p data-en="Free and open source, MIT licence." data-pl="Darmowy, otwarty kod, licencja MIT."></p></div>` +
      `<div>${a([['designer.html', 'Designer', 'Kreator'], ['index.html#rc', 'Wheels for RC cars', 'Felgi do RC']])}</div>` +
      `<div>${a([['docs.html', 'Docs', 'Dokumentacja'], [WM.repo, 'Source code on GitHub', 'Kod na GitHubie']])}</div></div>`;
    WM.napisy(s);
  }

  // ---- komunikat ----
  let zegar = 0;
  WM.powiedz = function (t, zle) {
    let d = document.getElementById('dymek'); if (!d) { d = document.createElement('div'); d.id = 'dymek'; d.setAttribute('role', 'status'); document.body.appendChild(d); }
    d.textContent = t; d.className = zle ? 'bad' : ''; d.hidden = !t; clearTimeout(zegar); zegar = setTimeout(() => { d.hidden = true; }, 3000 + t.length * 45);
  };
  zastosuj(); document.addEventListener('DOMContentLoaded', () => { stopka(); zastosuj(); for (const e of document.querySelectorAll('[data-wersja]')) e.textContent = e.dataset.wersja.replace('*', WM.wersja); });
})();
