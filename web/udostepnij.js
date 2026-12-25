// Okno "Udostepnij / importuj" w kreatorze: plik albo kod WM1 z cala felga. Kod to "WM1:" i ustawienia (JSON) w base64. Otwiera je przycisk #u-otworz.
// Dane od innych sa sprawdzane: bierzemy tylko znane ustawienia i przycinamy je do zakresu suwakow.
(function () {
  'use strict';
  const WM = window.WM, $ = (id) => document.getElementById(id), T = WM.T, F = window.__felgi || null, W = window.WheelGen;
  if (!$('u-otworz') || !W || !F) return;
  const okno = document.createElement('dialog'); okno.id = 'u-okno'; okno.className = 'narz'; okno.setAttribute('aria-labelledby', 'u-tyt');
  okno.innerHTML = `<div class="wh"><strong id="u-tyt" data-en="Share / import" data-pl="Udostępnij / importuj"></strong><span class="sep"></span><button id="u-zamknij" data-en-aria="Close" data-pl-aria="Zamknij">✕</button></div>
    <section><h2 data-en="Send to someone" data-pl="Wyślij komuś"></h2>
      <label class="u-w"><span data-en="Name" data-pl="Nazwa"></span> <input type="text" id="u-nazwa" maxlength="60"></label>
      <div class="u-p"><button id="u-kod" class="pri" data-en="Copy code" data-pl="Kopiuj kod"></button><button id="u-plik" data-en="Save file" data-pl="Zapisz plik"></button></div>
      <p class="u-info" id="u-info1" role="status"></p></section>
    <section><h2 data-en="Get from someone" data-pl="Wczytaj od kogoś"></h2>
      <textarea id="u-wklej" spellcheck="false" data-en-aria="Code or file content" data-pl-aria="Kod albo treść pliku" data-en-ph="Paste the code (WM1:…) or drop a file here" data-pl-ph="Wklej kod (WM1:…) albo upuść tu plik"></textarea>
      <p class="u-info" id="u-info2" role="status"></p>
      <div class="u-p"><label class="u-plik guzik"><span data-en="Choose a file" data-pl="Wybierz plik"></span><input type="file" id="u-wybierz" multiple accept=".json,.txt,application/json"></label><button id="u-wczytaj" class="pri" disabled data-en="Load the wheel" data-pl="Wczytaj felgę"></button></div></section>`;
  document.body.appendChild(okno); WM.napisy(okno);
  const domyslne = W.defaults(), ZAKRES = {};
  for (const g of window.FELGI_PARAMS.GROUPS) for (const it of g.items) ZAKRES[it.k] = it.t === 'bool' ? 'b' : it.t === 'sel' ? [0, it.o.length - 1] : it.r ? [it.r[0], it.r[1]] : null;
  let przyszlo = null;   // sprawdzona felga do wczytania: { p: ustawienia, nazwa }

  // ---- format ----
  const doB64 = (s) => { let b = ''; for (const c of new TextEncoder().encode(s)) b += String.fromCharCode(c); return btoa(b); };
  const zB64 = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
  function utnij(s) { let t = false; for (let i = 0; i < s.length; i++) { const c = s[i]; if (t) { if (c === '\\') i++; else if (c === '"') t = false; } else if (c === '"') t = true; else if (c === '}') return s.slice(0, i + 1); } return s; }
  function zTekstu(t) {   // kod WM1 (takze w srodku wiadomosci) albo sam JSON; null = nic tu nie ma
    try {
      let j = ''; const m = t.match(/WM1:([A-Za-z0-9+/\s]+)/);
      if (m) { let b = m[1].replace(/\s+/g, ''); b = b.slice(0, b.length - (b.length % 4 === 1 ? 1 : 0)); j = zB64(b + '==='.slice((b.length + 3) % 4)); } else { const i = t.indexOf('{'); if (i < 0) return null; j = t.slice(i); }
      if (j.length > 65536) return null;
      const o = JSON.parse(utnij(j)); return o && typeof o === 'object' && !Array.isArray(o) ? sprawdz(o) : null;
    } catch (e) { return null; }
  }
  function sprawdz(o) {
    const w = { p: {}, nazwa: typeof o.x_nazwa === 'string' ? o.x_nazwa.slice(0, 60) : '' }; let n = 0;
    for (const [k, v] of Object.entries(o)) {
      if (!Object.prototype.hasOwnProperty.call(domyslne, k)) continue;
      if (typeof domyslne[k] === 'string') { if (typeof v === 'string') { w.p[k] = v.slice(0, 60); n++; } continue; }   // napisy i kolory turbofanu
      const z = ZAKRES[k], l = Number(v); if (!Number.isFinite(l)) continue;
      w.p[k] = z === 'b' || typeof domyslne[k] === 'boolean' ? !!l : z ? Math.min(z[1], Math.max(z[0], l)) : domyslne[k]; n++;
    }
    return n || o.x_wm ? w : null;
  }
  const nazwa = () => ($('u-nazwa').value.trim() || T('My wheel', 'Moja felga')).slice(0, 60);
  function konfiguracja() {
    const o = { x_wm: 1, x_nazwa: nazwa() };
    for (const k of Object.keys(domyslne)) if (F.P[k] !== undefined && F.P[k] !== domyslne[k]) o[k] = typeof F.P[k] === 'boolean' ? +F.P[k] : F.P[k];
    return o;
  }
  const mow = (id, t, zle) => { $(id).textContent = t; $(id).className = 'u-info' + (zle ? ' bad' : ''); };

  // ---- wysylanie ----
  $('u-plik').addEventListener('click', () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(konfiguracja())], { type: 'application/json' })); a.download = nazwa().replace(/[<>:"/\\|?*]/g, '_') + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    mow('u-info1', T('File saved. Send it to your friend.', 'Plik zapisany. Wyślij go znajomemu.'));
  });
  $('u-kod').addEventListener('click', async () => {
    const k = 'WM1:' + doB64(JSON.stringify(konfiguracja()));
    try { await navigator.clipboard.writeText(k); mow('u-info1', T('Code copied. Paste it in a message.', 'Kod skopiowany. Wklej go w wiadomości.')); }
    catch (e) { $('u-wklej').value = k; $('u-wklej').select(); mow('u-info1', T('Copy the code from the box below.', 'Skopiuj kod z pola poniżej.')); }
  });

  // ---- wczytywanie ----
  function pokaz(t) {
    przyszlo = t.trim() ? zTekstu(t) : null; $('u-wczytaj').disabled = !przyszlo;
    if (!t.trim()) return mow('u-info2', '');
    if (!przyszlo) return mow('u-info2', T('This is not a RIM LAB code or file. Copy the whole code, starting with WM1:', 'To nie jest kod ani plik RIM LAB. Skopiuj cały kod, zaczyna się od WM1:'), true);
    const p = Object.assign({}, domyslne, przyszlo.p);
    mow('u-info2', `${przyszlo.nazwa ? przyszlo.nazwa + ': ' : ''}${T('wheel', 'felga')} ${p.typ ? 'RC ' + p.rc_srednica + ' mm' : p.srednica_cale + '″ × ' + p.szerokosc_j + 'J'}.`);
  }
  const zPliku = async (f) => { if (!f) return; if (f.size >= 200000) return mow('u-info2', T('This file is too big.', 'Ten plik jest za duży.'), true); $('u-wklej').value = await f.text(); pokaz($('u-wklej').value); };
  // Kilka plikow naraz: kazda felga od razu trafia do moich wzorow, pozostale pliki sa pomijane.
  async function zPlikow(pliki) {
    const lista = [...pliki];
    if (lista.length < 2) return zPliku(lista[0]);
    let n = 0;
    for (const f of lista) {
      const w = f.size < 200000 ? zTekstu(await f.text()) : null;
      if (w) { F.zapiszWlasny(w.nazwa || f.name.replace(/\.[^.]+$/, ''), w.p); n++; }
    }
    mow('u-info2', `${T('Wheels added to your designs: ', 'Felg dodanych do Twoich wzorów: ')}${n} / ${lista.length}`, !n);
  }
  $('u-wklej').addEventListener('input', () => pokaz($('u-wklej').value));
  $('u-wybierz').addEventListener('change', async () => { await zPlikow($('u-wybierz').files); $('u-wybierz').value = ''; });
  for (const e of ['dragover', 'drop']) okno.addEventListener(e, (ev) => { ev.preventDefault(); if (e === 'drop') zPlikow(ev.dataTransfer.files); });
  $('u-wczytaj').addEventListener('click', () => {
    if (!przyszlo) return;
    F.setAll(Object.assign(W.defaults(), przyszlo.p)); F.regenerate(); $('pname').value = $('u-nazwa').value = F.zapiszWlasny(przyszlo.nazwa || T('Imported wheel', 'Wgrana felga'), przyszlo.p); okno.close();
  });

  $('u-otworz').addEventListener('click', () => {
    if (!$('u-nazwa').value) $('u-nazwa').value = $('pname').value;
    mow('u-info1', T('The code and the file hold the whole wheel with its size.', 'Kod i plik zawierają całą felgę razem z rozmiarem.')); pokaz($('u-wklej').value); okno.showModal();
  });
  $('u-zamknij').addEventListener('click', () => okno.close());
  window.__udostepnij = { zTekstu, konfiguracja, doB64 };   // dla testow
})();
