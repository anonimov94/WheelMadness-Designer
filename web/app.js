// app.js - interfejs kreatora felg: suwaki, presety, podglad 3D (three.js), eksport OBJ/STL.
(function () {
  'use strict';
  const W = window.WheelGen;

  // Nazwy, podpowiedzi i zakresy: params.js (wspolne z dokumentacja).
  const { GROUPS, PRESETY } = window.FELGI_PARAMS;

  // Jezyk i pasek sa wspolne dla wszystkich stron (wspolne.js). T = napis w wybranym jezyku; TT = to samo z pary [EN, PL].
  const WM = window.WM, T = WM.T, TT = (pair) => T(pair[0], pair[1]);

  const FINISH = {
    'silver': { n: ['Silver', 'Srebrny'], c: 0xd5d8dd, m: 0.8, r: 0.28 },
    'chrome': { n: ['Chrome', 'Chrom'], c: 0xf4f6f8, m: 0.92, r: 0.1 },
    'graphite': { n: ['Graphite', 'Grafit'], c: 0x4a4e55, m: 0.75, r: 0.32 },
    'black': { n: ['Matte black', 'Czarny mat'], c: 0x15161a, m: 0.4, r: 0.5 },
    'gold': { n: ['Gold', 'Złoty'], c: 0xd9b45a, m: 0.85, r: 0.26 },
    'bronze': { n: ['Bronze', 'Brąz'], c: 0x7a5535, m: 0.7, r: 0.35 },
  };

  const $ = (id) => document.getElementById(id);
  const P = W.start();
  const BUILTIN = W.presety();
  const ZDJECIA = '../docs/img/wz';   // tools/zdjecia_wzorow.py
  let custom = {};
  // Presety zapisane w repozytorium (plik presety_uzytkownika.js) - jedno zrodlo prawdy, widoczne w kazdej kopii kreatora.
  const REPO = (typeof window !== 'undefined' && window.FELGI_PRESETY_REPO) || {};
  const LS = 'felgi_kreator_presety_v1';
  try { custom = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { custom = {}; }
  // Wlasne wzory w pamieci przegladarki.
  function saveCustom() { try { localStorage.setItem(LS, JSON.stringify(custom)); } catch (e) { /* brak miejsca na dysku przegladarki */ } }

  // ---- panel ---------------------------------------------------------------------------------------
  const controls = {};  // klucz -> {set(v)}
  const panel = $('params');
  function fmt(v, dec) { return Number(v).toFixed(dec); }

  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  // Jeden wiersz panelu: nazwa, suwak i pole z liczba. Zmiana zapisuje P[klucz], przycina do zakresu i odswieza podglad.
  function addRow(parent, it) {
    const [mn, mx, step, dec] = it.r, key = it.k, unit = it.u === 'in' ? T('inch', 'cale') : it.u;
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = '<label for="n_' + key + '">' + esc(T(it.en, it.pl)) + (unit ? ' <span class="u">' + unit + '</span>' : '') + '</label>' +
      '<input type="range" id="r_' + key + '" min="' + mn + '" max="' + mx + '" step="' + step + '" aria-label="' + esc(T(it.en, it.pl)) + '">' +
      '<input type="number" id="n_' + key + '" min="' + mn + '" max="' + mx + '" step="' + step + '">';
    parent.appendChild(row);
    const r = row.querySelector('input[type=range]'), n = row.querySelector('input[type=number]');
    const apply = (v) => {
      if (!isFinite(v)) return;
      v = Math.max(mn, Math.min(mx, v));
      P[key] = v; r.value = v; n.value = fmt(v, dec);
      if (/^(sruby_grupa|pret_boki|pret_obrot|pret_rowek|stopnie|faldy|zeb_liczba|dekielek_logo|dk5_rzedy|dk5_sruby|dk7_pasy)$|_(rzedy|ramka)$/.test(key)) updateVis();
      schedule();
    };
    r.addEventListener('input', () => apply(parseFloat(r.value)));
    n.addEventListener('change', () => apply(parseFloat(n.value)));
    controls[key] = { set: (v) => { P[key] = v; r.value = v; n.value = fmt(v, dec); } };
    if (key === 'rc_srednica') {   // standardowe rozmiary 1:10 jednym kliknieciem
      const b = document.createElement('div'); b.className = 'rozmiary';
      for (const [mm, en, pl] of [[52, '52 mm', '52 mm'], [48.3, '1.9″', '1,9″'], [55.9, '2.2″', '2,2″']]) { const g = document.createElement('button'); g.type = 'button'; g.textContent = T(en, pl); g.dataset.mm = mm; g.onclick = () => apply(mm); b.appendChild(g); }
      row.appendChild(b);
    }
    return row;
  }

  // ---- dekielek: style, widok z bliska, kolory podgladu i eksport do druku ---------------------------------
  // Wartosci "auto": suwak i liczba pokazuja to, czego uzyje generator.
  function pokazAuto() {
    if (!(P.dekielek > 0)) return;
    const e = W.wymiaryDekielka(P).e;
    for (const { it, row } of rows) {
      if (!it.autoMm) continue;
      const jest = !(P[it.k] > 0);
      row.classList.toggle('auto', jest);
      if (jest && e[it.k] !== undefined) { const [r, n] = row.querySelectorAll('input'); r.value = e[it.k]; n.value = (+e[it.k]).toFixed(it.r[3]); }
    }
  }
  const START5 = { dekielek: 5, dekielek_wys: 22, dekielek_nakr: 60, dekielek_zaokr: 2, dekielek_wypuk: 0, dekielek_faza: 5, dekielek_zbiez: 0, dekielek_logo: 62, dekielek_logo_gl: 9 };
  const STYLE = [
    ['RS classic', 'RS klasyk', START5],
    ['Fine honeycomb', 'Drobny plaster', { ...START5, dk5_ile: 34, dk5_rzedy: 2 }],
    ['Hex mesh', 'Siatka sześciokątów', { ...START5, dk5_ksztalt: 1, dk5_ile: 36, dk5_rzedy: 2, dk5_zebro: 1.2, dk5_zaokr_kom: 0.3, dk5_sciana: 1.8, dk5_od_sr: 109, dk5_do_sr: 146, dk5_fala: false, dk5_rzad: false }],
    ['Race slots', 'Wyścigowe szczeliny', { ...START5, dk5_ksztalt: 6, dk5_ile: 40, dk5_rzad: false, dk5_fala: false, dk5_boki: 12, dk5_sruby: 20 }],
    ['Circles', 'Koła', { ...START5, dk5_ksztalt: 2, dk5_ile: 18, dk5_rzad: false, dk5_fala_ile: 18, dk5_boki: 8, dk5_srodek: 2 }],
    ['Diamonds', 'Diamenty', { ...START5, dk5_ksztalt: 3, dk5_ile: 30, dk5_rzedy: 2, dk5_zebro: 1.2, dk5_zaokr_kom: 0.2 }],
    ['Petals', 'Płatki', { ...START5, dk5_ksztalt: 5, dk5_ile: 10, dk5_zebro: 4, dk5_zaokr_kom: 3.5, dk5_sciana: 3, dk5_od_sr: 112, dk5_do_sr: 144, dk5_rzad: false, dk5_fala_gl: 8, dk5_srodek: 2, dekielek_wys: 18 }],
    ['Three-piece, threaded', 'Trzyczęściowy z gwintem', { ...START5, dk5_sruby: 30, dk5_srodek: 1, dk5_gwint: 5, dk5_ile: 24, dekielek_logo: 56, dekielek_wys: 26 }],
    ['Centerlock', 'Centerlock', { dekielek: 6, dekielek_wys: 34, dk6_ile: 6, dk6_gleb: 8, dk6_pin: 4, dekielek_faza: 4, dekielek_wypuk: 0, dekielek_logo: 46 }],
    ['Spinner, 3 wings', 'Motylkowa, 3 skrzydełka', { dekielek: 3, dekielek_wys: 30 }],
    ['JDM with bands', 'JDM z pierścieniami', { dekielek: 7, dekielek_wys: 34, dk7_pasy: 3, dekielek_zbiez: 12, dekielek_wypuk: 6, dekielek_logo: 40 }],
    ['Turbofan', 'Turbofan', { dekielek: 9, dekielek_wys: 18, dk9_ile: 24, dekielek_skret: -55, dekielek_logo: 30 }],
    ['Five screws', 'Pięć śrub', { dekielek: 8, dekielek_wys: 10, dk8_ile: 5, dk8_m: 11, dk8_zeb_szer: 18, dk8_zeb_wys: 4.5, dekielek_logo: 52, dekielek_faza: 4, dekielek_wypuk: 3 }],
    ['Smooth octagon', 'Gładki ośmiokąt', { ...START5, dekielek_ozdoba: false, dk5_boki: 8, dk5_rzad: false, dk5_fala: false, dk5_sruby: 8, dk5_sruby_m: 8 }],
  ];
  const KLUCZE_DEKIELKA = Object.keys(W.defaults()).filter((k) => /^(dk\d_|dekielek)/.test(k));
  function nalozStyl(patch) {
    const D = W.defaults();
    for (const k of KLUCZE_DEKIELKA) if (controls[k]) controls[k].set(k in patch ? patch[k] : D[k]); else P[k] = k in patch ? patch[k] : D[k];
    updateVis(); schedule();
  }
  // Miniatury stylow rysowane na miejscu z tego samego generatora (bez plikow z obrazkami).
  let rdMini = null;
  function miniatura(patch) {
    const Q = Object.assign(W.defaults(), patch), K = W.build(Q), a = [];
    for (let i = K.dk.od; i < K.dk.koniec; ++i) { const q = K.extra.p[K.extra.f[i]]; a.push(q[0], q[2], -q[1]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.computeVertexNormals(); g.computeBoundingSphere();
    if (!rdMini) { rdMini = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); rdMini.setSize(160, 160); }
    const sc = new THREE.Scene(), m = new THREE.MeshStandardMaterial({ color: 0xd9dce1, metalness: 0.55, roughness: 0.35, side: THREE.DoubleSide });
    sc.add(new THREE.Mesh(g, m), new THREE.HemisphereLight(0xffffff, 0x3a3d44, 0.75));
    const l = new THREE.DirectionalLight(0xffffff, 0.95); l.position.set(-200, 300, 250); sc.add(l);
    const c = g.boundingSphere.center, R = g.boundingSphere.radius, cam = new THREE.OrthographicCamera(-R, R, R, -R, 1, 4000);
    cam.position.set(c.x - 260, c.y + 180, c.z + 900); cam.lookAt(c); rdMini.render(sc, cam);
    const url = rdMini.domElement.toDataURL(); g.dispose(); m.dispose();
    return url;
  }
  // Kolory dekielka w podgladzie (nie trafiaja do gry ani do plikow).
  const koloryDk = { wieniec: WM.pamiec('wm-dk-w') || '', nakr: WM.pamiec('wm-dk-n') || '' };
  const matDk = { wieniec: new THREE.MeshStandardMaterial(), nakr: new THREE.MeshStandardMaterial() };
  function malujDekielek() {
    for (const k of ['wieniec', 'nakr']) {
      const f = FINISH[koloryDk[k]] || FINISH[$('finish').value] || FINISH.silver;
      matDk[k].color.setHex(f.c); matDk[k].metalness = f.m; matDk[k].roughness = f.r; matDk[k].envMapIntensity = 0.55; matDk[k].wireframe = $('wire').checked; matDk[k].needsUpdate = true;
    }
  }
  let zBliska = false;
  function widokDekielka(on) {
    zBliska = !!on && P.dekielek > 0;
    for (const k of Object.keys(meshes)) meshes[k].visible = !zBliska || k === 'dkW' || k === 'dkN';
    grid.visible = !zBliska;
    const b = $('dk-zoom'); if (b) b.setAttribute('aria-pressed', String(zBliska));
    if (!zBliska) { resetView(); return; }
    group.updateMatrixWorld(true);   // inaczej przed pierwsza klatka srodek wychodzi bez przesuniecia kola
    const box = new THREE.Box3();
    for (const k of ['dkW', 'dkN']) if (meshes[k]) box.expandByObject(meshes[k]);
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2, d = r * 3.4;
    camera.position.set(c.x + d * 0.3, c.y + d * 0.22, c.z + d * 0.93); controlsO.target.copy(c); controlsO.update(); needsRender = true;
  }
  function sekcjaDekielka(body, sec) {
    const rzad = document.createElement('div'); rzad.className = 'dk-przyciski';
    const guzik = (id, tekst, fn) => { const b = document.createElement('button'); b.type = 'button'; b.id = id; b.textContent = tekst; b.onclick = fn; rzad.appendChild(b); return b; };
    guzik('dk-zoom', T('Close-up view', 'Dekielek z bliska'), () => widokDekielka(!zBliska)).setAttribute('aria-pressed', String(zBliska));
    guzik('dk-reset', T('Reset the cap', 'Przywróć ustawienia'), () => { startDekielka(true); updateVis(); schedule(); });
    guzik('dk-stl', T('Cap only, STL', 'Sam dekielek, STL'), () => {
      const K = W.build(Object.assign({}, P)), stl = W.exportStlDekielek(K, 1);
      if (stl) saveBlob(new Blob([stl], { type: 'application/sla' }), 'cap.stl'); else note(T('Choose a cap first.', 'Najpierw wybierz dekielek.'));
    });
    const style = document.createElement('div'); style.className = 'dk-style';
    const kolory = document.createElement('div'); kolory.className = 'dk-kolory';
    for (const [k, en, pl] of [['wieniec', 'Ring colour', 'Kolor wieńca'], ['nakr', 'Nut colour', 'Kolor nakrętki']]) {
      const l = document.createElement('label'); l.textContent = T(en, pl); const se = document.createElement('select'); se.id = 'dk-kolor-' + k;
      se.add(new Option(T('Same as the wheel', 'Jak felga'), ''));
      for (const n of Object.keys(FINISH)) se.add(new Option(TT(FINISH[n].n), n));
      se.value = koloryDk[k]; se.onchange = () => { koloryDk[k] = se.value; WM.zapamietaj(k === 'nakr' ? 'wm-dk-n' : 'wm-dk-w', se.value); malujDekielek(); needsRender = true; };
      l.appendChild(se); kolory.appendChild(l);
    }
    body.prepend(rzad, style, kolory);
    const rysuj = () => {
      if (!sec.open || style.childElementCount) return;
      STYLE.forEach(([en, pl, patch]) => {
        const b = document.createElement('button'); b.type = 'button'; b.title = T(en, pl); b.innerHTML = '<img alt=""><span>' + esc(T(en, pl)) + '</span>'; b.onclick = () => { nalozStyl(patch); if (zBliska) setTimeout(() => widokDekielka(true), 400); };
        style.appendChild(b);
      });
      let i = 0;
      const nastepna = () => { if (i >= STYLE.length || !style.isConnected) return; try { style.children[i].querySelector('img').src = miniatura(STYLE[i][2]); } catch (e) { /* bez WebGL zostaja same nazwy */ } ++i; setTimeout(nastepna, 30); };
      setTimeout(nastepna, 30);
    };
    sec.addEventListener('toggle', rysuj); setTimeout(rysuj, 400);
  }

  // ---- turbofan: style, naklejka i STL, wlasna czcionka, kolory i grafika w podgladzie --------------------
  let czcionkaPliku = '';
  const naklejka = (p, geo, linie) => window.Turbofan.svg(p, geo, { czcionka: czcionkaPliku, linie });
  // SVG -> obrazek na plotnie o boku px.
  function naPlotno(svg, px) {
    return new Promise((ok, zle) => {
      const img = new Image(), url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = px; c.getContext('2d').drawImage(img, 0, 0, px, px); ok(c); };
      img.onerror = () => zle(new Error('SVG'));
      img.src = url;
    });
  }
  const matTf = { tarcza: new THREE.MeshStandardMaterial({ metalness: 0.2, roughness: 0.45, envMapIntensity: 0.4 }), lop: new THREE.MeshStandardMaterial({ metalness: 0.65, roughness: 0.32, envMapIntensity: 0.55 }), nit: new THREE.MeshStandardMaterial({ metalness: 0.8, roughness: 0.25, envMapIntensity: 0.6 }) };
  // Wspolrzedne tekstury: rzut plaski od przodu na kwadrat o boku srednicy naklejki; poza nia brzegowy kolor tarczy.
  function rzutTarczy(geo, pos, R, RF) {
    const uv = new Float32Array(pos.length / 3 * 2);
    for (let i = 0; i < pos.length / 3; ++i) { uv[2 * i] = pos[3 * i] / (2 * R) + 0.5; uv[2 * i + 1] = (pos[3 * i + 2] - RF) / (2 * R) + 0.5; }
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }
  // Tekstura: kwadrat w kolorze tarczy, na nim okragla naklejka z marginesem (brzegowe piksele powtarzaja sie poza kwadratem, musza byc gladkie).
  async function teksturaTarczy(p, geo, px) {
    const R = window.Turbofan.promien(p, geo), img = await naPlotno(naklejka(p, geo, false), px), c = document.createElement('canvas'), g = c.getContext('2d'), m = Math.round(px * 0.015);
    c.width = c.height = px; g.fillStyle = /^#[0-9a-f]{6}$/i.test(p.tf_kolor_tarczy) ? p.tf_kolor_tarczy : '#e8e9ec'; g.fillRect(0, 0, px, px); g.drawImage(img, m, m, px - 2 * m, px - 2 * m);
    const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4;
    return { t, R: R * px / (px - 2 * m) };
  }
  let tfNr = 0;
  // Przeswit: przy lopatkach w srodku tarcza w podgladzie jest polprzezroczysta, zeby bylo widac, co sie projektuje. Model i pliki sie nie zmieniaja.
  let przeswit = WM.pamiec('wm-tf-przeswit') !== '0';
  function ustawPrzeswit(p, m) {
    const tak = przeswit && !!p.tf_wewn && p.tf_ile > 0;
    m.transparent = tak; m.opacity = tak ? 0.42 : 1; m.depthWrite = !tak; m.needsUpdate = true;
  }
  // Materialy i tekstura turbofanu dla zbudowanej felgi; po() po narysowaniu grafiki.
  function malujTurbo(p, wheel, siatki, mats, po) {
    mats.lop.color.set(p.tf_kolor_lop); mats.nit.color.set(p.tf_kolor_nit);
    for (const m of Object.values(mats)) m.wireframe = $('wire').checked;
    ustawPrzeswit(p, mats.tarcza);
    if (!wheel.turbo || !siatki.fan) return Promise.resolve();
    const nr = mats === matTf ? ++tfNr : 0;
    return teksturaTarczy(p, wheel.turbo, mats === matTf ? 2048 : 512).then(({ t, R }) => {
      if (nr && nr !== tfNr) { t.dispose(); return; }
      rzutTarczy(siatki.fan.geometry, siatki.fan.geometry.attributes.position.array, R, wheel.RF);
      if (mats.tarcza.map) mats.tarcza.map.dispose();
      mats.tarcza.map = t; mats.tarcza.color.setHex(0xffffff); mats.tarcza.needsUpdate = true; po();
    }).catch(() => { mats.tarcza.map = null; mats.tarcza.color.set(p.tf_kolor_tarczy); mats.tarcza.needsUpdate = true; po(); });
  }
  const START_TF = { turbo: true };
  const STYLE_TF = [
    ['Endurance 1:1', 'Wyścigowy 1:1', { tf_wewn: true, tf_sr: 0, tf_l_poza: 10, tf_misa_sr: 196, tf_misa_gl: 112, tf_wciecie: 50, tf_pierscien_sr: 180, tf_otwor: 135, tf_ile: 36, tf_l_ksztalt: 3, tf_l_wys: 95, tf_l_wys2: 60, tf_l_kat: 0, tf_l_luk: 0, tf_stopka: 2, tf_grub: 3, tf_mocow: 2, tf_sruby: 5, tf_sruby_sr: 148, tf_stozek: 0,
      tf_gr_wzor: 8, tf_gr_ile: 24, tf_gr_linia: 4, tf_gr_pola: 3, tf_kolor_tarczy: '#1b1c20', tf_kolor_wzor: '#c9a24a', tf_kolor_lop: '#8d929b', tf_kolor_nit: '#c9ccd2' }],
    ['Ring lettering', 'Napisy po okręgu', { tf_wewn: true, tf_l_poza: 45, tf_wciecie: 55, tf_ile: 36, tf_l_ksztalt: 3, tf_l_wys: 40, tf_l_wys2: 22, tf_l_kat: 14, tf_stopka: 3, tf_mocow: 2, tf_gr_wzor: 0, tf_kolor_tarczy: '#f1efe8', tf_kolor_lop: '#e8e4d6', tf_t1: 'RIM LAB', tf_t1_powt: 2, tf_t1_roz: 34, tf_t1_kolor: '#c8102e', tf_t2: 'ENDURANCE', tf_t2_powt: 2, tf_t2_kat: 90, tf_t2_roz: 34, tf_t2_kolor: '#c8102e' }],
    ['Race, plain', 'Wyścigowy, gładki', {}],
    ['RS mesh', 'Siatka RS', { tf_gr_wzor: 2, tf_gr_ile: 20, tf_gr_linia: 4, tf_kolor_tarczy: '#d9b45a', tf_kolor_wzor: '#f2f2f2', tf_kolor_akcent: '#17181c', tf_kolor_lop: '#e8e9ec', tf_l_od_sr: 340 }],
    ['Twin spokes', 'Podwójne szprychy', { tf_gr_wzor: 3, tf_gr_ile: 7, tf_gr_linia: 7, tf_kolor_tarczy: '#17181c', tf_kolor_wzor: '#e8e9ec', tf_kolor_akcent: '#c8102e', tf_kolor_lop: '#17181c' }],
    ['Hex mosaic', 'Mozaika', { tf_gr_wzor: 1, tf_gr_rzut: 1, tf_gr_ile: 36, tf_gr_rzedy: 5, tf_gr_linia: 2, tf_kolor_tarczy: '#101418', tf_kolor_wzor: '#2b6cb0', tf_kolor_akcent: '#7dd3fc', tf_ile: 24, tf_l_ksztalt: 2 }],
    ['Chequered', 'Szachownica', { tf_gr_wzor: 5, tf_gr_rzut: 1, tf_gr_ile: 40, tf_gr_rzedy: 3, tf_t1: 'ENDURANCE', tf_t1_czc: 2, tf_t1_sr: 190 }],
    ['Cone aero', 'Stożek aero', { tf_stozek: 35, tf_ile: 36, tf_l_wys: 8, tf_l_wys2: 20, tf_l_kat: 45, tf_l_ksztalt: 2, tf_mocow: 1, tf_kolor_tarczy: '#2a2d33', tf_kolor_lop: '#c8102e' }],
  ];
  const KLUCZE_TF = Object.keys(W.defaults()).filter((k) => /^(turbo$|tf_)/.test(k));
  function nalozTurbo(patch) {
    const D = W.defaults(), q = Object.assign({}, START_TF, patch);
    for (const k of KLUCZE_TF) if (controls[k]) controls[k].set(k in q ? q[k] : D[k]);
    updateVis(); schedule();
  }
  async function pobierzNaklejke(png) {
    const K = W.build(Object.assign({}, P));
    if (!K.turbo) { note(T('Add a turbofan first.', 'Najpierw załóż turbofan.')); return; }
    if (P.tf_stozek > 0) { note(T('A sticker fits only a flat disc: set the cone height to 0.', 'Naklejka pasuje tylko do płaskiej tarczy: ustaw wysokość stożka na 0.')); return; }
    const svg = naklejka(P, K.turbo, true), mm = 2 * window.Turbofan.promien(P, K.turbo);
    if (!png) { saveBlob(new Blob([svg], { type: 'image/svg+xml' }), 'turbofan-sticker-' + Math.round(mm) + 'mm.svg'); return; }
    const c = await naPlotno(svg, Math.min(8192, Math.round(mm / 25.4 * 300)));
    c.toBlob((b) => saveBlob(b, 'turbofan-sticker-' + Math.round(mm) + 'mm-300dpi.png'), 'image/png');
  }
  function sekcjaTurbo(body) {
    const rzad = document.createElement('div'); rzad.className = 'dk-przyciski';
    const guzik = (id, tekst, fn) => { const b = document.createElement('button'); b.type = 'button'; b.id = id; b.textContent = tekst; b.onclick = fn; rzad.appendChild(b); };
    guzik('tf-svg', T('Sticker SVG 1:1', 'Naklejka SVG 1:1'), () => pobierzNaklejke(false));
    guzik('tf-png', T('Sticker PNG 300 dpi', 'Naklejka PNG 300 dpi'), () => pobierzNaklejke(true));
    guzik('tf-stl', T('Turbofan only, STL', 'Sam turbofan, STL'), () => {
      const stl = W.exportStlTurbo(W.build(Object.assign({}, P)), 1);
      if (stl) saveBlob(new Blob([stl], { type: 'application/sla' }), 'turbofan.stl'); else note(T('Add a turbofan first.', 'Najpierw załóż turbofan.'));
    });
    const style = document.createElement('div'); style.className = 'dk-style tf-style';
    for (const [en, pl, patch] of STYLE_TF) { const b = document.createElement('button'); b.type = 'button'; b.textContent = T(en, pl); b.onclick = () => nalozTurbo(patch); style.appendChild(b); }
    const plik = document.createElement('label'); plik.className = 'tf-czcionka';
    plik.textContent = T('Your font file (.ttf, .otf, .woff2)', 'Własna czcionka (.ttf, .otf, .woff2)');
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.ttf,.otf,.woff,.woff2';
    inp.onchange = () => {
      const f = inp.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => { czcionkaPliku = String(r.result).replace(/^data:[^;,]*;/, 'data:font/ttf;'); for (const i of [1, 2]) if (P['tf_t' + i] && controls['tf_t' + i + '_czc']) controls['tf_t' + i + '_czc'].set(window.Turbofan.CZCIONKI.length - 1); schedule(true); };
      r.readAsDataURL(f);
    };
    plik.appendChild(inp);
    const widok = document.createElement('label'); widok.className = 'tf-przeswit';
    const pt = document.createElement('input'); pt.type = 'checkbox'; pt.id = 'tf-przeswit'; pt.checked = przeswit;
    pt.onchange = () => { przeswit = pt.checked; WM.zapamietaj('wm-tf-przeswit', przeswit ? '1' : '0'); ustawPrzeswit(P, matTf.tarcza); needsRender = true; };
    widok.append(pt, ' ' + T('See inner blades through the disc (preview only)', 'Prześwit: pokaż łopatki przez tarczę (tylko podgląd)'));
    body.prepend(rzad, style, plik, widok);
  }

  const rows = [];  // {it, row} - do ukrywania suwakow, ktore przy obecnych ustawieniach nic nie robia
  const otwarte = {};
  // Sklada caly panel ustawien z tabeli w params.js (takze po zmianie jezyka).
  const sekcje = {};   // id -> karta; karta wybranej czesci siedzi chwilowo w panelu po prawej
  let jedna = WM.pamiec('wm-jedna-karta') !== '0';
  function buildPanel() {
    const byla = wybrana; zamknijCzesc();
    for (const d of Object.values(sekcje)) otwarte[d.dataset.id] = d.open;
    panel.textContent = ''; rows.length = 0;
    for (const g of GROUPS) {
      const sec = document.createElement('details');
      sec.dataset.typ = g.typ === undefined ? '' : String(g.typ);   // np. '0,2'
      sec.dataset.id = g.id;
      sec.open = g.id in otwarte ? otwarte[g.id] : jedna ? g.id === 'obrecz' : !g.closed;
      sekcje[g.id] = sec;
      sec.innerHTML = '<summary>' + esc(T(g.en, g.pl)) + '</summary>';
      const body = document.createElement('div');
      body.className = 'body';
      sec.appendChild(body);
      panel.appendChild(sec);
      for (const it of g.items) {
        let row;
        if (it.t === 'bool') {
          row = document.createElement('div');
          row.className = 'row chk';
          row.innerHTML = '<label><input type="checkbox" id="c_' + it.k + '"> ' + esc(T(it.en, it.pl)) + '</label>';
          body.appendChild(row);
          const c = row.querySelector('input');
          c.addEventListener('change', () => { P[it.k] = c.checked; if (c.checked) podpowiedzWyciecia(it.k); updateVis(); schedule(); });
          controls[it.k] = { set: (v) => { P[it.k] = !!v; c.checked = !!v; } };
        } else if (it.t === 'sel') {
          row = document.createElement('div');
          row.className = 'row sel';
          row.innerHTML = '<label for="s_' + it.k + '">' + esc(T(it.en, it.pl)) + '</label><select id="s_' + it.k + '"></select>';
          body.appendChild(row);
          const se = row.querySelector('select');
          it.o.forEach((n, i) => { const o = document.createElement('option'); o.value = i; o.textContent = TT(n); se.appendChild(o); });
          se.addEventListener('change', () => { P[it.k] = parseInt(se.value, 10); if (it.k === 'dekielek') startDekielka(); if (it.k === 'typ') switchTyp(P.typ); else { updateVis(); schedule(); } });
          controls[it.k] = { set: (v) => { P[it.k] = v | 0; se.value = P[it.k]; } };
        } else if (it.t === 'text' || it.t === 'color') {
          row = document.createElement('div');
          row.className = 'row sel';
          row.innerHTML = '<label for="x_' + it.k + '">' + esc(T(it.en, it.pl)) + '</label><input id="x_' + it.k + '" type="' + it.t + '"' + (it.t === 'text' ? ' maxlength="60"' : '') + '>';
          body.appendChild(row);
          const x = row.querySelector('input');
          x.addEventListener('input', () => { P[it.k] = x.value; updateVis(); schedule(); });
          controls[it.k] = { set: (v) => { P[it.k] = String(v); x.value = P[it.k]; } };
          x.value = P[it.k];
        } else row = addRow(body, it);
        const h = T(it.he, it.hp);
        if (h) { const e = document.createElement('div'); e.className = 'hint'; e.textContent = h; row.appendChild(e); }
        rows.push({ it, row });
        if (it.autoMm) {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'dk-auto'; b.textContent = 'auto'; b.title = T('Back to the automatic value', 'Wróć do wartości automatycznej');
          b.onclick = () => { P[it.k] = 0; updateVis(); schedule(); };
          row.querySelector('label').appendChild(b);
        }
      }
      if (g.id === 'dekielek') sekcjaDekielka(body, sec);
      if (g.id === 'turbofan') sekcjaTurbo(body);
    }
    if (byla) wybierzCzesc(byla);
  }
  // Wybor dekielka 5-9: ustawienia startowe pasujace do ksztaltu; "Przywroc ustawienia" (wszystko) zeruje tez jego suwaki.
  function startDekielka(wszystko) {
    const D = W.defaults(), wsp = {}; for (const k of ['nakr', 'zaokr', 'wypuk', 'faza', 'zbiez', 'logo', 'logo_gl']) wsp['dekielek_' + k] = D['dekielek_' + k];
    const s = { 5: START5, 6: { dekielek_wys: 20 }, 7: { dekielek_wys: 34 }, 8: { dekielek_wys: 10 }, 9: { dekielek_wys: 16 } }[P.dekielek];
    if (wszystko) { wsp.dekielek_wys = D.dekielek_wys; for (const k of KLUCZE_DEKIELKA) if (k !== 'dekielek') wsp[k] = D[k]; }
    if (s || wszystko) for (const [k, v] of Object.entries(Object.assign(wsp, s))) if (controls[k]) controls[k].set(v);
  }
  // Wlaczenie otworow bez tarczy: od razu ustaw je na ramionach w rozmiarze, ktory sie na nich miesci.
  function podpowiedzWyciecia(k) {
    const m = /^(w[ab])_on$/.exec(k);
    if (!m || P.tarcza || !P.prety || P[m[1] + '_wiaz'] !== 0 || P[m[1] + '_szyk'] !== 0) return;
    const w = m[1] + '_', s = Math.max(0.5, Math.round(P.pret_szer * 0.55));
    controls[w + 'wiaz'].set(1); controls[w + 'a'].set(s); controls[w + 'b'].set(s);
  }
  // ---- klik w czesc modelu: jej karty po prawej -----------------------------------------------------
  const CZESCI = {   // siatka podgladu -> [karty, nazwa EN, nazwa PL]
    barrel: [['obrecz', 'rc'], 'Rim', 'Obręcz'], extra: [['obrecz', 'zebra'], 'Lip details', 'Dodatki na rancie'], hub: [['piasta', 'rc'], 'Hub', 'Piasta'],
    bars: [['ramiona', 'przekroj', 'gradient'], 'Spokes', 'Ramiona'], disc: [['tarcza', 'wa', 'wb'], 'Disc', 'Tarcza'], ring: [['pierscien'], 'Ring', 'Pierścień'],
    bolts: [['sruby', 'piasta'], 'Bolts', 'Śruby'], fan: [['turbofan'], 'Turbofan', 'Turbofan'], vanes: [['turbofan'], 'Turbofan', 'Turbofan'], rivets: [['turbofan'], 'Turbofan', 'Turbofan'],
    dkW: [['dekielek'], 'Centre cap', 'Dekielek'], dkN: [['dekielek'], 'Centre cap', 'Dekielek'] };
  let wybrana = null, przeniesione = [];
  function zamknijCzesc() {
    for (const { sec, znak, otwarta } of przeniesione) { sec.open = otwarta; znak.replaceWith(sec); }
    przeniesione = []; wybrana = null; $('wybrane').hidden = true; $('view').classList.remove('z-wybrane'); podswietl();
  }
  function wybierzCzesc(k) {
    zamknijCzesc();
    const c = CZESCI[k]; if (!c) return;
    const karty = c[0].map((id) => sekcje[id]).filter((s) => s && s.style.display !== 'none');
    if (!karty.length) return;
    wybrana = k; $('wyb-tytul').textContent = T(c[1], c[2]);
    karty.forEach((sec, i) => {
      const znak = document.createComment(sec.dataset.id); przeniesione.push({ sec, znak, otwarta: sec.open });
      sec.replaceWith(znak); $('wyb-karty').appendChild(sec); sec.open = i === 0;
    });
    $('wybrane').hidden = false; $('wybrane').scrollTop = 0; $('view').classList.add('z-wybrane'); podswietl();
  }
  $('wyb-x').addEventListener('click', zamknijCzesc);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && wybrana) zamknijCzesc(); });
  document.addEventListener('click', (e) => {
    const s = e.target.closest('summary'), d = s && s.parentElement, gdzie = d && d.closest('#side, #wybrane');
    if (jedna && gdzie && !d.open) for (const inna of gdzie.querySelectorAll('details')) if (inna !== d) inna.open = false;
  });
  $('jedna-karta').checked = jedna;
  $('jedna-karta').addEventListener('change', () => {
    jedna = $('jedna-karta').checked; WM.zapamietaj('wm-jedna-karta', jedna ? '1' : '0');
    if (jedna) { let pierwsza = true; for (const d of $('side').querySelectorAll('details[open]')) { if (!pierwsza) d.open = false; pierwsza = false; } }
  });
  buildPanel();

  // Caly wzor zapisany w starszej wersji: brakujace pola dostaja wartosci domyslne, a nie te z felgi ustawionej teraz. Sam fragment ustawien zostaje fragmentem.
  const pelny = (o) => ('wzor' in o && 'srednica_cale' in o ? Object.assign(W.defaults(), o) : o);
  // Ustawia wiele parametrow naraz (wczytany wzor).
  // Piasta hex: suwaki sa w skali auta, a obok kazdego widac prawdziwy wymiar w modelu RC.
  function prawdziweMm() {
    const q = P.typ === 2 ? W.hexMap(P) : null;
    for (const { it, row } of rows) {
      if (it.k === 'rc_srednica') for (const b of row.querySelectorAll('.rozmiary button')) b.setAttribute('aria-pressed', String(+b.dataset.mm === P.rc_srednica));
      if (it.u !== 'mm' || /^rc_/.test(it.k)) continue;
      let e = row.querySelector('.rz'); if (!q) { if (e) e.remove(); continue; }
      if (!e) { e = document.createElement('span'); e.className = 'rz'; row.querySelector('.u').after(e); }
      const v = it.k === 'srodek_wsun' ? P.srodek_wsun * q.szerokosc_j / P.szerokosc_j : q[it.k];
      e.textContent = P[it.k] === 0 ? '' : ' → ' + (v / q._hex).toFixed(1).replace('.', T('.', ',')) + ' mm RC';
    }
    const h = $('hex'); h.setAttribute('aria-pressed', String(P.typ > 0)); h.disabled = P.typ === 1; h.title = P.typ === 1 ? T('This RC design already has a hex hub', 'Ten wzór RC ma już piastę hex') : T('Makes this design a real 1:10 RC wheel for 3D printing', 'Robi z tego wzoru prawdziwą felgę RC 1:10 do druku 3D');
  }
  function setAll(src) {
    for (const k of Object.keys(src)) if (controls[k]) controls[k].set(src[k]);
    updateVis();
  }
  // Widocznosc grup zalezna od typu (samochod / RC).
  let pendingView = true;   // pierwszy obraz tez ma miec cala felge w kadrze
  let typWid = '0';
  function updateVis() {
    const t = String(P.typ | 0);
    typWid = t;
    for (const s of Object.values(sekcje)) s.style.display = (s.dataset.typ === '' || s.dataset.typ.split(',').includes(t)) ? '' : 'none';
    for (const { it, row } of rows) row.style.display = !it.w || it.w(P) ? '' : 'none';
  }
  // Zmiana rodzaju felgi. Samochod <-> piasta hex: wzor zostaje, zmienia sie tylko piasta, obrecz i rozmiar. Prosta felga RC ma wlasne, male wymiary, wiec zaczyna od nowa.
  function switchTyp(v) {
    if (v !== 1 && typWid !== '1') { setAll({ typ: v }); pendingView = true; schedule(true); return; }
    const o = v === 1 ? Object.assign(W.defaults(), W.rcPatch()) : W.start(); o.typ = v; if (v === 2) for (const k of Object.keys(P)) if (k.startsWith('rc_')) o[k] = P[k];
    setAll(o); sel.value = ''; pendingView = true; schedule(true);
  }

  // ---- presety -------------------------------------------------------------------------------------
  const sel = $('preset');
  // Najnowsze wzory (lata 90.) sa pokazywane jako pierwsze, na liscie i na pasku. Numery wzorow sie nie zmieniaja.
  const WSZ = PRESETY.map((_, i) => i), zPrefiksem = (x) => WSZ.filter((i) => PRESETY[i][0].startsWith(x));
  const R3 = zPrefiksem('3-spoke:'), R4 = zPrefiksem('4-spoke:'), LATA90 = zPrefiksem('90s:'), NOWE = R3.concat(R4, LATA90), RESZTA = WSZ.filter((i) => !NOWE.includes(i));
  // Lista wzorow: wbudowane, z repozytorium i wlasne.
  function fillPresets(selected) {
    sel.innerHTML = '';
    const o0 = document.createElement('option'); o0.value = ''; o0.textContent = T('— ready-made designs —', '— gotowe wzory —'); sel.appendChild(o0);
    for (const [en, pl, L] of [['New: 3 spokes', 'Nowe: 3 ramiona', R3], ['New: 4 spokes', 'Nowe: 4 ramiona', R4], ['90s style', 'Lata 90.', LATA90], ['Other designs', 'Pozostałe wzory', RESZTA]]) {
      const g1 = document.createElement('optgroup'); g1.label = T(en, pl);
      L.forEach((i) => { const o = document.createElement('option'); o.value = 'b' + i; o.textContent = TT(PRESETY[i]); g1.appendChild(o); });
      sel.appendChild(g1);
    }
    const rn = Object.keys(REPO);
    if (rn.length) {
      const g3 = document.createElement('optgroup'); g3.label = T('From the repository', 'Z repozytorium');
      rn.forEach((n) => { const o = document.createElement('option'); o.value = 'r' + n; o.textContent = n; g3.appendChild(o); });
      sel.appendChild(g3);
    }
    const names = Object.keys(custom);
    if (names.length) {
      const g2 = document.createElement('optgroup'); g2.label = T('Your designs', 'Twoje');
      names.forEach((n) => { const o = document.createElement('option'); o.value = 'c' + n; o.textContent = n; g2.appendChild(o); });
      sel.appendChild(g2);
    }
    if (selected !== undefined) sel.value = selected;
    miniatury();
  }
  // Pasek zdjec gotowych wzorow pod felga: klikniecie dziala tak samo jak wybor z listy. Kreator w jednym pliku nie ma zdjec, wiec zostaje sama lista.
  const pas = $('wzory-pasek'); pas.hidden = WM.solo; $('view').classList.toggle('bez-paska', WM.solo);
  function miniatury() {
    if (WM.solo) return;
    pas.innerHTML = NOWE.concat(RESZTA).map((i) => '<button type="button" data-i="' + i + '" title="' + esc(TT(PRESETY[i])) + '" aria-label="' + esc(TT(PRESETY[i])) + '"><img src=' + JSON.stringify(ZDJECIA + String(i).padStart(2, '0') + '.jpg') + ' alt="" width="62" height="62" loading="lazy"></button>').join(''); zaznaczMiniature();
  }
  function zaznaczMiniature() {
    for (const b of pas.children) { const tak = 'b' + b.dataset.i === sel.value; b.setAttribute('aria-pressed', String(tak));
      if (tak && (b.offsetLeft < pas.scrollLeft || b.offsetLeft + b.offsetWidth > pas.scrollLeft + pas.clientWidth)) pas.scrollLeft = b.offsetLeft - (pas.clientWidth - b.offsetWidth) / 2; }   // wybrany wzor ma byc widoczny
  }
  pas.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { sel.value = 'b' + b.dataset.i; sel.dispatchEvent(new Event('change')); } });
  pas.addEventListener('wheel', (e) => { if (!e.deltaX && e.deltaY) { pas.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  // Preset wbudowany ustawia wzor i uklad, ale zachowuje srednice i ET.
  const CUT_KEYS = [];
  for (const pre of ['wa', 'wb']) for (const k of Object.keys(W.defaults())) if (k.indexOf(pre + '_') === 0) CUT_KEYS.push(k);
  const PATTERN_KEYS = ['prety', 'pret_d1', 'tarcza', 'tarcza_grub', 'tarcza_z', 'tarcza_r0', 'tarcza_d1'].concat(CUT_KEYS, ['wzor', 'pret_szer', 'pret_gleb', 'pret_boki', 'pret_obrot', 'pret_r0', 'n_pretow', 'pret_grupa', 'pret_grupa_kat', 'pret_grupa_typ', 'skret', 'pret_rozstaw', 'pret_z', 'pret_wypuk',
    'pret_szer2', 'pret_gleb2', 'pret_concave', 'pret_faza', 'pret_rowek', 'pret_rowek_gl', 'pret_podzial', 'grad_g0', 'grad_g1', 'grad_g2', 'grad_g3', 'grad_g4', 'grad_s0', 'grad_s1', 'grad_s2', 'grad_s3', 'grad_s4', 'piasta_stozek', 'stopnie', 'stopien_wys', 'dekielek', 'dekielek_sr', 'dekielek_wys', 'dekielek_nakr', 'dekielek_zaokr', 'dekielek_wypuk', 'dekielek_faza', 'dekielek_zbiez', 'dekielek_logo', 'dekielek_logo_gl', 'dekielek_ile', 'dekielek_ozdoba', 'dekielek_skret', 'dekielek_obrot', 'dk1_obw_sr', 'dk1_wgl', 'dk1_guz_sr', 'dk1_guz_wys', 'dk1_faza', 'dk2_boki', 'dk2_sr', 'dk2_kryza', 'dk2_faza', 'dk2_otw_sr', 'dk2_wgl', 'dk3_ile', 'dk3_rozp', 'dk3_szer', 'dk3_koniec', 'dk3_nasada_sr', 'dk3_korpus_sr', 'dk3_czub_sr', 'dk5_ksztalt', 'dk5_ile', 'dk5_rzedy', 'dk5_przes', 'dk5_obrot_kom', 'dk5_od_sr', 'dk5_do_sr', 'dk5_zebro', 'dk5_sciana', 'dk5_zaokr_kom', 'dk5_gleb', 'dk5_rowek', 'dk5_rzad', 'dk5_fala', 'dk5_fala_gl', 'dk5_fala_ile', 'dk5_kol_sr', 'dk5_walek', 'dk5_sruby', 'dk5_sruby_sr', 'dk5_sruby_m', 'dk5_nakr_sr', 'dk5_boki', 'dk5_nakr_obrot', 'dk5_pier', 'dk5_kryzka', 'dk5_srodek', 'dk5_gwint', 'dk5_plak_wys', 'dk5_jakosc', 'dk6_ile', 'dk6_sr', 'dk6_gleb', 'dk6_szer', 'dk6_pin', 'dk6_pin_kat', 'dk7_sr', 'dk7_pasy', 'dk7_pas_grub', 'dk7_pas_wyst', 'dk8_ile', 'dk8_rs_sr', 'dk8_m', 'dk8_zeb_szer', 'dk8_zeb_wys', 'dk8_zeb_do_sr', 'dk9_ile', 'dk9_od_sr', 'dk9_do_sr', 'dk9_szer', 'dk9_wys_konc', 'dk9_obw', 'dk9_obw_wys', 'dk9_kop_sr', 'beadlock', 'beadlock_szer', 'beadlock_sruby',
    'pierscien', 'pierscien_szer', 'pierscien_grub', 'sruby_typ', 'sruby_liczba', 'sruby_m', 'sruby_poz', 'sruby_wyst', 'sruby_kat0', 'sruby_grupa', 'sruby_grupa_kat', 'piasta_grub', 'piasta_wkles', 'srub_gleb',
    'srodek_wsun', 'concave_ksz', 'tarcza_concave', 'faldy', 'faldy_wys', 'faldy_szer', 'faldy_szer2', 'faldy_kat0', 'zeb_liczba', 'zeb_kat0', 'zeb_od', 'zeb_do', 'zeb_szer', 'zeb_szer2', 'zeb_wys', 'zeb_wys2', 'zeb_gleb', 'zeb_skret', 'nakretki', 'nakretki_wys', 'srub_kat0']);
  sel.addEventListener('change', () => {
    const v = sel.value;
    if (!v) return;
    if (v[0] === 'b') {
      const wz = BUILTIN[parseInt(v.slice(1), 10)], b = wz.p;
      if (b.typ === 1 || P.typ === 1) { setAll(b); pendingView = true; }   // prosta felga RC: pelny preset. Piasta hex zostaje przy kazdym wzorze samochodowym
      else { const s = wz.skaluj ? W.dopasuj(b, P) : b, o = {}; for (const k of PATTERN_KEYS) o[k] = s[k]; setAll(o); }
    }
    else if (v[0] === 'r' && REPO[v.slice(1)]) setAll(Object.assign(W.defaults(), REPO[v.slice(1)]));
    else if (custom[v.slice(1)]) setAll(pelny(custom[v.slice(1)]));
    $('pname').value = 'cr'.includes(v[0]) ? v.slice(1) : '';
    schedule(true);
  });
  $('psave').addEventListener('click', () => {
    const n = $('pname').value.trim();
    if (!n) { note(T('Type a name for your design first.', 'Najpierw wpisz nazwę wzoru.')); return; }
    custom[n] = Object.assign({}, P);
    saveCustom(); fillPresets('c' + n); note(T('Saved: ', 'Zapisano: ') + n);
  });
  $('pdel').addEventListener('click', () => {
    const v = sel.value;
    if (v[0] !== 'c') { note(T('Pick one of your own designs to delete.', 'Wybierz własny wzór do usunięcia.')); return; }
    delete custom[v.slice(1)]; saveCustom(); fillPresets(''); note(T('Deleted.', 'Usunięto.'));
  });
  // ---- baza felg: wspolna lista w publicznym repozytorium (folder baza/), pobierana przy otwarciu --------------
  const BAZA_URL = 'https://raw.githubusercontent.com/anonimov94/WheelMadness-Designer/main/baza/spis.json';
  const BAZA_LS = 'felgi_baza_v1';
  let bazaOkno = null, bazaLista = [];
  // Ustawienia z sieci: tylko znane klucze, ten sam typ, liczby w zakresie suwaka.
  function zBazy(o) {
    const w = W.defaults(), zakres = {};
    for (const g of GROUPS) for (const it of g.items) zakres[it.k] = it;
    for (const k of Object.keys(w)) {
      const v = o && o[k], it = zakres[k];
      if (typeof v !== typeof w[k] || (typeof v === 'number' && !isFinite(v))) continue;
      w[k] = typeof v === 'number' && it && it.r ? Math.max(Math.min(it.r[0], w[k]), Math.min(it.r[1], v)) : v;
    }
    return w;
  }
  function czytajBaze(t) {
    const o = JSON.parse(t);
    return (o.felgi || []).filter((f) => f && f.nazwa && f.p).map((f) => ({ nazwa: T(String(f.nazwa.en), String(f.nazwa.pl)), autor: String(f.autor || ''), tagi: (Array.isArray(f.tagi) ? f.tagi : []).map(String), p: f.p }));
  }
  async function pobierzBaze() {
    try {
      const r = await fetch(window.FELGI_BAZA_URL || BAZA_URL, { cache: 'no-cache' });
      if (!r.ok) throw new Error(r.status);
      const t = await r.text(), lista = czytajBaze(t);
      try { localStorage.setItem(BAZA_LS, t); } catch (e) { /* za duza na pamiec przegladarki */ }
      return { lista, swieza: true };
    } catch (e) {
      try { return { lista: czytajBaze(localStorage.getItem(BAZA_LS)), swieza: false }; } catch (e2) { return { lista: [], swieza: false }; }
    }
  }
  // Zdjecie felgi od przodu, rysowane na miejscu z ustawien.
  const bazaZdjecia = new Map();
  async function zdjecieFelgi(p) {
    const q = zBazy(p), K = W.build(q), siatki = {},
      mt = { tarcza: matTf.tarcza.clone(), lop: matTf.lop.clone(), nit: matTf.nit.clone() }; mt.tarcza.map = null;
    const bufs = W.toBuffers(K, 1), sc = new THREE.Scene();
    const m = new THREE.MeshStandardMaterial({ color: 0xd9dce1, metalness: 0.55, roughness: 0.35, side: THREE.DoubleSide }), grupa = new THREE.Group(), geo = [];
    for (const b of Object.values(bufs)) {
      if (!b || !b.pos || !b.pos.length) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(b.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(b.nrm, 3));
      geo.push(g);
    }
    let nr = 0;
    for (const [k, b] of Object.entries(bufs)) {
      if (!b || !b.pos || !b.pos.length) continue;
      const siatka = new THREE.Mesh(geo[nr++], k === 'fan' ? mt.tarcza : k === 'vanes' ? mt.lop : k === 'rivets' ? mt.nit : m);
      siatki[k] = siatka; grupa.add(siatka);
    }
    await malujTurbo(q, K, siatki, mt, () => {});
    for (const g of geo) g.rotateX(-Math.PI / 2);
    const l = new THREE.DirectionalLight(0xffffff, 0.95); l.position.set(-200, 300, 250);
    sc.add(grupa, new THREE.HemisphereLight(0xffffff, 0x3a3d44, 0.75), l);
    if (!rdMini) { rdMini = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); rdMini.setSize(160, 160); }
    const box = new THREE.Box3().setFromObject(grupa), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), R = Math.max(s.x, s.y) / 2 * 1.04;
    const cam = new THREE.OrthographicCamera(-R, R, R, -R, 1, 8000);
    cam.position.set(c.x - 500, c.y + 260, c.z + 1800); cam.lookAt(c); rdMini.render(sc, cam);
    const url = rdMini.domElement.toDataURL(); for (const g of geo) g.dispose(); m.dispose(); if (mt.tarcza.map) mt.tarcza.map.dispose(); for (const x of Object.values(mt)) x.dispose();
    return url;
  }
  function zapiszDoBazy() {
    const nazwa = $('pname').value.trim();
    if (!nazwa) { note(T('Type a name for your design first.', 'Najpierw wpisz nazwę wzoru.')); $('pname').focus(); return; }
    const D = W.defaults(), p = {};
    for (const k of Object.keys(D)) if (P[k] !== D[k]) p[k] = P[k];
    const id = nazwa.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'wheel';
    saveBlob(new Blob([JSON.stringify({ nazwa: { en: nazwa, pl: nazwa }, autor: '', tagi: [], p }, null, 1) + '\n'], { type: 'application/json' }), id + '.json');
  }
  async function otworzBaze() {
    if (!bazaOkno) {
      bazaOkno = document.createElement('dialog'); bazaOkno.className = 'baza';
      bazaOkno.innerHTML = '<div class="baza-gora"><h2></h2><input type="search" class="baza-szukaj"><button type="button" class="baza-zapisz"></button><button type="button" class="baza-zamknij">✕</button></div><p class="baza-stan"></p><div class="baza-siatka"></div>';
      document.body.appendChild(bazaOkno);
      bazaOkno.querySelector('.baza-zamknij').onclick = () => bazaOkno.close();
      bazaOkno.querySelector('.baza-zapisz').onclick = () => { bazaOkno.close(); zapiszDoBazy(); };
      bazaOkno.querySelector('.baza-szukaj').oninput = pokazBaze;
    }
    bazaOkno.querySelector('h2').textContent = T('Wheel library', 'Baza felg');
    bazaOkno.querySelector('.baza-szukaj').placeholder = T('Search by name, author or tag', 'Szukaj po nazwie, autorze lub tagu');
    bazaOkno.querySelector('.baza-zapisz').textContent = T('Save my wheel as a file', 'Zapisz moją felgę do pliku');
    const stan = bazaOkno.querySelector('.baza-stan');
    stan.textContent = T('Downloading…', 'Pobieranie…');
    bazaOkno.showModal();
    const { lista, swieza } = await pobierzBaze();
    bazaLista = lista;
    stan.dataset.uwaga = swieza ? '' : lista.length ? T('Offline: showing the last downloaded copy. ', 'Brak połączenia: ostatnio pobrana kopia. ') : T('Could not download the library. Check your connection.', 'Nie udało się pobrać bazy. Sprawdź połączenie.');
    pokazBaze();
  }
  let bazaObserwator = null;
  function pokazBaze() {
    const q = bazaOkno.querySelector('.baza-szukaj').value.trim().toLowerCase(), siatka = bazaOkno.querySelector('.baza-siatka'), stan = bazaOkno.querySelector('.baza-stan');
    const wynik = bazaLista.filter((f) => !q || (f.nazwa + ' ' + f.autor + ' ' + f.tagi.join(' ')).toLowerCase().includes(q));
    stan.textContent = (stan.dataset.uwaga || '') + (bazaLista.length ? T('Wheels: ', 'Felg: ') + wynik.length : '');
    if (bazaObserwator) bazaObserwator.disconnect();
    siatka.textContent = '';
    const kolejka = []; let pracuje = false;
    const rysuj = async () => {
      const b = kolejka.shift(); if (!b) { pracuje = false; return; }
      pracuje = true;
      if (b.isConnected) { const f = b.felga, k = JSON.stringify(f.p); try { if (!bazaZdjecia.has(k)) bazaZdjecia.set(k, await zdjecieFelgi(f.p)); b.querySelector('img').src = bazaZdjecia.get(k); } catch (e) { /* bez WebGL zostaje sama nazwa */ } }
      setTimeout(rysuj, 20);
    };
    // Zdjecia powstaja tylko dla kafelkow, ktore widac.
    bazaObserwator = new IntersectionObserver((wpisy) => { for (const w of wpisy) if (w.isIntersecting) { bazaObserwator.unobserve(w.target); kolejka.push(w.target); } if (!pracuje && kolejka.length) rysuj(); }, { root: siatka, rootMargin: '200px' });
    for (const f of wynik) {
      const b = document.createElement('button'); b.type = 'button'; b.felga = f;
      b.appendChild(document.createElement('img')).alt = '';
      b.appendChild(document.createElement('span')).textContent = f.nazwa;
      if (f.autor) b.appendChild(document.createElement('small')).textContent = f.autor;
      b.onclick = () => { bazaOkno.close(); setAll(zBazy(f.p)); sel.value = ''; $('pname').value = f.nazwa; pendingView = true; schedule(true); };
      siatka.appendChild(b); bazaObserwator.observe(b);
    }
  }
  {
    const b = document.createElement('button'); b.type = 'button'; b.id = 'baza-otworz'; b.textContent = T('Wheel library', 'Baza felg'); b.onclick = otworzBaze;
    $('preset-reset').before(b);
  }

  // Linki z innych stron: designer.html#preset=5 (gotowy wzor), #hex=3 (gotowy wzor z piasta hex), #design=NAZWA (wzor z repozytorium)
  // i #felga={...} (ustawienia ze strony glownej). Z adresu biore tylko znane ustawienia i liczby w zakresie suwaka.
  function zLinku(t) {
    let o; try { o = JSON.parse(t); } catch (e) { return null; }
    const w = W.start(); for (const g of GROUPS) for (const it of g.items) { const v = o && o[it.k]; if (typeof v === 'boolean' && it.t === 'bool') w[it.k] = v; else if (typeof v === 'string' && (it.t === 'text' || it.t === 'color')) w[it.k] = v.slice(0, 60); else if (typeof v === 'number' && isFinite(v) && it.t !== 'bool') w[it.k] = it.r ? Math.max(it.r[0], Math.min(it.r[1], v)) : Math.max(0, Math.min(it.o.length - 1, v | 0)); }
    return w;
  }
  function zAdresu() {
    const m = decodeURIComponent(location.hash).match(/^#(preset|hex|design|felga)=(.+)$/); if (!m) return;
    if (m[1] === 'felga') { const o = zLinku(m[2]); if (o) { history.replaceState(null, '', location.pathname + location.search); setAll(o); sel.value = ''; schedule(true); } return; }
    const v = (m[1] === 'design' ? 'r' : 'b') + m[2]; sel.value = v; if (sel.value !== v) return;
    history.replaceState(null, '', location.pathname + location.search); if (v[0] === 'b') { const b = BUILTIN[+m[2]].p; setAll(Object.assign({}, W.start(), b, { typ: b.typ === 1 ? 1 : m[1] === 'hex' ? 2 : 0 })); pendingView = true; } else sel.dispatchEvent(new Event('change')); schedule(true);
  }
  $('hex').addEventListener('click', () => switchTyp(P.typ === 2 ? 0 : 2));
  $('preset-reset').addEventListener('click', () => { setAll(W.start()); sel.value = ''; schedule(true); });
  $('pjson-get').addEventListener('click', () => { $('pjson').value = JSON.stringify(P); $('pjson').select(); note(T('Your settings are in the box. Copy them wherever you like.', 'Ustawienia są w polu. Skopiuj je, gdzie chcesz.')); });
  // Wszystkie wlasne presety naraz (do wklejenia w presety_uzytkownika.js w repozytorium albo do przeniesienia miedzy przegladarkami).
  async function exportAllPresets() {
    const all = Object.assign({}, REPO, custom);
    const txt = 'window.FELGI_PRESETY_REPO = ' + JSON.stringify(all, null, 1) + ';\n';
    $('pjson').value = txt; const det = $('pjson').closest('details'); if (det) det.open = true;
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) { $('pjson').select(); }
note((ok ? T('Copied to clipboard. Designs: ', 'Skopiowano do schowka. Wzorów: ') : T('Select and copy the text in the settings box. Designs: ', 'Zaznacz i skopiuj tekst z pola ustawień. Wzorów: ')) + Object.keys(all).length);
  }
  $('pall-get').addEventListener('click', exportAllPresets);
  $('pall-copy').addEventListener('click', exportAllPresets);
  $('pall-set').addEventListener('click', () => {
    try {
      let t = $('pjson').value.trim().replace(/^window\.FELGI_PRESETY_REPO\s*=\s*/, '').replace(/;\s*$/, '');
      const o = JSON.parse(t); let n = 0;
      for (const k of Object.keys(o)) { custom[k] = Object.assign(W.defaults(), o[k]); n++; }
      saveCustom(); fillPresets(''); note(T('Designs loaded: ', 'Wczytano wzorów: ') + n);
    } catch (e) { note(T('This is not a valid list of designs.', 'To nie jest poprawna lista wzorów.')); }
  });
  $('pjson-set').addEventListener('click', () => {
    try { const o = JSON.parse($('pjson').value); setAll(pelny(o)); schedule(true); note(T('Settings loaded.', 'Wczytano ustawienia.')); } catch (e) { note(T('This is not valid JSON.', 'To nie jest poprawny JSON.')); }
  });

  // Krotki komunikat pod przyciskami, znika po 6 s.
  const note = (t) => WM.powiedz(t);

  // ---- podglad 3D ----------------------------------------------------------------------------------
  const wrap = $('view'), GORA = 78;   // GORA = miejsce na przyciski nad felga (na dole tyle samo zajmuje pasek wzorow)
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  wrap.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 20, 20000);
  camera.position.set(520, 520, 980);
  const controlsO = new THREE.OrbitControls(camera, renderer.domElement);
  controlsO.enableDamping = true;
  controlsO.dampingFactor = 0.08;
  controlsO.target.set(0, 250, 0);
  controlsO.update();

  let envTex = null;
  // srodowisko do odbic: prosty "studyjny" pokoj (gradient + jasne panele), przetworzony przez PMREM
  (function makeEnv() {
    const env = new THREE.Scene();
    const sph = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: 'varying vec3 vP; void main(){ float h = normalize(vP).y; float hp = max(h,0.0); float hn = max(-h,0.0); vec3 top = vec3(0.55,0.62,0.78); vec3 hor = vec3(0.10,0.11,0.13); vec3 bot = vec3(0.02,0.02,0.025); vec3 c = mix(mix(hor, bot, sqrt(hn)), top, sqrt(hp)*0.9); gl_FragColor = vec4(c,1.0); }',
    }));
    env.add(sph);
    const panelMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const mkPanel = (w, h, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), panelMat.clone()); m.material.color.setScalar(s); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); };
    mkPanel(30, 12, 0, 40, 20, 8); mkPanel(8, 30, -40, 10, 10, 6); mkPanel(8, 30, 40, 10, -10, 6); mkPanel(40, 8, 0, 6, 45, 3); mkPanel(14, 14, 30, 25, 35, 5); mkPanel(6, 40, -30, 5, -35, 4);
    // mapa odbic przez CubeCamera (PMREM dawal czarna felge na czesci kart)
    try {
      const rt = new THREE.WebGLCubeRenderTarget(256, { format: THREE.RGBAFormat, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, encoding: THREE.LinearEncoding });
      const cc = new THREE.CubeCamera(1, 200, rt);
      const te = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
      cc.update(renderer, env);
      renderer.toneMapping = te;
      envTex = rt.texture;
    } catch (e) { envTex = null; }
  })();
  // swiatla dzialaja takze wtedy, gdy karta graficzna nie obsluguje mapy otoczenia
  scene.add(new THREE.HemisphereLight(0xffffff, 0x4a4f58, 0.15));
  const dl = new THREE.DirectionalLight(0xffffff, 0.9); dl.position.set(600, 900, 700); scene.add(dl);
  const dl2 = new THREE.DirectionalLight(0xdfe8ff, 0.5); dl2.position.set(-800, 300, 500); scene.add(dl2);
  const dl3 = new THREE.DirectionalLight(0xffffff, 0.4); dl3.position.set(0, 200, -900); scene.add(dl3);
  const dl4 = new THREE.DirectionalLight(0xffe2c0, 0.5); dl4.position.set(900, -100, 300); scene.add(dl4);   // cieple z boku
  const dl5 = new THREE.DirectionalLight(0xb8d0ff, 0.35); dl5.position.set(-300, -600, 600); scene.add(dl5); // chlodne od dolu
  const pl1 = new THREE.PointLight(0xffffff, 0.35, 0, 0); pl1.position.set(0, 600, 500); scene.add(pl1);

  const grid = new THREE.GridHelper(3000, 30, 0xffffff, 0xffffff);
  grid.material.transparent = true; grid.material.opacity = 0.2;
  scene.add(grid);
  // Tlo podgladu: koral, jasne albo ciemne. Jasne felgi lepiej widac na ciemnym, ciemne na jasnym.
  function tlo(n) {
    wrap.classList.toggle('bialy', n === 'bialy'); wrap.classList.toggle('czarny', n === 'czarny'); grid.material.color.setHex(n === 'czarny' ? 0xffffff : 0x17181c);
    for (const b of $('tlo').children) b.setAttribute('aria-pressed', String(b.dataset.tlo === n)); WM.zapamietaj('wm-tlo', n);
  }
  $('tlo').addEventListener('click', (e) => { if (e.target.dataset.tlo) tlo(e.target.dataset.tlo); });
  tlo(['bialy', 'czarny'].includes(WM.pamiec('wm-tlo')) ? WM.pamiec('wm-tlo') : 'koral');

  const group = new THREE.Group();
  group.rotation.x = -Math.PI / 2;  // Z-gora (Blender / dodatek) -> Y-gora (three.js); zewnetrzna strona felgi patrzy na +Z
  scene.add(group);
  const mat = new THREE.MeshStandardMaterial({ color: 0xd5d8dd, metalness: 0.8, roughness: 0.28, envMapIntensity: 0.55 });
  const matSrub = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.85, roughness: 0.22, envMapIntensity: 0.6 });  // sruby: jasna stal, zeby odcinaly sie od felgi
  const meshes = {};

  // Podswietlenie wybranej czesci: polprzezroczysta nakladka na tej samej siatce (materialy sa wspolne, wiec ich nie ruszamy).
  function podswietl() {
    if (!podswietl.mat) return;
    resize();
    for (const n of podswietl.lista) group.remove(n);
    podswietl.lista = [];
    if (!wybrana) { needsRender = true; return; }
    for (const [k, m] of Object.entries(meshes)) if (CZESCI[k] && CZESCI[k][1] === CZESCI[wybrana][1] && m.visible) { const n = new THREE.Mesh(m.geometry, podswietl.mat); podswietl.lista.push(n); group.add(n); }
    needsRender = true;
  }
  podswietl.lista = [];
  podswietl.mat = new THREE.MeshBasicMaterial({ color: 0x7fe9f0, transparent: true, opacity: 0.28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  // Klik (bez przeciagania) w model wybiera czesc, klik w tlo zamyka panel.
  const promien = new THREE.Raycaster();
  let wcisniete = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { wcisniete = e.button === 0 ? [e.clientX, e.clientY] : null; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!wcisniete || Math.hypot(e.clientX - wcisniete[0], e.clientY - wcisniete[1]) > 5) return;
    const r = renderer.domElement.getBoundingClientRect();
    promien.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, camera);
    const traf = promien.intersectObjects(Object.values(meshes).filter((m) => m.visible), false)[0];
    if (traf) wybierzCzesc(Object.keys(meshes).find((k) => meshes[k] === traf.object)); else zamknijCzesc();
  });

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px'; renderer.domElement.style.height = h + 'px';
    const pw = wybrana && $('wybrane').offsetWidth < w ? $('wybrane').offsetWidth : 0;   // panel po prawej: felga w srodku tego, co zostalo widac
    camera.zoom = pw ? Math.max(0.55, Math.min(1, (w - pw) / 520)) : 1;
    camera.aspect = w / Math.max(1, h); camera.setViewOffset(w, h, pw / 2, WM.solo ? -26 : 12, w, h);   // srodek wolnego miejsca miedzy przyciskami a paskiem wzorow
  }
  new ResizeObserver(resize).observe(wrap);
  resize();

  let needsRender = true;
  controlsO.addEventListener('change', () => { needsRender = true; });
  // Petla podgladu: rysuje scene w kazdej klatce przegladarki.
  function loop() {
    controlsO.update();
    try { renderer.render(scene, camera); } catch (e) { note(T('Rendering error: ', 'Błąd renderowania: ') + e.message); }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Kolor i polysk felgi w podgladzie.
  function applyFinish() {
    const f = FINISH[$('finish').value] || FINISH.silver;
    mat.color.setHex(f.c); mat.metalness = f.m; mat.roughness = f.r;
    mat.wireframe = $('wire').checked;
    mat.needsUpdate = true;
    matSrub.wireframe = mat.wireframe; matSrub.needsUpdate = true;
  }
  // Odbicia (mapa otoczenia) domyslnie wylaczone: na czesci kart graficznych daja czarny obraz.
  $('refl').addEventListener('change', () => { scene.environment = $('refl').checked ? envTex : null; mat.needsUpdate = true; });
  $('finish').addEventListener('change', () => { applyFinish(); malujDekielek(); });
  $('wire').addEventListener('change', () => { applyFinish(); malujDekielek(); });
  function fillFinish() {
    const v = $('finish').value || 'silver'; $('finish').textContent = '';
    for (const n of Object.keys(FINISH)) { const o = document.createElement('option'); o.value = n; o.textContent = TT(FINISH[n].n); $('finish').appendChild(o); }
    $('finish').value = v;
  }
  fillFinish();

  // ---- generowanie ---------------------------------------------------------------------------------
  let timer = 0, lastP = null, lastWheel = null;
  // Przebudowa podgladu 0,14 s po ostatniej zmianie.
  function schedule(now) {
    zaznaczMiniature(); prawdziweMm(); pokazAuto();
    if (!$('auto').checked && !now) return;
    clearTimeout(timer);
    timer = setTimeout(regenerate, now ? 0 : 140);
  }
  const TRI_CAP = 800000;
  // Zgrubne oszacowanie liczby trojkatow (zeby wysokie zakresy suwakow nie zawiesily przegladarki).
  function estTris(p) {
    const segm = Math.max(24, p.segmenty | 0), N = Math.max(3, p.liczba_srub | 0);
    const barrel = 152 * segm;
    const ringN = Math.min(Math.max(6, Math.floor(p.pierscien_szer / 2)), 400);
    const ring = p.pierscien ? 2 * segm * (2 * ringN + 2) : 0;
    const Ma = Math.max(4, Math.floor(segm / N)), Ms = Math.max(3, Math.floor((p.piasta_srednica / 2 - 8) / 6));
    const hub = N * (2 * Ma + 2 * Ms + 6) * 40;
    const boki = p.pret_faza > 0 || p.pret_rowek > 0 ? Math.max(10, p.pret_boki | 0) : Math.max(3, p.pret_boki | 0);   // faza i rowek: do 10 krawedzi
    const bars = p.prety ? p.n_pretow * [2, 1, 2, 2.6, 2.6][p.wzor | 0] * p.np * boki * 2 : 0;
    let disc = 0;
    if (p.tarcza) {
      disc = 8 * Math.min(segm, 1440);
      const krzywa = p.tarcza_concave !== 0 || p.faldy > 0;   // wygieta tarcza ma geste pola
      if (krzywa) disc += 30000 + p.faldy * 1500;
      for (const pre of ['wa', 'wb']) if (p[pre + '_on']) disc += Math.min(3000, p[pre + '_liczba'] * p[pre + '_rzedy']) * Math.max(8, p[pre + '_gladkosc']) * ((krzywa ? 12 : 4) + (p[pre + '_ramka'] > 0 ? 12 : 0));
    }
    disc += p.zeb_liczba * Math.max(6, p.np / 2) * 12 + (p.nakretki ? N * 160 : 0);
    const bolts = (p.pierscien && p.sruby_typ ? p.sruby_liczba * 200 : 0) + (p.beadlock ? p.beadlock_sruby * 200 + 14 * segm : 0) + (p.stopnie ? 60 * segm : 0);
    return barrel + ring + hub + bars + disc + bolts;
  }
  // Buduje felge (wheelgen.js), podmienia siatki w scenie i wypisuje liczby oraz ostrzezenia. Zbyt ciezki model automatycznie wygladza mniej.
  function regenerate() {
    const p = Object.assign({}, P);
    let capped = false;
    for (let it = 0; it < 24 && estTris(p) > TRI_CAP; ++it) {
      capped = true;
      p.segmenty = Math.max(24, Math.floor(p.segmenty * 0.7));
      p.np = Math.max(8, Math.floor(p.np * 0.7));
      p.pret_boki = Math.max(3, Math.floor(p.pret_boki * 0.8));
      p.wa_gladkosc = Math.max(6, Math.floor(p.wa_gladkosc * 0.7));
      p.wb_gladkosc = Math.max(6, Math.floor(p.wb_gladkosc * 0.7));
    }
    const t0 = performance.now();
    let wheel;
    try { wheel = W.build(p); } catch (e) { $('stats').textContent = T('Could not build the wheel: ', 'Błąd generowania: ') + e.message; return; }
    const bufs = W.toBuffers(wheel, 1);
    const ms = performance.now() - t0;
    for (const k of Object.keys(bufs)) {
      const b = bufs[k];
      if (meshes[k]) { group.remove(meshes[k]); meshes[k].geometry.dispose(); delete meshes[k]; }
      if (!b.count) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(b.nrm, 3));
      const m = new THREE.Mesh(g, k === 'bolts' ? matSrub : k === 'fan' ? matTf.tarcza : k === 'vanes' ? matTf.lop : k === 'rivets' ? matTf.nit : mat);
      meshes[k] = m; group.add(m);
    }
    // Dekielek jako osobne siatki (wieniec i nakretka): wlasne kolory i widok z bliska.
    for (const k of ['dkW', 'dkN']) if (meshes[k]) { group.remove(meshes[k]); meshes[k].geometry.dispose(); delete meshes[k]; }
    const dk = wheel.dk, ex = bufs.extra;
    if (dk && ex && dk.koniec > dk.od) {
      const czesc = (od, doo, m, k) => {
        if (doo <= od) return;
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(ex.pos.slice(od * 3, doo * 3), 3));
        g.setAttribute('normal', new THREE.BufferAttribute(ex.nrm.slice(od * 3, doo * 3), 3));
        meshes[k] = new THREE.Mesh(g, m); group.add(meshes[k]);
      };
      czesc(dk.od, dk.nakr, matDk.wieniec, 'dkW'); czesc(dk.nakr, dk.koniec, matDk.nakr, 'dkN');
      const reszta = [];   // rant schodkowy i beadlock zostaja w "extra" bez trojkatow dekielka
      const n = ex.pos.length / 3;
      for (const [od, doo] of [[0, dk.od], [dk.koniec, n]]) if (doo > od) reszta.push([od, doo]);
      if (meshes.extra) { group.remove(meshes.extra); meshes.extra.geometry.dispose(); delete meshes.extra; }
      if (reszta.length) {
        const dl3 = reszta.reduce((a, [od, doo]) => a + (doo - od) * 3, 0), pos = new Float32Array(dl3), nrm = new Float32Array(dl3);
        let o = 0;
        for (const [od, doo] of reszta) { pos.set(ex.pos.subarray(od * 3, doo * 3), o); nrm.set(ex.nrm.subarray(od * 3, doo * 3), o); o += (doo - od) * 3; }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
        meshes.extra = new THREE.Mesh(g, mat); group.add(meshes.extra);
      }
    }
    malujDekielek();
    malujTurbo(p, wheel, meshes, matTf, () => { needsRender = true; });
    if (zBliska && !meshes.dkW) widokDekielka(false);   // dekielek wylaczony: wroc do calej felgi
    else if (zBliska) for (const k of Object.keys(meshes)) meshes[k].visible = k === 'dkW' || k === 'dkN';
    lastWheel = wheel; lastP = p;
    ustawScene();
    podswietl();
    if (pendingView) { pendingView = false; resetView(); }
    if (!scena.widac) controlsO.target.y = wheel.RF;
    { const k = Math.max(0.08, wheel.RF / 250); camera.near = Math.max(0.3, 20 * k); camera.updateProjectionMatrix(); grid.scale.setScalar(k); }
    const st = W.stats(wheel);
    const ok = st.open === 0 && st.nonManifold === 0;
    const c = wheel.cuts, wl = P.wa_on || P.wb_on, uw = [];
    if (!ok) uw.push(T('The mesh is not closed (', 'Siatka niezamknięta (') + st.open + T(' open edges). Try less extreme hub settings.', ' otwartych krawędzi). Spróbuj mniej skrajnych ustawień piasty.'));
    if (capped) uw.push(T('Smoothness was lowered automatically to keep the preview fast.', 'Gładkość została automatycznie obniżona, żeby podgląd działał płynnie.'));
    if (wl && c.poza) uw.push(c.poza + T(' holes skipped: they miss the disc / spokes.', ' otworów pominięto: nie trafiają w tarczę ani w ramiona.'));
    if (wl && c.zachodza) uw.push(c.zachodza + T(' holes skipped: they overlap others.', ' otworów pominięto: nachodzą na inne.'));
    if (wl && !c.aktywna) uw.push(T('There is nothing to cut: turn on the spokes or the disc.', 'Nie ma w czym wycinać: włącz ramiona albo tarczę.'));
    if (P.sruby_typ && P.typ !== 1 && P.pierscien && !wheel.sruby) uw.push(T('No room for bolts: make the ring face wider.', 'Brak miejsca na śruby: poszerz czoło pierścienia.'));
    if (wheel.sruby && wheel.sruby < P.sruby_liczba) uw.push(T('Bolts reduced to ', 'Liczbę śrub zmniejszono do ') + wheel.sruby + T(' so they do not touch.', ', żeby się nie stykały.'));
    $('stats').innerHTML = T('Overall diameter ', 'Średnica całkowita ') + '<b>' + (2 * wheel.RF).toFixed(P.typ ? 1 : 0) + ' mm</b>' + (P.typ ? T(', tyre seat ', ', pod oponę ') + '<b>' + P.rc_srednica + ' mm</b>, hex ' + P.rc_hex + ' mm' : '') +
      (c.placed ? ' · ' + T('holes: ', 'otwory: ') + '<b>' + c.placed + '</b>' : '') + (wheel.sruby ? ' · ' + T('bolts: ', 'śruby: ') + '<b>' + wheel.sruby + '</b>' : '') +
      ' · ' + (st.tris / 1000).toFixed(1) + T('k triangles', ' tys. trójkątów') + ' · ' + ms.toFixed(0) + ' ms' + (ok ? ' · <span class="ok">' + T('closed mesh ✓', 'siatka zamknięta ✓') + '</span>' : '') +
      uw.map((u) => '<br><span class="bad">' + u + '</span>').join('');
  }

  // ---- scena: felga na stole maszyny ----------------------------------------------------------------
  // Model maszyny nie jest czescia strony: wczytuje sie go z pliku sceny (Z w gore, mm, "stol" = srodek blatu) i pamieta w przegladarce.
  const scena = { grupa: null, widac: false };
  const baza = (tryb, fn) => new Promise((ok, zle) => {
    const o = indexedDB.open('rimlab-scena', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('s');
    o.onerror = () => zle(o.error);
    o.onsuccess = () => { const t = o.result.transaction('s', tryb), q = fn(t.objectStore('s')); t.oncomplete = () => ok(q.result); t.onerror = () => zle(t.error); };
  });
  function zbudujScene(d) {
    if (!d || d.rimlab_scena !== 1) throw new Error(T('this is not a scene file', 'to nie jest plik sceny'));
    const g = new THREE.Group();
    for (const c of d.czesci) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(c.v, 3)); geo.setIndex(c.f);
      const plaska = geo.toNonIndexed(); plaska.computeVertexNormals();
      g.add(new THREE.Mesh(plaska, new THREE.MeshStandardMaterial({ color: c.k, metalness: 0.4, roughness: 0.55, side: THREE.DoubleSide })));
    }
    g.rotation.x = -Math.PI / 2; g.position.set(-d.stol[0], -d.stol[2], d.stol[1]);   // blat w poczatku ukladu
    g.visible = false; scene.add(g); scena.grupa = g;
  }
  // Felga lezy na blacie przodem do gory, w osi stolu; bez sceny stoi jak zwykle.
  function ustawScene() {
    grid.visible = !scena.widac;
    if (scena.grupa) scena.grupa.visible = scena.widac;
    if (!scena.widac) { group.rotation.x = -Math.PI / 2; group.position.set(0, 0, 0); }
    else {
      let gora = -1e9;
      for (const m of Object.values(meshes)) { m.geometry.computeBoundingBox(); gora = Math.max(gora, m.geometry.boundingBox.max.y); }
      group.rotation.x = Math.PI; group.position.set(0, gora, lastWheel ? lastWheel.RF : 0);
    }
    needsRender = true;
  }
  function pokazScene(tak) {
    scena.widac = tak; $('scena').setAttribute('aria-pressed', String(tak));
    ustawScene(); podswietl();
    if (!tak) { resetView(); return; }
    camera.near = 20; camera.far = 40000; camera.updateProjectionMatrix();
    controlsO.target.set(0, 350, 0); camera.position.set(3500, 1500, 1300); controlsO.update();
  }
  $('scena').addEventListener('click', async () => {
    if (scena.widac) { pokazScene(false); return; }
    if (!scena.grupa) try { const d = await baza('readonly', (s) => s.get('scena')); if (d) zbudujScene(d); } catch (e) { /* bez pamieci przegladarki: trzeba wskazac plik */ }
    if (scena.grupa) pokazScene(true); else $('scena-plik').click();
  });
  $('scena-plik').addEventListener('change', async () => {
    const f = $('scena-plik').files[0]; if (!f) return;
    try {
      const d = JSON.parse(await f.text()); zbudujScene(d); pokazScene(true);
      try { await baza('readwrite', (s) => s.put(d, 'scena')); } catch (e) { /* za duzy albo tryb prywatny: nastepnym razem trzeba wskazac plik */ }
    } catch (e) { note(T('Cannot read the scene: ', 'Nie da się wczytać sceny: ') + e.message); }
    $('scena-plik').value = '';
  });

  // ---- eksport -------------------------------------------------------------------------------------
  function scaleChoice() { return $('unit').value === 'm' ? 0.001 : 1; }
  // W artefakcie (okno z ograniczeniami) zapis idzie przez mechanizm "downloads"; lokalnie przez zwykle pobieranie.
  let dlCap;
  async function getDl() {
    if (dlCap !== undefined) return dlCap;
    try { dlCap = (window.claude && window.claude.use) ? await window.claude.use('downloads') : null; } catch (e) { dlCap = null; }
    return dlCap;
  }
  // Zapis pliku na dysk (OBJ, STL, JSON).
  async function saveBlob(blob, name) {
    const dl = await getDl();
    if (dl) {
      // lista dozwolonych rozszerzen nie ma .obj, wiec OBJ idzie jako .txt (zmien nazwe na .obj po zapisie)
      const fn = name.endsWith('.obj') ? name.replace(/\.obj$/, '-obj.txt') : name;
      try { await dl.save({ filename: fn, data: blob }); note(T('Saved: ', 'Zapisano: ') + fn + (fn !== name ? T(' (rename it to ', ' (zmień nazwę na ') + name + ')' : '')); }
      catch (e) { note(e && e.code === 'declined' ? T('Saving cancelled.', 'Anulowano zapis.') : T('Saving failed: ', 'Zapis się nie udał: ') + ((e && (e.message || e.code)) || e)); }
      return;
    }
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 20000);
      note(T('Saved: ', 'Zapisano: ') + name);
    } catch (e) { note(T('Downloads are blocked in this window: ', 'Pobieranie niedostępne w tym oknie: ') + e.message); }
  }
  $('exp-obj').addEventListener('click', () => {
    if (!lastWheel) regenerate();
    saveBlob(new Blob(W.exportObj(lastWheel, scaleChoice()), { type: 'text/plain' }), 'wheel.obj');
  });
  $('exp-stl').addEventListener('click', () => {
    if (!lastWheel) regenerate();
    saveBlob(new Blob([W.exportStl(lastWheel, scaleChoice())], { type: 'application/sla' }), 'wheel.stl');
  });
  $('exp-json').addEventListener('click', () => {
    const n = ($('pname').value.trim() || 'my wheel').replace(/[<>:"/\\|?*]/g, '_');
    saveBlob(new Blob([JSON.stringify(P)], { type: 'application/json' }), n + '.json');
  });
  $('exp-copy').addEventListener('click', async () => {
    if (!lastWheel) regenerate();
    const txt = W.exportObj(lastWheel, scaleChoice()).join('');
    try { await navigator.clipboard.writeText(txt); note(T('OBJ copied (', 'Skopiowano OBJ (') + (txt.length / 1e6).toFixed(1) + T(' MB). Paste it into a file named wheel.obj.', ' MB). Wklej do pliku wheel.obj.')); }
    catch (e) { note(T('Clipboard unavailable: ', 'Schowek niedostępny: ') + e.message); }
  });
  // Ustawia kamere tak, zeby cala felga zmiescila sie miedzy przyciskami na gorze a paskiem wzorow na dole. x, y, z = kierunek patrzenia.
  function widok(x, y, z) {
    const r = lastWheel ? lastWheel.RF : 250, h = Math.max(200, wrap.clientHeight), t = 2 * Math.tan(camera.fov * Math.PI / 360), wolne = Math.max(0.45, (h - 2 * GORA) / h), d = Math.max(2 * r * 1.22 / (t * wolne), 2 * r * 1.3 / (t * camera.aspect)), n = Math.hypot(x, y, z);
    camera.position.set(x / n * d, r + y / n * d, z / n * d); controlsO.target.set(0, r, 0);
  }
  function resetView() { widok(520, 270, 980); }
  $('view-reset').addEventListener('click', resetView);
  $('view-front').addEventListener('click', () => widok(0, 0, 1));
  $('view-side').addEventListener('click', () => widok(1, 0, 0));
  $('auto').addEventListener('change', () => { if ($('auto').checked) schedule(true); });
  $('gen').addEventListener('click', () => schedule(true));

  // ---- zmiana jezyka: panel, listy i napisy pod podgladem trzeba zbudowac od nowa -----------------------
  document.addEventListener('wm-lang', () => { const wybrany = sel.value; buildPanel(); setAll(Object.assign({}, P)); fillPresets(wybrany); fillFinish(); schedule(true); });
  // Menu "Pobierz" zamyka sie po wyborze i po kliknieciu obok.
  document.addEventListener('click', (e) => { const m = $('pobierz'); if (m.open && (!m.contains(e.target) || e.target.closest('div button'))) m.open = false; });
  document.addEventListener('keydown', (e) => { const m = $('pobierz'); if (e.key === 'Escape' && m.open) { m.open = false; m.firstElementChild.focus(); } });

  // ---- start ---------------------------------------------------------------------------------------
  setAll(P);
  fillPresets('');
  applyFinish();
  // Po nowej wersji strony w artefakcie ustawienia wracaja (claude.hot); lokalnie to nic nie robi.
  const hot = window.claude && window.claude.hot;
  try { if (hot && hot.snapshot) hot.snapshot(() => ({ P: Object.assign({}, P) })); } catch (e) { /* brak */ }
  const boot = (d) => { try { if (d && d.P) setAll(pelny(d.P)); } catch (e) { /* brak */ } regenerate(); };
  if (hot && hot.ready) hot.ready(boot); else boot();
  zAdresu(); addEventListener('hashchange', zAdresu);
  window.__felgi = { GROUPS, estTris, P, group, mat, scene, renderer, regenerate, getWheel: () => lastWheel, setAll };
})();
