// turbofan.js - grafika na tarczy turbofanu jako SVG w milimetrach: ten sam rysunek widac w podgladzie i pobiera sie jako naklejke 1:1.
(function (root) {
  'use strict';
  const PI = Math.PI;
  const WZORY = [['None', 'Brak'], ['Hex mosaic', 'Mozaika z sześciokątów'], ['Cross-spoke mesh (RS style)', 'Siatka szprych (styl RS)'], ['Twin spokes', 'Podwójne szprychy'], ['Star', 'Gwiazda'], ['Chequered flag', 'Szachownica'], ['Triangle mosaic', 'Mozaika z trójkątów'], ['Racing stripes', 'Pasy wyścigowe'], ['Endurance lattice with panels', 'Kratownica wyścigowa z polami']];
  // [nazwa EN, nazwa PL, rodzina, styl]
  const CZCIONKI = [['Heavy', 'Gruba', "'Arial Black', Arial, sans-serif", ''], ['Impact', 'Impact', "Impact, 'Arial Narrow', sans-serif", ''], ['Race italic', 'Wyścigowa pochyła', "'Arial Black', Arial, sans-serif", 'italic'], ['Technical', 'Techniczna', "Bahnschrift, 'DIN Alternate', sans-serif", ''], ['Monospace', 'Maszynowa', "Consolas, 'Courier New', monospace", ''], ['Serif', 'Szeryfowa', "Georgia, 'Times New Roman', serif", ''], ['Script', 'Odręczna', "'Segoe Script', 'Brush Script MT', cursive", ''], ['My font file', 'Moja czcionka (z pliku)', "wmFont, sans-serif", '']];
  const liczba = (v) => (Math.round(v * 100) / 100).toFixed(2);
  const kolor = (v, zapas) => (/^#[0-9a-f]{6}$/i.test(v) ? v : zapas);
  const esc = (t) => String(t).slice(0, 60).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Promien naklejki: domyslnie cala tarcza, mniejsza na zyczenie (tf_nak_sr).
  const promien = (p, geo) => (p.tf_nak_sr > 0 ? Math.max(geo.r0 + 5, Math.min(geo.R, p.tf_nak_sr / 2)) : geo.R);
  // lopatki na zewnatrz zaslaniaja brzeg tarczy, wiec napis 1 trafia domyslnie przed nie
  const wolne = (p, geo) => (p.tf_ile > 0 && !p.tf_wewn ? Math.min(promien(p, geo), geo.r1) : promien(p, geo));
  // Pas, w ktorym lezy wzor (promienie w mm).
  function pas(p, geo) {
    const R = promien(p, geo), a = Math.max(0, Math.min(R - 6, p.tf_gr_od_sr > 0 ? p.tf_gr_od_sr / 2 : geo.r0 + 4));
    return [a, Math.max(a + 5, Math.min(R, p.tf_gr_do_sr > 0 ? p.tf_gr_do_sr / 2 : R - 3))];
  }
  const polar = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];   // kat od gory, zgodnie z zegarem; os y w SVG idzie w dol
  const punkty = (w) => w.map((q) => liczba(q[0]) + ',' + liczba(q[1])).join(' ');
  const wielokat = (w, fill) => '<polygon points="' + punkty(w) + '" fill="' + fill + '"/>';
  // Rzutowanie plaskiego motywu: 0 = z przodu (x, y w mm), 1 = po okregu (u -> kat, v -> promien), jak rzut cylindryczny w Blenderze.
  function rzutuj(w, rzut, ra, rb) {
    const out = [];
    for (let i = 0; i < w.length; ++i) {
      const a = w[i], b = w[(i + 1) % w.length];
      for (let k = 0; k < (rzut ? 8 : 1); ++k) { const t = k / 8, u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; out.push(rzut ? polar(ra + (rb - ra) * v, 2 * PI * u) : [u, v]); }
    }
    return out;
  }
  // Linia od (r1, kat1) do (r2, kat2): z przodu prosta, po okregu wygieta razem z katem.
  function linia(r1, a1, r2, a2, rzut, szer, fill) {
    const out = [];
    if (rzut) for (let k = 0; k <= 16; ++k) out.push(polar(r1 + (r2 - r1) * k / 16, a1 + (a2 - a1) * k / 16)); else out.push(polar(r1, a1), polar(r2, a2));
    return '<polyline points="' + punkty(out) + '" fill="none" stroke="' + fill + '" stroke-width="' + liczba(szer) + '" stroke-linecap="round"/>';
  }
  function wzor(p, geo) {
    const typ = p.tf_gr_wzor | 0; if (!typ) return '';
    let [ra, rb] = pas(p, geo); if (geo.rm > 0 && !(p.tf_gr_od_sr > 0)) ra = Math.min(rb - 5, geo.rm + 4);
    const rzut = p.tf_gr_rzut | 0, n = Math.max(3, Math.min(96, p.tf_gr_ile | 0)), rz = Math.max(1, Math.min(12, p.tf_gr_rzedy | 0));
    const c = kolor(p.tf_kolor_wzor, '#17181c'), ak = kolor(p.tf_kolor_akcent, '#c8102e'), lw = Math.max(0.3, p.tf_gr_linia), o = [];
    const S = 2 * PI / n;
    if (typ === 2) {   // kazda szprycha krzyzuje sie z dwiema sasiednimi; obwodki z akcentem i srubki na wiencu
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) o.push(linia(ra, i * S, rb, i * S + s * S * 1.5, rzut, lw, c));
      for (const [r, f, w] of [[ra, c, lw * 1.6], [rb, c, lw * 2], [rb + lw * 1.4, ak, lw * 0.6]]) o.push('<circle r="' + liczba(r) + '" fill="none" stroke="' + f + '" stroke-width="' + liczba(w) + '"/>');
      for (let i = 0; i < n; ++i) { const q = polar(rb, (i + 0.5) * S); o.push('<circle cx="' + liczba(q[0]) + '" cy="' + liczba(q[1]) + '" r="' + liczba(lw * 0.55) + '" fill="' + ak + '"/>'); }
    } else if (typ === 3) {
      const d = S * 0.16;
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) {
        const a = i * S + s * d, w0 = lw / ra || 0, w1 = lw * 1.7 / rb, sk = rzut ? S * 0.6 : 0;
        o.push(wielokat([polar(ra, a - Math.min(w0, d * 0.8)), polar(rb, a + sk - w1), polar(rb, a + sk + w1), polar(ra, a + Math.min(w0, d * 0.8))], s < 0 ? c : ak));
      }
    } else if (typ === 8) {   // gesta kratownica: szprychy skrecone w obie strony, w K miejscach pelne pola z zebatym brzegiem
      const d = rb - ra;
      for (let i = 0; i < n; ++i) for (const s of [-1, 1]) for (const k of [1.6, 3.2]) o.push(linia(ra, i * S, k > 2 ? rb : ra + d * 0.62, i * S + s * S * (k > 2 ? k : k + 0.4), 1, lw, c));
      for (const [r, gr] of [[ra, 1.8], [ra + d * 0.3, 0.8], [rb, 2.2]]) o.push('<circle r="' + liczba(r) + '" fill="none" stroke="' + c + '" stroke-width="' + liczba(lw * gr) + '"/>');
      const K = Math.max(0, Math.min(6, p.tf_gr_pola | 0));
      for (let j = 0; j < K; ++j) {
        const a = (j + 0.5) * 2 * PI / K, pol = Math.min(0.5, PI / K * 0.55), w = [];
        for (let i = 0; i <= 6; ++i) w.push(polar(ra + d * (i % 2 ? 0.36 : 0.26), a - pol * 0.6 + pol * 1.2 * i / 6));
        w.push(polar(ra + d * 0.62, a + pol * 0.75), polar(rb, a + pol));
        for (let i = 5; i >= 1; --i) w.push(polar(rb, a - pol + 2 * pol * i / 6));
        w.push(polar(rb, a - pol), polar(ra + d * 0.62, a - pol * 0.75));
        o.push('<polygon points="' + punkty(w) + '" fill="' + kolor(p.tf_kolor_tarczy, '#e8e9ec') + '" stroke="' + c + '" stroke-width="' + liczba(lw) + '" stroke-linejoin="round"/>');
      }
    } else if (typ === 4) {
      const w = []; for (let i = 0; i < 2 * n; ++i) w.push(polar(i % 2 ? ra + (rb - ra) * 0.3 : rb, i * S / 2 + (rzut && i % 2 ? S / 2 : 0)));
      o.push(wielokat(w, c));
    } else if (typ === 7) {
      if (rzut) for (let j = 0; j < rz; ++j) o.push('<circle r="' + liczba(ra + (rb - ra) * (j + 0.5) / rz) + '" fill="none" stroke="' + (j % 2 ? ak : c) + '" stroke-width="' + liczba(Math.min(lw * 2, (rb - ra) / rz * 0.8)) + '"/>');
      else for (const [x, s, f] of [[0, 8, c], [-7, 2.5, ak], [7, 2.5, ak]]) o.push(wielokat([[x * lw - s * lw / 2, -rb], [x * lw + s * lw / 2, -rb], [x * lw + s * lw / 2, rb], [x * lw - s * lw / 2, rb]], f));
    } else {   // kafelki: siatka w (u, v); po okregu n kolumn i rz rzedow, z przodu kwadratowe pola n na srednicy
      const kol = n, h = rzut ? 1 / rz : 2 * rb / n, szer = rzut ? 1 / kol : h, x0 = rzut ? 0 : -rb, y0 = rzut ? 0 : -rb, wier = rzut ? rz : n;
      const luz = rzut ? Math.min(0.2, lw / (PI * (ra + rb))  * kol) : Math.min(0.2, lw / h);
      for (let j = 0; j < wier; ++j) for (let i = 0; i < kol; ++i) {
        const x = x0 + i * szer, y = y0 + j * h, los = ((i * 73856093) ^ (j * 19349663)) >>> 0;
        const kaf = (w, f) => { const sx = w.reduce((a, q) => a + q[0], 0) / w.length, sy = w.reduce((a, q) => a + q[1], 0) / w.length; o.push(wielokat(rzutuj(w.map((q) => [sx + (q[0] - sx) * (1 - luz), sy + (q[1] - sy) * (1 - luz)]), rzut, ra, rb), f)); };
        if (typ === 5) { if ((i + j) % 2 === 0) o.push(wielokat(rzutuj([[x, y], [x + szer, y], [x + szer, y + h], [x, y + h]], rzut, ra, rb), c)); }
        else if (typ === 6) { kaf([[x, y], [x + szer, y], [x, y + h]], los % 5 === 0 ? ak : c); if (los % 3) kaf([[x + szer, y], [x + szer, y + h], [x, y + h]], los % 7 === 0 ? ak : c); }
        else { const dx = j % 2 ? szer / 2 : 0; kaf([[0.5, -0.16], [1, 0.17], [1, 0.83], [0.5, 1.16], [0, 0.83], [0, 0.17]].map((q) => [x + dx + q[0] * szer, y + q[1] * h]), los % 6 === 0 ? ak : c); }
      }
    }
    const kolo = (r) => 'M' + liczba(-r) + ' 0a' + liczba(r) + ' ' + liczba(r) + ' 0 1 0 ' + liczba(2 * r) + ' 0a' + liczba(r) + ' ' + liczba(r) + ' 0 1 0 ' + liczba(-2 * r) + ' 0Z';
    const R = promien(p, geo), zew = typ === 2 ? Math.min(R, rb + lw * 2) : rb, wew = typ === 2 ? Math.max(0, ra - lw) : ra;
    return '<clipPath id="pas"><path clip-rule="evenodd" d="' + kolo(zew) + kolo(wew) + '"/></clipPath><g clip-path="url(#pas)"><g class="wzor" transform="translate(' + liczba(p.tf_gr_x) + ' ' + liczba(-p.tf_gr_y) + ') rotate(' + liczba(p.tf_gr_obrot) + ') scale(' + liczba(p.tf_gr_skala / 100) + ')">' + o.join('') + '</g></g>';
  }
  // Napis po okregu: srodek napisu pod katem tf_tN_kat (od gory, zgodnie z zegarem); "odwrocony" biegnie przeciwnie, do czytania na dole.
  function napis(p, geo, i) {
    const k = 'tf_t' + i, t = String(p[k] || '').trim(); if (!t) return '';
    const roz = Math.max(3, p[k + '_roz']), r = Math.max(5, p[k + '_sr'] > 0 ? p[k + '_sr'] / 2 : i === 1 || (p.tf_t1 && p.tf_t1_powt > 1 && p.tf_t2_powt > 1) ? wolne(p, geo) - roz * 0.9 :   // powtarzane napisy 1 i 2 leza na jednym okregu, na przemian
       (geo.rm > 0 ? geo.rm : geo.r0) + roz * 0.9);
    const f = CZCIONKI[p[k + '_czc'] | 0] || CZCIONKI[0], s = p[k + '_odwr'] ? 0 : 1;
    const razy = Math.max(1, Math.min(8, p[k + '_powt'] | 0));
    const jeden = (id, obrot) => '<path id="' + id + '" fill="none" d="M0 ' + liczba(r) + 'A' + liczba(r) + ' ' + liczba(r) + ' 0 1 ' + s + ' 0 ' + liczba(-r) + 'A' + liczba(r) + ' ' + liczba(r) + ' 0 1 ' + s + ' 0 ' + liczba(r) + '" transform="rotate(' + liczba(obrot) + ')"/>' +
      '<text font-family="' + f[2] + '"' + (f[3] ? ' font-style="' + f[3] + '"' : '') + ' font-size="' + liczba(roz) + '" letter-spacing="' + liczba(p[k + '_odstep']) + '" fill="' + kolor(p[k + '_kolor'], '#17181c') + '" stroke="' + kolor(p.tf_kolor_tarczy, '#e8e9ec') + '" stroke-width="' + liczba(roz * 0.22) + '" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" dominant-baseline="central"><textPath href="#' + id + '" startOffset="50%">' + esc(t) + '</textPath></text>';
    let out = ''; for (let j = 0; j < razy; ++j) out += jeden('luk' + i + (j ? '_' + j : ''), p[k + '_kat'] + 360 * j / razy);
    return out;
  }
  // geo = { R, r0, r1, rs } z WheelGen.build(p).turbo. o.czcionka = data: URL wlasnego pliku czcionki, o.linie = false bez linii ciecia.
  function svg(p, geo, o) {
    o = o || {};
    const R = promien(p, geo), D = liczba(2 * R), tlo = kolor(p.tf_kolor_tarczy, '#e8e9ec');
    const czc = o.czcionka && /^data:[\w/+.-]*;base64,[A-Za-z0-9+/=]+$/.test(o.czcionka) ? '<style>@font-face{font-family:wmFont;src:url(' + o.czcionka + ')}</style>' : '';
    let ciecie = '';
    if (o.linie !== false) {
      const kolko = (x, y, r) => '<circle cx="' + liczba(x) + '" cy="' + liczba(y) + '" r="' + liczba(r) + '" fill="none" stroke="#ff00ff" stroke-width="0.25"/>';
      ciecie = kolko(0, 0, R - 0.125) + kolko(0, 0, geo.rm > 0 ? geo.rm : geo.r0);
      if (geo.wciecie) ciecie += kolko(geo.wciecie[0], -geo.wciecie[1], geo.wciecie[2]);
      for (const q of geo.otwory || []) if (Math.hypot(q[0], q[1]) + q[2] < R) ciecie += kolko(q[0], -q[1], q[2]).replace('<circle', '<circle class="otwor"');
      if (geo.rs + 5 < R && geo.rs - 5 > (geo.rm || 0)) for (let i = 0; i < (p.tf_sruby | 0); ++i) { const q = polar(geo.rs, PI / 2 - 2 * PI * (i + 0.5) / (p.tf_sruby | 0)); ciecie += kolko(q[0], q[1], 5.2); }
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + D + 'mm" height="' + D + 'mm" viewBox="' + liczba(-R) + ' ' + liczba(-R) + ' ' + D + ' ' + D + '">' + czc +
      '<circle r="' + liczba(R) + '" fill="' + tlo + '"/>' + wzor(p, geo) + napis(p, geo, 1) + napis(p, geo, 2) + ciecie + '</svg>';
  }
  root.Turbofan = { svg, promien, WZORY, CZCIONKI };
})(typeof window !== 'undefined' ? window : globalThis);
