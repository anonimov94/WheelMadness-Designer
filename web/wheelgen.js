// wheelgen.js - generator felgi w JavaScript:
// obrot profilu (beben, pierscien), piasta z otworami budowana wprost w siatce, prety przeciagane po sciezce o przekroju N bokow.
// Jednostki: milimetry. Os kola = Y (po transformacji), srodek kola na wysokosci RF.
(function (root) {
  'use strict';
  const PI = Math.PI;

  // Wartosci domyslne wszystkich ustawien.
  function defaults() {
    return {
      wzor: 0,
      typ: 0,
      rc_srednica: 52, rc_szer: 26, rc_et: 0, rc_grub: 1.6, rc_studnia: 2.5, rc_rant: 1.5, rc_siedz: 5,
      rc_hex: 12, rc_hex_luz: 0.15, rc_hex_gleb: 6, rc_os: 5, rc_naboj_r: 10, rc_naboj_grub: 9, rc_tarcza_grub: 3,
      srednica_cale: 19, szerokosc_j: 8, et: 35, grubosc: 4.4, studnia_gleb: 17.8, rant_wys: 17.3,
      otwor: 66.7, piasta_srednica: 168, piasta_grub: 16, piasta_wkles: 6, pcd: 112, liczba_srub: 5,
      srub_otwor: 14.2, srub_stozek: 21.6, srub_gleb: 6.4,
      pret_szer: 28, pret_gleb: 20, pret_boki: 4, pret_obrot: 0, pret_r0: 78, n_pretow: 12,
      skret: 67, pret_rozstaw: 10, pret_z: 2, pret_wypuk: 3,
      pierscien: true, pierscien_szer: 80, pierscien_grub: 25,
      sruby_typ: 0, sruby_liczba: 30, sruby_m: 8, sruby_poz: 50, sruby_wyst: 100, sruby_kat0: 0, sruby_grupa: 1, sruby_grupa_kat: 5,
      segmenty: 144, np: 40,
      prety: true, pret_d1: 0,
      pret_szer2: 0, pret_gleb2: 0, pret_concave: 0, pret_faza: 0, pret_rowek: 0, pret_rowek_gl: 4, pret_podzial: 40,
      grad_g0: 100, grad_g1: 100, grad_g2: 100, grad_g3: 100, grad_g4: 100, grad_s0: 100, grad_s1: 100, grad_s2: 100, grad_s3: 100, grad_s4: 100, piasta_stozek: 0, piasta_tyl: 0,
      srodek_wsun: 0, concave_ksz: 1.5, tarcza_concave: 0, faldy: 0, faldy_wys: 8, faldy_szer: 12, faldy_szer2: 50, faldy_kat0: 0,
      pret_grupa: 1, pret_grupa_kat: 10, pret_grupa_typ: 0, zeb_skret: 0,
      zeb_liczba: 0, zeb_kat0: 36, zeb_od: 25, zeb_do: 60, zeb_szer: 14, zeb_szer2: 8, zeb_wys: 6, zeb_wys2: 4, zeb_gleb: 6, nakretki: 0, nakretki_wys: 6, srub_kat0: 0,
      stopnie: 0, stopien_wys: 4, dekielek: 0, dekielek_sr: 0, dekielek_wys: 6, dekielek_nakr: 62, dekielek_zaokr: 4, dekielek_wypuk: 2, dekielek_faza: 3, dekielek_zbiez: 8, dekielek_logo: 40, dekielek_logo_gl: 5, dekielek_ile: 0, dekielek_ozdoba: true, dekielek_skret: 35, dekielek_obrot: 0, dk1_obw_sr: 0, dk1_wgl: 0, dk1_guz_sr: 0, dk1_guz_wys: 0, dk1_faza: 2.5, dk2_boki: 6, dk2_sr: 0, dk2_kryza: 3, dk2_faza: 2.5, dk2_otw_sr: 0, dk2_wgl: 0, dk3_ile: 0, dk3_rozp: 0, dk3_szer: 0, dk3_koniec: 0, dk3_nasada_sr: 0, dk3_korpus_sr: 0, dk3_czub_sr: 0, dk5_ksztalt: 0, dk5_ile: 0, dk5_rzedy: 1, dk5_przes: true, dk5_obrot_kom: 0, dk5_od_sr: 0, dk5_do_sr: 0, dk5_zebro: 0, dk5_sciana: 0, dk5_zaokr_kom: 0, dk5_gleb: 0, dk5_rowek: 0, dk5_rzad: true, dk5_fala: true, dk5_fala_gl: 0, dk5_fala_ile: 0, dk5_kol_sr: 0, dk5_walek: 0, dk5_sruby: 0, dk5_sruby_sr: 0, dk5_sruby_m: 0, dk5_nakr_sr: 0, dk5_boki: 6, dk5_nakr_obrot: 0, dk5_pier: 0, dk5_kryzka: 0, dk5_srodek: 0, dk5_gwint: 3, dk5_plak_wys: 0, dk5_jakosc: 1, dk6_ile: 0, dk6_sr: 0, dk6_gleb: 0, dk6_szer: 0, dk6_pin: 0, dk6_pin_kat: 0, dk7_sr: 0, dk7_pasy: 0, dk7_pas_grub: 2, dk7_pas_wyst: 1, dk8_ile: 0, dk8_rs_sr: 0, dk8_m: 0, dk8_zeb_szer: 0, dk8_zeb_wys: 2, dk8_zeb_do_sr: 0, dk9_ile: 0, dk9_od_sr: 0, dk9_do_sr: 0, dk9_szer: 0, dk9_wys_konc: 0, dk9_obw: 0, dk9_obw_wys: 0, dk9_kop_sr: 0, beadlock: false, beadlock_szer: 26, beadlock_sruby: 24, dk6_kolki: true,
      turbo: false, tf_wewn: true, tf_nak_sr: 0, tf_l_poza: 0, tf_misa_sr: 0, tf_misa_gl: 60, tf_wciecie: 0, tf_wciecie_kat: 135, tf_pierscien_sr: 0, tf_gr_pola: 3, tf_t1_powt: 1, tf_t2_powt: 1, tf_sr: 0, tf_grub: 1.5, tf_stozek: 0, tf_z: 2, tf_otwor: 0, tf_ile: 20, tf_l_od_sr: 0, tf_l_do_sr: 0, tf_l_wys: 22, tf_l_wys2: 22, tf_l_kat: 18, tf_l_luk: 0, tf_l_ksztalt: 1, tf_stopka: 10, tf_mocow: 0, tf_nity: 3, tf_nit_sr: 5, tf_sruby: 10, tf_sruby_sr: 0,
      tf_kolor_tarczy: '#e8e9ec', tf_kolor_lop: '#c9ccd2', tf_kolor_nit: '#8d929b',
      tf_gr_wzor: 0, tf_gr_rzut: 0, tf_gr_ile: 24, tf_gr_rzedy: 3, tf_gr_linia: 3, tf_gr_od_sr: 0, tf_gr_do_sr: 0, tf_gr_obrot: 0, tf_gr_x: 0, tf_gr_y: 0, tf_gr_skala: 100, tf_kolor_wzor: '#17181c', tf_kolor_akcent: '#c8102e',
      tf_t1: '', tf_t1_czc: 0, tf_t1_roz: 28, tf_t1_sr: 0, tf_t1_kat: 0, tf_t1_odstep: 2, tf_t1_odwr: false, tf_t1_kolor: '#17181c',
      tf_t2: '', tf_t2_czc: 0, tf_t2_roz: 20, tf_t2_sr: 0, tf_t2_kat: 180, tf_t2_odstep: 2, tf_t2_odwr: true, tf_t2_kolor: '#c8102e',
      tarcza: false, tarcza_grub: 8, tarcza_z: 8, tarcza_r0: 75, tarcza_d1: 0,
      ...cutDefaults('wa', { on: false, ksztalt: 0, a: 50, b: 30, liczba: 10, r: 150 }),
      ...cutDefaults('wb', { on: false, ksztalt: 0, a: 16, b: 16, liczba: 20, r: 190 }),
    };
  }

  // Ustawienie wyjsciowe "Stance": od niego startuje kreator i do niego wraca "Od nowa".
  // defaults() zostaje bez zmian, bo na nim opieraja sie gotowe wzory i pliki z brakujacymi kluczami.
  function start() {
    return Object.assign(defaults(), { n_pretow: 5, piasta_grub: 42, srub_gleb: 18, piasta_stozek: 14, pret_z: 12, grad_g0: 150, grad_g1: 120, grad_s0: 115, grad_s1: 103, pierscien_szer: 64, srednica_cale: 22, szerokosc_j: 12.5, et: 65, studnia_gleb: 13, rant_wys: 12 });
  }

  // Parametry jednego zestawu wyciec (prefiks wa_ / wb_).
  function cutDefaults(pre, o) {
    const d = {
      on: false, cel: 0, ksztalt: 0, a: 30, b: 20, boki: 6, zaokr: 6, gladkosc: 32, obrot: 0,
      szyk: 0, wiaz: 0, liczba: 10, r: 140, kat0: 0, rzedy: 1, odstep: 30, odstep2: 30, przes: 0, ramka: 0, ramka_wys: 3, skos: 0,
    };
    Object.assign(d, o);
    const out = {};
    for (const k of Object.keys(d)) out[pre + '_' + k] = d[k];
    return out;
  }

  // ---- wektory -------------------------------------------------------------------------------------
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const vlen = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => { const l = vlen(a); return l > 1e-12 ? mul(a, 1 / l) : [0, 0, 0]; };

  // ---- siatka --------------------------------------------------------------------------------------
  class Mesh {
    constructor(weld) { this.weld = weld; this.p = []; this.f = []; this.map = new Map(); }
    v(x, y, z) {
      if (!this.weld) { this.p.push([x, y, z]); return this.p.length - 1; }
      const q = (a) => { const s = a * 1000; const r = s < 0 ? -Math.round(-s) : Math.round(s); return (r + 1048576) & 0x1FFFFF; };
      const k = q(x) + ' ' + q(y) + ' ' + q(z);
      const g = this.map.get(k);
      if (g !== undefined) return g;
      this.p.push([x, y, z]);
      const id = this.p.length - 1;
      this.map.set(k, id);
      return id;
    }
    tri(a, b, c) { if (a === b || b === c || a === c) return; this.f.push(a, b, c); }
    quad(a, b, c, d) { this.tri(a, b, c); this.tri(a, c, d); }
  }

  // Ujednolica orientacje trojkatow i obraca skladowe tak, zeby objetosc byla dodatnia (normalne na zewnatrz).
  function orient(m) {
    const rep = { openEdges: 0, nonManifold: 0, components: 0, flipped: 0 };
    const f = m.f, nt = f.length / 3;
    const em = new Map();
    const ekey = (a, b) => Math.min(a, b) * 67108864 + Math.max(a, b);
    for (let t = 0; t < nt; ++t)
      for (let e = 0; e < 3; ++e) {
        const a = f[3 * t + e], b = f[3 * t + (e + 1) % 3];
        const k = ekey(a, b);
        let l = em.get(k);
        if (!l) { l = []; em.set(k, l); }
        l.push(t, a < b ? 1 : -1);
      }
    for (const l of em.values()) {
      if (l.length === 2) ++rep.openEdges; else if (l.length > 4) ++rep.nonManifold;
    }
    const flip = new Int8Array(nt), seen = new Int8Array(nt);
    for (let s = 0; s < nt; ++s) {
      if (seen[s]) continue;
      ++rep.components;
      const stack = [s], comp = [];
      seen[s] = 1;
      while (stack.length) {
        const t = stack.pop();
        comp.push(t);
        for (let e = 0; e < 3; ++e) {
          const a = f[3 * t + e], b = f[3 * t + (e + 1) % 3];
          const l = em.get(ekey(a, b));
          if (l.length !== 4) continue;
          let dt = 0;
          for (let i = 0; i < 4; i += 2) if (l[i] === t) dt = l[i + 1];
          const actT = flip[t] ? -dt : dt;
          for (let i = 0; i < 4; i += 2) {
            const u = l[i];
            if (u === t || seen[u]) continue;
            flip[u] = l[i + 1] === actT ? 1 : 0;
            seen[u] = 1;
            stack.push(u);
          }
        }
      }
      let vol = 0;
      for (const t of comp) {
        const p0 = m.p[f[3 * t]];
        let p1 = m.p[f[3 * t + 1]], p2 = m.p[f[3 * t + 2]];
        if (flip[t]) { const w = p1; p1 = p2; p2 = w; }
        vol += dot(p0, cross(p1, p2)) / 6.0;
      }
      if (vol < 0) { for (const t of comp) flip[t] ^= 1; ++rep.flipped; }
    }
    for (let t = 0; t < nt; ++t) if (flip[t]) { const w = f[3 * t + 1]; f[3 * t + 1] = f[3 * t + 2]; f[3 * t + 2] = w; }
    return rep;
  }

  // Wierzcholki per naroznik z wygladzaniem do kata creaseDeg (jak Edge Split 35 st. w Blenderze).
  function finalize(m, creaseDeg, scale) {
    creaseDeg = creaseDeg === undefined ? 35 : creaseDeg;
    scale = scale === undefined ? 1 : scale;
    const f = m.f, nt = f.length / 3, nv = m.p.length;
    const fn = new Array(nt), fu = new Array(nt);
    const adj = new Array(nv);
    for (let i = 0; i < nv; ++i) adj[i] = [];
    for (let t = 0; t < nt; ++t) {
      const a = m.p[f[3 * t]], b = m.p[f[3 * t + 1]], c = m.p[f[3 * t + 2]];
      fn[t] = cross(sub(b, a), sub(c, a));
      fu[t] = unit(fn[t]);
      for (let e = 0; e < 3; ++e) adj[f[3 * t + e]].push(t);
    }
    const cc = Math.cos(creaseDeg * PI / 180);
    const pos = new Float32Array(nt * 9), nrm = new Float32Array(nt * 9);
    let o = 0;
    for (let t = 0; t < nt; ++t)
      for (let e = 0; e < 3; ++e) {
        const vi = f[3 * t + e];
        let n = [0, 0, 0];
        for (const g of adj[vi]) if (dot(fu[t], fu[g]) > cc) n = add(n, fn[g]);
        n = unit(n);
        if (vlen(n) < 0.5) n = fu[t];
        const p = m.p[vi];
        pos[o] = p[0] * scale; pos[o + 1] = p[1] * scale; pos[o + 2] = p[2] * scale;
        nrm[o] = n[0]; nrm[o + 1] = n[1]; nrm[o + 2] = n[2];
        o += 3;
      }
    return { pos, nrm, count: nt * 3 };
  }

  // ---- budowanie -----------------------------------------------------------------------------------
  // Obraca zamkniety profil (r, z) dookola osi kola: tak powstaje beben i pierscien.
  function revolve(m, prof, segm) {
    const n = prof.length;
    const ring = [];
    for (let i = 0; i < n; ++i) {
      const r = new Array(segm);
      for (let k = 0; k < segm; ++k) {
        const a = 2 * PI * k / segm;
        r[k] = m.v(prof[i][0] * Math.cos(a), prof[i][0] * Math.sin(a), prof[i][1]);
      }
      ring.push(r);
    }
    for (let i = 0; i < n; ++i) {
      const j = (i + 1) % n;
      for (let k = 0; k < segm; ++k) {
        const k2 = (k + 1) % segm;
        m.quad(ring[i][k], ring[i][k2], ring[j][k2], ring[j][k]);
      }
    }
  }

  // Kierunek prostopadly do odcinka pq.
  function nrm2(p, q) {
    const dr = q[0] - p[0], dz = q[1] - p[1];
    let l = Math.hypot(dr, dz);
    if (l < 1e-12) l = 1;
    return [dz / l, -dr / l];
  }

  // Odsuwa linie profilu o d: daje grubosc scianki.
  function offsetLoop(pts, d) {
    const n = pts.length, out = [];
    for (let i = 0; i < n; ++i) {
      const a = pts[Math.max(i - 1, 0)], b = pts[i], c = pts[Math.min(i + 1, n - 1)];
      const n1 = i > 0 ? nrm2(a, b) : nrm2(b, c);
      const n2 = i < n - 1 ? nrm2(b, c) : nrm2(a, b);
      let nx = n1[0] + n2[0], nz = n1[1] + n2[1];
      let l = Math.hypot(nx, nz);
      if (l < 1e-12) l = 1;
      nx /= l; nz /= l;
      const k = Math.max(0.5, nx * n1[0] + nz * n1[1]);
      out.push([b[0] - nx * d / k, b[1] - nz * d / k]);
    }
    return out;
  }

  // Polokragle zakonczenie scianki miedzy punktami a i b, wypukle w strone t.
  function capArc(a, b, t, mm) {
    mm = mm || 6;
    const cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2;
    const hx = (a[0] - b[0]) / 2, hz = (a[1] - b[1]) / 2;
    const rad = Math.hypot(hx, hz);
    const out = [];
    for (let k = 1; k < mm; ++k) {
      const f = PI * k / mm;
      out.push([cx + hx * Math.cos(f) + t[0] * rad * Math.sin(f), cz + hz * Math.cos(f) + t[1] * rad * Math.sin(f)]);
    }
    return out;
  }

  // Promien obreczy na wysokosci z (wzdluz osi).
  function rOut(H, z) {  // H: (z, r)
    z = Math.abs(z);
    if (z >= H[H.length - 1][0]) return H[H.length - 1][1];
    for (let i = 0; i + 1 < H.length; ++i)
      if (H[i][0] <= z && z <= H[i + 1][0]) {
        const d = H[i + 1][0] - H[i][0];
        const t = d > 0 ? (z - H[i][0]) / d : 0;
        return H[i][1] + (H[i + 1][1] - H[i][1]) * t;
      }
    return H[0][1];
  }

  // Przekroj ramienia: n bokow, szerokosc w, glebokosc h, obrot rot.
  function profil(n, w, h, rot) {
    const pts = [];
    const c = Math.cos(PI / n);
    for (let j = 0; j < n; ++j) {
      const a = 2 * PI * j / n + PI / n;
      let x, y;
      if (n === 4) { x = Math.cos(a) / c * w / 2; y = Math.sin(a) / c * h / 2; }
      else { x = Math.cos(a) * w / 2; y = Math.sin(a) * h / 2; }
      pts.push([x * Math.cos(rot) - y * Math.sin(rot), x * Math.sin(rot) + y * Math.cos(rot)]);
    }
    return pts;
  }

  // Ramka przekroju w kazdym punkcie sciezki: s = w poprzek ramienia (poziomo), u = w glab.
  function ramki(path) {
    const np = path.length, Z = [0, 0, 1], out = [];
    for (let i = 0; i < np; ++i) {
      const t = unit(sub(path[Math.min(i + 1, np - 1)], path[Math.max(i - 1, 0)]));
      let s = cross(Z, t);
      if (vlen(s) < 1e-6) s = [1, 0, 0];
      s = unit(s);
      out.push({ s, u: unit(cross(t, s)) });
    }
    return out;
  }

  // Tor ramienia: punkty, ramka przekroju, odleglosc od poczatku (len), skala szerokosci (kx) i wysokosc punktu przekroju wys(i, y) w kazdym punkcie.
  // koniec(q, P, l) dosuwa punkt ramienia do sciany obreczy; null = bez poprawki.
  function torProsty(path) {
    const len = [0];
    for (let i = 1; i < path.length; ++i) len.push(len[i - 1] + vlen(sub(path[i], path[i - 1])));
    const jeden = path.map(() => 1);
    return { path, fr: ramki(path), len, kx: jeden, wys: (i, y) => y, koniec: null };
  }

  // Przeciaga przekroj po torze: tak powstaje pelne ramie. czapka = trojkaty zamykajace konce (przekroj z rowkiem nie jest wypukly).
  function sweep(m, T, prof, czapka) {
    const path = T.path, np = path.length, n = prof.length;
    const rings = [];
    for (let i = 0; i < np; ++i) {
      const s = T.fr[i].s, u = T.fr[i].u;
      const r = new Array(n);
      for (let j = 0; j < n; ++j) {
        let q = add(add(path[i], mul(s, prof[j][0] * T.kx[i])), mul(u, T.wys(i, prof[j][1])));
        if (T.koniec) q = T.koniec(q, path[i], T.len[i]);
        r[j] = m.v(q[0], q[1], q[2]);
      }
      rings.push(r);
    }
    for (let i = 0; i + 1 < np; ++i)
      for (let j = 0; j < n; ++j) {
        const j2 = (j + 1) % n;
        m.quad(rings[i][j], rings[i][j2], rings[i + 1][j2], rings[i + 1][j]);
      }
    if (czapka) for (let j = 0; j < czapka.length; j += 3) {
      const a = czapka[j], b = czapka[j + 1], c = czapka[j + 2];
      m.tri(rings[0][a], rings[0][c], rings[0][b]);
      m.tri(rings[np - 1][a], rings[np - 1][b], rings[np - 1][c]);
    }
    else for (let j = 1; j + 1 < n; ++j) {
      m.tri(rings[0][0], rings[0][j + 1], rings[0][j]);
      m.tri(rings[np - 1][0], rings[np - 1][j], rings[np - 1][j + 1]);
    }
  }

  // Srodkowa linia ramienia od piasty (R0, Z0) do obreczy (R1, Z1), ze skretem i wybrzuszeniem.
  function sciezka(a0, znak, R0, R1, Z0, Z1, skret, bulge, np) {
    const pts = [];
    for (let k = 0; k <= np; ++k) {
      const t = k / np;
      const r = R0 + (R1 - R0) * t, a = a0 + znak * skret * t;
      const z = Z0 + (Z1 - Z0) * t + bulge * Math.sin(PI * t);
      pts.push([r * Math.cos(a), r * Math.sin(a), z]);
    }
    return pts;
  }

  // ---- nowe ramiona: zwezane, concave, z faza i rowkiem, w ksztalcie Y ---------------------------------
  // Przekroj ramienia o szerokosci w: { q: wielokat, front: glebokosc fazy / rowka, czapka: trojkaty na konce ramienia z rowkiem, bez rowka null }. Prostokat bez obrotu moze miec sfazowane przednie krawedzie i rowek.
  // Faza jest nieco stromsza niz 45 stopni, zeby krawedz zostala ostra takze na mocno wygietym ramieniu.
  function przekroj(p, w, hMin, rowek) {
    const n = Math.max(3, p.pret_boki | 0), h = p.pret_gleb;
    if (n === 4 && p.pret_obrot === 0) {
      let c = Math.min(p.pret_faza, w * 0.3, hMin * 0.4); if (!(c > 0.05)) c = 0;
      const g = Math.min(Math.min(rowek, 80) / 100 * w / 2, w / 2 - c - w * 0.05), d = Math.min(p.pret_rowek_gl, hMin * 0.6), r = g > 0.05 && d > 0.05, y = h / 2;
      const q = [[-w / 2, -y], [w / 2, -y], [w / 2, y - c * 1.2]]; let czapka = null;
      if (c > 0) q.push([w / 2 - c, y]);
      if (r) { const f = g - Math.min(d * 0.5, g * 0.4); q.push([g, y], [f, y - d], [-f, y - d], [-g, y]);
        const i = q.length - 3, k = i + (c > 0 ? 4 : 3);   // i = prawy dol rowka, k = ostatni punkt; po bokach rowka wachlarze z jego rogow
        czapka = [i + 1, 0, 1, i + 1, 1, i]; for (let j = 1; j + 1 < i; ++j) czapka.push(i, j, j + 1); for (let j = i + 2; j < k; ++j) czapka.push(i + 1, j, j + 1); czapka.push(i + 1, k, 0); }
      if (c > 0) q.push([-w / 2 + c, y]);
      q.push([-w / 2, y - c * 1.2]);
      return { q, front: Math.max(c * 1.2, r ? d : 0), czapka };
    }
    return { q: profil(n, w, h, p.pret_obrot * PI / 180), front: -1, czapka: null };
  }
  // Gradient: 5 wartosci w % na drodze od piasty (t = 0) do obreczy (t = 1), miedzy nimi plynna krzywa, ktora nie wychodzi poza sasiednie wartosci.
  function gradient(p, co) {
    const y = [0, 1, 2, 3, 4].map((i) => { const v = p['grad_' + co + i]; return Math.max(0.1, Math.min(4, (v === undefined ? 100 : v) / 100)); }), d = [], m = [];
    for (let i = 0; i < 4; ++i) d.push(y[i + 1] - y[i]);
    for (let i = 0; i < 5; ++i) { const a = d[Math.max(0, i - 1)], b = d[Math.min(3, i)]; m.push(a * b > 0 ? 2 * a * b / (a + b) : 0); }
    return (t) => {
      const x = Math.max(0, Math.min(4, t * 4)), i = Math.min(3, Math.floor(x)), s = x - i, u = 1 - s;
      return y[i] + d[i] * s * s * (3 - 2 * s) + m[i] * s * u * u - m[i + 1] * s * s * u;
    };
  }
  const maGradient = (p) => [0, 1, 2, 3, 4].some((i) => p['grad_g' + i] !== 100 || p['grad_s' + i] !== 100);
  // Czy ustawienia uzywaja czegos, czego nie umie stare, proste ramie. Gdy nie, siatka zostaje dokladnie taka jak dawniej.
  function noweRamiona(p) {
    return !!p._hex || p.wzor > 2 || (p.pret_grupa > 1 && (p.pret_grupa_typ | 0) === 1) || maGradient(p) || p.pret_szer2 > 0 || p.pret_gleb2 > 0 || p.pret_concave !== 0 || ((p.pret_boki | 0) === 4 && p.pret_obrot === 0 && (p.pret_faza > 0 || p.pret_rowek > 0));
  }

  // Wymiary wspolne dla wszystkich ramion felgi. Z0 = srodek przekroju przy piascie, hw = polowa szerokosci obreczy.
  function geoRamion(p, Z0, hw) {
    const h0 = p.pret_gleb, hk = p.pret_gleb2 > 0 ? p.pret_gleb2 : h0, w0 = p.pret_szer, y = p.wzor > 2, gg = gradient(p, 'g'), sz = gradient(p, 's');
    const h = (t) => (h0 + (hk - h0) * t) * gg(t), h1 = h(1);   // glebokosc w miejscu t; przod zostaje, zmienia sie tyl
    let hMin = Math.min(h(0), h1); for (let i = 1; i < 8; ++i) hMin = Math.min(hMin, h(i / 8));
    const przod = Z0 + h0 / 2, koniec = przod + 1;   // front przy piascie i przy obreczy (bez concave)
    let C = p.pret_concave;                          // concave: front przy obreczy nie wychodzi poza rant, tyl nie wychodzi z drugiej strony
    if (C > 0) C = Math.max(0, Math.min(C, hw - 3 - koniec)); else C = Math.min(0, Math.max(C, h1 - hw + 3 - koniec));
    const g = { y, h, sz, hMin, wyg: wygiecie(p), h0, h1, w0, przod, C, wyp: p.pret_wypuk, skret: p.skret * PI / 180, tp: 0, wa: w0, wb: p.pret_szer2 > 0 ? p.pret_szer2 : w0, lat0: [0, 0], lat1: 0, Z1: koniec + C - h1 / 2 };
    if (y) { g.tp = Math.max(0, Math.min(90, p.pret_podzial)) / 100; g.wa = w0 * 0.55; g.wb = p.pret_szer2 > 0 ? p.pret_szer2 : w0 * 0.6; }
    return g;
  }
  // Przebieg wygiecia od piasty (t = 0) do obreczy (t = 1): im wiekszy wykladnik, tym dluzej ramie albo tarcza jest prosta.
  const wygiecie = (p) => { const k = Math.max(0.5, Math.min(12, p.concave_ksz)); return k === 1.5 ? (t) => t * Math.sqrt(t) : (t) => Math.pow(t, k); };
  const skos = (tg) => Math.min(2.5, Math.sqrt(1 + tg * tg));   // o ile szersze jest ramie mierzone w poprzek promienia
  // Poczatek obu ramion pary dobrany tak, zeby ich zewnetrzne krawedzie wychodzily rowno z krawedzi pnia.
  function rozwidlenie(g) {
    const dR = g.R1 - g.R0, r = g.R0 + dR * g.tp, tp = r * g.skret / dR, w0 = g.w0 * g.sz(g.tp), wa = g.wa * g.sz(g.tp);
    for (const s of [0, 1]) {
      let l = (w0 - wa) / 2;
      for (let k = 0; k < 8; ++k) l = (w0 * skos(tp) - wa * skos(tp + (s ? 1 : -1) * ((g.lat1 - l) / (dR * (1 - g.tp)) - l / r))) / 2;
      g.lat0[s] = l;
    }
  }
  // Odchylenie ramienia pary (para = -1 / 1) od osi szprychy Y w miejscu t (0 = piasta, 1 = obrecz): [kat, pochodna kata po t].
  function katPary(g, t, para) {
    const r = g.R0 + (g.R1 - g.R0) * t, l0 = g.lat0[para > 0 ? 1 : 0], k = t >= g.tp ? (g.lat1 - l0) / (1 - g.tp) : 0, lat = l0 + k * (t - g.tp);
    return [lat / r, (k * r - lat * (g.R1 - g.R0)) / (r * r)];
  }
  // Ramie odsuniete w bok o lat mm od promienia: [kat na promieniu r, nachylenie r * pochodna kata]. Dzieki asin biegnie dokladnie rownolegle.
  const wBok = (lat, r) => { const x = Math.max(-0.95, Math.min(0.95, lat / r)); return [Math.asin(x), -x / Math.sqrt(1 - x * x)]; };
  // Tor od t0 do t1. zn = kierunek skretu, para = 0 cala szprycha albo pien Y, -1 / 1 = lewe / prawe ramie Y, front = glebokosc fazy / rowka przekroju.
  // lat = stale odsuniecie w bok (mm), gdy ramiona w grupie biegna rownolegle.
  // Przekroj stoi zawsze prostopadle do promienia, wiec fronty krzyzujacych sie ramion leza na tej samej wysokosci.
  function torNowy(g, a0, zn, para, t0, t1, n, front, lat) {
    const T = { path: [], fr: [], len: [], kx: [], wys: null, koniec: g.koniec }, H = [], K = [], ref = para ? g.wa : g.w0;
    for (let k = 0; k <= n; ++k) {
      const t = t0 + (t1 - t0) * k / n, r = g.R0 + (g.R1 - g.R0) * t, kp = para ? katPary(g, t, para) : [0, 0], od = lat ? wBok(lat, r) : [0, 0];
      const a = a0 + zn * g.skret * t + para * kp[0] + od[0], h = g.h(t);
      const w = (!g.y ? g.w0 + (g.wb - g.w0) * t : para ? g.wa + (g.wb - g.wa) * (t - g.tp) / (1 - g.tp) : g.w0) * g.sz(t);
      const z = g.przod + t + g.C * g.wyg(t) + g.wyp * Math.sin(PI * t) - h / 2;
      T.path.push([r * Math.cos(a), r * Math.sin(a), z]);
      T.fr.push({ s: [-Math.sin(a), Math.cos(a), 0], u: [0, 0, 1] });
      T.len.push(r - g.R0); T.kx.push(w / ref * skos(r * (zn * g.skret + para * kp[1]) / (g.R1 - g.R0) + od[1]));
      H.push(h); K.push(front > 0 ? Math.min(w / ref, h * 0.6 / front) : 1);
    }
    // Faza i rowek maleja razem z szerokoscia (ten sam kat), a tyl ramienia idzie za glebokoscia. Inne przekroje sa po prostu splaszczane.
    T.wys = front < 0 ? (i, y) => y * H[i] / g.h0 : (i, y) => (y <= -g.h0 / 2 + 1e-9 ? -H[i] / 2 : H[i] / 2 - (g.h0 / 2 - y) * K[i]);
    return T;
  }

  // Skorygowane wymiary piasty (skrajne wartosci suwakow przyciete tak, by gniazda srub sie miescily).
  function wymiaryPiasty(p) {
    const ET = p.et;
    const N = Math.max(3, p.liczba_srub);
    let hr = p.srub_otwor / 2;
    let cr = Math.max(p.srub_stozek / 2, hr + 0.5, 1);
    // Skrajne wartosci: PCD podnoszony tak, by gniazda sie miescily (miedzy soba i wokol otworu srodkowego).
    const rb = Math.max(p.pcd / 2, (cr + 1.5) / Math.sin(PI / N), cr + 13);
    hr = Math.max(Math.min(hr, cr - 0.5), 0.5);
    const rb0 = Math.max(10, Math.min(p.otwor / 2, rb - cr - 3));
    const Rh = Math.max(p.piasta_srednica / 2, rb + cr + 11, rb0 + 20);
    const Rin = Rh - 8;
    const T = p.piasta_grub;
    const C = Math.min(p.piasta_wkles, Math.max(0, T - 3)), st = Math.max(0, p.piasta_stozek || 0);   // C < 0: srodek grubszy niz brzeg
    // Stozek gniazda nie moze wyjsc poza grubosc piasty (kat 60 stopni): ogranicz promien gniazda.
    cr = Math.max(Math.min(cr, hr + Math.max(0, T - Math.max(0, C) - 3) * Math.tan(30 * PI / 180)), hr + 0.3);
    const zfront = (r) => {
      let u = (r - rb0) / Math.max(Rin - rb0, 1);
      u = Math.max(0, Math.min(1, u));
      return ET + T - C * (1 - u * u);
    };
    return { ET, N, hr, cr, rb, rb0, Rh, Rin, T, C, st, zfront };
  }

  // Piasta: front i tyl jako siatka z otworami (kliny wokol srub), sciany otworow (stozek + walec), otwor srodkowy i obrzeze.
  function buildHub(m, p) {
    const { ET, N, hr, cr, rb, rb0, Rh, Rin, T, st, zfront } = wymiaryPiasty(p);
    const EB = ET - Math.max(0, p.piasta_tyl || 0);   // tyl piasty: piasta_tyl dodaje material w strone auta, front zostaje
    const Ma = Math.max(4, Math.floor(p.segmenty / N));
    const Ms = Math.max(3, Math.floor((Rin - rb0) / 6));
    const K = 4;
    const hw = PI / N;
    const frontRow = new Array(N), backRow = new Array(N);

    const wedge = (i, front, rO, rHole, useDir) => {
      const a0 = 2 * PI * i / N;
      const Px = rb * Math.cos(a0), Py = rb * Math.sin(a0);
      const B = [];
      for (let k = 0; k < Ma; ++k) B.push([a0 - hw + 2 * hw * k / Ma, rO]);
      // Wspolna krawedz dwoch klinow liczona w obu tak samo (ten sam kat i promien), inaczej zaokraglenie moze ja rozerwac.
      const kr = (d, j) => [PI * ((2 * i + d + 2 * N) % (2 * N)) / N, rO - (rO - rb0) * j / (Ms + 1)];
      for (let j = 0; j <= Ms + 1; ++j) B.push(kr(1, j));
      for (let k = 1; k < Ma; ++k) B.push([a0 + hw - 2 * hw * k / Ma, rb0]);
      for (let j = Ms + 1; j > 0; --j) B.push(kr(-1, j));
      const M = B.length;
      const ids = [];
      for (let s = 0; s <= K; ++s) ids.push(new Array(M));
      const dirs = new Array(M);
      for (let k = 0; k < M; ++k) {
        const bx = B[k][1] * Math.cos(B[k][0]), by = B[k][1] * Math.sin(B[k][0]);
        let dx = bx - Px, dy = by - Py;
        const dl = Math.hypot(dx, dy);
        dx /= dl; dy /= dl;
        if (useDir) { dx = useDir[k][0]; dy = useDir[k][1]; }
        dirs[k] = [dx, dy];
        const hx = Px + rHole * dx, hy = Py + rHole * dy;
        for (let s = 0; s <= K; ++s) {
          const t = s / K;
          const x = s === K ? bx : hx + (bx - hx) * t, y = s === K ? by : hy + (by - hy) * t;
          const z = front ? zfront(Math.hypot(x, y)) : EB;
          ids[s][k] = m.v(x, y, z);
        }
      }
      for (let s = 0; s < K; ++s)
        for (let k = 0; k < M; ++k) {
          const k2 = (k + 1) % M;
          m.quad(ids[s][k], ids[s + 1][k], ids[s + 1][k2], ids[s][k2]);
        }
      return { ids: ids[0], dir: dirs };
    };

    for (let i = 0; i < N; ++i) {
      frontRow[i] = wedge(i, true, Rin, cr, null);
      backRow[i] = wedge(i, false, Rh + st - 4, hr, frontRow[i].dir);
    }

    // sciany otworow
    const dz = (cr - hr) / Math.tan(30 * PI / 180);
    const zfp = zfront(rb);
    const d = Math.max(dz, Math.min(p.srub_gleb, zfp - ET - 1.5));
    for (let i = 0; i < N; ++i) {
      const a0 = 2 * PI * i / N;
      const Px = rb * Math.cos(a0), Py = rb * Math.sin(a0);
      let minF = 1e9;
      for (const id of frontRow[i].ids) minF = Math.min(minF, m.p[id][2]);
      let zc = Math.min(zfp - d + dz, minF - 0.3);
      const zt2 = Math.max(ET + 1, zc - dz);
      zc = Math.max(zc, zt2 + 0.2);
      const M = frontRow[i].ids.length;
      const rB = new Array(M), rC = new Array(M);
      for (let k = 0; k < M; ++k) {
        const dd = frontRow[i].dir[k];
        rB[k] = m.v(Px + cr * dd[0], Py + cr * dd[1], zc);
        rC[k] = m.v(Px + hr * dd[0], Py + hr * dd[1], zt2);
      }
      for (let k = 0; k < M; ++k) {
        const k2 = (k + 1) % M;
        m.quad(frontRow[i].ids[k], rB[k], rB[k2], frontRow[i].ids[k2]);
        m.quad(rB[k], rC[k], rC[k2], rB[k2]);
        m.quad(rC[k], backRow[i].ids[k], backRow[i].ids[k2], rC[k2]);
      }
    }

    // obrzeze (zewnetrzne) i otwor srodkowy
    const NM = N * Ma;
    const za = T * 0.62, zb = Math.min(4, T * 0.3), chZ = [[Rin, ET + T], [Rh, ET + za]];
    if (st > 0) for (let i = 1; i < 6; ++i) chZ.push([Rh + st * i * i / 36, ET + za + (zb - za) * i / 6]);   // lagodne rozszerzenie do tylu
    chZ.push([Rh + st, ET + zb]);
    if (EB < ET) chZ.push([Rh + st, EB + zb]);
    chZ.push([Rh + st - 4, EB]);
    const band = chZ.map(() => []);
    const boreT = new Array(NM), boreB = new Array(NM);
    for (let j = 0; j < NM; ++j) {
      const th = 2 * PI / NM * j - hw;
      for (let q = 0; q < chZ.length; ++q) band[q][j] = m.v(chZ[q][0] * Math.cos(th), chZ[q][0] * Math.sin(th), chZ[q][1]);
      boreT[j] = m.v(rb0 * Math.cos(th), rb0 * Math.sin(th), zfront(rb0));
      boreB[j] = m.v(rb0 * Math.cos(th), rb0 * Math.sin(th), EB);
    }
    for (let j = 0; j < NM; ++j) {
      const j2 = (j + 1) % NM;
      for (let q = 0; q + 1 < chZ.length; ++q) m.quad(band[q][j], band[q][j2], band[q + 1][j2], band[q + 1][j]);
      m.quad(boreT[j], boreT[j2], boreB[j2], boreB[j]);
    }
  }


  // ---- tarcza z wycieciami ---------------------------------------------------------------------------
  // Ksztalt wyciecia w ukladzie lokalnym: os x = kierunek promienia (na zewnatrz), os y = styczna. Wynik: lista [x,y].
  function ksztaltPoly(c, Rc) {
    const a = Math.max(0.5, c.a), b = Math.max(0.5, c.b);
    const gl = Math.max(6, Math.min(720, c.gladkosc | 0));
    const n = Math.max(3, Math.min(640, c.boki | 0));
    const out = [];
    switch (c.ksztalt | 0) {
      case 0: for (let i = 0; i < gl; ++i) { const t = 2 * PI * i / gl; out.push([Math.cos(t) * a / 2, Math.sin(t) * a / 2]); } break;
      case 1: for (let i = 0; i < gl; ++i) { const t = 2 * PI * i / gl; out.push([Math.cos(t) * a / 2, Math.sin(t) * b / 2]); } break;
      case 2: out.push([-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]); break;
      case 3: {
        const rc = Math.max(0.2, Math.min(c.zaokr, a / 2 - 0.1, b / 2 - 0.1));
        const seg = Math.max(3, Math.floor(gl / 4));
        const cs = [[a / 2 - rc, b / 2 - rc, 0], [-a / 2 + rc, b / 2 - rc, PI / 2], [-a / 2 + rc, -b / 2 + rc, PI], [a / 2 - rc, -b / 2 + rc, 1.5 * PI]];
        for (const [cx, cy, a0] of cs)
          for (let i = 0; i <= seg; ++i) { const t = a0 + (PI / 2) * i / seg; out.push([cx + rc * Math.cos(t), cy + rc * Math.sin(t)]); }
        break;
      }
      case 4: out.push([a / 2, 0], [0, b / 2], [-a / 2, 0], [0, -b / 2]); break;
      case 5: out.push([a / 2, 0], [-a / 2, b / 2], [-a / 2, -b / 2]); break;
      case 6: for (let i = 0; i < n; ++i) { const t = 2 * PI * i / n; out.push([Math.cos(t) * a / 2, Math.sin(t) * b / 2]); } break;
      case 7: {
        const ri = Math.min(b, a - 0.2) / 2;
        for (let i = 0; i < 2 * n; ++i) { const t = PI * i / n, r = i % 2 ? ri : a / 2; out.push([Math.cos(t) * r, Math.sin(t) * r]); }
        break;
      }
      case 8: {
        const r = Math.min(b, a - 0.2) / 2, cx = -a / 2 + r, d = a / 2 - cx;
        const al = Math.acos(Math.min(1, r / d));
        out.push([a / 2, 0]);
        const m = Math.max(6, gl);
        for (let i = 0; i <= m; ++i) { const t = al + (2 * PI - 2 * al) * i / m; out.push([cx + r * Math.cos(t), r * Math.sin(t)]); }
        break;
      }
      case 9: {  // szczelina luku: dlugosc a (mm) wzdluz okregu o promieniu Rc, szerokosc b
        const w2 = Math.max(0.3, Math.min(b / 2, Rc - 1));
        const th = Math.min(PI * 0.9, a / Rc) / 2;
        const na = Math.max(3, Math.floor(gl / 2)), nc = Math.max(4, Math.floor(gl / 4));
        const P = (r, t) => [r * Math.cos(t) - Rc, r * Math.sin(t)];
        for (let i = 0; i <= na; ++i) out.push(P(Rc + w2, -th + 2 * th * i / na));
        for (let j = 1; j < nc; ++j) { const t = th + PI * j / nc; out.push([Rc * Math.cos(th) + w2 * Math.cos(t) - Rc, Rc * Math.sin(th) + w2 * Math.sin(t)]); }
        for (let i = 0; i <= na; ++i) out.push(P(Rc - w2, th - 2 * th * i / na));
        for (let j = 1; j < nc; ++j) { const t = -th + PI + PI * j / nc; out.push([Rc * Math.cos(th) + w2 * Math.cos(t) - Rc, -Rc * Math.sin(th) + w2 * Math.sin(t)]); }
        break;
      }
      case 10: {  // okno: wycinek pierscienia z zaokraglonymi rogami, dlugosc a (mm) wzdluz okregu o promieniu Rc, wysokosc b wzdluz promienia
        const am = Math.min(a, Rc * PI * 1.8), rc = Math.max(0.2, Math.min(c.zaokr, am / 2 - 0.1, b / 2 - 0.1)), seg = Math.max(3, Math.floor(gl / 4)), na = Math.max(3, Math.floor(gl / 4));
        const sk = (c.skos || 0) * PI / 180;   // skos: zewnetrzny brzeg obrocony wzgledem wewnetrznego, boki okna ida wtedy po spirali
        const P = (v, u) => { const r = Math.max(1, Rc + v), t = u / Rc + sk * v / b; out.push([r * Math.cos(t) - Rc, r * Math.sin(t)]); };
        const X = b / 2 - rc, Y = am / 2 - rc, luk = (cx, cy, a0) => { for (let i = 0; i <= seg; ++i) { const t = a0 + (PI / 2) * i / seg; P(cx + rc * Math.cos(t), cy + rc * Math.sin(t)); } };
        const bok = (u, v0, v1) => { if (sk !== 0) for (let i = 1; i < na; ++i) P(v0 + (v1 - v0) * i / na, u); };
        luk(X, Y, 0); bok(am / 2, X, -X); luk(-X, Y, PI / 2);
        for (let i = 1; i < na; ++i) P(-b / 2, Y - 2 * Y * i / na);
        luk(-X, -Y, PI); bok(-am / 2, -X, X); luk(X, -Y, 1.5 * PI);
        for (let i = 1; i < na; ++i) P(b / 2, -Y + 2 * Y * i / na);
        break;
      }
      default: break;
    }
    return out;
  }

  // Srodki wyciec: [{x, y, ex, ey, rc}] (ex,ey = kierunek lokalnej osi x).
  function srodkiWyciec(p, pre) {
    const g = (k) => p[pre + '_' + k];
    const out = [];
    const lim = 4000;
    let n = Math.max(1, g('liczba') | 0);
    const rz = Math.max(1, g('rzedy') | 0);
    const kat0 = g('kat0') * PI / 180, przes = g('przes') * PI / 180;
    const Nb = Math.max(2, p.n_pretow | 0);
    let base = [0];
    const w = g('wiaz') | 0;
    if (g('szyk') !== 1 && w > 0) {
      n = Nb;
      if (w === 2) base = [PI / Nb];
      else if (w === 3) { n = 2 * Nb; base = [0]; }
    }
    if (g('szyk') === 1) {  // siatka prostokatna: kolumny = liczba, rzedy = rzedy, srodek w (0,0), obrot calosci = kat0
      const nx = Math.min(n, 400), ny = Math.min(rz, 400), dx = g('odstep2'), dy = g('odstep');
      const ca = Math.cos(kat0), sa = Math.sin(kat0);
      for (let j = 0; j < ny; ++j) for (let i = 0; i < nx; ++i) {
        const lx = (i - (nx - 1) / 2) * dx, ly = (j - (ny - 1) / 2) * dy;
        out.push({ x: lx * ca - ly * sa, y: lx * sa + ly * ca, ex: ca, ey: sa, rc: Math.hypot(lx, ly) });
        if (out.length >= lim) return out;
      }
      return out;
    }
    const R0 = g('r'), od = g('odstep');
    const pushAt = (rad, ang) => { out.push({ x: rad * Math.cos(ang), y: rad * Math.sin(ang), ex: Math.cos(ang), ey: Math.sin(ang), rc: rad }); };
    if (g('szyk') === 2) {  // spirala: liczba punktow na zwoj, rzedy = zwoje
      const tot = Math.min(n * rz, lim);
      for (let i = 0; i < tot; ++i) pushAt(R0 + od * i / n, kat0 + 2 * PI * i / n);
      return out;
    }
    for (let r = 0; r < rz; ++r)
      for (let k = 0; k < n; ++k) {
        let ang = kat0 + 2 * PI * k / n + r * przes;
        if (w === 3 && g('szyk') === 0) { ang = kat0 + 2 * PI * Math.floor(k / 2) / Nb + (k % 2 ? 0.5 : -0.5) * (p.pret_rozstaw * PI / 180) + r * przes; }
        else if (w > 0) ang += base[0];
        pushAt(R0 + r * od, ang);
        if (out.length >= lim) return out;
      }
    return out;
  }

  function segDist(a, b, c, d) {  // minimalny dystans miedzy odcinkami ab i cd (0 gdy sie przecinaja)
    const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d);
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return 0;
    const ps = (p, q, r) => {
      const vx = r[0] - q[0], vy = r[1] - q[1], l2 = vx * vx + vy * vy;
      let t = l2 > 0 ? ((p[0] - q[0]) * vx + (p[1] - q[1]) * vy) / l2 : 0;
      t = Math.max(0, Math.min(1, t));
      return Math.hypot(p[0] - q[0] - t * vx, p[1] - q[1] - t * vy);
    };
    return Math.min(ps(a, c, d), ps(b, c, d), ps(c, a, b), ps(d, a, b));
  }
  // Czy punkt lezy w wielokacie.
  function inPoly(pt, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  function polyBlisko(A, B, gap) {  // czy wielokaty zachodza na siebie lub sa blizej niz gap
    for (let i = 0; i < A.pts.length; ++i) {
      const a1 = A.pts[i], a2 = A.pts[(i + 1) % A.pts.length];
      for (let j = 0; j < B.pts.length; ++j)
        if (segDist(a1, a2, B.pts[j], B.pts[(j + 1) % B.pts.length]) < gap) return true;
    }
    return inPoly(A.pts[0], B.pts) || inPoly(B.pts[0], A.pts);
  }

  // Tarcza (plaski dysk miedzy piasta a obreczą) z wycieciami. Triangulacja przez earcut, sciany otworow jako pasy.

  // ---- tryb RC (model RC: felga o srednicy w mm, naped na szesciokat) --------------------------------
  // Parametry rc_* sa mapowane na te same pola co felga samochodowa, a piasta (sruby) jest zastapiona naboja z kieszenia szesciokatna.
  function rcMap(p) {
    const q = Object.assign({}, p);
    q._rc = true; q.sruby_typ = 0;
    q.srednica_cale = p.rc_srednica / 25.4; q.szerokosc_j = p.rc_szer / 25.4; q.et = p.rc_et;
    q.grubosc = p.rc_grub; q.studnia_gleb = p.rc_studnia; q.rant_wys = p.rc_rant;
    q.tarcza_grub = p.rc_tarcza_grub; q.tarcza_z = 0; q.tarcza_r0 = Math.max(1, rcBossR(p)); q.tarcza_d1 = 0;
    return q;
  }
  // Dowolny wzor samochodowy z piasta hex (typ 2): felge budujemy w skali auta, z piasta i obrecza RC powiekszonymi K razy, a gotowa siatke
  // zmniejszamy K razy. Dzieki temu wszystkie narzedzia dzialaja jak zawsze, a wymiary rc_* wychodza co do setnej milimetra.
  function hexMap(p0) {
    const K = p0.srednica_cale * 25.4 / Math.max(5, p0.rc_srednica), f = Math.fround;
    const c = { srednica_cale: p0.srednica_cale, szerokosc_j: f(p0.rc_szer * K / 25.4), studnia_gleb: f(p0.rc_studnia * K), grubosc: f(p0.rc_grub * K) };
    const q = Object.assign(dopasuj(p0, c), c), kz = q.szerokosc_j / p0.szerokosc_j, hw = q.szerokosc_j * 12.7;
    q._hex = K; q.nakretki = 0; q.dekielek = 0; q.turbo = false; q.srub_kat0 = 0; q.rant_wys = f(p0.rc_rant * K);
    if (p0.tarcza_d1 > 0) q.tarcza_d1 = f(p0.tarcza_d1 * (hwRC(c) / hwRC(p0)));
    // Najcienszy wydruk: ramie 1,2 x 2 mm, tarcza 1,6 mm. Przod zostaje na miejscu, material dochodzi z tylu.
    q.pret_szer = f(Math.max(p0.pret_szer, 1.2 * K)); if (q.pret_szer2 > 0) q.pret_szer2 = f(Math.max(q.pret_szer2, 1.2 * K));
    q.pret_gleb = f(Math.max(p0.pret_gleb, 2 * K)); if (p0.pret_gleb2 > 0) q.pret_gleb2 = f(Math.max(p0.pret_gleb2, 2 * K)); q.pret_z = f(p0.pret_z - (q.pret_gleb - p0.pret_gleb));
    q.tarcza_grub = f(Math.max(p0.tarcza_grub, 1.6 * K)); q.tarcza_z = f(p0.tarcza_z - (q.tarcza_grub - p0.tarcza_grub) / 2);
    // Srodek felgi: tam gdzie w aucie (z cofnieciem), ale kieszen hex nie wystaje za obrecz.
    let et = p0.et * kz; if (q.srodek_wsun > 0) et = Math.min(et, Math.max(et - q.srodek_wsun, 2 - hw)); q.srodek_wsun = 0;
    q.et = 0; const w = wymiaryHex(q);
    q.et = f(Math.max(Math.min(et + p0.rc_et * K, hw - w.T), -hw - w.zb));
    // Nic nie moze wejsc w kieszen ani pod nakretke osi.
    const rMin = Math.min(w.rh + 0.6 * K, w.Rh - 1); q._zebR0 = Math.max(w.rn, rMin);
    q.pret_r0 = f(Math.max(rMin, Math.min(q.pret_r0, w.Rh - 1))); q.tarcza_r0 = f(Math.max(rMin, Math.min(q.tarcza_r0, w.Rh - 1)));
    return q;
  }
  const hwRC = (q) => q.srednica_cale * 12.7 - q.studnia_gleb - q.grubosc;   // promien wewnatrz studni obreczy
  // Wymiary piasty hex w skali auta: ksztalt jak piasta samochodowa, w srodku kieszen (rh), otwor osi (ro) i plaskie miejsce na nakretke (rn).
  function wymiaryHex(p) {
    const K = p._hex, w = wymiaryPiasty(p), af = Math.max(1, p.rc_hex + p.rc_hex_luz), rh = af / 2 / Math.cos(PI / 6) * K, ro = Math.max(0.4, Math.min(p.rc_os / 2, af / 2 - 0.8)) * K;
    const Rh = Math.max(w.Rh, rh + 1.5 * K), Rin = Rh - 8, rb0 = Math.min(w.rb0, Rin - 4), rn = Math.max(ro + 1, Math.min(5 * K, Rin - 2));
    const zf = (r) => { const u = Math.max(0, Math.min(1, (r - rb0) / (Rin - rb0))); return p.et + w.T - w.C * (1 - u * u); };
    const zt = zf(rn), zb = Math.min(zt - Math.max(3, p.rc_naboj_grub) * K, p.et - 2), zs = zb + Math.min(Math.max(0.5, p.rc_hex_gleb) * K, zt - zb - 1.2 * K);
    return { K, T: w.T, st: w.st, rh, ro, Rh, Rin, rn, zf, zt, zb, zs };
  }
  // Piasta hex dla wzorow samochodowych. Jedna zamknieta powloka: przod i bok obrotowe, z tylu kieszen szesciokatna, na wylot otwor osi.
  function buildHexHub(m, p) {
    const { T, st, rh, ro, Rh, Rin, rn, zf, zt, zb, zs } = wymiaryHex(p), ET = p.et, ns = Math.max(24, Math.min(360, p.segmenty | 0));
    const prof = [[ro, zt], [rn, zt]]; for (let i = 1; i <= 6; ++i) { const r = rn + (Rin - rn) * i / 6; prof.push([r, zf(r)]); }
    const za = T * 0.62, z4 = Math.min(4, T * 0.3); prof.push([Rh, ET + za]);
    if (st > 0) for (let i = 1; i < 6; ++i) prof.push([Rh + st * i * i / 36, ET + za + (z4 - za) * i / 6]);
    prof.push([Rh + st, ET + z4], [Rh + st, zb + 1], [Rh + st - 1, zb]);
    const kr = prof.map((q) => naZ(m, kolo(0, 0, q[0], 0, ns), q[1]));
    for (let i = 0; i + 1 < kr.length; ++i) sciana(m, kr[i], kr[i + 1]);
    const hex = kolo(0, 0, rh, PI / 6, 6), os = kolo(0, 0, ro, 0, ns);
    plaskie(m, kolo(0, 0, Rh + st - 1, 0, ns), hex, zb); sciana(m, naZ(m, hex, zb), naZ(m, hex, zs)); plaskie(m, hex, os, zs); sciana(m, naZ(m, os, zs), kr[0]);
  }
  // Plaska powierzchnia na wysokosci z: petla zewnetrzna minus otwor.
  function plaskie(m, outer, hole, z) {
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null), pts = outer.concat(hole), data = [];
    for (const q of pts) data.push(q[0], q[1]);
    const tri = earcut(data, [outer.length], 2), id = naZ(m, pts, z);
    for (let i = 0; i < tri.length; i += 3) m.tri(id[tri[i]], id[tri[i + 1]], id[tri[i + 2]]);
  }

  // Promien naboju RC: musi zmiescic kieszen szesciokatna i scianke.
  function rcBossR(p) { return Math.max(p.rc_naboj_r, ((p.rc_hex + p.rc_hex_luz) / 2) / Math.cos(PI / 6) + 1.5, 2); }

  // Naboj: walec z kieszenia szesciokatna (od strony auta, rc_hex_gleb) i otworem osi (rc_os) w plycie od strony zewnetrznej. Jedna zamknieta powloka.
  function buildRcHub(m, p) {
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const g = Math.max(0.5, p.rc_tarcza_grub);
    const zt = p.rc_et + g / 2;
    const zb = zt - Math.max(3, p.rc_naboj_grub);
    const R = rcBossR(p);
    const af = Math.max(1, p.rc_hex + p.rc_hex_luz);
    const Rh = af / 2 / Math.cos(PI / 6);
    const r5 = Math.max(0.4, Math.min(p.rc_os / 2, af / 2 - 0.8));
    const zs = zb + Math.min(Math.max(0.5, p.rc_hex_gleb), zt - zb - 1.2);
    const ns = Math.max(24, Math.min(360, p.segmenty | 0));
    const circ = (r) => { const o = []; for (let i = 0; i < ns; ++i) { const t = 2 * PI * i / ns; o.push([r * Math.cos(t), r * Math.sin(t)]); } return o; };
    const hex = []; for (let i = 0; i < 6; ++i) { const t = PI / 6 + PI / 3 * i; hex.push([Rh * Math.cos(t), Rh * Math.sin(t)]); }
    const cR = circ(R), c5 = circ(r5);
    const ids = (pts, z) => pts.map((q) => m.v(q[0], q[1], z));
    const face = (outer, hole, z) => {
      const data = []; for (const q of outer) data.push(q[0], q[1]); for (const q of hole) data.push(q[0], q[1]);
      const tri = earcut(data, [outer.length], 2);
      const id = ids(outer.concat(hole), z);
      for (let i = 0; i < tri.length; i += 3) m.tri(id[tri[i]], id[tri[i + 1]], id[tri[i + 2]]);
    };
    const wall = (pts, z0, z1) => {
      const a = ids(pts, z0), b = ids(pts, z1);
      for (let i = 0; i < pts.length; ++i) { const j = (i + 1) % pts.length; m.quad(a[i], a[j], b[j], b[i]); }
    };
    face(cR, hex, zb);      // spod: okrag z szesciokatnym otworem
    face(hex, c5, zs);      // dno kieszeni: szesciokat z otworem osi
    face(cR, c5, zt);       // gora: okrag z otworem osi
    wall(cR, zb, zt); wall(hex, zb, zs); wall(c5, zs, zt);
  }

  // Zmiany ustawien po wlaczeniu trybu RC (felga 52 mm, 12 mm hex, 25 mm szerokosci wg popularnych kol RC do driftu).
  function rcPatch() {
    return Object.assign({ typ: 1, prety: false, pierscien: false, tarcza: true, wzor: 1, n_pretow: 5, skret: 0,
      pret_szer: 5, pret_gleb: 3, pret_boki: 4, pret_obrot: 0, pret_r0: 8, pret_z: -1.5, pret_wypuk: 0, pret_rozstaw: 10, pret_d1: 0, np: 16, segmenty: 96 },
      cutDefaults('wa', { on: false, ksztalt: 0, a: 6, b: 4, liczba: 5, r: 16.5, gladkosc: 24, zaokr: 1 }),
      cutDefaults('wb', { on: false, ksztalt: 0, a: 3, b: 3, liczba: 10, r: 19, gladkosc: 16, zaokr: 0.5 }));
  }

  // Gdzie dziala zestaw wyciec: cel 0 = auto (tarcza, a gdy jej nie ma - ramiona), 1 = tylko tarcza, 2 = tylko ramiona, 3 = tarcza i ramiona.
  function wycinaTu(p, pre, gdzie) {
    if (!p[pre + '_on']) return false;
    const c = p[pre + '_cel'] | 0;
    if (gdzie === 'tarcza') return !!p.tarcza && c !== 2;
    return !!p.prety && (c === 2 || c === 3 || (c === 0 && !p.tarcza));
  }

  // Ramiona w grupie: polozenie ramion jednej grupy wzgledem jej srodka, [kat w radianach, odsuniecie w bok w mm]. Razem najwyzej 360 ramion.
  // Promieniscie: kazde ramie obrocone o kat. Rownolegle: odstep w mm taki, jaki ten kat daje przy obreczy (R1), i wszedzie taki sam.
  function grupaRamion(p, R1) {
    const N = Math.max(2, p.n_pretow | 0), n = Math.max(1, Math.min(6, p.pret_grupa | 0 || 1, Math.floor(360 / N))), o = [];
    for (let i = 0; i < n; ++i) { const d = (i - (n - 1) / 2) * p.pret_grupa_kat * PI / 180; o.push((p.pret_grupa_typ | 0) === 1 ? [0, d * R1] : [d, 0]); }
    return o;
  }
  // Srodki wyciec na ramionach: przy powiazaniu z ramionami ida za ich skretem i ustawiaja sie wzdluz ramienia. geo = {R0, R1, skret}.
  function srodkiNaRamionach(p, pre, geo) {
    const g = (k) => p[pre + '_' + k], w = g('wiaz') | 0;
    if ((g('szyk') | 0) !== 0 || w === 0) return srodkiWyciec(p, pre);
    const out = [], Nb = Math.max(2, p.n_pretow | 0), rz = Math.max(1, g('rzedy') | 0);
    const kat0 = g('kat0') * PI / 180, przes = g('przes') * PI / 180, roz = p.pret_rozstaw * PI / 180;
    let fam;  // [znak skretu, przesuniecie kata, ramie pary Y]
    if (w === 2) fam = [[p.wzor === 0 ? 0 : 1, PI / Nb]];
    else if (geo.y) fam = [[1, 0, -1], [1, 0, 1]];
    else if (p.wzor === 0) fam = [[1, 0], [-1, 0]];
    else if (p.wzor === 2 || w === 3) fam = [[1, -0.5 * roz], [1, 0.5 * roz]];
    else fam = [[1, 0]];
    if (w !== 2) { const gr = grupaRamion(p, geo.R1); if (gr.length > 1) fam = gr.flatMap(([d, lat]) => fam.map(([zn, off, para]) => [zn, off + d, para, lat])); }
    for (let r = 0; r < rz; ++r) {
      const rad = g('r') + r * g('odstep'), dr = Math.max(1e-6, geo.R1 - geo.R0), t = (rad - geo.R0) / dr;
      for (let k = 0; k < Nb; ++k) for (const [zn, off, para, lat = 0] of fam) {
        if (para && w === 1 && t < geo.tp && para < 0) continue;   // w pniu Y jeden otwor, w ramionach po jednym na kazde
        const kp = para && !(w === 1 && t < geo.tp) ? katPary(geo, t, para) : null, od = lat ? wBok(lat, rad) : [0, 0];
        const ang = kat0 + 2 * PI * k / Nb + off + zn * geo.skret * t + r * przes + (kp ? para * kp[0] : 0) + od[0], dir = ang + Math.atan(rad * (zn * geo.skret + (kp ? para * kp[1] : 0)) / dr + od[1]);
        out.push({ x: rad * Math.cos(ang), y: rad * Math.sin(ang), ex: Math.cos(dir), ey: Math.sin(dir), rc: Math.abs(rad) });
        if (out.length >= 4000) return out;
      }
    }
    return out;
  }

  // Wielokaty wyciec (rzut na plaszczyzne kola), bez nachodzacych na siebie. Dla tarczy tylko te miedzy rin i rout.
  function zbierzWyciecia(p, gdzie, rin, rout, geo, info) {
    const accepted = [], grid = new Map(), cell = 30, gap = 0.6;
    const cellsOf = (bb) => { const o = []; for (let ix = Math.floor(bb[0] / cell); ix <= Math.floor(bb[2] / cell); ++ix) for (let iy = Math.floor(bb[1] / cell); iy <= Math.floor(bb[3] / cell); ++iy) o.push(ix + ',' + iy); return o; };
    for (const pre of ['wa', 'wb']) {
      if (!wycinaTu(p, pre, gdzie)) continue;
      const c = { ksztalt: p[pre + '_ksztalt'], a: p[pre + '_a'], b: p[pre + '_b'], boki: p[pre + '_boki'], zaokr: p[pre + '_zaokr'], gladkosc: p[pre + '_gladkosc'], skos: p[pre + '_skos'] };
      const rot = p[pre + '_obrot'] * PI / 180, cr = Math.cos(rot), sr = Math.sin(rot);
      for (const ce of geo ? srodkiNaRamionach(p, pre, geo) : srodkiWyciec(p, pre)) {
        if (accepted.length >= 3000) break;
        const loc = ksztaltPoly(c, Math.max(1, ce.rc));
        if (loc.length < 3) continue;
        const pts = loc.map(([x, y]) => {
          const xr = x * cr - y * sr, yr = x * sr + y * cr;
          return [ce.x + xr * ce.ex - yr * ce.ey, ce.y + xr * ce.ey + yr * ce.ex];
        });
        let ok = true;  // w granicach tarczy (z zapasem), takze wzdluz krawedzi
        for (let i = 0; i < pts.length && ok && !geo; ++i) {
          const a = pts[i], b = pts[(i + 1) % pts.length];
          for (const t of [0, 0.25, 0.5, 0.75]) {
            const r = Math.hypot(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t);
            if (r < rin + 1.2 || r > rout - 1.2) { ok = false; break; }
          }
        }
        if (ok && !geo && inPoly([0, 0], pts)) ok = false;   // otwor dookola calego srodka felgi
        if (!ok) { ++info.poza; continue; }
        const bb = [1e9, 1e9, -1e9, -1e9];
        for (const q of pts) { bb[0] = Math.min(bb[0], q[0]); bb[1] = Math.min(bb[1], q[1]); bb[2] = Math.max(bb[2], q[0]); bb[3] = Math.max(bb[3], q[1]); }
        const cand = new Set();
        for (const k of cellsOf([bb[0] - gap, bb[1] - gap, bb[2] + gap, bb[3] + gap])) { const l = grid.get(k); if (l) for (const o of l) cand.add(o); }
        const me = { pts, bb, uzyte: false, pre };
        let hit = false;
        for (const o of cand) {
          if (o.bb[0] > bb[2] + gap || o.bb[2] < bb[0] - gap || o.bb[1] > bb[3] + gap || o.bb[3] < bb[1] - gap) continue;
          if (polyBlisko(me, o, gap)) { hit = true; break; }
        }
        if (hit) { ++info.zachodza; continue; }
        accepted.push(me);
        for (const k of cellsOf(bb)) { let l = grid.get(k); if (!l) { l = []; grid.set(k, l); } l.push(me); }
      }
    }
    return accepted;
  }

  // ---- wyciecia w ramionach ----------------------------------------------------------------------------
  // Ramie rozwijamy na plasko: l = dlugosc wzdluz ramienia, x = w poprzek. W tym ukladzie ramie to prostokat, a gora i dol to wysokosci
  // hi(x), lo(x) wypuklego przekroju. Prostokat dzielimy na pola (przekroje x zalamania), od kazdego pola odejmujemy ksztalty (Weiler-Atherton,
  // takze wychodzace poza krawedz), triangulujemy i zwijamy z powrotem. Gora i dol maja te same trojkaty, wiec siatka jest zamknieta.
  const area2 = (q) => { let s = 0; for (let i = 0, j = q.length - 1; i < q.length; j = i++) s += q[j][0] * q[i][1] - q[i][0] * q[j][1]; return s / 2; };

  // Pole [l0,l1]x[x0,x1] minus rozlaczne wielokaty -> [{outer, holes}] albo null (przypadek zdegenerowany).
  function odejmij(l0, l1, x0, x1, polys) {
    const C = [[l0, x0], [l1, x0], [l1, x1], [l0, x1]], W = l1 - l0, Hh = x1 - x0;
    const base = [0, W, W + Hh, 2 * W + Hh], per = 2 * (W + Hh);
    const holes = [], xs = [];
    for (let pi = 0; pi < polys.length; ++pi) {
      const q = polys[pi], n = q.length, mine = [];
      for (let e = 0; e < n; ++e) {
        const a = q[e], b = q[(e + 1) % n], g = [b[0] - a[0], b[1] - a[1]];
        for (let k = 0; k < 4; ++k) {
          const ax = k % 2, val = [x0, l1, x1, l0][k], hor = ax === 0;   // k: 0 dol, 1 prawa, 2 gora, 3 lewa
          const da = (hor ? a[1] : a[0]) - val, db = (hor ? b[1] : b[0]) - val;
          if ((da > 0) === (db > 0)) continue;
          const t = da / (da - db), pt = hor ? [a[0] + g[0] * t, val] : [val, a[1] + g[1] * t];
          const along = hor ? pt[0] - l0 : pt[1] - x0;
          if (along < 0 || along > (hor ? W : Hh)) continue;
          const s = base[k] + (k === 0 || k === 1 ? along : (hor ? W : Hh) - along);
          const d = [[1, 0], [0, 1], [-1, 0], [0, -1]][k];
          mine.push({ pi, e, t, pt, s, wchodzi: g[0] * d[1] - g[1] * d[0] > 0, uz: false });
        }
      }
      if (!mine.length) {
        if (q[0][0] > l0 && q[0][0] < l1 && q[0][1] > x0 && q[0][1] < x1) holes.push(q);
        else if (inPoly(C[0], q)) return [];
        continue;
      }
      if (mine.length % 2) return null;
      mine.sort((u, v) => u.e - v.e || u.t - v.t);
      mine.forEach((c, i) => { c.i = i; c.lista = mine; });
      xs.push(...mine);
    }
    const outers = [];
    if (!xs.length) outers.push(C);
    else {
      xs.sort((u, v) => u.s - v.s);
      xs.forEach((c, i) => { c.r = i; });
      for (const st of xs) {
        if (st.wchodzi || st.uz) continue;
        const o = [];
        let c = st;
        for (let guard = 0; guard <= xs.length; ++guard) {
          c.uz = true; o.push(c.pt);
          const nx = xs[(c.r + 1) % xs.length];           // wzdluz prostokata do nastepnego przeciecia
          if (!nx.wchodzi) return null;
          let end = nx.s; if (end <= c.s) end += per;
          for (let k = 0; k < 8; ++k) { const cs = base[k % 4] + (k > 3 ? per : 0); if (cs > c.s && cs < end) o.push(C[k % 4]); }
          o.push(nx.pt);
          const q = polys[nx.pi], n = q.length, pv = nx.lista[(nx.i + nx.lista.length - 1) % nx.lista.length];  // po ksztalcie wstecz
          if (pv.wchodzi) return null;
          let e = nx.e, cnt = ((nx.e - pv.e) % n + n) % n;
          if (cnt === 0 && pv.t > nx.t) cnt = n;
          for (; cnt > 0; --cnt) { o.push(q[e]); e = (e + n - 1) % n; }
          c = pv;
          if (c === st) break;
          if (c.uz) return null;
        }
        if (c !== st) return null;
        outers.push(o);
      }
    }
    const res = outers.map((outer) => ({ outer, holes: [] }));
    for (const h of holes) for (const r of res) if (inPoly(h[0], r.outer)) { r.holes.push(h); break; }
    return res;
  }

  // Zwraca false, gdy ramienia nie dotyka zadne wyciecie albo ksztaltu nie da sie bezpiecznie wyciac (wtedy budujemy zwykle ramie).
  function wytnijRamie(m, T, prof, cuts) {
    const path = T.path, fr = T.fr, len = T.len, np = path.length, earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const eps = 1e-6;
    let x0 = 1e9, x1 = -1e9;
    for (const q of prof) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); }
    const hwid = Math.max(-x0, x1) * Math.max(...T.kx), bb = [1e9, 1e9, -1e9, -1e9];
    for (let i = 0; i < np; ++i) {
      bb[0] = Math.min(bb[0], path[i][0] - hwid); bb[1] = Math.min(bb[1], path[i][1] - hwid); bb[2] = Math.max(bb[2], path[i][0] + hwid); bb[3] = Math.max(bb[3], path[i][1] + hwid);
    }
    const l0 = len[0], L = len[np - 1];
    // skala szerokosci w miejscu l: wyciecia liczymy w szerokosci przekroju wzorcowego
    const skala = (l) => { let i = 0; while (i + 2 < np && l > len[i + 1]) ++i; const t = Math.max(0, Math.min(1, (l - len[i]) / Math.max(1e-12, len[i + 1] - len[i]))); return T.kx[i] + (T.kx[i + 1] - T.kx[i]) * t; };
    const br = prof.map((q) => q[0]).sort((a, b) => a - b).filter((q, i, l) => !i || q - l[i - 1] > eps);
    const plasko = (q) => {  // punkt plaszczyzny kola -> [l, x]
      let best = null;
      for (let i = 0; i + 1 < np; ++i) {
        const A = path[i], B = path[i + 1], s0 = fr[i].s, s1 = fr[i + 1].s;
        const dx = B[0] - A[0], dy = B[1] - A[1], wx = q[0] - A[0], wy = q[1] - A[1], ex = s1[0] - s0[0], ey = s1[1] - s0[1];
        const a = -(dx * ey - dy * ex), b = wx * ey - wy * ex - (dx * s0[1] - dy * s0[0]), c = wx * s0[1] - wy * s0[0];
        const roots = [];
        if (Math.abs(a) < 1e-9 * (Math.abs(b) + 1e-30)) roots.push(-c / b);
        else { const D = b * b - 4 * a * c; if (D >= 0) { const r = Math.sqrt(D), k = -0.5 * (b + (b < 0 ? -r : r)); roots.push(k / a, c / k); } }
        if (i === 0) { const t = c / (dx * s0[1] - dy * s0[0]); if (t < 0) roots.push(t); }
        if (i === np - 2) { const t = 1 + ((q[0] - B[0]) * s1[1] - (q[1] - B[1]) * s1[0]) / (dx * s1[1] - dy * s1[0]); if (t > 1) roots.push(t); }
        for (const t of roots) {
          if (!isFinite(t) || (t < 0 && i > 0) || (t > 1 && i < np - 2)) continue;
          const u = Math.max(0, Math.min(1, t)), sx = s0[0] + ex * u, sy = s0[1] + ey * u;
          const x = ((wx - dx * t) * sx + (wy - dy * t) * sy) / (sx * sx + sy * sy);
          if (!best || Math.abs(x) < Math.abs(best[1])) best = [len[i] + (len[i + 1] - len[i]) * t, x];
        }
      }
      return best;
    };
    const polys = [], src = [];
    for (const c of cuts) {
      if (c.bb[0] > bb[2] || c.bb[2] < bb[0] || c.bb[1] > bb[3] || c.bb[3] < bb[1]) continue;
      const f = [], g = [], n = c.pts.length, krok = Math.max(1, (L - l0) / (np - 1));
      let ok = true, near = false;
      for (let i = 0; i < n && ok; ++i) {
        const a = c.pts[i], b = c.pts[(i + 1) % n], k = Math.max(1, Math.min(64, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / krok)));
        for (let j = 0; j < k; ++j) {
          const q = plasko([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]);
          if (!q) { ok = false; break; }
          g.push([q[0], q[1]]); q[1] /= skala(q[0]);
          for (const v of br) if (Math.abs(q[1] - v) < 2e-4) q[1] = v + 3e-4;   // unikaj dokladnego trafienia w linie podzialu
          for (const v of len) if (Math.abs(q[0] - v) < 2e-4) q[0] = v + 3e-4;
          f.push(q);
        }
      }
      if (!ok) continue;
      const fb = [1e9, 1e9, -1e9, -1e9];
      for (const q of f) { fb[0] = Math.min(fb[0], q[0]); fb[1] = Math.min(fb[1], q[1]); fb[2] = Math.max(fb[2], q[0]); fb[3] = Math.max(fb[3], q[1]); }
      near = fb[0] < L && fb[2] > l0 && fb[1] < x1 && fb[3] > x0;
      if (!near) continue;
      const ar = area2(g), a0 = Math.abs(area2(c.pts));
      if (Math.abs(ar) < a0 * 0.4 || Math.abs(ar) > a0 * 2.5) continue;  // ksztalt "zawiniety" na ostrym luku
      if (ar < 0) f.reverse();
      polys.push(f); src.push(c);
    }
    if (!polys.length) return false;   // zaden otwor nie trafia w to ramie
    // Gdy ksztalty stykaja sie w punkcie (siatka nie bylaby poprawna), odrzucamy ostatni i probujemy jeszcze raz.
    let V, tri, bok;
    // Najpierw proba z przesunieciem o kilka mikronow (przeciecie trafilo dokladnie w rog pola).
    for (let proba = 0; !triangulujPola(); ++proba) {
      if (proba % 4 === 3) { polys.pop(); src.pop(); if (!polys.length) return false; }
      else for (const f of polys) for (const q of f) { q[0] += 0.0013; q[1] += 0.0017; }
    }
    function triangulujPola() {
      V = []; tri = [];
      const klucz = new Map(), id = (q) => { const k = q[0] + ' ' + q[1]; let g = klucz.get(k); if (g === undefined) { g = V.length; V.push(q); klucz.set(k, g); } return g; };
      const pb = polys.map((f) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const q of f) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); } return b; });
      for (let i = 0; i + 1 < np; ++i) for (let k = 0; k + 1 < br.length; ++k) {
        const a0 = len[i], a1 = len[i + 1], b0 = br[k], b1 = br[k + 1];
        const tu = polys.filter((f, q) => pb[q][0] < a1 && pb[q][2] > a0 && pb[q][1] < b1 && pb[q][3] > b0);
        const reg = tu.length ? odejmij(a0, a1, b0, b1, tu) : [{ outer: [[a0, b0], [a1, b0], [a1, b1], [a0, b1]], holes: [] }];
        if (!reg) return false;
        for (const r of reg) {
          const data = [], hi = [], loc = [];
          let want = area2(r.outer), got = 0;
          for (const q of r.outer) { data.push(q[0], q[1]); loc.push(q); }
          for (const h of r.holes) { hi.push(data.length / 2); want -= Math.abs(area2(h)); for (const q of h) { data.push(q[0], q[1]); loc.push(q); } }
          const t = earcut(data, hi, 2);
          for (let e = 0; e < t.length; e += 3) {
            const a = loc[t[e]], b = loc[t[e + 1]], c = loc[t[e + 2]], s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
            got += Math.abs(s) / 2;
            if (s > 0) tri.push(id(a), id(b), id(c)); else tri.push(id(a), id(c), id(b));
          }
          if (Math.abs(got - want) > 0.01 * want + 1e-6) return false;
        }
      }
      // brzeg = krawedzie uzyte raz; kazdy wierzcholek brzegu musi miec dokladnie jedno wyjscie
      bok = new Map();
      const wyj = new Set();
      for (let e = 0; e < tri.length; e += 3) for (let k = 0; k < 3; ++k) {
        const a = tri[e + k], b = tri[e + (k + 1) % 3], r = b * 4194304 + a, w = a * 4194304 + b;
        if (bok.has(w)) return false;
        if (bok.has(r)) bok.delete(r); else bok.set(w, [a, b]);
      }
      for (const [a] of bok.values()) { if (wyj.has(a)) return false; wyj.add(a); }
      return true;
    }
    // hi(x), lo(x) wypuklego przekroju
    const n = prof.length;
    const hl = (x) => {
      let lo = 1e9, hi = -1e9;
      x = Math.max(x0, Math.min(x1, x));
      for (let j = 0; j < n; ++j) {
        const a = prof[j], b = prof[(j + 1) % n], mn = Math.min(a[0], b[0]), mx = Math.max(a[0], b[0]);
        if (x < mn - eps || x > mx + eps) continue;
        if (mx - mn < eps) { lo = Math.min(lo, a[1], b[1]); hi = Math.max(hi, a[1], b[1]); }
        else { const y = a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      }
      return [lo, hi];
    };
    const top = new Array(V.length), bot = new Array(V.length);
    const put = (vi) => {
      if (top[vi] !== undefined) return;
      const [l, x] = V[vi];
      let i = 0; while (i + 2 < np && l > len[i + 1]) ++i;
      const t = Math.max(0, Math.min(1, (l - len[i]) / Math.max(1e-12, len[i + 1] - len[i])));
      const mix = (a, b) => add(a, mul(sub(b, a), t)), P = mix(path[i], path[i + 1]), S = mix(fr[i].s, fr[i + 1].s), U = mix(fr[i].u, fr[i + 1].u);
      const kx = T.kx[i] + (T.kx[i + 1] - T.kx[i]) * t, wy = (y) => { const a = T.wys(i, y); return a + (T.wys(i + 1, y) - a) * t; };
      const [lo, hi] = hl(x), at = (y) => { let q = add(add(P, mul(S, x * kx)), mul(U, wy(y))); if (T.koniec) q = T.koniec(q, P, l); return m.v(q[0], q[1], q[2]); };
      top[vi] = at(hi); bot[vi] = hi - lo < 1e-5 ? top[vi] : at(lo);
    };
    for (let i = 0; i < tri.length; i += 3) {
      const v = [tri[i], tri[i + 1], tri[i + 2]];
      v.forEach(put);
      m.tri(top[v[0]], top[v[1]], top[v[2]]); m.tri(bot[v[0]], bot[v[2]], bot[v[1]]);
    }
    for (const [a, b] of bok.values()) m.quad(top[a], bot[a], bot[b], top[b]);
    for (const c of src) c.uzyte = true;
    return true;
  }

  // ---- sruba imbusowa: leb z faza i gniazdem szesciokatnym ----------------------------------------------
  const kolo = (cx, cy, r, a, n) => { const o = []; for (let i = 0; i < n; ++i) { const t = a + 2 * PI * i / n; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return o; };
  const naZ = (m, pts, z) => pts.map((q) => m.v(q[0], q[1], z));
  const sciana = (m, a, b) => { for (let i = 0; i < a.length; ++i) { const j = (i + 1) % a.length; m.quad(a[i], a[j], b[j], b[i]); } };
  const wachlarz = (m, a) => { for (let i = 1; i + 1 < a.length; ++i) m.tri(a[0], a[i], a[i + 1]); };
  // M = rozmiar gwintu, sk = zmniejszenie, rh = promien lba, z0..z1 = od spodu do czola, zg = dno gniazda.
  function imbus(m, cx, cy, a, M, sk, rh, z0, z1, zg, ns) {
    const ear = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const ch = 0.1 * M * sk, s6 = 0.8 * M * sk / 2 / Math.cos(PI / 6);
    const duze = kolo(cx, cy, rh, a, ns), male = kolo(cx, cy, rh - ch, a, ns), hex = kolo(cx, cy, s6, a, 6);
    const d0 = naZ(m, duze, z0), d1 = naZ(m, duze, z1 - ch), t1 = naZ(m, male, z1), h1 = naZ(m, hex, z1), h0 = naZ(m, hex, zg);
    wachlarz(m, d0); sciana(m, d0, d1); sciana(m, d1, t1);
    const data = []; for (const q of male) data.push(q[0], q[1]); for (const q of hex) data.push(q[0], q[1]);
    const t = ear(data, [ns], 2), id = t1.concat(h1);
    for (let i = 0; i < t.length; i += 3) m.tri(id[t[i]], id[t[i + 1]], id[t[i + 2]]);
    sciana(m, h1, h0); wachlarz(m, h0);
  }

  // ---- sruby skladanej felgi --------------------------------------------------------------------------
  // Sruby imbusowe z lbem walcowym (proporcje ISO 4762: leb 1.5 M x M, gniazdo 0.8 M) na czole pierscienia; dla wersji trzyczesciowej
  // dodatkowo nakretki i konce gwintu z tylu. Kazda sruba to osobna zamknieta bryla lekko wpuszczona w pierscien.
  // Stopnie rantu od ramion (zOd) do krawedzi: [{ r = promien wewnetrzny, a, b = od ktorej do ktorej wysokosci }]. Najglebszy jest najwezszy, brak miejsca = [].
  function stopnieRantu(p, H, GR, zOd, hw) {
    const n = Math.min(8, p.stopnie | 0), D = hw - zOd, rs = rOut(H, hw) - GR, out = [];
    if (p._rc || n < 1 || !(D > 2 + 2 * n)) return out;
    const h = Math.max(0.3, Math.min(p.stopien_wys, rs * 0.35 / n));
    for (let k = 0; k < n; ++k) {
      const a = zOd + D * k / n, b = zOd + D * (k + 1) / n;
      let r = rs; for (let i = 0; i <= 8; ++i) r = Math.min(r, rOut(H, a + (b - a) * i / 8) - GR);
      out.push({ r: r - (n - k) * h, a, b, sk: Math.min(h * 0.4, D / n * 0.3) });
    }
    return out;
  }
  function buildBolts(m, p, H, GR, za, zb, hw) {
    const M = Math.max(1, p.sruby_m), typ = p.sruby_typ | 0, ns = Math.max(8, p._sruby_seg || 20);
    const wys = Math.max(0.15, Math.min(1, p.sruby_wyst / 100)) * M;
    let zew = 1e9;
    for (let k = 0; k <= 4; ++k) zew = Math.min(zew, rOut(H, zb + wys * k / 4));
    zew -= GR;
    for (const s of stopnieRantu(p, H, GR, zb - 1, hw)) if (s.a < zb + wys) zew = Math.min(zew, s.r - 0.3);   // sruby zostaja przed rantem
    const wew = rOut(H, zb) - GR - p.pierscien_grub, miejsce = zew - wew;
    if (!(miejsce > 3)) return 0;
    const rh = Math.min(0.75 * M, miejsce / 2 - 0.4), sk = rh / (0.75 * M);   // za duza sruba jest zmniejszana do szerokosci czola
    const rb = wew + rh + 0.4 + (miejsce - 2 * rh - 0.8) * Math.max(0, Math.min(100, p.sruby_poz)) / 100;
    const gr = Math.max(1, Math.min(6, p.sruby_grupa | 0)), minKat = 2 * Math.asin(Math.min(1, (rh + 0.25) / rb));
    const kg = Math.max(minKat, p.sruby_grupa_kat * PI / 180);
    const grup = Math.max(1, Math.min(Math.round(Math.max(1, p.sruby_liczba) / gr), Math.floor(2 * PI / ((gr - 1) * kg + minKat) + 1e-9)));
    let ile = 0;
    for (let g = 0; g < grup; ++g) for (let k = 0; k < gr; ++k) {
      const a = p.sruby_kat0 * PI / 180 + 2 * PI * g / grup + (k - (gr - 1) / 2) * kg, cx = rb * Math.cos(a), cy = rb * Math.sin(a);
      const z0 = zb - Math.min(1, (zb - za) / 4), z1 = zb + wys, zg = z1 - Math.max(0.3, Math.min(0.5 * M, wys * 0.7));
      imbus(m, cx, cy, a, M, sk, rh, z0, z1, zg, ns);
      if (typ === 2) {  // tyl: nakretka szesciokatna i koniec gwintu
        const lo = rOut(H, za) - GR - p.pierscien_grub, hi = rOut(H, za) - GR, rn = 1.6 * M * sk / 2 / Math.cos(PI / 6);
        const r2 = Math.max(lo + rn, Math.min(hi - rn * 0.9, rb)), bx = r2 * Math.cos(a), by = r2 * Math.sin(a), nz = za - 0.8 * M * sk;
        const n0 = naZ(m, kolo(bx, by, rn, a, 6), za + 0.5), n1 = naZ(m, kolo(bx, by, rn, a, 6), nz);
        wachlarz(m, n0); sciana(m, n0, n1); wachlarz(m, n1);
        const g0 = naZ(m, kolo(bx, by, M * sk / 2, a, Math.max(8, ns >> 1)), nz + 0.5), g1 = naZ(m, kolo(bx, by, M * sk / 2, a, Math.max(8, ns >> 1)), nz - 0.3 * M * sk);
        wachlarz(m, g0); sciana(m, g0, g1); wachlarz(m, g1);
      }
      ++ile;
    }
    return ile;
  }

  // ---- dodatki: rant schodkowy, dekielek, beadlock ---------------------------------------------------------
  // Bryla obrotowa zamknieta na osi: prof = [r, z] od spodu do gory, na koncu srodek na wysokosci zSr. segm = 6 daje szesciokat.
  function bryla(m, prof, zSr, segm, kat0) {
    const ring = prof.map((q) => naZ(m, kolo(0, 0, q[0], kat0, segm), q[1]));
    wachlarz(m, ring[0]);
    for (let i = 0; i + 1 < ring.length; ++i) sciana(m, ring[i], ring[i + 1]);
    const o = m.v(0, 0, zSr), g = ring[ring.length - 1];
    for (let i = 0; i < segm; ++i) m.tri(o, g[i], g[(i + 1) % segm]);
  }
  // Schody po wewnetrznej stronie obreczy, od ramion (zOd) do rantu. Najglebszy stopien jest najwezszy.
  function buildRant(m, p, H, GR, zOd, hw, segm) {
    const st = stopnieRantu(p, H, GR, zOd, hw), D = hw - zOd, zew = [], wew = [];
    if (!st.length) return false;
    const k0 = Math.max(6, Math.floor(D / 4));
    for (let i = 0; i <= k0; ++i) { const z = zOd + D * i / k0; zew.push([rOut(H, z) - GR * 0.5, z]); }
    for (const s of st) wew.push([s.r, s.a], [s.r, s.b - s.sk]);
    revolve(m, zew.concat(wew.reverse()), segm);
    return true;
  }
  // ---- dekielki: wymiary ------------------------------------------------------------------------------------
  // Wszystkie wymiary w mm (srednice jako srednice). 0 w ustawieniach = "auto": wartosc z proporcji dekielka.
  // Zwraca wartosci, ktorych uzyje generator; kreator pokazuje je przy suwakach ustawionych na auto.
  function wymiaryDekielka(p) {
    const { cr, rb, rb0, Rin, zfront } = wymiaryPiasty(p), typ = p.dekielek | 0;
    const max = typ > 2 ? Rin - 1 : rb - cr - 1, dom = typ <= 4 ? rb0 + 4 : typ === 7 ? Math.max(rb0 + 8, rb - cr * 0.5) : max;
    const R = Math.max(rb0 + 1, Math.min(max, p.dekielek_sr > 0 ? p.dekielek_sr / 2 : dom)), wys = Math.max(1, p.dekielek_wys);
    const e = { dekielek_sr: 2 * R };
    const a = (k, v) => { e[k] = p[k] > 0 ? p[k] : v; return e[k]; };
    const nakr = 2 * R * Math.max(30, Math.min(100, p.dekielek_nakr)) / 100;
    if (typ === 1) {
      const g = a('dk1_wgl', Math.min(2.5, wys * 0.4));
      a('dk1_obw_sr', 1.68 * R); a('dk1_guz_sr', R); a('dk1_guz_wys', 0.15 * g);
    } else if (typ === 2) {
      const sr = a('dk2_sr', 1.56 * R), k = Math.min(p.dk2_kryza, wys * 0.4), c = Math.max(0.2, Math.min(p.dk2_faza, (Math.max(1, wys - k)) * 0.4, sr * 0.15));
      a('dk2_otw_sr', 0.55 * sr); a('dk2_wgl', c);
    } else if (typ === 3 || typ === 4) {
      a('dk3_ile', typ === 3 ? 3 : 2); a('dk3_rozp', 2.64 * R); a('dk3_szer', 0.8 * R); a('dk3_koniec', 0.5 * R);
      a('dk3_nasada_sr', 0.4 * R); a('dk3_korpus_sr', 1.24 * R); a('dk3_czub_sr', R);
    } else if (typ === 5) {
      const n = Math.max(3, Math.min(72, a('dk5_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 20) | 0));
      e.dk5_ile = n;
      const D = a('dk5_gleb', Math.max(1.2, R * 0.055)), kol = a('dk5_kol_sr', 1.43 * R);
      const od = a('dk5_od_sr', kol + 0.034 * R), ddo = a('dk5_do_sr', 1.9 * R), pitch = (od + ddo) / 2 * PI / n;
      a('dk5_zebro', Math.max(0.4, Math.min(0.03 * R, pitch * 0.2))); a('dk5_sciana', 0.05 * R); a('dk5_zaokr_kom', 0.013 * R);
      a('dk5_rowek', 0.4 * D); a('dk5_walek', 1.05 * D); a('dk5_fala_gl', 0.038 * R); a('dk5_fala_ile', n);
      const nsr = a('dk5_nakr_sr', nakr);
      a('dk5_pier', 0.09 * nsr); a('dk5_kryzka', 1.2); a('dk5_plak_wys', Math.max(1, p.dekielek_logo * 0.08));
      a('dk5_sruby_sr', kol - 0.14 * R); a('dk5_sruby_m', Math.max(2.5, 0.07 * R));
    } else if (typ === 6) {
      // z kolkami nakretka z kolnierzem miesci sie wewnatrz okregu srub, tak zeby kolki bylo widac
      const { hr } = wymiaryPiasty(p), n = Math.max(3, a('dk6_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 6) | 0), sr = a('dk6_sr', p.dk6_kolki ? Math.max(30, Math.min(nakr, 2 * (rb - hr - 2) / 1.16)) : nakr);
      e.dk6_ile = n;
      a('dk6_gleb', 0.065 * sr); a('dk6_szer', 0.36 * PI * sr / n); a('dk6_pin', 2 * Math.max(1.5, 0.035 * sr));
    } else if (typ === 7) {
      a('dk7_sr', 1.72 * R);
    } else if (typ === 8) {
      a('dk8_ile', p.dekielek_ile > 0 ? Math.max(3, p.dekielek_ile) : 8); a('dk8_rs_sr', 1.52 * R);
      const M = a('dk8_m', Math.max(3, Math.min(8, R * 0.09)));
      a('dk8_zeb_szer', 0.9 * M); a('dk8_zeb_do_sr', 1.8 * R);
    } else if (typ === 9) {
      const n = Math.max(3, a('dk9_ile', p.dekielek_ile > 0 ? p.dekielek_ile : 14) | 0), r1 = a('dk9_do_sr', 1.92 * R) / 2;
      e.dk9_ile = n;
      a('dk9_od_sr', 0.84 * R); a('dk9_szer', PI * r1 / n); a('dk9_wys_konc', 0.35 * wys); a('dk9_obw', 0.07 * R); a('dk9_obw_wys', Math.max(2, 0.3 * wys)); a('dk9_kop_sr', 0.92 * R);
    }
    return { typ, R, rb0, wys, zfront, e };
  }
  // ---- dekielki: narzedzia ----------------------------------------------------------------------------------
  // Promien wielokata foremnego o zaokraglonych rogach w kierunku th (rog na kacie 0, R = promien ostrego rogu, rc = promien rogu).
  function rogi(R, n, rc) {
    const h = PI / n, ap = R * Math.cos(h), c = Math.max(0, Math.min(rc, ap * 0.9)), d = (ap - c) / Math.cos(h), ft = Math.atan2(c * Math.sin(h), d + c * Math.cos(h));
    return (th) => {
      let f = th % (2 * h); if (f < 0) f += 2 * h; if (f > h) f = 2 * h - f;
      if (f >= ft) return ap / Math.cos(h - f);
      const s = d * Math.sin(f);
      return d * Math.cos(f) + Math.sqrt(Math.max(0, c * c - s * s));
    };
  }
  // Korpus dekielka: obrys f(th) w N punktach, scianka z0..h z faza i zwezeniem, wyoblone czolo i gniazdo na logo w srodku.
  function korpus(m, N, a0, f, o) {
    const th = [], r = []; let mn = 1e9;
    for (let i = 0; i < N; ++i) { th.push(a0 + 2 * PI * i / N); r.push(f(2 * PI * i / N)); mn = Math.min(mn, r[i]); }
    const s = 1 - o.zbiez / 100, faza = Math.max(0, Math.min(o.faza, o.h - o.z0 - 1.5, mn * s * 0.25));
    const wyp = Math.max(o.wyp, -(o.h - o.z0 - 2)), zt = o.h + wyp;
    const ri = Math.max(0.5, Math.min(Math.max(o.logo / 2, mn * 0.12), mn * s * 0.8 - faza));
    const pierscien = (rr, z) => naZ(m, th.map((a, i) => [rr(i) * Math.cos(a), rr(i) * Math.sin(a)]), z);
    let prev = pierscien((i) => r[i], o.z0); wachlarz(m, prev);
    const dalej = (nast) => { sciana(m, prev, nast); prev = nast; };
    dalej(pierscien((i) => r[i], o.h - faza));
    dalej(pierscien((i) => r[i] * s - faza, o.h));
    for (let k = 1; k <= 6; ++k) { const u = k / 6, v = 1 - (1 - u) * (1 - u); dalej(pierscien((i) => (1 - u) * (r[i] * s - faza) + u * ri, o.h + wyp * v)); }
    let dno = zt;
    if (o.logo > 0) { dno = Math.max(o.z0 + 1, zt - o.logoGl); dalej(pierscien(() => ri, dno)); }
    const c = m.v(0, 0, dno);
    for (let i = 0; i < N; ++i) m.tri(c, prev[i], prev[(i + 1) % N]);
    // wysokosc czola na promieniu x (dla srub i zeber)
    const czolo = (x) => { const zew = mn * s - faza, u = Math.max(0, Math.min(1, (zew - x) / Math.max(zew - ri, 0.01))); return o.h + wyp * (1 - (1 - u) * (1 - u)); };
    return { ri, zt, faza, czolo };
  }
  // Pierscien o dowolnym obrysie: a = obrys zewnetrzny, b = wewnetrzny (tyle samo punktow).
  function wieniec(m, a, b, z0, z1) {
    const a0 = naZ(m, a, z0), a1 = naZ(m, a, z1), b1 = naZ(m, b, z1), b0 = naZ(m, b, z0);
    sciana(m, a0, a1); sciana(m, a1, b1); sciana(m, b1, b0); sciana(m, b0, a0);
  }
  // Listwa od promienia r0 do r1 (zebro, lopatka): kat a0 + skret * s, szerokosc w(s), spod zb(s), wierzch zt(s).
  function listwa(m, a0, r0, r1, k, skret, w, zb, zt) {
    const ring = [];
    for (let j = 0; j <= k; ++j) {
      const s = j / k, r = r0 + (r1 - r0) * s, a = a0 + skret * s, C = Math.cos(a), S = Math.sin(a), d = w(s) / 2, z0 = zb(s), z1 = zt(s);
      ring.push([[-d, z0], [d, z0], [d, z1], [-d, z1]].map((q) => m.v(r * C - q[0] * S, r * S + q[0] * C, q[1])));
    }
    for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
    wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
  }
  // Maly walec poza srodkiem kola (leb zawleczki).
  function bryla2(m, x, y, r, z0, z1, ns) {
    const q = kolo(x, y, r, 0, ns), a = naZ(m, q, z0), b = naZ(m, q, z1);
    wachlarz(m, a.slice().reverse()); sciana(m, a, b); wachlarz(m, b);
  }
  // ---- dekielek 5: wieniec z komorek i nakretka --------------------------------------------------------------
  // Glebokosc wielokata wypuklego (wierzcholki przeciwnie do ruchu wskazowek) w punkcie (u, v): > 0 w srodku.
  // Miekkie minimum o promieniu k zaokragla narozniki.
  function wewnatrz(w, u, v, k) {
    const d = []; let mn = 1e9;
    for (let i = 0; i < w.length; ++i) {
      const a = w[i], b = w[(i + 1) % w.length], x = b[0] - a[0], y = b[1] - a[1];
      const q = (x * (v - a[1]) - y * (u - a[0])) / Math.max(Math.sqrt(x * x + y * y), 1e-6);
      d.push(q); mn = Math.min(mn, q);
    }
    let suma = 0;
    for (const q of d) suma += Math.exp(-(q - mn) / k);
    return mn - k * Math.log(suma);
  }
  const gladko = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Obrys komorki: rzad od promienia a do b, polowa szerokosci na promieniu x to hw(x). Ksztalty: 0 pieciokat, 1 szesciokat,
  // 3 romb, 4 czworokat, 5 lza, 6 szczelina (2 = kolo, liczone osobno).
  function komorka(ksztalt, a, b, hw) {
    const h = b - a, c = (a + b) / 2;
    if (ksztalt === 1) { const g = b - 0.25 * h, d = a + 0.25 * h; return [[0, b], [-hw(g), g], [-hw(d), d], [0, a], [hw(d), d], [hw(g), g]]; }
    if (ksztalt === 3) return [[0, b], [-hw(c), c], [0, a], [hw(c), c]];
    if (ksztalt === 4) return [[hw(b), b], [-hw(b), b], [-hw(a), a], [hw(a), a]];
    if (ksztalt === 5) { const g = b - 0.3 * h; return [[0, a], [hw(g), g], [0.6 * hw(b), b], [-0.6 * hw(b), b], [-hw(g), g]]; }
    if (ksztalt === 6) { const w = 0.35 * hw(a); return [[w, b], [-w, b], [-w, a], [w, a]]; }
    const g = b - 0.31 * h;
    return [[0, b], [-hw(g), g], [-hw(a), a], [hw(a), a], [hw(g), g]];
  }
  // Wieniec: jedna rzezbiona powierzchnia. z0 = spod, top = grzbiety zeber.
  function wieniecKomorki(m, p, R, z0, top, e) {
    const n = e.dk5_ile, S = 2 * PI / n, tg = Math.tan(S / 2), D = Math.min(e.dk5_gleb, R * 0.25), rows = Math.max(1, Math.min(4, p.dk5_rzedy | 0));
    const rk = Math.max(0.3 * R, Math.min(0.85 * R, e.dk5_kol_sr / 2));
    const fala = p.dk5_fala ? Math.min(e.dk5_fala_gl, 0.15 * R) : 0, fn = Math.max(3, e.dk5_fala_ile | 0);
    const rdo = Math.max(rk + 2.5, Math.min(R - 0.5, e.dk5_do_sr / 2)), rod = Math.max(rk + 0.3, Math.min(rdo - 2, e.dk5_od_sr / 2));
    const zebro = e.dk5_zebro, sc = Math.max(0.3, e.dk5_sciana), k = Math.max(0.05, e.dk5_zaokr_kom), rowek = Math.min(e.dk5_rowek, D);
    const h = (rdo - rod) / rows, obr = p.dk5_obrot_kom * PI / 180, ksztalt = p.dk5_ksztalt | 0;
    const rzedy = [];
    for (let j = 0; j < rows; ++j) {
      const a = rod + j * h + (j ? zebro / 2 : 0), b = rod + (j + 1) * h - (j < rows - 1 ? zebro / 2 : 0), c = (a + b) / 2;
      const hw = (x) => x * tg - zebro / 2;
      if (hw(a) < 0.15 || b - a < 0.4) continue;
      rzedy.push({ c, off: p.dk5_przes && j % 2 ? S / 2 : 0, w: ksztalt === 2 ? null : komorka(ksztalt, a, b, hw), r: Math.min((b - a) / 2, hw(c)) });
    }
    const P = (x) => x * tg;
    const brzeg = [[0, rdo - 0.043 * R], [0.4 * P(rdo), rdo], [0.62 * P(rdo + 0.11 * R), rdo + 0.11 * R], [-0.62 * P(rdo + 0.11 * R), rdo + 0.11 * R], [-0.4 * P(rdo), rdo]];
    const wys = (r, th) => {
      if (r < rk) {   // kolnierz: dno, walek, przejscie do zeber
        const walek = gladko(rk - 0.075 * R, rk - 0.04 * R, r) * (1 - gladko(rk - 0.02 * R, rk, r));
        return top - 0.8 * D + 0.8 * D * gladko(rk - 0.015 * R, rk, r) + e.dk5_walek * walek;
      }
      if (!p.dekielek_ozdoba) return top;
      let d = -1e9;
      for (const q of rzedy) {
        const f = th - q.off - S * Math.floor((th - q.off) / S + 0.5);
        let u = r * Math.sin(f), v = r * Math.cos(f);
        if (obr !== 0) { const C = Math.cos(obr), Sn = Math.sin(obr), x = u, y = v - q.c; u = x * C + y * Sn; v = q.c - x * Sn + y * C; }
        d = Math.max(d, q.w ? wewnatrz(q.w, u, v, k) : q.r - Math.sqrt(u * u + (v - q.c) * (v - q.c)));
      }
      if (p.dk5_rzad) {
        const f = th - S * (Math.floor(th / S) + 0.5);
        d = Math.max(d, wewnatrz(brzeg, r * Math.sin(f), r * Math.cos(f), k));
      }
      if (d >= 0) return top - D * gladko(-0.24 * sc, 0.76 * sc, d);
      return top - rowek * gladko(0.16 * sc, 0.4 * sc, -d);
    };
    const gest = p.dk5_jakosc === 0 ? 0.65 : p.dk5_jakosc === 2 ? 1.3 : 1;
    const NA = n * Math.max(6, Math.ceil(Math.max(480, Math.min(1200, n * 40)) * gest / n)), NR = Math.round(Math.max(60, Math.min(130, 46 + 26 * rows)) * gest);
    const r0 = Math.max(0.15 * R, rk - 0.155 * R), rmax = (th) => R - fala * (1 - Math.abs(Math.cos(th * fn / 2 + PI / 4)));
    const ring = [], zs = [];
    for (let j = 0; j <= NR; ++j) {
      const q = [], qz = [];
      for (let i = 0; i < NA; ++i) {
        const th = 2 * PI * i / NA, r = r0 + (rmax(th) - r0) * j / NR;
        const z = j === NR ? top - D * 0.9 : wys(r, th);
        q.push(m.v(r * Math.cos(th), r * Math.sin(th), z)); qz.push(z);
      }
      ring.push(q); zs.push(qz);
    }
    const c = m.v(0, 0, top - D * 0.8);
    for (let i = 0; i < NA; ++i) m.tri(c, ring[0][i], ring[0][(i + 1) % NA]);
    for (let j = 0; j < NR; ++j) for (let i = 0; i < NA; ++i) {   // przekatna wzdluz zebra, bez schodkow
      const l = (i + 1) % NA, a = ring[j][i], b = ring[j + 1][i], c2 = ring[j + 1][l], d = ring[j][l];
      if (Math.abs(zs[j][i] - zs[j + 1][l]) <= Math.abs(zs[j + 1][i] - zs[j][l]) + 1e-9) { m.tri(a, b, c2); m.tri(a, c2, d); }
      else { m.tri(a, b, d); m.tri(b, c2, d); }
    }
    const spod = [];
    for (let i = 0; i < NA; ++i) { const th = 2 * PI * i / NA, r = rmax(th); spod.push(m.v(r * Math.cos(th), r * Math.sin(th), z0)); }
    sciana(m, ring[NR], spod);
    const o = m.v(0, 0, z0);
    for (let i = 0; i < NA; ++i) m.tri(o, spod[(i + 1) % NA], spod[i]);
    // wysokosc powierzchni (dla srub)
    return (r, th) => wys(r, th);
  }
  // Nakretka: obrys wielokata, faza mocniejsza na rogach, czolo z kolnierzykiem, srodek: 0 gniazdo na logo, 1 otwor z gwintem, 2 plakietka.
  function nakretkaKomorki(m, p, z0, h0, e) {
    const boki = Math.max(3, Math.min(16, p.dk5_boki | 0)), N = boki * Math.max(8, Math.ceil(96 / boki)), Rn = e.dk5_nakr_sr / 2;
    const f = rogi(Rn, boki, p.dekielek_zaokr), th = [], r = [], kat = p.dk5_nakr_obrot * PI / 180;
    let ap = 1e9;
    for (let i = 0; i < N; ++i) { const a = 2 * PI * i / N; th.push(a + kat); r.push(f(a)); ap = Math.min(ap, r[i]); }
    const s = 1 - p.dekielek_zbiez / 100, h = Math.max(h0, z0 + 3), faza = Math.max(0.4, Math.min(p.dekielek_faza, ap * s * 0.25, (h - z0 - 1) * 0.8));
    const rc = ap * s - faza * 0.4, wyp = Math.max(p.dekielek_wypuk, -(h - z0 - 2)), zt = h + wyp;
    const srodek = p.dk5_srodek | 0;
    const ri = Math.max(0.5, Math.min(Math.max(p.dekielek_logo / 2, ap * 0.2), rc * 0.82));
    const rk = ri + Math.max(0.4, Math.min(e.dk5_pier, (rc - ri) * 0.9)), lip = Math.max(0.2, Math.min(e.dk5_kryzka, (rk - ri) * 0.5));
    const pierscien = (rr, z) => { const q = []; for (let i = 0; i < N; ++i) q.push(m.v(rr(i) * Math.cos(th[i]), rr(i) * Math.sin(th[i]), z(i))); return q; };
    let prev = pierscien((i) => r[i], () => z0); wachlarz(m, prev);
    const dalej = (q) => { sciana(m, prev, q); prev = q; };
    const kolem = (rr, z) => dalej(pierscien(() => rr, () => z));
    const bok = (i) => Math.max(z0 + 0.5, h - Math.max(faza * 0.3, (r[i] * s - rc) * 0.75));
    dalej(pierscien((i) => r[i] * s, bok));
    kolem(rc, h);
    for (let j = 1; j <= 5; ++j) { const u = j / 5, v = 1 - (1 - u) * (1 - u); kolem((1 - u) * rc + u * rk, h + wyp * v); }
    kolem(rk - lip * 0.5, zt + lip);
    kolem(ri + lip * 0.3, zt + lip);
    let dno = zt, zc = zt;
    if (srodek === 1) {   // otwor do samego spodu, na scianie zwoje gwintu
      dno = z0 + 1; zc = dno;
      kolem(ri, zt);
      const zwoje = Math.max(0, Math.min(8, p.dk5_gwint | 0)), gl = zt - dno, rw = ri * 0.9;
      for (let j = 0; j < zwoje; ++j) { const za = zt - gl * (j + 0.35) / (zwoje + 0.5), skok = gl / (zwoje + 0.5) * 0.3; kolem(ri, za + skok); kolem(rw, za); kolem(ri, za - skok); }
      kolem(ri * 0.82, dno);
    } else if (srodek === 2 && p.dekielek_logo > 0) {   // wypukla plakietka w plytkim rowku
      const zp = Math.max(z0 + 1, zt - Math.min(p.dekielek_logo_gl, 1.5));
      kolem(ri, zt); kolem(ri, zp); kolem(ri * 0.93, zp);
      for (let j = 1; j <= 6; ++j) { const u = j / 6; kolem(ri * 0.93 * Math.cos(u * PI / 2 * 0.94), zp + e.dk5_plak_wys * Math.sin(u * PI / 2)); }
      zc = zp + e.dk5_plak_wys * 1.02;
    } else if (p.dekielek_logo > 0) { dno = Math.max(z0 + 1, zt - p.dekielek_logo_gl); zc = dno; kolem(ri, zt); kolem(ri, dno); }
    else kolem(ri, zt);
    const c = m.v(0, 0, zc);
    for (let i = 0; i < N; ++i) m.tri(c, prev[i], prev[(i + 1) % N]);
  }
  // ---- dekielki: wszystkie typy ------------------------------------------------------------------------------
  // Obrot calego dekielka i zapamietanie, ktore trojkaty do niego naleza (podglad w dwoch kolorach, eksport samego dekielka).
  function buildDekielek(m, p, segm) {
    const od = m.p.length, f0 = m.f.length, nakr = ksztaltDekielka(m, p, segm);
    if (p.dekielek_obrot) {
      const a = p.dekielek_obrot * PI / 180, c = Math.cos(a), s = Math.sin(a);
      for (let i = od; i < m.p.length; ++i) { const q = m.p[i], x = q[0], y = q[1]; q[0] = x * c - y * s; q[1] = x * s + y * c; }
    }
    return { od: f0, nakr: nakr === undefined ? m.f.length : nakr, koniec: m.f.length };
  }
  // 1 okragly, 2 kolnierz z nakretka (nigdy nie wchodza na gniazda srub), 3 / 4 nakretka motylkowa, 5 komorki z nakretka,
  // 6 centerlock, 7 wysoki walec, 8 plaski na sruby, 9 turbofan. Zwraca miejsce w m.f, od ktorego zaczyna sie nakretka / srodek.
  function ksztaltDekielka(m, p, segm) {
    const { typ, R, rb0, wys, zfront, e } = wymiaryDekielka(p);
    const zr = zfront(R), z0 = Math.min(zfront(rb0), zr) - 3;
    if (typ <= 4) {
      const ns = Math.max(24, Math.min(96, segm));
      if (typ > 2) {
        const z1 = zr + wys * 0.25, z2 = zr + Math.max(3, wys), c = Math.min(3, (z2 - z1) * 0.3);
        const szyja = Math.min(e.dk3_korpus_sr / 2, R - 1.5), czub = Math.max(c + 0.5, Math.min(e.dk3_czub_sr / 2, szyja - 0.5));
        bryla(m, [[R, z0], [R, z1 - 1], [R - 1, z1], [szyja, z1 + (z2 - z1) * 0.35], [czub, z2 - c], [czub - c, z2]], z2 - c * 0.5, ns, 0);
        const skrz = m.f.length, r0 = e.dk3_nasada_sr / 2;
        skrzydelka(m, Math.max(2, Math.min(8, e.dk3_ile | 0)), r0, Math.max(r0 + 2, e.dk3_rozp / 2), z1 + (z2 - z1) * 0.1, z2 - c * 0.6, e.dk3_szer, e.dk3_koniec);
        return skrz;
      }
      if (typ === 2) {
        const k = Math.min(p.dk2_kryza, wys * 0.4), z1 = zr + k, z2 = Math.max(z1 + 1, zr + wys), boki = Math.max(3, Math.min(16, p.dk2_boki | 0));
        const rn = Math.min(e.dk2_sr / 2, R - 0.5), c = Math.max(0.2, Math.min(p.dk2_faza, (z2 - z1) * 0.4, rn * 0.3));
        const ri = Math.max(1, Math.min(e.dk2_otw_sr / 2, rn - c - 0.5)), g = Math.min(e.dk2_wgl, z2 - z0 - 1);
        bryla(m, [[R, z0], [R, z1 - k * 0.4], [R - k * 0.4, z1]], z1, ns, 0);
        const nakretka = m.f.length;
        bryla(m, [[rn, z1 - 0.5], [rn, z2 - c], [rn - c, z2], [ri, z2], [ri * (10 / 11), z2 - g]], z2 - g, boki, PI / boki);
        return nakretka;
      }
      const z1 = zr + wys, c = Math.max(0.2, Math.min(p.dk1_faza, wys * 0.4)), g = Math.min(e.dk1_wgl, wys + 1.5);
      const ro = Math.min(e.dk1_obw_sr / 2, R - c - 0.01 * R), rs = Math.max(0.5, Math.min(e.dk1_guz_sr / 2, ro - 0.06 * R));
      bryla(m, [[R, z0], [R, z1 - c], [R - c, z1], [ro, z1], [ro - 0.04 * R, z1 - g], [rs, z1 - g * 0.55]], z1 - g * 0.55 + e.dk1_guz_wys, ns, 0);
      return undefined;
    }
    const zp = Math.max(zr, zfront(rb0)) + 2, ns = Math.max(48, Math.min(96, segm)), ozd = !!p.dekielek_ozdoba;
    const o = (z, h, zbiez, logo) => ({ z0: z, h, zbiez, faza: p.dekielek_faza, wyp: p.dekielek_wypuk, logo: logo === undefined ? p.dekielek_logo : logo, logoGl: p.dekielek_logo_gl });
    const plyta = () => bryla(m, [[R, z0], [R, zp - 1], [R - Math.min(1, R * 0.2), zp]], zp, ns, 0);
    if (typ === 5) {
      const D = Math.min(e.dk5_gleb, R * 0.25), top = zp + D, pow = wieniecKomorki(m, p, R, z0, top, e);
      const sruby = Math.max(0, Math.min(72, p.dk5_sruby | 0)), nakretka = [];
      if (sruby > 0) {
        const M = e.dk5_sruby_m, rh = 0.75 * M, rs = Math.max(rh + 1, Math.min(R - rh - 0.5, e.dk5_sruby_sr / 2));
        const ile = Math.min(sruby, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.3) / rs))));
        for (let i = 0; i < ile; ++i) {
          const a = 2 * PI * (i + 0.5) / ile, z = Math.max(pow(rs, a), top - D);
          imbus(m, rs * Math.cos(a), rs * Math.sin(a), a, M, 1, rh, z - 2, z + 0.55 * M, z + 0.16 * M, 16);
        }
      }
      nakretka.push(m.f.length);
      nakretkaKomorki(m, p, top - D * 1.6, top - D * 0.8 + wys, e);
      return nakretka[0];
    }
    if (typ === 6) {   // bez plyty pod spodem: nakretka siedzi wprost na piascie, obok widac kolki napedowe
      const Rn = Math.min(e.dk6_sr / 2, R / 1.16), a = zfront(rb0), b = zfront(Rn * 1.16);
      const nakretka = m.f.length;
      centerlock(m, p, Math.min(a, b) - 2, Math.max(a, b) + Math.max(6, wys), Rn, e, ozd);
      return nakretka;
    }
    if (typ === 7) {
      plyta();
      const nakretka = m.f.length, rw = Math.min(e.dk7_sr / 2, R), k = korpus(m, ns, 0, () => rw, o(zp - 0.5, zp + wys, p.dekielek_zbiez)), pion = wys - k.faza;
      const pas = p.dk7_pas_grub, ile = Math.max(0, Math.min(p.dk7_pasy | 0, Math.floor(pion / (pas + 0.5))));
      for (let i = 0; i < ile; ++i) {
        const zz = zp + pion * (i + 1) / (ile + 1) - pas / 2;
        wieniec(m, kolo(0, 0, rw + p.dk7_pas_wyst, 0, ns), kolo(0, 0, rw - 0.5, 0, ns), zz, zz + pas);
      }
      return nakretka;
    }
    if (typ === 8) {
      const k = korpus(m, ns, 0, () => R, o(z0, Math.max(z0 + 2, zr + wys), 0));
      const nakretka = m.f.length, n = Math.max(3, Math.min(48, e.dk8_ile | 0)), M = e.dk8_m, rh = 0.75 * M, rs = Math.max(rh + 1, Math.min(R - rh - 0.5, e.dk8_rs_sr / 2));
      const ileSrub = Math.min(n, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.5) / rs))));
      for (let i = 0; i < ileSrub; ++i) {
        const a = 2 * PI * i / ileSrub, z = k.czolo(rs);
        imbus(m, rs * Math.cos(a), rs * Math.sin(a), a, M, 1, rh, z - 2, z + 0.55 * M, z + 0.16 * M, 16);
        const od = k.ri + 2, doR = Math.min(e.dk8_zeb_do_sr / 2, R - 0.5);
        if (ozd && doR - od > 4) listwa(m, a + PI / ileSrub, od, doR, 8, 0, () => e.dk8_zeb_szer, (s) => k.czolo(od + (doR - od) * s) - 2, (s) => k.czolo(od + (doR - od) * s) + p.dk8_zeb_wys);
      }
      return nakretka;
    }
    plyta();   // turbofan: tarcza, lopatki i srodkowa kopulka
    const n = Math.max(3, Math.min(60, e.dk9_ile)), r1 = Math.min(e.dk9_do_sr / 2, R), r0 = Math.max(1, Math.min(e.dk9_od_sr / 2, r1 - 3)), skret = p.dekielek_skret * PI / 180;
    const konc = Math.min(e.dk9_wys_konc, wys * 2);
    for (let i = 0; i < n; ++i) listwa(m, 2 * PI * i / n, r0, r1, 12, skret,
      (s) => Math.max(0.4, e.dk9_szer * (r0 + (r1 - r0) * s) / r1), () => zp - 0.5, (s) => zp + wys + (konc - wys) * s);
    if (ozd) wieniec(m, kolo(0, 0, R, 0, ns), kolo(0, 0, R - Math.min(e.dk9_obw, R * 0.4), 0, ns), zp - 0.5, zp + e.dk9_obw_wys);
    const nakretka = m.f.length;
    korpus(m, ns, 0, () => Math.min(e.dk9_kop_sr / 2, R), o(zp - 0.5, zp + wys, p.dekielek_zbiez));
    return nakretka;
  }
  // Skrzydelka nakretki motylkowej: n lap od promienia r0 do r1, zwezanych od w0 do w1, z zaokraglonym koncem lekko podniesionym do przodu.
  function skrzydelka(m, n, r0, r1, z0, z1, w0, w1) {
    const k = 14, D = z1 - z0;
    for (let i = 0; i < n; ++i) {
      const a = PI / 2 + 2 * PI * i / n, C = Math.cos(a), S = Math.sin(a), ring = [];
      for (let j = 0; j <= k; ++j) {
        const s = Math.sin(PI / 2 * j / k), e = Math.max(0, (s - 0.6) / 0.4), w = (w0 + (w1 - w0) * s) * Math.sqrt(1 - 0.97 * e * e), r = r0 + (r1 - r0) * s, zt = z1 + D * 0.35 * s * s, zb = z0 + D * 0.55 * s, c = Math.min(w * 0.3, (zt - zb) * 0.35);
        ring.push([[-w / 2, zb + c], [-w / 2 + c, zb], [w / 2 - c, zb], [w / 2, zb + c], [w / 2, zt - c], [w / 2 - c, zt], [-w / 2 + c, zt], [-w / 2, zt - c]].map((q) => m.v(r * C - q[0] * S, r * S + q[0] * C, q[1])));
      }
      for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
      wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
    }
  }
  // Beadlock: gruby pierscien przykrecony do zewnetrznego rantu. Zwraca liczbe srub.
  function buildBeadlock(m, ms, p, H, GR, hw, RF, segm) {
    const rs = rOut(H, hw) - GR, Ro = RF - 0.5, Ri = Math.max(RF * 0.5, Math.min(Ro - 6, RF - Math.max(6, p.beadlock_szer)));
    const zt = hw - 2, zp = hw + 7.4 + GR / 2 + 2.5, c = 2.5, w = Ro - Ri;
    const tyl = [[Math.max(Ri + 1, Math.min(rs + GR * 0.5, Ro - 2)), zt], [Ro, hw + 6]];
    revolve(m, [[Ri, zt], ...tyl, [Ro, zp - c], [Ro - c, zp], [Ri + c, zp], [Ri, zp - c]], segm);
    const M = Math.min(8, (w - 5) / 1.8), rh = 0.75 * M, rb = (Ro + Ri) / 2, ns = Math.max(8, p._sruby_seg || 20);
    if (!(M > 1.5) || (p.beadlock_sruby | 0) < 1) return 0;
    const n = Math.min(p.beadlock_sruby | 0, Math.floor(PI / Math.asin(Math.min(1, (rh + 0.5) / rb)))), wys = 0.55 * M;
    for (let i = 0; i < n; ++i) { const a = 2 * PI * i / n; imbus(ms, rb * Math.cos(a), rb * Math.sin(a), a, M, 1, rh, zp - 1, zp + wys, zp + wys * 0.3, ns); }
    return n;
  }

  // Plaska tarcza miedzy piasta a obrecza, z otworami.
  // Wymiary tarczy: zt / zb = przod i tyl przy piascie, C = wygiecie przy obreczy, dz(r) = o ile wyzej lezy tarcza na promieniu r.
  function wymiaryTarczy(p, H, GR, hw) {
    const zc = p.et + p.tarcza_z, half = Math.max(0.25, p.tarcza_grub / 2), zt = zc + half, zb = zc - half, rin = p.tarcza_r0, wyg = wygiecie(p);
    let C = p.tarcza_concave;
    if (C > 0) C = Math.max(0, Math.min(C, hw - 3 - zt)); else C = Math.min(0, Math.max(C, 3 - hw - zb));
    const rout = p.tarcza_d1 > 0 ? p.tarcza_d1 / 2 : Math.min(rOut(H, zt + C), rOut(H, zb + C)) - GR * 0.5;
    return { zt, zb, rin, rout, C, dz: (r) => (C === 0 ? 0 : C * wyg(Math.max(0, Math.min(1, (r - rin) / Math.max(1, rout - rin))))) };
  }
  // Dzieli trojkaty plaskiej siatki S = { p, t } tam, gdzie war(punkt) zmienia znak. par(A, B, fa, fb) = miejsce podzialu krawedzi AB (0..1) albo -1.
  // Krawedz wspolna dla dwoch trojkatow jest dzielona raz, wiec siatka zostaje szczelna.
  function tnijSiatke(S, war, par) {
    const f = Float64Array.from(S.p, war), nowe = new Map(), t = S.t, ileT = t.length;
    const srodek = (i, j) => {
      const a = Math.min(i, j), b = Math.max(i, j);
      if (!((f[a] > 0.02 && f[b] < -0.02) || (f[a] < -0.02 && f[b] > 0.02))) return -1;
      const k = a * 4194304 + b; let g = nowe.get(k);
      if (g === undefined) {
        const A = S.p[a], B = S.p[b], s = par(A, B, f[a], f[b]), d = Math.hypot(B[0] - A[0], B[1] - A[1]); g = -1;
        if (s * d > 0.02 && (1 - s) * d > 0.02) { g = S.p.length; S.p.push([A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s]); }
        nowe.set(k, g);
      }
      return g;
    };
    for (let i = 0; i < ileT; i += 3) {
      let a = t[i], b = t[i + 1], c = t[i + 2];
      if (!((f[a] > 0.02 || f[b] > 0.02 || f[c] > 0.02) && (f[a] < -0.02 || f[b] < -0.02 || f[c] < -0.02))) continue;
      let ab = srodek(a, b), bc = srodek(b, c), ca = srodek(c, a);
      const ile = (ab >= 0) + (bc >= 0) + (ca >= 0);
      if (!ile) continue;
      for (let k = 0; k < 2 && !(ab >= 0 && (ile === 1 || ca >= 0)); ++k) { [a, b, c] = [b, c, a]; [ab, bc, ca] = [bc, ca, ab]; }   // przeciety bok ab (przy dwoch: ab i ca)
      t[i] = a; t[i + 1] = ab; t[i + 2] = ile === 1 ? c : ca;   // pierwszy kawalek zostaje na miejscu trojkata, reszta idzie na koniec
      if (ile === 1) t.push(ab, b, c);
      else if (ile === 2) t.push(ab, b, c, ab, c, ca);
      else t.push(b, bc, ab, c, ca, bc, ab, bc, ca);
    }
  }
  // Zamienia przekatne pol tak, zeby trojkaty byly jak najmniej wydluzone (warunek Delaunaya). Brzegi i krawedzie stale(A, B) zostaja.
  function wyrownajSiatke(S, stala) {
    const p = S.p, t = S.t, n = t.length, kr = new Map(), opp = new Int32Array(n).fill(-1), kol = [];
    const nast = (e) => (e % 3 === 2 ? e - 2 : e + 1), pop = (e) => (e % 3 === 0 ? e + 2 : e - 1), klucz = (a, b) => Math.min(a, b) * 4194304 + Math.max(a, b);
    // opp = ta sama krawedz w sasiednim trojkacie, -1 = brzeg
    for (let e = 0; e < n; ++e) { const k = klucz(t[e], t[nast(e)]), o = kr.get(k); if (o === undefined) kr.set(k, e); else if (opp[o] < 0 && t[o] === t[nast(e)]) { opp[o] = e; opp[e] = o; kol.push(o); } }
    const kat = (o, a, b) => { const x = p[a][0] - p[o][0], y = p[a][1] - p[o][1], u = p[b][0] - p[o][0], v = p[b][1] - p[o][1], m = Math.hypot(x, y) * Math.hypot(u, v); return [(x * u + y * v) / m, Math.abs(x * v - y * u) / m]; };
    const lacz = (e, o) => { opp[e] = o; if (o >= 0) opp[o] = e; };
    for (let ile = 0; kol.length && ile < 20 * n;) {
      const e = kol.pop(), o = opp[e]; if (o < 0) continue;
      const a = t[e], b = t[nast(e)], c = t[pop(e)], d = t[pop(o)], [c1, s1] = kat(c, a, b), [c2, s2] = kat(d, a, b);
      if (!(s1 * c2 + c1 * s2 < -1e-7) || kr.has(klucz(c, d)) || (stala && stala(p[a], p[b]))) continue;
      const bc = opp[nast(e)], ca = opp[pop(e)], ad = opp[nast(o)], db = opp[pop(o)], T = e - e % 3, U = o - o % 3;
      t[T] = a; t[T + 1] = d; t[T + 2] = c; t[U] = d; t[U + 1] = b; t[U + 2] = c;   // a b c + b a d -> a d c + d b c
      lacz(T, ad); lacz(T + 1, U + 2); lacz(T + 2, ca); lacz(U, db); lacz(U + 1, bc);
      kr.delete(klucz(a, b)); kr.set(klucz(c, d), T + 1); kol.push(T, T + 2, U, U + 1); ++ile;
    }
  }
  // Linia prosta A x + B y = D, tylko po stronie kierunku (c, s) od srodka felgi.
  const tnijLinia = (S, A, B, D, c, s) => tnijSiatke(S, (q) => A * q[0] + B * q[1] - D, (P, Q, fa, fb) => { const t = fa / (fa - fb), x = P[0] + (Q[0] - P[0]) * t, y = P[1] + (Q[1] - P[1]) * t; return x * c + y * s > 0 ? t : -1; });
  // Promien od srodka felgi pod katem a. Tnie tylko krawedzie szersze niz 4 stopnie, waskie pola sa juz dosc male.
  const tnijPromieniem = (S, a) => { const c = Math.cos(a), s = Math.sin(a); tnijSiatke(S, (q) => q[1] * c - q[0] * s, (P, Q, fa, fb) => {
    const t = fa / (fa - fb), x = P[0] + (Q[0] - P[0]) * t, y = P[1] + (Q[1] - P[1]) * t, w = Math.abs(P[0] * Q[1] - P[1] * Q[0]), d = P[0] * Q[0] + P[1] * Q[1];
    return x * c + y * s > 0 && (d <= 0 || w > 0.07 * d) ? t : -1;
  }); };
  // Dzieli siatke okregami o promieniach R (rosnaco), wszystkimi naraz: kazdy trojkat staje sie pasem pol miedzy okregami.
  function tnijOkregami(S, R) {
    const f = S.p.map((q) => Math.hypot(q[0], q[1])), kr = new Map(), t = [];
    const punkty = (i, j) => {   // punkty podzialu krawedzi, od mniejszego promienia
      const a = Math.min(i, j), b = Math.max(i, j), k = a * 4194304 + b; let l = kr.get(k);
      if (l) return l;
      l = []; const A = S.p[a], B = S.p[b], dx = B[0] - A[0], dy = B[1] - A[1], u = dx * dx + dy * dy, v = A[0] * dx + A[1] * dy, od = Math.min(f[a], f[b]) + 0.02, doo = Math.max(f[a], f[b]) - 0.02;
      for (const r of R) if (r > od && r < doo) {
        const d = Math.sqrt(Math.max(0, v * v - u * (A[0] * A[0] + A[1] * A[1] - r * r))), s = (f[a] < f[b] ? -v + d : -v - d) / u;
        l.push(S.p.length); S.p.push([A[0] + dx * s, A[1] + dy * s]); f.push(r);
      }
      kr.set(k, l); return l;
    };
    for (let i = 0; i < S.t.length; i += 3) {
      let a = S.t[i], b = S.t[i + 1], c = S.t[i + 2];
      for (let k = 0; k < 2 && !(f[a] <= f[b] && f[a] <= f[c]); ++k) [a, b, c] = [b, c, a];   // a = najblizej srodka
      const P = f[b] <= f[c] ? [a, ...punkty(a, b), b, ...punkty(b, c), c] : [a, ...punkty(a, b), b], L = f[b] <= f[c] ? [a, ...punkty(a, c), c] : [a, ...punkty(a, c), c, ...punkty(c, b), b];
      let x = 0, y = 0;
      while (x + 1 < P.length || y + 1 < L.length) {
        const prawy = y + 1 >= L.length || (x + 1 < P.length && f[P[x + 1]] <= f[L[y + 1]]), n = prawy ? P[x + 1] : L[y + 1];
        if (L[y] !== P[x] && n !== L[y] && n !== P[x]) t.push(L[y], P[x], n);
        if (prawy) ++x; else ++y;
      }
    }
    S.t = t;
  }
  // Przetloczenia: ostre grzbiety (wys > 0) albo rowki (wys < 0) od piasty do obreczy, z lagodnymi bokami. h(x, y) = zmiana wysokosci.
  function przetloczenia(p, w) {
    const n = Math.max(0, Math.min(36, p.faldy | 0)), wys = p.faldy_wys, D = w.rout - w.rin, kier = [];
    const sp = n > 2 ? Math.tan(PI / n) : 1e9, s0 = Math.max(0.5, Math.min(p.faldy_szer / 2, w.rin * sp)), s1 = Math.max(0.5, Math.min(p.faldy_szer2 / 2, w.rout * sp));   // sasiednie nie nachodza na siebie
    if (wys !== 0) for (let i = 0; i < n; ++i) { const a = p.faldy_kat0 * PI / 180 + 2 * PI * i / n; kier.push([Math.cos(a), Math.sin(a)]); }
    const tnij = (S) => {
      for (const [c, s] of kier) {
        tnijLinia(S, -s, c, 0, c, s);
        for (const u of [1 / 3, 2 / 3, 1]) for (const zn of [1, -1]) { const m = zn * u * (s1 - s0) / D; tnijLinia(S, -s - m * c, c - m * s, zn * u * s0 - m * w.rin, c, s); }
      }
    };
    // krawedz lezaca na linii ciecia: musi zostac, bo na niej lamie sie powierzchnia
    const stala = (A, B) => {
      for (const [c, s] of kier) {
        const la = A[0] * c + A[1] * s, lb = B[0] * c + B[1] * s, sa = s0 + (s1 - s0) * (la - w.rin) / D, sb = s0 + (s1 - s0) * (lb - w.rin) / D; if (!(la > 0 && lb > 0 && sa > 0.1 && sb > 0.1)) continue;
        const ya = A[1] * c - A[0] * s, yb = B[1] * c - B[0] * s;
        for (let i = -3; i <= 3; ++i) if (Math.abs(ya - sa * i / 3) < 0.05 && Math.abs(yb - sb * i / 3) < 0.05) return true;
      }
      return false;
    };
    const h = (x, y) => {
      let m = 0;
      for (const [c, s] of kier) { const l = x * c + y * s, sz = s0 + (s1 - s0) * (l - w.rin) / D; if (l > 0 && sz > 0.1) m = Math.max(m, 1 - Math.abs(y * c - x * s) / sz); }
      return wys * m * m;
    };
    return { kier, tnij, stala, h: kier.length ? h : () => 0 };
  }
  // Obwodka otworu: osobny zaokraglony walek dookola krawedzi, front(x, y) = wysokosc przodu tarczy.
  function obwodka(m, pts, szer, wys, front, wgl) {
    const n = pts.length, zn = area2(pts) > 0 ? 1 : -1, prof = [[-0.8, -wgl], [-0.8, wys * 0.6], [szer * 0.3, wys], [szer * 0.65, wys], [szer, wys * 0.2], [szer, -wgl]], ring = prof.map(() => []);
    for (let i = 0; i < n; ++i) {
      const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], n1 = nrm2(a, b), n2 = nrm2(b, c); let x = n1[0] + n2[0], y = n1[1] + n2[1]; const l = Math.hypot(x, y);
      if (l > 1e-9) { const k = zn / l / Math.max(0.5, l / 2); x *= k; y *= k; } else { x = zn * n1[0]; y = zn * n1[1]; }
      prof.forEach((q, j) => { const X = b[0] + x * q[0], Y = b[1] + y * q[0]; ring[j].push(m.v(X, Y, front(X, Y) + q[1])); });
    }
    for (let j = 0; j < prof.length; ++j) sciana(m, ring[j], ring[(j + 1) % prof.length]);
  }
  // Zeberka: zwezane listwy lezace na tarczy (albo na wysokosci ramion). od / do = % drogi od osi kola do sciany obreczy, przod(r) = powierzchnia, na ktorej leza.
  function buildZeberka(m, p, H, GR, skret, np, R0, R1, przod) {
    const n = Math.min(60, p.zeb_liczba | 0), Rw = rOut(H, przod(1e9)) - GR * 0.6, a = Math.max(0, Math.min(p.zeb_od, p.zeb_do)) / 100, b = Math.min(1, Math.max(p.zeb_od, p.zeb_do, a * 100 + 1) / 100), k = Math.max(6, Math.round(np / 2));
    const r0 = Math.max(p._zebR0 || 4, Rw * a), r1 = Math.max(r0 + 1, Rw * b), odwr = p.zeb_od > p.zeb_do, mix = (x, y, s) => (odwr ? y + (x - y) * s : x + (y - x) * s);
    const przekr = (s) => {   // 6 punktow przekroju: [w bok, wysokosc]
      const r = r0 + (r1 - r0) * s, w = Math.max(0.4, mix(p.zeb_szer, p.zeb_szer2, s)), z1 = przod(r) + mix(p.zeb_wys, p.zeb_wys2, s), z0 = Math.min(z1 - 1, przod(r) - Math.max(0, p.zeb_gleb)), c = Math.min(w * 0.3, (z1 - z0) * 0.5);
      return [[-w / 2, z0], [w / 2, z0], [w / 2, z1 - c], [w / 2 - c, z1], [-w / 2 + c, z1], [-w / 2, z1 - c]];
    };
    const kon = przekr(1).map((q) => { if (b < 0.999) return r1; const R = rOut(H, q[1]) - GR * 0.6; return Math.max(r0 + 1, Math.sqrt(Math.max(1, R * R - q[0] * q[0]))); });   // przy 100% kazdy punkt konca siedzi w scianie obreczy
    for (let i = 0; i < n; ++i) {
      const a0 = p.zeb_kat0 * PI / 180 + 2 * PI * i / n, ring = [];
      for (let j = 0; j <= k; ++j) {
        const s = j / k;
        ring.push(przekr(s).map((q, e) => { const r = r0 + (kon[e] - r0) * s, t = a0 + (p.zeb_skret || 0) * PI / 180 * s + skret * Math.max(0, Math.min(1, (r0 + (r1 - r0) * s - R0) / (R1 - R0))), C = Math.cos(t), S = Math.sin(t); return m.v(r * C - q[0] * S, r * S + q[0] * C, q[1]); }));
      }
      for (let j = 0; j < k; ++j) sciana(m, ring[j], ring[j + 1]);
      wachlarz(m, ring[0].slice().reverse()); wachlarz(m, ring[k]);
    }
  }
  // Nakretki kola: 1 = szesciokatne, 2 = zaokraglone. Siedza w gniazdach srub, wys = ile wystaja przed piaste.
  function buildNakretki(m, p) {
    const { ET, N, hr, cr, rb, zfront } = wymiaryPiasty(p), zf = zfront(rb), z1 = zf + Math.max(-2, p.nakretki_wys), z0 = Math.max(ET + 1.2, zf - Math.max((cr - hr) / Math.tan(30 * PI / 180), Math.min(p.srub_gleb, zf - ET - 1.5))), D = z1 - z0;
    if (!(D > 1)) return;
    const okr = (p.nakretki | 0) === 2, R = (okr ? 0.86 : 0.94) * cr, c = Math.min(R * 0.28, D * 0.3);
    for (let i = 0; i < N; ++i) {
      const od = m.p.length, a = 2 * PI * i / N;
      if (okr) bryla(m, [[R, z0], [R, z1 - Math.min(R * 0.9, D * 0.6)], [R * 0.9, z1 - Math.min(R * 0.5, D * 0.33)], [R * 0.62, z1 - Math.min(R * 0.17, D * 0.11)]], z1, 16, 0);
      else bryla(m, [[R, z0], [R, z1 - c], [R - c, z1]], z1, 6, PI / 6);
      for (let j = od; j < m.p.length; ++j) { m.p[j][0] += rb * Math.cos(a); m.p[j][1] += rb * Math.sin(a); }
    }
  }
  const obroc = (m, kat) => { const c = Math.cos(kat), s = Math.sin(kat); for (const q of m.p) { const x = q[0], y = q[1]; q[0] = x * c - y * s; q[1] = x * s + y * c; } };

  // Gdy wierzcholki kilku otworow leza na jednej prostej, earcut gubi trojkat o zerowym polu: zostaje dluga krawedz przechodzaca przez cudzy
  // wierzcholek i siatka nie jest zamknieta. Trojkat z taka krawedzia dzielimy w tym wierzcholku.
  function zszyjSzczeliny(data, tri, rings) {
    const N = data.length / 2, nast = new Int32Array(N);
    for (const [s0, e0] of rings) for (let i = s0; i < e0; ++i) nast[i] = i + 1 < e0 ? i + 1 : s0;
    for (let proba = 0; proba < 100; ++proba) {
      const kr = new Set(), wolne = [], ruszone = new Set();   // wolne = [trojkat, bok]: krawedzie bez pary, ktore nie sa brzegiem
      for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; ++k) kr.add(tri[i + k] * N + tri[i + (k + 1) % 3]);
      for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; ++k) { const a = tri[i + k], b = tri[i + (k + 1) % 3]; if (!kr.has(b * N + a) && nast[a] !== b && nast[b] !== a) wolne.push([i, k]); }
      const pocz = wolne.map(([i, k]) => tri[i + k]);
      for (const [i, k] of wolne) {
        if (ruszone.has(i)) continue;
        const a = tri[i + k], b = tri[i + (k + 1) % 3], c = tri[i + (k + 2) % 3], ax = data[2 * a], ay = data[2 * a + 1], dx = data[2 * b] - ax, dy = data[2 * b + 1] - ay, l2 = dx * dx + dy * dy;
        for (const v of pocz) {
          if (v === a || v === b || v === c) continue;
          const x = data[2 * v] - ax, y = data[2 * v + 1] - ay, s = x * dx + y * dy;
          if (!(s > 0 && s < l2 && Math.abs(x * dy - y * dx) < 1e-7 * Math.sqrt(l2))) continue;
          tri[i] = a; tri[i + 1] = v; tri[i + 2] = c; tri.push(v, b, c); ruszone.add(i); break;
        }
      }
      if (!ruszone.size) return;
    }
  }

  function buildDisc(m, p, H, GR, hw, me) {
    const info = { placed: 0, poza: 0, zachodza: 0, aktywna: false };
    const w = wymiaryTarczy(p, H, GR, hw), { zt, zb, rin, rout } = w;
    if (!(rout - rin > 8)) return info;
    info.aktywna = true;
    const ns = Math.max(24, Math.min(1440, p.segmenty | 0));
    const earcut = root.earcut || (typeof require !== 'undefined' ? require('earcut') : null);
    const data = [];
    const rings = [];  // [start, end) w indeksach wierzcholkow
    const addRing = (pts) => { const s = data.length / 2; for (const q of pts) data.push(q[0], q[1]); rings.push([s, data.length / 2]); };
    const circ = (r, rev) => { const o = []; for (let i = 0; i < ns; ++i) { const t = 2 * PI * i / ns; o.push([r * Math.cos(t), r * Math.sin(t)]); } return rev ? o.reverse() : o; };
    addRing(circ(rout, false));
    addRing(circ(rin, true));

    const accepted = zbierzWyciecia(p, 'tarcza', rin, rout, null, info);
    for (const c of accepted) addRing(c.pts);
    info.placed = accepted.length;

    const holeIdx = rings.slice(1).map((r) => r[0]);
    const tri = earcut(data, holeIdx, 2);
    zszyjSzczeliny(data, tri, rings);
    const fa = przetloczenia(p, w), front = (x, y) => zt + w.dz(Math.hypot(x, y)) + fa.h(x, y);
    for (const c of accepted) if (p[c.pre + '_ramka'] > 0) obwodka(me, c.pts, p[c.pre + '_ramka'], Math.max(0.2, p[c.pre + '_ramka_wys']), front, Math.min(1.5, (zt - zb) / 2));
    if (w.C !== 0 || fa.kier.length) {   // wygieta tarcza: siatka pocieta na male pola, kazdy punkt na swojej wysokosci
      const S = { p: [], t: tri.slice() }; for (let i = 0; i < data.length; i += 2) S.p.push([data[i], data[i + 1]]);
      wyrownajSiatke(S);
      if (w.C !== 0) for (let i = 0; i < 60; ++i) tnijPromieniem(S, 2 * PI * i / 60);
      if (fa.kier.length) { fa.tnij(S); wyrownajSiatke(S, fa.stala); }
      if (w.C !== 0) { const n = Math.max(5, Math.min(40, Math.round((rout - rin) / 8))); tnijOkregami(S, Array.from({ length: n - 1 }, (_, i) => rin + (rout - rin) * (i + 1) / n)); wyrownajSiatke(S, fa.stala); }
      // punkty bez zgrzewania: po cieciu dwa rozne moga lezec blizej niz 0,001 mm
      const pkt = (x, y, z) => m.p.push([x, y, z]) - 1, g = S.p.map((q) => { const z = front(q[0], q[1]); return [pkt(q[0], q[1], z), pkt(q[0], q[1], z - (zt - zb))]; }), brzeg = new Map(), N = S.p.length;
      for (let i = 0; i < S.t.length; i += 3) {
        const T = [S.t[i], S.t[i + 1], S.t[i + 2]];
        m.tri(g[T[0]][0], g[T[1]][0], g[T[2]][0]); m.tri(g[T[0]][1], g[T[2]][1], g[T[1]][1]);
        for (let k = 0; k < 3; ++k) { const a = T[k], b = T[(k + 1) % 3]; if (!brzeg.delete(b * N + a)) brzeg.set(a * N + b, [a, b]); }
      }
      for (const [a, b] of brzeg.values()) m.quad(g[a][0], g[a][1], g[b][1], g[b][0]);
      return info;
    }
    const nvert = data.length / 2;
    const top = new Array(nvert), bot = new Array(nvert);
    for (let i = 0; i < nvert; ++i) { top[i] = m.v(data[2 * i], data[2 * i + 1], zt); bot[i] = m.v(data[2 * i], data[2 * i + 1], zb); }
    for (let i = 0; i < tri.length; i += 3) {
      m.tri(top[tri[i]], top[tri[i + 1]], top[tri[i + 2]]);
      m.tri(bot[tri[i]], bot[tri[i + 2]], bot[tri[i + 1]]);
    }
    for (const [s0, e0] of rings)
      for (let i = s0; i < e0; ++i) { const j = i + 1 < e0 ? i + 1 : s0; m.quad(top[i], top[j], bot[j], bot[i]); }
    return info;
  }

  // ---- centerlock: kolnierz ze stozkowym siedzeniem, nakretka ze zlobkami, otwor, koniec wrzeciona z gwintem i pierscien zabezpieczajacy ----
  function centerlock(m, p, z0, top, Rn, e, ozd) {
    const n = Math.max(3, Math.min(36, e.dk6_ile | 0)), N = n * Math.max(12, Math.ceil(144 / n)), H = top - z0;
    const gl = Math.min(e.dk6_gleb, Rn * 0.2), pol = Math.max(0.06, Math.min(0.4, e.dk6_szer / (2 * PI * Rn / n) / 2));
    const zlobki = (s) => (a) => { let x = a * n / (2 * PI); x -= Math.floor(x); const u = (x - 0.5) / pol; return Rn * s - (Math.abs(u) < 1 ? gl * Math.sqrt(1 - u * u) : 0); };
    const ring = (f, z) => { const q = []; for (let i = 0; i < N; ++i) { const a = 2 * PI * i / N, r = typeof f === 'function' ? f(a) : f; q.push(m.v(r * Math.cos(a), r * Math.sin(a), z)); } return q; };
    let prev = ring(Rn * 1.16, z0); wachlarz(m, prev);
    const dalej = (f, z) => { const q = ring(f, z); sciana(m, prev, q); prev = q; };
    const faza = Math.max(0.6, Math.min(p.dekielek_faza, H * 0.2, Rn * 0.08));
    dalej(Rn * 1.16, z0 + H * 0.14); dalej(Rn * 1.05, z0 + H * 0.24); dalej(Rn * 0.95, z0 + H * 0.24); dalej(Rn * 0.95, z0 + H * 0.3);
    dalej(zlobki(0.96), z0 + H * 0.34); dalej(zlobki(1), z0 + H * 0.34 + faza * 0.5); dalej(zlobki(1), top - faza); dalej(zlobki(0.93), top);
    const rf = Math.max(Rn * 0.3, Rn - gl - faza), ri = Math.max(Rn * 0.25, Math.min(p.dekielek_logo > 0 ? p.dekielek_logo / 2 : Rn * 0.55, rf - 2)), rs = ri * 0.68;
    const dno = z0 + H * 0.3, czub = Math.max(dno + 1, top - H * 0.16), c = Math.min(1.5, (rf - ri) * 0.5, H * 0.1);
    const wyp = Math.max(p.dekielek_wypuk, -H * 0.12), zt = top + wyp;   // wyoblone czolo miedzy zlobkami a otworem
    for (let j = 0; j <= 5; ++j) { const u = j / 5; dalej((1 - u) * rf + u * (ri + c), top + wyp * u * (2 - u)); }
    dalej(ri, zt - c); dalej(ri, dno); dalej(rs, dno);
    const skok = (czub - dno) / 6;
    for (let i = 1; i <= 4; ++i) { const z = dno + skok * i; dalej(rs, z); dalej(rs * 0.92, z + skok * 0.3); dalej(rs, z + skok * 0.6); }
    dalej(rs, czub - 0.8); dalej(rs - 0.8, czub); dalej(rs * 0.35, czub); dalej(rs * 0.25, czub - Math.min(3, H * 0.15));
    const s = m.v(0, 0, czub - Math.min(3, H * 0.15));
    for (let i = 0; i < N; ++i) m.tri(s, prev[i], prev[(i + 1) % N]);
    if (ozd) {   // drut zabezpieczajacy w otworze, z przerwa i dwoma uchami
      const rz = Math.max(0.5, Math.min(e.dk6_pin / 2, (ri - rs) * 0.3)), R = ri - rz * 0.6, z = Math.max(dno + rz, zt - c - rz * 1.6), kat = PI / 2 + p.dk6_pin_kat * PI / 180, K = 72, przerwa = 0.28;
      const tor = [[R - rz * 3.2, kat + przerwa * 1.4]];
      for (let i = 0; i <= K; ++i) tor.push([R, kat + przerwa + (2 * PI - 2 * przerwa) * i / K]);
      tor.push([R - rz * 3.2, kat - przerwa * 1.4]);
      const rury = tor.map((q) => [[-rz, -rz], [rz, -rz], [rz, rz], [-rz, rz]].map(([dr, dz]) => m.v((q[0] + dr) * Math.cos(q[1]), (q[0] + dr) * Math.sin(q[1]), z + dz)));
      for (let i = 0; i + 1 < rury.length; ++i) sciana(m, rury[i], rury[i + 1]);
      wachlarz(m, rury[0].slice().reverse()); wachlarz(m, rury[rury.length - 1]);
    }
  }
  // Kolki napedowe centerlocka: stozkowe czopy w otworach srub piasty.
  function buildKolki(m, p) {
    const { N, hr, rb, zfront } = wymiaryPiasty(p), zf = zfront(rb), r = hr * 0.95;
    for (let i = 0; i < N; ++i) {
      const od = m.p.length, a = 2 * PI * i / N + p.srub_kat0 * PI / 180;
      bryla(m, [[r, zf - 6], [r, zf + 3], [r * 0.55, zf + 10], [r * 0.2, zf + 11.5]], zf + 11.5, 24, 0);
      for (let j = od; j < m.p.length; ++j) { m.p[j][0] += rb * Math.cos(a); m.p[j][1] += rb * Math.sin(a); }
    }
  }
  // ---- turbofan: tarcza na felge, lopatki z blachy zagiete pod 90 st. (ze stopka), nity albo zgrzewy, sruby mocujace ----
  // Wymiary tarczy; 0 w ustawieniach = auto. otw = promien elementu, ktory przechodzi przez srodek (dekielek), baza = najdalszy punkt felgi pod tarcza.
  function wymiaryTurbo(p, otw, baza, podLopatkami) {
    const RB = p.srednica_cale * 25.4 / 2, g = Math.max(0.3, p.tf_grub), sk = Math.max(2, p.tf_stopka);
    const Rz = Math.max(60, p.tf_sr > 0 ? p.tf_sr / 2 : RB - 2), R = Math.max(60, Rz - Math.max(0, p.tf_l_poza));   // Rz = konce lopatek, R = tarcza
    const r0 = Math.max(10, Math.min(R - 30, p.tf_otwor > 0 ? p.tf_otwor / 2 : otw > 0 ? otw + 3 : 65));
    // lopatki w srodku: tarcza nie moze zejsc nizej niz wysokosc lopatek nad tym, co pod nimi jest
    // stozek ujemny (do srodka): pod lopatkami tarcza lezy o `spad` nizej niz przy brzegu
    const rm = p.tf_misa_sr > 0 ? Math.min(R - 15, p.tf_misa_sr / 2) : 0, H = p.tf_stozek || 0;
    const spad = Math.max(0, -H) * Math.max(0, Math.min(1, (R - Math.max(r0 + 2, rm > r0 * 1.15 + 4 ? rm : 0, p.tf_l_od_sr > 0 ? p.tf_l_od_sr / 2 : R * 0.7)) / (R - r0)));
    const wewn = !!p.tf_wewn, zapas = wewn && p.tf_ile > 0 && podLopatkami > -1e8 ? podLopatkami + Math.max(p.tf_l_wys, p.tf_l_wys2, g + 0.5) + 2 + spad : -1e9;
    // w srodku tarcza nie wychodzi przed rant: gdy brakuje miejsca, lopatki sa krotsze (hmax)
    const rant = wewn ? Math.max(p.szerokosc_j * 25.4 / 2 - g - 2 - Math.max(0, p.tf_stozek), podLopatkami + 7 + spad) : 1e9, zb = Math.min(Math.max(baza + p.tf_z, zapas), rant), hmax = wewn && podLopatkami > -1e8 ? Math.max(g + 0.5, zb - podLopatkami - 2 - spad) : 1e9, stozek = (r) => zb + g + H * Math.max(0, Math.min(1, (R - r) / (R - r0)));
    // misa w srodku: dno z mocowaniem, prawie pionowa sciana i zaokraglone przejscie w plaskie czolo (proporcje z modelu CAD)
    const gl = rm > r0 * 1.15 + 4 ? Math.max(0, Math.min(p.tf_misa_gl, zb - baza - 1)) : 0, c = Math.min(10, gl / 3);
    const misa = [];   // [promien, glebokosc] rosnaco po promieniu
    if (gl > 0.5) { const a = Math.max(r0 + 2, rm * 0.84), b = Math.max(a + 1, rm * 0.91); misa.push([r0, gl], [a, gl], [b, c], [Math.max(b + 0.5, rm * 0.95), c * 0.35], [rm, 0]); }
    const dno = (r) => { if (!misa.length || r >= rm) return 0; for (let i = 1; i < misa.length; ++i) if (r <= misa[i][0]) { const [r1, d1] = misa[i - 1], [r2, d2] = misa[i]; return d1 + (d2 - d1) * Math.max(0, (r - r1) / (r2 - r1)); } return 0; };
    const zf = (r) => stozek(r) - dno(r);
    const zewn = wewn ? Math.min(Rz, RB - p.grubosc - 2) : Rz;   // w srodku lopatki musza zmiescic sie w obreczy
    const r2 = Math.max(r0 + 10, Math.min(p.tf_l_do_sr > 0 ? p.tf_l_do_sr / 2 : zewn - (p.tf_l_poza > 0 ? 0.7 : sk + g + 1), zewn - (p.tf_l_poza > 0 ? 0.6 : sk + g)));
    const r1 = Math.max(r0 + 2, misa.length ? rm : 0, Math.min(p.tf_l_od_sr > 0 ? p.tf_l_od_sr / 2 : R * 0.7, r2 - 8));
    const rs = Math.max(r0 + 8, Math.min(R - 8, p.tf_sruby_sr > 0 ? p.tf_sruby_sr / 2 : (r0 + r1) / 2));
    return { R, r0, r1, r2: Math.max(r2, r1 + 8), rs, g, sk, H, zb, zf, stozek, misa, rm: misa.length ? rm : 0, wewn, hmax };
  }
  function buildTurbo(P, p, otw, baza, podLopatkami) {
    const w = wymiaryTurbo(p, otw, baza, podLopatkami), { R, r0, r1, r2, g, sk, H, zf, wewn } = w, otwory = [], segm = Math.max(48, Math.min(360, p.segmenty | 0));
    // profil: czolo od otworu do brzegu; spod to czolo przesuniete o grubosc (na scianie misy takze w bok, zeby nie zrobila sie cienka)
    const rr = []; if (w.misa.length) for (const q of w.misa) rr.push(q[0]); else rr.push(r0);
    const od = rr[rr.length - 1]; for (let i = 1; i <= 12; ++i) rr.push(od + (R - od) * i / 12);
    const czolo0 = rr.map((r) => [r, zf(r)]), spod = czolo0.map(([r, z], i) => [i && i < w.misa.length ? r + g : r, z - g]);
    const wc = Math.max(0, Math.min(p.tf_wciecie / 2, (R - Math.max(od, r0) - 6))), wa = p.tf_wciecie_kat * PI / 180;
    // wciecie na zawor: polkole w brzegu tarczy; bliżej srodka promienie zostaja, zewnetrzne sa sciskane do nowego brzegu
    const brzeg = (a) => { const d = Math.atan2(Math.sin(a - wa), Math.cos(a - wa)), y = R * Math.sin(d); return Math.cos(d) > 0 && Math.abs(y) < wc ? R * Math.cos(d) - Math.sqrt(wc * wc - y * y) : R; };
    const katy = []; for (let k = 0; k < segm; ++k) katy.push(2 * PI * k / segm);
    if (wc > 0) { const pol = Math.asin(Math.min(1, wc / R)); for (let k = -24; k <= 24; ++k) katy.push(((wa + pol * Math.sin(k / 48 * PI)) % (2 * PI) + 2 * PI) % (2 * PI)); katy.sort((a, b) => a - b); }
    const A = katy.filter((a, i) => !i || a - katy[i - 1] > 1e-4), pr = spod.concat(czolo0.slice().reverse());
    const pierscien = pr.map(([r, z]) => A.map((a) => { const rb = wc > 0 && r > od ? od + (r - od) * (brzeg(a) - od) / (R - od) : r; return P.fan.v(rb * Math.cos(a), rb * Math.sin(a), z); }));
    for (let i = 0; i < pr.length; ++i) for (let k = 0; k < A.length; ++k) { const j = (i + 1) % pr.length, k2 = (k + 1) % A.length; P.fan.quad(pierscien[i][k], pierscien[i][k2], pierscien[j][k2], pierscien[j][k]); }
    // pierscien ze srubami wokol nakretki centralnej
    const po = Math.min(p.tf_pierscien_sr / 2, w.rm > 0 ? w.misa[1][0] : R - 10), pi = Math.max(r0, po - 24);
    if (po - pi > 8) {
      const z = zf((pi + po) / 2), rsr = (pi + po) / 2;
      revolve(P.rivets, [[pi, z - 0.3], [po, z - 0.3], [po, z + 5], [po - 1, z + 6], [pi + 1, z + 6], [pi, z + 5]], segm);
      for (let i = 0; i < 6; ++i) { const a = 2 * PI * (i + 0.25) / 6; imbus(P.rivets, rsr * Math.cos(a), rsr * Math.sin(a), a, Math.min(8, (po - pi) * 0.4), 1, Math.min(6, (po - pi) * 0.35), z + 5.6, z + 10, z + 7.5, 24); }
    }
    const nach = H / (R - r0);   // spadek stozka: normalna tarczy odchyla sie na zewnatrz
    const n = Math.max(0, Math.min(60, p.tf_ile | 0)), K = 16, kat = p.tf_l_kat * PI / 180, luk = p.tf_l_luk * PI / 180, F = g + sk;
    const rn = Math.max(0.6, Math.min(p.tf_nit_sr / 2, sk / 2 - 0.3)), nity = Math.max(1, Math.min(6, p.tf_nity | 0)), mocow = p.tf_mocow | 0;
    const wysokosc = (s) => {
      const h = p.tf_l_wys + (p.tf_l_wys2 - p.tf_l_wys) * s, k = p.tf_l_ksztalt | 0;
      const s1 = 1 - Math.min(0.5, 20 / Math.max(1, r2 - r1));   // ksztalt 3: pelna wysokosc i sciety koniec
      return Math.min(w.hmax, Math.max(g + 0.5, k === 3 ? (s <= s1 ? p.tf_l_wys : p.tf_l_wys + (p.tf_l_wys2 - p.tf_l_wys) * (s - s1) / (1 - s1)) : k === 1 ? h * Math.min(1, 0.3 + 0.75 * Math.sin(PI * (0.08 + 0.84 * s))) : k === 2 ? h * (0.2 + 0.8 * Math.pow(s, 0.7)) : h));
    };
    for (let i = 0; i < n; ++i) {
      const a0 = 2 * PI * i / n;
      const tor = (s) => { const r = r1 + (r2 - r1) * s, a = a0 + kat * s + luk * Math.sin(PI * s); return [r * Math.cos(a), r * Math.sin(a)]; };
      const punkt = (s, u) => { const q = tor(s), a = tor(s - 0.001), b = tor(s + 0.001), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [q[0] - dy / l * u, q[1] + dx / l * u]; };
      // v liczone od powierzchni, na ktorej lezy stopka: czolo tarczy albo (wewn) jej spod, wtedy w przeciwna strone
      const naTarczy = (q, v) => { const r = Math.hypot(q[0], q[1]) || 1, d = Math.hypot(nach, 1), s = wewn ? -1 : 1, poza = s * v * nach / d / r; return [q[0] * (1 + poza), q[1] * (1 + poza), w.stozek(r) - (wewn ? g : 0) + s * v / d]; };
      const pierscienie = [];
      for (let j = 0; j <= K; ++j) {
        const s = j / K, h = wysokosc(s);
        pierscienie.push([[0, -0.1], [F, -0.1], [F, g], [g, g], [g, h], [0, h]].map(([u, v]) => { const q = naTarczy(punkt(s, u), v); return P.vanes.v(q[0], q[1], q[2]); }));
      }
      for (let j = 0; j < K; ++j) sciana(P.vanes, pierscienie[j], pierscienie[j + 1]);
      wachlarz(P.vanes, pierscienie[0].slice().reverse()); wachlarz(P.vanes, pierscienie[K]);
      if (mocow === 2) continue;
      for (let k = 0; k < nity; ++k) {
        const q = punkt((k + 0.5) / nity, g + sk / 2), czolo = zf(Math.hypot(q[0], q[1]));
        // leb: profil wokol z = 0, potem na stopke (s = kierunek od powierzchni); nit na wylot ma tez plaski leb po drugiej stronie tarczy
        const leb = (z0, s, wys) => {
          const od = P.rivets.p.length;
          if (mocow === 1) bryla(P.rivets, [[rn * 1.2, -0.3], [rn * 1.1, 0.15], [rn * 0.7, 0.3]], 0.15, 16, 0);
          else bryla(P.rivets, [[rn, -0.3], [rn, rn * 0.3], [rn * 0.75, rn * 0.62], [rn * 0.35, rn * 0.78]], rn * 0.82, 16, 0);
          for (let j = od; j < P.rivets.p.length; ++j) { const v = P.rivets.p[j]; v[0] += q[0]; v[1] += q[1]; v[2] = z0 + s * wys * v[2]; }
        };
        if (wewn) { leb(czolo - 2 * g, -1, 1); if (mocow === 0) leb(czolo, 1, 0.5); } else leb(czolo + g, 1, 1);
        if (mocow === 0) otwory.push([q[0], q[1], rn + 0.2]);
      }
    }
    const ile = Math.max(0, Math.min(40, p.tf_sruby | 0));
    for (let i = 0; i < ile; ++i) {
      const a = 2 * PI * (i + 0.5) / ile, z = zf(w.rs);
      imbus(P.rivets, w.rs * Math.cos(a), w.rs * Math.sin(a), a, 6, 1, 5, z - 0.6, z + 3, z + 0.8, 24);
    }
    P.turbo = { R, r0, r1, r2, rs: w.rs, rm: w.rm, otwory, wciecie: wc > 0 ? [R * Math.cos(wa), R * Math.sin(wa), wc] : null };
  }

  // GLOWNA FUNKCJA: ustawienia -> gotowa felga. Kolejno beben, piasta, ramiona, pierscien, tarcza, sruby; na koncu kontrola siatek i ustawienie osi.
  function build(p0) {
    let p = p0.typ === 1 ? rcMap(p0) : p0.typ === 2 ? hexMap(p0) : p0;
    const P = { barrel: new Mesh(true), hub: new Mesh(true), bars: new Mesh(false), ring: new Mesh(true), disc: new Mesh(true), extra: new Mesh(false), bolts: new Mesh(false), fan: new Mesh(false), vanes: new Mesh(false), rivets: new Mesh(false), RF: 0, sruby: 0, srubyBead: 0, cuts: { placed: 0, poza: 0, zachodza: 0, aktywna: false } };
    const RB = p.srednica_cale * 25.4 / 2;
    const hw = p.szerokosc_j * 25.4 / 2;
    // Gleboki rant: caly srodek (piasta, ramiona, tarcza) cofniety w glab obreczy. Polozenie kola na aucie liczy sie dalej z ET.
    if (!p._rc && p.srodek_wsun > 0) p = Object.assign({}, p, { et: Math.fround(Math.min(p.et, Math.max(p.et - p.srodek_wsun, 2 - hw))) });
    const GR = p.grubosc;
    const WELL = RB - p.studnia_gleb;
    const f = p.rant_wys / 17.3;
    const rb_end = RB + (hw - 80) * Math.tan(5 * PI / 180);
    let H;
    if (p._rc || p._hex) {  // profil obreczy RC pod opone (1/10 on-road): siedzisko stopki (srednica nominalna), studnia centralna, kolnierz
      const k = p._hex || 1;                                                             // wymiary w mm modelu RC razy skala budowania
      const lip = Math.max(0.3 * k, p.rant_wys), fl = Math.min(0.8 * k, hw * 0.1);          // wysokosc i grubosc kolnierza
      const seat = Math.min(Math.max(1, p.rc_siedz || 5) * k, hw * 0.45);               // szerokosc siedziska stopki
      const ramp = Math.min(Math.max(0.8 * k, p.studnia_gleb * 2.7), Math.max(0.8 * k, hw - seat - k)); // zbieg ~20 st. do studni
      const zs = hw - fl - seat;                                                     // poczatek siedziska od srodka
      H = [[0, WELL], [Math.max(0.1 * k, zs - ramp), WELL], [zs, RB], [hw - fl, RB], [hw - fl + 0.25 * k, RB + lip], [hw, RB + lip]];
    } else H = [[0, WELL], [40, WELL], [50, WELL + 1.5], [58, WELL + 8.5], [64, RB - 3.2], [67, RB - 0.7],
      [69.5, RB + 0.8], [74, RB + 0.8], [77.5, RB + 0.1], [80, RB], [hw, rb_end],
      [hw + 0.4, rb_end + 0.91 * f], [hw + 1.4, rb_end + 4.81 * f], [hw + 3.0, rb_end + 9.01 * f],
      [hw + 4.8, rb_end + 12.61 * f], [hw + 6.4, rb_end + 14.81 * f], [hw + 7.4, rb_end + 15.41 * f]];
    P.RF = H[H.length - 1][1];
    const segm = Math.max(24, p.segmenty | 0);

    // beben
    const full = [];
    for (let i = H.length - 1; i >= 1; --i) full.push([H[i][1], -H[i][0]]);
    for (const h of H) full.push([h[1], h[0]]);
    const inner = offsetLoop(full, GR);
    const unit2 = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1]; let l = Math.hypot(dx, dz); if (l < 1e-12) l = 1; return [dx / l, dz / l]; };
    const te = unit2(full[full.length - 2], full[full.length - 1]);
    const ts = unit2(full[1], full[0]);
    const poly = full.slice();
    for (const q of capArc(full[full.length - 1], inner[inner.length - 1], te)) poly.push(q);
    for (let i = inner.length - 1; i >= 0; --i) poly.push(inner[i]);
    for (const q of capArc(inner[0], full[0], ts)) poly.push(q);
    revolve(P.barrel, poly, segm);

    // piasta
    if (p._rc) buildRcHub(P.hub, p0); else if (p._hex) buildHexHub(P.hub, p); else buildHub(P.hub, p);
    if (!p._rc && p.nakretki > 0) buildNakretki(P.bolts, p);
    if (!p._rc && p.srub_kat0 !== 0) { obroc(P.hub, p.srub_kat0 * PI / 180); obroc(P.bolts, p.srub_kat0 * PI / 180); }

    // prety
    const ET = p.et;
    const R0 = p.pret_r0;
    const nowe = noweRamiona(p), Z0 = ET + p.pret_gleb / 2 + p.pret_z, g = nowe ? geoRamion(p, Z0, hw) : null, wt = wymiaryTarczy(p, H, GR, hw), Z1 = !p.prety && p.tarcza && wt.C !== 0 ? (wt.zt + wt.zb) / 2 + wt.C : nowe ? g.Z1 : Z0 + 1;
    const za = Math.max(Z1 - p.pierscien_szer / 2, -hw), zb = Math.min(Z1 + p.pierscien_szer / 2, hw), jestPierscien = p.pierscien && zb - za > 2;
    let R1 = p.pierscien ? rOut(H, Z1) - GR - p.pierscien_grub * 0.5 : rOut(H, Z1) - GR * 0.6;
    R1 = p.pret_d1 > 0 ? Math.max(p.pret_d1 / 2, R0 + 2) : Math.max(R1, R0 + (p._rc ? 4 : 20));
    const skret = p.skret * PI / 180;
    const N = Math.max(2, p.n_pretow | 0);
    const np = Math.max(2, p.np | 0);
    const caly = nowe ? przekroj(p, g.w0, g.hMin, g.y ? 0 : p.pret_rowek) : { q: profil(Math.max(3, p.pret_boki | 0), p.pret_szer, p.pret_gleb, p.pret_obrot * PI / 180), front: 0, czapka: null };
    const polowa = nowe && g.y ? przekroj(p, g.wa, g.hMin, p.pret_rowek) : null;   // ramie pary Y; rowek maja tylko one, pien jest gladki
    if (nowe) {
      g.R0 = R0; g.R1 = R1;
      if (g.y) { g.lat1 = R1 * ((p.wzor === 4 ? PI / N : 0) + p.pret_rozstaw * PI / 360); rozwidlenie(g); }
      // Koniec ramienia siega do srodka sciany obreczy albo pierscienia na kazdej wysokosci z, takze gdy obrecz sie tam rozszerza.
      if (!(p.pret_d1 > 0)) g.koniec = (q, S, l) => {
        const t = l / (R1 - R0), r = Math.hypot(q[0], q[1]), zk = Z1 + (q[2] - S[2]) * g.h1 / g.h(t);   // na tej wysokosci punkt dojdzie do sciany
        const cel = rOut(H, zk) - (jestPierscien && zk > za && zk < zb ? GR + p.pierscien_grub * 0.5 : GR * 0.6);
        const k = 1 + t * t * (cel * Math.hypot(S[0], S[1]) / (R1 * Math.max(1e-6, r)) - 1);
        return [q[0] * k, q[1] * k, q[2]];
      };
    }
    const cinf = { placed: 0, poza: 0, zachodza: 0 };
    const naRam = zbierzWyciecia(p, 'ramiona', 0, 0, nowe ? g : { R0, R1, skret }, cinf);
    const zTorem = (T, s) => { if (!naRam.length || !wytnijRamie(P.bars, T, s.q, naRam)) sweep(P.bars, T, s.q, s.czapka); };
    const ramie = (a0, zn, lat) => zTorem(nowe ? torNowy(g, a0, zn, 0, 0, 1, np, caly.front, lat) : torProsty(sciezka(a0, zn, R0, R1, Z0, Z1, skret, p.pret_wypuk, np)), caly);
    for (let i = 0; i < N && p.prety; ++i) for (const [dg, lat] of grupaRamion(p, R1)) {
      const a0 = 2 * PI * i / N + dg;
      if (p.wzor > 2) {   // Y: pien, a z niego dwa ramiona; pien konczy sie troche dalej, wiec ich poczatek jest w nim schowany
        const te = Math.min(0.97, g.tp + 0.03);
        if (g.tp > 0) zTorem(torNowy(g, a0, 1, 0, 0, te, Math.max(2, Math.round(np * te)), caly.front, lat), caly);
        for (const s of [-1, 1]) zTorem(torNowy(g, a0, 1, s, g.tp, 1, Math.max(3, Math.round(np * (1 - g.tp))), polowa.front, lat), polowa);
      } else if (p.wzor === 0) { ramie(a0, 1, lat); ramie(a0, -1, lat); }
      else if (p.wzor === 2) for (const off of [-0.5, 0.5]) ramie(a0 + off * p.pret_rozstaw * PI / 180, 1, lat);
      else ramie(a0, 1, lat);
    }

    // pierscien
    if (p.pierscien) {
      if (zb - za > 2) {
        const n = Math.max(6, Math.floor((zb - za) / 2 + 1e-4));
        const ze = [], we = [];
        for (let i = 0; i <= n; ++i) {
          const z = za + (zb - za) * i / n;
          ze.push([rOut(H, z) - GR * 0.5, z]);
          we.push([rOut(H, z) - GR - p.pierscien_grub, z]);
        }
        const loop = ze.slice();
        for (let i = we.length - 1; i >= 0; --i) loop.push(we[i]);
        revolve(P.ring, loop, segm);
        if ((p.sruby_typ | 0) > 0) P.sruby = buildBolts(P.bolts, p, H, GR, za, zb, hw);
      }
    }

    // rant schodkowy, dekielek, beadlock (tylko felga samochodowa)
    if (!p._rc) {
      const front = jestPierscien ? zb : p.prety ? Z1 + (nowe ? g.h1 : p.pret_gleb) / 2 : ET + p.tarcza_z + p.tarcza_grub / 2 + wt.C;
      if (p.stopnie > 0) buildRant(P.extra, p, H, GR, front - 1, hw, segm);
      if (p.dekielek > 0) P.dk = buildDekielek(P.extra, p, segm);
      if (p.dekielek === 6 && p.dk6_kolki) buildKolki(P.bolts, p);
      if (p.beadlock) P.srubyBead = buildBeadlock(P.extra, P.bolts, p, H, GR, p._hex ? hw - 7.4 : hw, P.RF, segm);   // rant auta wystaje 7,4 mm za hw, rant RC konczy sie na hw
    }

    // zeberka na tarczy albo na wysokosci ramion
    if (!p._rc && p.zeb_liczba > 0) buildZeberka(P.extra, p, H, GR, p.tarcza ? 0 : skret, np, R0, R1, (r) => {
      if (p.tarcza) return wt.zt + wt.dz(r);
      const t = Math.max(0, Math.min(1, (r - R0) / (R1 - R0))), s = Z0 + p.pret_gleb / 2 + t + p.pret_wypuk * Math.sin(PI * t); return nowe ? s + g.C * g.wyg(t) : s;
    });
    // tarcza z wycieciami
    if (p.tarcza) P.cuts = buildDisc(P.disc, p, H, GR, hw, P.extra);
    if (naRam.length || cinf.zachodza) {
      for (const c of naRam) if (c.uzyte) ++P.cuts.placed; else ++P.cuts.poza;
      P.cuts.zachodza += cinf.zachodza; P.cuts.aktywna = true;
    }

    if (!p._rc && !p._hex && p.turbo) {
      const { R, r1, r2, sk, g } = wymiaryTurbo(p, 0, 0, -1e9);
      let baza = -1e9, otw = 0;
      for (const mm of [P.hub, P.bars, P.ring, P.disc]) for (const q of mm.p) if (q[2] > baza && Math.hypot(q[0], q[1]) <= R) baza = q[2];
      if (P.dk) for (let i = P.dk.od; i < P.dk.koniec; ++i) { const q = P.extra.p[P.extra.f[i]]; otw = Math.max(otw, Math.hypot(q[0], q[1])); }
      if (p.tf_stozek < 0) {   // wklesla tarcza: odstep liczony osobno na kazdym promieniu; to, co w otworze, przechodzi na wylot
        const { r0 } = wymiaryTurbo(p, otw, 0, -1e9);
        const pod = [];   // [wysokosc, udzial glebokosci stozka na tym promieniu]
        for (const mm of [P.hub, P.bars, P.ring, P.disc]) for (const q of mm.p) { const r = Math.hypot(q[0], q[1]); if (r >= r0 - 1 && r <= R) pod.push([q[2], Math.min(1, (R - r) / (R - r0))]); }
        // w srodku felgi brzeg tarczy nie wyjdzie przed rant, wiec glebokosc jest ograniczona do tego, co sie zmiesci
        let d = -p.tf_stozek;
        if (p.tf_wewn) for (const [z, u] of pod) if (u > 0.01) d = Math.min(d, Math.max(0, (hw - Math.max(0.3, p.tf_grub) - 2 - Math.max(0, p.tf_z) - z) / u));
        p = Object.assign({}, p, { tf_stozek: -d });
        baza = -1e9;
        for (const [z, u] of pod) baza = Math.max(baza, z + d * u);
      }
      // najwyzszy punkt w pasie lopatek (po trojkatach, bo duze pola moga nie miec tam wierzcholka)
      let pas = -1e9;
      for (const mm of [P.hub, P.bars, P.ring, P.disc, P.bolts]) for (let i = 0; i < mm.f.length; i += 3) {
        const t = [mm.p[mm.f[i]], mm.p[mm.f[i + 1]], mm.p[mm.f[i + 2]]], r = t.map((q) => Math.hypot(q[0], q[1]));
        if (Math.max(...r) >= r1 - 5 && Math.min(...r) <= r2 + sk + g) pas = Math.max(pas, t[0][2], t[1][2], t[2][2]);
      }
      buildTurbo(P, p, otw, baza, pas);
    }
    // orientacja + transformacja (os kola = Y, srodek na wysokosci RF) jak w Blenderze
    P.rBarrel = orient(P.barrel); P.rHub = orient(P.hub); P.rBars = orient(P.bars); P.rRing = orient(P.ring); P.rDisc = orient(P.disc); P.rExtra = orient(P.extra); P.rBolts = orient(P.bolts);
    P.rFan = orient(P.fan); P.rVanes = orient(P.vanes); P.rRivets = orient(P.rivets);
    for (const mm of [P.barrel, P.hub, P.bars, P.ring, P.disc, P.extra, P.bolts, P.fan, P.vanes, P.rivets])
      for (const q of mm.p) { const x = q[0], y = q[1], z = q[2]; q[0] = x; q[1] = -z; q[2] = y + P.RF; }
    if (p._hex) {   // z powrotem do prawdziwych milimetrow modelu RC
      const s = 1 / p._hex; P.RF *= s;
      for (const mm of [P.barrel, P.hub, P.bars, P.ring, P.disc, P.extra, P.bolts, P.fan, P.vanes, P.rivets]) for (const q of mm.p) { q[0] *= s; q[1] *= s; q[2] *= s; }
    }
    return P;
  }

  const PART_NAMES = [['barrel', 'Rim_Barrel'], ['hub', 'Hub'], ['bars', 'Spokes'], ['ring', 'Ring'], ['disc', 'Disc'], ['extra', 'Details'], ['bolts', 'Bolts'], ['fan', 'Fan_Disc'], ['vanes', 'Fan_Blades'], ['rivets', 'Fan_Rivets']];

  // Podsumowanie siatki: trojkaty, otwarte krawedzie, zle krawedzie (dwie ostatnie liczby musza byc 0).
  function stats(P) {
    let tris = 0, open = 0, nm = 0;
    for (const [k] of PART_NAMES) {
      tris += P[k].f.length / 3;
    }
    for (const r of [P.rBarrel, P.rHub, P.rBars, P.rRing, P.rDisc, P.rExtra, P.rBolts, P.rFan, P.rVanes, P.rRivets]) { open += r.openEdges; nm += r.nonManifold; }
    return { tris, open, nonManifold: nm };
  }

  // Dopasowuje gotowy wzor o do obreczy auta c: okna i ramiona rosna z promieniem miejsca miedzy piasta a obrecza, glebokosci z szerokoscia obreczy.
  // Wymiary zaokraglone do 0,5 mm, piasta zostaje bez zmian. Dotyczy wzorow z polem skaluj.
  function dopasuj(o, c) {
    const p = Object.assign({}, o), z = (x) => Math.floor(x * 2 + 0.5) / 2, Rh = 80, sc = (q) => q.srednica_cale * 12.7 - q.studnia_gleb - q.grubosc, k = Math.max(0.3, Math.min(3, (sc(c) - Rh) / (sc(o) - Rh))), kz = Math.max(0.3, Math.min(2, c.szerokosc_j / o.szerokosc_j)), kr = sc(c) / sc(o);
    for (const w of ['wa_', 'wb_']) {
      const r = o[w + 'r'], n = Rh + (r - Rh) * k, ks = n / r, wzdluz = o[w + 'ksztalt'] > 8 ? 'b' : 'a', wpoprzek = o[w + 'ksztalt'] > 8 ? 'a' : 'b';   // wymiar wzdluz promienia i w poprzek
      p[w + 'r'] = z(n); p[w + wzdluz] = z(o[w + wzdluz] * k); p[w + wpoprzek] = z(o[w + wpoprzek] * ks); p[w + 'zaokr'] = z(o[w + 'zaokr'] * Math.min(k, ks)); p[w + 'odstep'] = z(o[w + 'odstep'] * k);
    }
    for (const x of ['pret_szer2', 'faldy_szer2', 'pierscien_grub']) p[x] = z(o[x] * kr);
    for (const x of ['srodek_wsun', 'pret_concave', 'tarcza_concave', 'pierscien_szer']) p[x] = z(o[x] * kz);
    return p;
  }

  // Gotowe wzory. Kolejnosc musi byc taka sama jak PRESETY w params.js.
  function presety() {
    const mk = (nazwa, fn, skaluj) => { const p = defaults(); fn(p); return { nazwa, p, skaluj: !!skaluj }; };
    return [
      mk('Diamenty lata 90', (p) => { p.wzor = 0; p.n_pretow = 18; p.skret = 40; p.pret_szer = 14; p.pret_gleb = 20; p.pret_boki = 4; p.piasta_wkles = 4; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 52; }),
      mk('Gruba siatka', (p) => { p.wzor = 0; p.n_pretow = 12; p.skret = 67; p.pret_szer = 28; p.pret_gleb = 20; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 112; p.grad_s1 = 103; p.pierscien_szer = 52; }),
      mk('Siatka z okraglych pretow', (p) => { p.wzor = 0; p.n_pretow = 14; p.skret = 50; p.pret_szer = 10; p.pret_gleb = 10; p.pret_boki = 24; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 20; p.grad_g0 = 160; p.grad_g1 = 120; p.grad_s0 = 150; p.grad_s1 = 115; p.pierscien_szer = 44; }),
      mk('5 szprych', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 40; p.pret_gleb = 24; p.piasta_wkles = 8; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('10 szprych cienkich', (p) => { p.wzor = 1; p.n_pretow = 10; p.skret = 8; p.pret_szer = 16; p.pret_gleb = 18; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 17; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; p.pierscien_szer = 50; }),
      mk('Podwojne szprychy 5x2', (p) => { p.wzor = 2; p.n_pretow = 5; p.skret = 10; p.pret_szer = 20; p.pret_gleb = 20; p.pret_rozstaw = 16; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 115; p.grad_s1 = 103; p.pierscien_szer = 52; }),
      mk('Turbina', (p) => { p.wzor = 1; p.n_pretow = 9; p.skret = 60; p.pret_szer = 26; p.pret_gleb = 14; p.piasta_wkles = 10; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 18; p.grad_g0 = 180; p.grad_g1 = 130; p.grad_s0 = 112; p.grad_s1 = 103; p.pierscien_szer = 48; }),
      mk('Concave 6 szprych', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 30; p.pret_gleb = 26; p.piasta_wkles = 20; p.piasta_grub = 46; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('Tarcza: 10 okrągłych otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 50; p.wa_liczba = 10; p.wa_r = 150; p.piasta_wkles = 8; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: dwa rzędy otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_a = 34; p.wa_liczba = 10; p.wa_r = 118; p.wb_on = true; p.wb_a = 34; p.wb_liczba = 20; p.wb_r = 182; p.wb_kat0 = 0; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: gwiazdy', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 7; p.wa_boki = 5; p.wa_a = 60; p.wa_b = 26; p.wa_liczba = 7; p.wa_r = 150; p.wa_obrot = 0; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: szczeliny łukowe', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 9; p.wa_a = 50; p.wa_b = 14; p.wa_liczba = 12; p.wa_r = 125; p.wb_on = true; p.wb_ksztalt = 9; p.wb_a = 50; p.wb_b = 14; p.wb_liczba = 16; p.wb_r = 175; p.wb_kat0 = 11.25; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: łzy między szprychami', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 30; p.pret_gleb = 26; p.piasta_wkles = 8; p.tarcza = true; p.tarcza_grub = 8; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 84; p.wa_b = 56; p.wa_wiaz = 2; p.wa_r = 150; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 12; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.tarcza_z = 10; p.pierscien_szer = 60; }),
      mk('Tarcza: siatka otworów', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 16; p.wa_szyk = 1; p.wa_liczba = 9; p.wa_rzedy = 9; p.wa_odstep = 26; p.wa_odstep2 = 26; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('Tarcza: spirala', (p) => { p.prety = false; p.tarcza = true; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 26; p.wa_b = 14; p.wa_zaokr = 6; p.wa_szyk = 2; p.wa_liczba = 14; p.wa_rzedy = 2; p.wa_r = 110; p.wa_odstep = 66; p.wa_obrot = 30; p.piasta_grub = 38; p.srub_gleb = 18; p.piasta_stozek = 12; p.tarcza_z = 20; }),
      mk('RC 52 mm: pełna tarcza, hex 12', (p) => { Object.assign(p, rcPatch()); }),
      mk('RC 52 mm: 5 okrągłych otworów', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; }),
      mk('RC 52 mm: 2 rzędy otworów', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; p.wb_on = true; p.wa_a = 3.6; p.wa_liczba = 6; p.wa_r = 14.5; p.wb_a = 3.6; p.wb_b = 3.6; p.wb_liczba = 12; p.wb_r = 19.5; p.wb_kat0 = 15; }),
      mk('RC 52 mm: 5 szprych (drift)', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.pret_szer = 5; p.pret_gleb = 3; }),
      mk('RC 52 mm: 7 szprych cienkich', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.n_pretow = 7; p.pret_szer = 2.6; p.pret_gleb = 3; p.skret = 10; }),
      mk('RC 52 mm: turbina', (p) => { Object.assign(p, rcPatch()); p.tarcza = false; p.prety = true; p.n_pretow = 9; p.pret_szer = 4; p.pret_gleb = 2.4; p.skret = 60; p.pret_z = -1.2; }),
      mk('RC 52 mm: łzy między szprychami', (p) => { Object.assign(p, rcPatch()); p.prety = true; p.n_pretow = 5; p.pret_szer = 3; p.pret_gleb = 3; p.pret_z = 0; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 7; p.wa_b = 5; p.wa_wiaz = 2; p.wa_r = 16.5; }),
      mk('RC 52 mm: gwiazdy', (p) => { Object.assign(p, rcPatch()); p.wa_on = true; p.wa_ksztalt = 7; p.wa_boki = 5; p.wa_a = 7; p.wa_b = 3; p.wa_liczba = 5; p.wa_r = 17; }),
      mk('Dwuczęściowa: 5 szprych, 30 śrub', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 40; p.pret_gleb = 24; p.piasta_wkles = 8; p.sruby_typ = 1; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; p.pierscien_szer = 56; }),
      mk('Trzyczęściowa: siatka, 40 śrub', (p) => { p.wzor = 0; p.n_pretow = 14; p.skret = 45; p.pret_szer = 12; p.pret_gleb = 18; p.piasta_wkles = 6; p.sruby_typ = 2; p.sruby_liczba = 40; p.sruby_m = 7; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; p.pierscien_szer = 52; }),
      mk('Nawiercane szprychy', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 42; p.pret_gleb = 20; p.wa_on = true; p.wa_a = 22; p.wa_wiaz = 1; p.wa_r = 112; p.wa_rzedy = 3; p.wa_odstep = 32; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 125; p.grad_s1 = 104; p.pierscien_szer = 52; }),
      mk('Szprychy ze szczelinami', (p) => { p.wzor = 1; p.n_pretow = 7; p.skret = 12; p.pret_szer = 38; p.pret_gleb = 20; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 80; p.wa_b = 14; p.wa_zaokr = 7; p.wa_wiaz = 1; p.wa_r = 145; p.sruby_typ = 1; p.sruby_liczba = 35; p.piasta_grub = 42; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 125; p.grad_s1 = 104; p.pierscien_szer = 52; }),
      mk('Skręcana krata, 3 części', (p) => { p.wzor = 0; p.n_pretow = 16; p.skret = 34; p.pret_szer = 13; p.pret_szer2 = 10; p.pret_gleb = 22; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_concave = 6; p.piasta_grub = 42; p.pierscien_szer = 44; p.pierscien_grub = 20; p.sruby_typ = 2; p.sruby_liczba = 32; p.sruby_m = 7; p.stopnie = 1; p.stopien_wys = 5; p.dekielek = 2; p.dekielek_wys = 18; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 12; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; }),
      mk('Siatka Y, 2 części', (p) => { p.wzor = 4; p.n_pretow = 10; p.skret = 0; p.pret_szer = 24; p.pret_szer2 = 11; p.pret_podzial = 42; p.pret_rozstaw = 14; p.pret_gleb = 24; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_concave = 10; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien_szer = 36; p.pierscien_grub = 17; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.stopnie = 1; p.stopien_wys = 5; p.dekielek = 1; p.dekielek_wys = 8; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 10; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 130; p.grad_s1 = 105; }),
      mk('Kuta szóstka', (p) => { p.wzor = 1; p.n_pretow = 6; p.skret = 0; p.pret_szer = 46; p.pret_szer2 = 40; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 16; p.pret_wypuk = 0; p.piasta_grub = 46; p.piasta_wkles = 8; p.srub_gleb = 20; p.pierscien = false; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 115; p.grad_s0 = 135; p.grad_s1 = 108; }),
      mk('Głęboki rant, 5 ramion', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 58; p.pret_szer2 = 44; p.pret_gleb = 26; p.pret_gleb2 = 20; p.pret_faza = 7; p.pret_wypuk = 5; p.pret_z = 4; p.piasta_grub = 38; p.pierscien_szer = 30; p.pierscien_grub = 25; p.sruby_typ = 1; p.sruby_liczba = 40; p.sruby_m = 7; p.stopnie = 3; p.stopien_wys = 4; p.dekielek = 1; p.dekielek_wys = 8; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 150; p.grad_g1 = 118; p.grad_s0 = 120; p.grad_s1 = 104; }),
      mk('Lekkie pary, 6 x 2', (p) => { p.wzor = 3; p.n_pretow = 6; p.skret = 0; p.pret_podzial = 0; p.pret_szer = 40; p.pret_szer2 = 16; p.pret_rozstaw = 27; p.pret_gleb = 26; p.pret_gleb2 = 18; p.pret_faza = 3; p.pret_concave = 14; p.pret_wypuk = 0; p.piasta_grub = 44; p.piasta_wkles = 8; p.pierscien = false; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 112; p.grad_s1 = 104; }),
      mk('Rajdowa, 12 ramion', (p) => { p.wzor = 1; p.n_pretow = 12; p.skret = 0; p.pret_szer = 18; p.pret_szer2 = 28; p.pret_gleb = 20; p.pret_faza = 3; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien_szer = 34; p.pierscien_grub = 12; p.dekielek = 1; p.dekielek_wys = 5; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 160; p.grad_g1 = 125; p.grad_s0 = 140; p.grad_s1 = 108; }),
      mk('Głęboki concave, 5 ramion Y', (p) => { p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 35; p.pret_szer = 44; p.pret_szer2 = 22; p.pret_rozstaw = 42; p.pret_gleb = 30; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_rowek = 45; p.pret_rowek_gl = 5; p.pret_concave = 60; p.pret_wypuk = 0; p.pret_z = 4; p.piasta_grub = 38; p.piasta_wkles = 8; p.srub_gleb = 18; p.pierscien = false; p.dekielek = 1; p.dekielek_wys = 4; p.piasta_stozek = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 135; p.grad_s1 = 108; }),
      mk('20 cienkich ramion', (p) => { p.wzor = 1; p.n_pretow = 20; p.skret = 0; p.pret_szer = 13; p.pret_szer2 = 10; p.pret_gleb = 26; p.pret_gleb2 = 14; p.pret_faza = 3; p.pret_concave = 24; p.pret_wypuk = 0; p.piasta_grub = 44; p.pierscien = false; p.dekielek = 1; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 120; p.grad_s0 = 140; p.grad_s1 = 106; }),
      mk('Turbina, szerokie łopaty', (p) => { p.wzor = 1; p.n_pretow = 10; p.skret = 38; p.pret_szer = 20; p.pret_szer2 = 40; p.pret_gleb = 22; p.pret_gleb2 = 14; p.pret_faza = 3; p.pret_concave = 16; p.pret_wypuk = 0; p.piasta_grub = 42; p.pierscien = false; p.dekielek = 1; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 16; p.grad_g0 = 170; p.grad_g1 = 125; p.grad_s0 = 130; p.grad_s1 = 105; }),
      mk('Muscle, 5 ramion', (p) => { p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 62; p.pret_szer2 = 34; p.pret_gleb = 32; p.pret_gleb2 = 24; p.pret_faza = 9; p.pret_wypuk = 12; p.pret_z = 0; p.piasta_grub = 38; p.pierscien = false; p.stopnie = 1; p.stopien_wys = 12; p.dekielek = 1; p.dekielek_sr = 86; p.dekielek_wys = 16; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 140; p.grad_g1 = 115; p.grad_s0 = 118; p.grad_s1 = 104; }),
      mk('Aero, tarcza ze szczelinami', (p) => { p.prety = false; p.tarcza = true; p.tarcza_grub = 10; p.tarcza_z = 24; p.piasta_grub = 40; p.pierscien_szer = 30; p.pierscien_grub = 12; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 62; p.wa_b = 22; p.wa_liczba = 16; p.wa_r = 165; p.wa_obrot = 35; p.stopnie = 1; p.stopien_wys = 4; p.dekielek = 1; p.dekielek_wys = 5; p.srub_gleb = 18; p.piasta_stozek = 14; }),
      mk('Terenowa z beadlockiem', (p) => { p.wzor = 1; p.n_pretow = 8; p.skret = 0; p.pret_szer = 42; p.pret_szer2 = 36; p.pret_gleb = 28; p.pret_gleb2 = 24; p.pret_faza = 6; p.pret_wypuk = 0; p.piasta_grub = 46; p.pierscien_szer = 26; p.pierscien_grub = 14; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 34; p.wa_b = 14; p.wa_zaokr = 7; p.wa_wiaz = 1; p.wa_r = 172; p.beadlock = true; p.beadlock_szer = 30; p.dekielek = 1; p.dekielek_sr = 84; p.dekielek_wys = 14; p.srub_gleb = 18; p.piasta_stozek = 14; p.pret_z = 14; p.grad_g0 = 150; p.grad_g1 = 118; p.grad_s0 = 125; p.grad_s1 = 104; }),
      mk('Szerokie pióra z kolcami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.prety = false; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.tarcza = true; p.tarcza_grub = 14; p.tarcza_z = 34; p.tarcza_concave = 60; p.concave_ksz = 3; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 140; p.wa_b = 156; p.wa_r = 171; p.wa_zaokr = 24; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 5; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 74; p.zeb_do = 100; p.zeb_szer = 1; p.zeb_szer2 = 20; p.zeb_wys = 0; p.zeb_wys2 = 12; p.zeb_gleb = 8; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Gwiazda z nerkami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 36; p.pret_szer = 32; p.pret_szer2 = 26; p.pret_gleb = 22; p.pret_z = 32; p.pret_wypuk = 0; p.pret_faza = 8; p.pret_concave = 60; p.concave_ksz = 5; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 10; p.tarcza_z = 36; p.tarcza_concave = 60; p.wa_on = true; p.wa_ksztalt = 9; p.wa_a = 112; p.wa_b = 68; p.wa_r = 194; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 6; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 29; p.zeb_do = 52; p.zeb_szer = 18; p.zeb_szer2 = 11; p.zeb_wys = 7; p.zeb_wys2 = 5; p.zeb_gleb = 3; p.nakretki = 2; p.nakretki_wys = 12; p.dekielek = 1; p.dekielek_wys = 16; }, true),
      mk('Pięć okien z przetłoczeniami', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.prety = false; p.pierscien = false; p.srodek_wsun = 70; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 16; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 37; p.tarcza_concave = 55; p.concave_ksz = 3; p.faldy = 5; p.faldy_wys = -14; p.faldy_szer = 8; p.faldy_szer2 = 100; p.faldy_kat0 = 0; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 112; p.wa_b = 66; p.wa_r = 190; p.wa_zaokr = 16; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 8; p.wa_ramka_wys = 6; p.nakretki = 1; p.nakretki_wys = 0; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Ostre widełki, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 28; p.pret_rozstaw = 36; p.pret_szer = 52; p.pret_szer2 = 16; p.pret_gleb = 30; p.pret_gleb2 = 18; p.pret_z = 10; p.pret_wypuk = 0; p.pret_faza = 6; p.pret_concave = 35; p.concave_ksz = 4; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 130; p.grad_g1 = 110; p.grad_s0 = 125; p.grad_s1 = 105; p.pierscien_szer = 26; p.pierscien_grub = 22; p.sruby_typ = 1; p.sruby_liczba = 20; p.sruby_m = 6; p.sruby_grupa = 2; p.sruby_grupa_kat = 9; p.nakretki = 1; p.nakretki_wys = 6; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Klasyczna gwiazda, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 52; p.pret_szer2 = 42; p.pret_gleb = 22; p.pret_z = 20; p.pret_wypuk = 0; p.pret_faza = 6; p.pret_concave = 50; p.concave_ksz = 5; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 20; p.piasta_stozek = 8; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 22; p.tarcza_concave = 50; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 136; p.wa_b = 118; p.wa_r = 186; p.wa_zaokr = 18; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.dekielek = 1; p.dekielek_sr = 84; p.dekielek_wys = 10; }, true),
      mk('Łuki i grzbiety', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 50; p.pret_podzial = 62; p.pret_rozstaw = 20; p.pret_szer = 16; p.pret_szer2 = 10; p.pret_gleb = 20; p.pret_z = 28; p.pret_wypuk = 0; p.pret_faza = 5; p.pret_concave = 70; p.concave_ksz = 3; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.srub_kat0 = 36; p.tarcza = true; p.tarcza_grub = 14; p.tarcza_z = 30; p.tarcza_concave = 70; p.wa_on = true; p.wa_ksztalt = 8; p.wa_a = 170; p.wa_b = 140; p.wa_r = 170; p.wa_obrot = 180; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 11; p.wa_ramka_wys = 7; p.wb_on = true; p.wb_ksztalt = 5; p.wb_a = 30; p.wb_b = 26; p.wb_r = 226; p.wb_liczba = 5; p.wb_kat0 = 0; p.wb_obrot = 180; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Stożkowe ramiona', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_r0 = 60; p.pret_boki = 24; p.pret_szer = 24; p.pret_szer2 = 88; p.pret_gleb = 28; p.pret_gleb2 = 56; p.pret_z = 8; p.pret_wypuk = 0; p.pret_concave = 10; p.pierscien_szer = 44; p.pierscien_grub = 42; p.srodek_wsun = 75; p.piasta_grub = 34; p.piasta_wkles = -10; p.srub_gleb = 10; p.piasta_stozek = 0; p.srub_kat0 = 36; p.nakretki = 2; p.nakretki_wys = 18; }, true),
      mk('Rozdwojone ramiona, głęboki rant', (p) => { p.srednica_cale = 22; p.szerokosc_j = 12.5; p.et = 65; p.studnia_gleb = 13; p.rant_wys = 12; p.wzor = 3; p.n_pretow = 5; p.skret = 0; p.pret_podzial = 16; p.pret_rozstaw = 29; p.pret_szer = 54; p.pret_szer2 = 24; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_z = 12; p.pret_wypuk = 0; p.pret_faza = 4; p.pret_rowek = 36; p.pret_rowek_gl = 5; p.pret_concave = 45; p.concave_ksz = 4; p.pierscien = false; p.srodek_wsun = 75; p.piasta_grub = 40; p.piasta_wkles = 0; p.srub_gleb = 18; p.piasta_stozek = 14; p.grad_g0 = 130; p.grad_g1 = 110; p.grad_s0 = 120; p.grad_s1 = 105; p.nakretki = 1; p.nakretki_wys = 4; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: 3 szerokie ramiona', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 26; p.tarcza_z = 27; p.tarcza_concave = 28; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 212; p.wa_b = 104; p.wa_r = 146; p.wa_zaokr = 34; p.wa_liczba = 3; p.wa_kat0 = 60; p.wa_ramka = 6; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Lata 90: równoległe pary, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 2; p.pret_grupa_typ = 1; p.pret_grupa_kat = 13; p.skret = 0; p.pret_szer = 32; p.pret_szer2 = 28; p.pret_gleb = 28; p.pret_gleb2 = 22; p.pret_faza = 4; p.pret_z = 10; p.pret_wypuk = 0; p.pret_concave = 0; p.srodek_wsun = 32; p.pierscien_szer = 30; p.pierscien_grub = 16; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.dekielek = 1; p.dekielek_wys = 4; }, true),
      mk('Lata 90: 20 ramion po cztery', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 4; p.pret_grupa_kat = 14; p.skret = 0; p.pret_szer = 13; p.pret_szer2 = 14; p.pret_gleb = 26; p.pret_gleb2 = 20; p.pret_faza = 4; p.pret_z = 14; p.pret_wypuk = 0; p.pret_concave = 6; p.srodek_wsun = 20; p.pierscien_szer = 32; p.pierscien_grub = 12; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 7; }, true),
      mk('Lata 90: równoległe trójki', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.pret_grupa = 3; p.pret_grupa_typ = 1; p.pret_grupa_kat = 7; p.skret = 0; p.pret_szer = 15; p.pret_szer2 = 14; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 3; p.pret_z = 8; p.pret_wypuk = 0; p.pret_concave = 26; p.srodek_wsun = 15; p.pierscien = false; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: monoblok, 5 małych okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 18; p.tarcza_z = 32; p.tarcza_concave = -14; p.concave_ksz = 2.5; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 84; p.wa_b = 40; p.wa_r = 170; p.wa_zaokr = 15; p.wa_liczba = 5; p.wa_kat0 = 36; p.piasta_wkles = 0; p.dekielek = 1; p.dekielek_sr = 78; p.dekielek_wys = 3; }, true),
      mk('Lata 90: piła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 20; p.tarcza_z = 28; p.tarcza_concave = 30; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 34; p.wa_b = 78; p.wa_r = 158; p.wa_zaokr = 8; p.wa_liczba = 16; p.wa_skos = 32; p.piasta_wkles = 6; p.dekielek = 1; p.dekielek_wys = 8; }, true),
      mk('Lata 90: turbowentylator', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 34; p.tarcza_concave = 26; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 20; p.wa_b = 34; p.wa_r = 178; p.wa_zaokr = 5; p.wa_liczba = 30; p.wa_skos = 10; p.zeb_liczba = 30; p.zeb_kat0 = 0; p.zeb_od = 45; p.zeb_do = 98; p.zeb_szer = 4; p.zeb_szer2 = 7; p.zeb_wys = 5; p.zeb_wys2 = 12; p.zeb_gleb = 6; p.zeb_skret = 26; p.piasta_wkles = 0; p.dekielek = 2; p.dekielek_wys = 22; }, true),
      mk('Lata 90: 100 drutów, nakrętka motylkowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 0; p.n_pretow = 50; p.skret = 38; p.pret_r0 = 50; p.pret_szer = 5; p.pret_gleb = 5; p.pret_boki = 8; p.pret_z = 24; p.pret_wypuk = 0; p.pierscien_szer = 16; p.pierscien_grub = 5; p.srodek_wsun = 20; p.dekielek = 3; p.dekielek_sr = 128; p.dekielek_wys = 34; }, true),
      mk('Lata 90: wyścigowa, 5 szerokich okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 29; p.tarcza_concave = 34; p.concave_ksz = 2; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 126; p.wa_b = 98; p.wa_r = 148; p.wa_zaokr = 30; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 7; p.wa_ramka_wys = 4; p.piasta_wkles = 5; p.dekielek = 1; }, true),
      mk('Lata 90: 5 rur, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pret_z = 18; p.tarcza = true; p.tarcza_grub = 12; p.tarcza_z = 28; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 82; p.wa_r = 145; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 9; p.wa_ramka_wys = 18; p.wa_gladkosc = 64; p.srodek_wsun = 45; p.pierscien_szer = 22; p.pierscien_grub = 14; p.sruby_typ = 1; p.sruby_liczba = 40; p.sruby_m = 6; p.dekielek = 1; p.dekielek_wys = 6; }, true),
      mk('Lata 90: wir, 6 zakręconych okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 26; p.tarcza_z = 27; p.tarcza_concave = 30; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 108; p.wa_b = 100; p.wa_r = 147; p.wa_zaokr = 10; p.wa_liczba = 6; p.wa_skos = 48; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 10; }, true),
      mk('Lata 90: duże i małe koła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 18; p.tarcza_z = 30; p.tarcza_concave = 20; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 84; p.wa_r = 152; p.wa_liczba = 5; p.wa_kat0 = 36; p.wa_ramka = 6; p.wa_ramka_wys = 4; p.wa_gladkosc = 64; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 38; p.wb_r = 178; p.wb_liczba = 5; p.wb_kat0 = 0; p.wb_ramka = 4; p.wb_ramka_wys = 3; p.dekielek = 1; }, true),
      mk('Lata 90: 5 zakręconych ramion', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.skret = 16; p.pret_szer = 54; p.pret_szer2 = 66; p.pret_gleb = 32; p.pret_gleb2 = 28; p.pret_faza = 10; p.pret_z = 10; p.pret_wypuk = 10; p.pret_concave = 12; p.pierscien = false; p.grad_s0 = 142; p.grad_s1 = 112; p.dekielek = 1; p.dekielek_wys = 5; }, true),
      mk('Lata 90: rajdowa, 8 ramion V', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 8; p.skret = 0; p.pret_podzial = 0; p.pret_rozstaw = 22; p.pret_szer = 30; p.pret_szer2 = 14; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 3; p.pret_z = 12; p.pret_wypuk = 0; p.pret_concave = 14; p.pierscien_szer = 26; p.pierscien_grub = 8; p.dekielek = 1; }, true),
      mk('Lata 90: drag, nawiercana tarcza', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.tarcza = true; p.tarcza_grub = 8; p.tarcza_z = 34; p.tarcza_concave = -8; p.wa_on = true; p.wa_ksztalt = 0; p.wa_a = 28; p.wa_r = 148; p.wa_liczba = 15; p.srodek_wsun = 40; p.pierscien_szer = 14; p.pierscien_grub = 22; p.sruby_typ = 1; p.sruby_liczba = 45; p.sruby_m = 5; p.wb_on = true; p.wb_a = 12; p.wb_r = 112; p.wb_liczba = 15; p.wb_kat0 = 12; p.dekielek = 1; p.dekielek_wys = 12; }, true),
      mk('Lata 90: 7 owali', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 20; p.tarcza_z = 30; p.tarcza_concave = 24; p.wa_on = true; p.wa_ksztalt = 1; p.wa_a = 96; p.wa_b = 64; p.wa_r = 148; p.wa_liczba = 7; p.wa_ramka = 7; p.wa_ramka_wys = 5; p.wa_gladkosc = 64; p.dekielek = 1; }, true),
      mk('Lata 90: 16 żyletek', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 16; p.skret = 26; p.pret_szer = 9; p.pret_szer2 = 14; p.pret_gleb = 56; p.pret_gleb2 = 30; p.pret_faza = 3; p.pret_z = -8; p.pret_wypuk = 0; p.pret_concave = 40; p.concave_ksz = 2; p.pierscien = false; p.dekielek = 1; p.dekielek_sr = 80; p.dekielek_wys = 8; }, true),
      mk('Lata 90: grube i cienkie ramiona, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 5; p.skret = 0; p.pret_szer = 46; p.pret_szer2 = 36; p.pret_gleb = 28; p.pret_gleb2 = 22; p.pret_faza = 5; p.pret_rowek = 40; p.pret_rowek_gl = 6; p.pret_z = 12; p.pret_wypuk = 0; p.zeb_liczba = 5; p.zeb_kat0 = 36; p.zeb_od = 26; p.zeb_do = 100; p.zeb_szer = 26; p.zeb_szer2 = 10; p.zeb_wys = -8; p.zeb_wys2 = -4; p.zeb_gleb = 18; p.srodek_wsun = 35; p.pierscien_szer = 26; p.pierscien_grub = 16; p.sruby_typ = 2; p.sruby_liczba = 40; p.sruby_m = 6; p.dekielek = 1; }, true),
      mk('Lata 90: terenowa, 8 okien', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 16; p.tarcza_z = 32; p.tarcza_concave = 0; p.wa_on = true; p.wa_ksztalt = 10; p.wa_a = 78; p.wa_b = 62; p.wa_r = 156; p.wa_zaokr = 22; p.wa_liczba = 8; p.wa_ramka = 6; p.wa_ramka_wys = 5; p.srodek_wsun = 40; p.dekielek = 1; p.dekielek_sr = 88; p.dekielek_wys = 40; }, true),
      mk('Lata 90: podwójna siatka, dwuczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 0; p.n_pretow = 10; p.pret_grupa = 2; p.pret_grupa_kat = 7; p.skret = 54; p.pret_szer = 11; p.pret_szer2 = 9; p.pret_gleb = 24; p.pret_gleb2 = 16; p.pret_faza = 3; p.pret_z = 12; p.pret_wypuk = 0; p.pret_concave = 8; p.srodek_wsun = 20; p.pierscien_szer = 28; p.pierscien_grub = 14; p.sruby_typ = 1; p.sruby_liczba = 35; p.sruby_m = 6; p.dekielek = 2; p.dekielek_wys = 16; }, true),
      mk('3 ramiona: aero, grube', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 28; p.tarcza_z = 26; p.tarcza_concave = 8; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 0; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 190; p.wa_b = 92; p.wa_r = 148; p.wa_zaokr = 44; p.wa_kat0 = 60; p.dekielek_sr = 90; }, true),
      mk('3 ramiona: sportowe łopaty', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 6; p.dekielek_wys = 16; p.pret_szer = 92; p.pret_szer2 = 66; p.pret_gleb = 34; p.pret_gleb2 = 26; p.pret_faza = 12; p.pret_concave = 18; p.pierscien = false; }, true),
      mk('3 ramiona: podwójne', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 2; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_rozstaw = 18; p.pret_szer = 34; p.pret_szer2 = 30; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 14; p.pierscien_szer = 32; p.pierscien_grub = 12; }, true),
      mk('3 ramiona: szerokie Y', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_podzial = 45; p.pret_rozstaw = 42; p.pret_szer = 56; p.pret_szer2 = 30; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 6; p.pret_concave = 16; p.pierscien_szer = 30; p.pierscien_grub = 10; }, true),
      mk('3 ramiona: śmigło', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 48; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 14; p.pret_szer = 84; p.pret_szer2 = 48; p.pret_gleb = 26; p.pret_gleb2 = 18; p.pret_faza = 8; p.pret_concave = 22; p.pierscien = false; }, true),
      mk('3 ramiona: nawiercane', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 86; p.pret_szer2 = 78; p.pret_gleb = 24; p.pret_faza = 6; p.wa_on = true; p.wa_a = 30; p.wa_wiaz = 1; p.wa_r = 112; p.wa_rzedy = 3; p.wa_odstep = 40; p.pierscien_szer = 40; p.pierscien_grub = 14; }, true),
      mk('3 ramiona: skośne okna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 20; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 170; p.wa_b = 100; p.wa_r = 146; p.wa_zaokr = 26; p.wa_skos = 38; }, true),
      mk('3 ramiona: wachlarz, głęboki rant', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 40; p.pret_szer2 = 130; p.pret_gleb = 34; p.pret_gleb2 = 20; p.pret_faza = 8; p.sruby_typ = 1; p.sruby_liczba = 30; p.sruby_m = 7; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('3 ramiona: wyścigowe, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 3; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 5; p.dekielek_wys = 16; p.pret_szer = 68; p.pret_szer2 = 52; p.pret_gleb = 34; p.pret_gleb2 = 24; p.pret_faza = 10; p.pret_rowek = 30; p.pret_rowek_gl = 7; p.sruby_typ = 2; p.sruby_liczba = 36; p.sruby_m = 7; p.stopnie = 2; p.stopien_wys = 5; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('3 ramiona: trzy duże koła', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 10; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 3; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 0; p.wa_a = 112; p.wa_r = 138; p.wa_kat0 = 60; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 26; p.wb_liczba = 3; p.wb_r = 178; }, true),
      mk('4 ramiona: klasyczne, trzyczęściowa', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 14; p.pret_szer = 58; p.pret_szer2 = 50; p.pret_gleb = 32; p.pret_gleb2 = 24; p.pret_faza = 10; p.sruby_typ = 2; p.sruby_liczba = 32; p.sruby_m = 7; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: koniczyna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 14; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 0; p.wa_a = 98; p.wa_r = 142; p.wa_kat0 = 45; }, true),
      mk('4 ramiona: podwójne', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 2; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_rozstaw = 15; p.pret_szer = 26; p.pret_szer2 = 24; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 4; p.pret_concave = 14; p.pierscien_szer = 30; p.pierscien_grub = 12; }, true),
      mk('4 ramiona: Y', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 3; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_podzial = 42; p.pret_rozstaw = 34; p.pret_szer = 46; p.pret_szer2 = 24; p.pret_gleb = 30; p.pret_gleb2 = 20; p.pret_faza = 5; p.pret_concave = 18; p.pierscien_szer = 28; p.pierscien_grub = 10; }, true),
      mk('4 ramiona: rajdowy krzyż', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 8; p.dekielek = 1; p.dekielek_wys = 10; p.pret_szer = 86; p.pret_szer2 = 62; p.pret_gleb = 30; p.pret_gleb2 = 26; p.pret_faza = 8; p.pierscien = false; p.dekielek_sr = 96; }, true),
      mk('4 ramiona: retro okna', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 20; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 118; p.wa_b = 96; p.wa_r = 146; p.wa_zaokr = 24; p.wa_kat0 = 45; }, true),
      mk('4 ramiona: ze szczelinami', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 1; p.dekielek_wys = 6; p.pret_szer = 72; p.pret_szer2 = 64; p.pret_gleb = 24; p.pret_faza = 6; p.wa_on = true; p.wa_ksztalt = 3; p.wa_a = 86; p.wa_b = 18; p.wa_zaokr = 9; p.wa_wiaz = 1; p.wa_r = 136; p.sruby_typ = 1; p.sruby_liczba = 32; p.pierscien_szer = 44; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: pary równoległe', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 0; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 6; p.dekielek_wys = 16; p.pret_grupa = 2; p.pret_grupa_typ = 1; p.pret_grupa_kat = 15; p.pret_szer = 30; p.pret_szer2 = 28; p.pret_gleb = 30; p.pret_gleb2 = 22; p.pret_faza = 5; p.srodek_wsun = 35; p.pierscien_szer = 30; p.pierscien_grub = 16; }, true),
      mk('4 ramiona: zakręcone', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.wzor = 1; p.n_pretow = 4; p.skret = 30; p.pret_z = 10; p.pret_wypuk = 4; p.dekielek = 2; p.dekielek_wys = 12; p.pret_szer = 56; p.pret_szer2 = 72; p.pret_gleb = 28; p.pret_gleb2 = 20; p.pret_faza = 9; p.pret_concave = 16; p.pierscien = false; }, true),
      mk('4 ramiona: slot mag', (p) => { p.srednica_cale = 18; p.szerokosc_j = 9; p.et = 30; p.piasta_grub = 40; p.srub_gleb = 18; p.piasta_stozek = 14; p.prety = false; p.pierscien = false; p.tarcza = true; p.tarcza_grub = 22; p.tarcza_z = 26; p.tarcza_concave = 16; p.concave_ksz = 2; p.wa_on = true; p.wa_liczba = 4; p.wa_ramka = 5; p.wa_ramka_wys = 3; p.piasta_wkles = 4; p.dekielek = 1; p.dekielek_wys = 6; p.wa_ksztalt = 10; p.wa_a = 96; p.wa_b = 70; p.wa_r = 146; p.wa_zaokr = 30; p.wa_kat0 = 45; p.wb_on = true; p.wb_ksztalt = 0; p.wb_a = 24; p.wb_liczba = 4; p.wb_r = 166; p.wb_kat0 = 0; p.sruby_typ = 0; }, true),
    ];
  }


  // Zamienia czesci w gotowe bufory (pozycje/normalne per naroznik) - do podgladu 3D i eksportu.
  function toBuffers(P, scale) {
    const out = {};
    for (const [k, name] of PART_NAMES) { out[k] = finalize(P[k], 35, scale); out[k].name = name; }
    return out;
  }

  // OBJ (jednostki: scale * mm; domyslnie metry) - jeden obiekt na czesc.
  function exportObj(P, scale) {
    scale = scale === undefined ? 0.001 : scale;
    const chunks = [];
    let base = 1;
    for (const [k, name] of PART_NAMES) {
      const o = finalize(P[k], 35, scale);
      if (!o.count) continue;
      chunks.push('o ' + name + '\n');
      let s = '';
      for (let i = 0; i < o.pos.length; i += 3) s += 'v ' + o.pos[i].toFixed(4) + ' ' + o.pos[i + 1].toFixed(4) + ' ' + o.pos[i + 2].toFixed(4) + '\n';
      chunks.push(s); s = '';
      for (let i = 0; i < o.nrm.length; i += 3) s += 'vn ' + o.nrm[i].toFixed(4) + ' ' + o.nrm[i + 1].toFixed(4) + ' ' + o.nrm[i + 2].toFixed(4) + '\n';
      chunks.push(s); s = '';
      for (let i = 0; i < o.count; i += 3) {
        const a = i + base, b = i + 1 + base, c = i + 2 + base;
        s += 'f ' + a + '//' + a + ' ' + b + '//' + b + ' ' + c + '//' + c + '\n';
        if (s.length > 1 << 20) { chunks.push(s); s = ''; }
      }
      chunks.push(s);
      base += o.count;
    }
    return chunks;
  }

  // Binarny STL (wszystkie czesci razem).
  function exportStl(P, scale) {
    scale = scale === undefined ? 0.001 : scale;
    const parts = PART_NAMES.map(([k]) => finalize(P[k], 35, scale));
    let nt = 0;
    for (const o of parts) nt += o.count / 3;
    const buf = new ArrayBuffer(84 + nt * 50);
    const dv = new DataView(buf);
    dv.setUint32(80, nt, true);
    let off = 84;
    for (const o of parts)
      for (let t = 0; t < o.count; t += 3) {
        const a = [o.pos[3 * t], o.pos[3 * t + 1], o.pos[3 * t + 2]], b = [o.pos[3 * t + 3], o.pos[3 * t + 4], o.pos[3 * t + 5]], c = [o.pos[3 * t + 6], o.pos[3 * t + 7], o.pos[3 * t + 8]];
        const n = unit(cross(sub(b, a), sub(c, a)));
        for (const v of [n, a, b, c]) for (let i = 0; i < 3; ++i) { dv.setFloat32(off, v[i], true); off += 4; }
        dv.setUint16(off, 0, true); off += 2;
      }
    return buf;
  }

  // Binarny STL samego dekielka (do druku 3D), w mm. null, gdy felga nie ma dekielka.
  function exportStlTurbo(P, scale) {
    if (!P.fan.f.length) return null;
    const pusta = new Mesh(false), czesci = {};
    for (const [k] of PART_NAMES) czesci[k] = pusta;
    for (const k of ['fan', 'vanes', 'rivets']) czesci[k] = P[k];
    return exportStl(czesci, scale === undefined ? 1 : scale);
  }
  function exportStlDekielek(P, scale) {
    if (!P.dk) return null;
    const pusta = new Mesh(false), czesci = {};
    for (const [k] of PART_NAMES) czesci[k] = pusta;
    czesci.extra = { p: P.extra.p, f: P.extra.f.slice(P.dk.od, P.dk.koniec) };
    return exportStl(czesci, scale === undefined ? 1 : scale);
  }

  root.WheelGen = { start, dopasuj, hexMap, rcPatch, defaults, build, stats, presety, toBuffers, exportObj, exportStl, exportStlDekielek, exportStlTurbo, wymiaryDekielka, wymiaryTurbo };
})(typeof window !== 'undefined' ? window : globalThis);
