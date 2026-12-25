// Test nowych ksztaltow: zwezanie, concave, faza, rowek, ramiona Y, rant schodkowy, dekielek, beadlock, nowe wzory. Uruchom: node test_nowe.js [czesc/ile_czesci]
// Podzial na czesci pozwala uruchomic kilka naraz, np. 1/4, 2/4, 3/4 i 4/4.
globalThis.earcut = require('./lib/earcut.min.js'); require('./wheelgen.js');
const W = globalThis.WheelGen, [ktora, ileCz] = (process.argv[2] || '1/1').split('/').map(Number); let bad = 0, n = 0, nr = 0;
const vol = (m) => { let v = 0; for (let i = 0; i < m.f.length; i += 3) { const [a, b, c] = [m.p[m.f[i]], m.p[m.f[i + 1]], m.p[m.f[i + 2]]]; v += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; } return v; };
const CZ = ['barrel', 'hub', 'bars', 'ring', 'disc', 'extra', 'bolts', 'fan', 'vanes', 'rivets'];
function t(name, o, chk) {
  if (nr++ % ileCz !== ktora - 1) return;
  const p = Object.assign(W.defaults(), o); let P, s, r = '', ok = false;
  try {
    P = W.build(p); s = W.stats(P); r = chk ? chk(P, p) : '';
    ok = s.open === 0 && s.nonManifold === 0 && r !== false && CZ.every((k) => P[k].p.every((q) => isFinite(q[0]) && isFinite(q[1]) && isFinite(q[2])));
  } catch (e) { r = e.message; }
  ++n; if (!ok) ++bad;
  if (!ok || name[0] !== '~') console.log((ok ? 'OK  ' : 'ZLE ') + name.padEnd(52), s ? 'open=' + s.open + ' nm=' + s.nonManifold + ' tris=' + s.tris : '', r);
  if (!ok && name[0] === '~') console.log('    ' + JSON.stringify(o));
}
const blisko = (a, b, tol) => Math.abs(a / b - 1) < (tol || 0.01) ? (a / b).toFixed(4) : (console.log('    jest ' + a + ', mialo byc ' + b), false);
const przod = (m) => Math.max(...m.p.map((q) => -q[1])), promien = (P, q) => Math.hypot(q[0], q[2] - P.RF);
// proste ramiona konczace sie w powietrzu (pret_d1): dlugosc L = 200 - 78
const S = { wzor: 1, n_pretow: 5, skret: 0, pret_szer: 40, pret_gleb: 24, pret_wypuk: 0, pret_d1: 400 }, L = 200 - 78;

// ---- ramiona ----
t('zwezanie: objetosc = calka z przekroju', { ...S, pret_szer2: 20, pret_gleb2: 12 }, (P) => blisko(vol(P.bars), 5 * L * (40 * 24 + (40 * -12 + 24 * -20) / 2 + 20 * 12 / 3)));
t('faza: przekroj mniejszy o 1,2 c*c', { ...S, pret_faza: 5 }, (P) => blisko(vol(P.bars), 5 * L * (40 * 24 - 30)));
t('rowek: przekroj mniejszy o trapez', { ...S, pret_rowek: 50, pret_rowek_gl: 6 }, (P) => blisko(vol(P.bars), 5 * L * (40 * 24 - (10 + 7) * 6)));
t('przekroj 8 bokow, zwezany', { ...S, pret_boki: 8, pret_szer2: 24 }, (P) => vol(P.bars) > 0);
t('concave: koniec wysuniety o 30 mm', { ...S, szerokosc_j: 12, pret_concave: 30 }, (P) => Math.abs(przod(P.bars) - (35 + 2 + 24 + 1 + 30)) < 1e-6);
t('concave: glebokosc przy obreczy nie zmienia frontu', { ...S, szerokosc_j: 12, pret_concave: 30, pret_gleb2: 10 }, (P) => Math.abs(przod(P.bars) - (35 + 2 + 24 + 1 + 30)) < 1e-6);
t('concave 150 na waskiej feldze nie wystaje za rant', { ...S, pret_d1: 0, szerokosc_j: 6.5, pret_concave: 150 }, (P, p) => przod(P.bars) <= p.szerokosc_j * 12.7);
t('faza i rowek wieksze niz ramie sa przycinane', { ...S, pret_szer: 8, pret_gleb: 6, pret_faza: 60, pret_rowek: 100, pret_rowek_gl: 60 }, (P) => vol(P.bars) > 5 * L * 8 * 6 * 0.3);
t('Y: pien i dwa ramiona na szpryche', { ...S, wzor: 3, pret_rozstaw: 30 }, (P) => P.rBars.components === 15);
t('Y z podzialem 0 = pary od piasty (V)', { ...S, wzor: 3, pret_podzial: 0, pret_rozstaw: 30 }, (P) => P.rBars.components === 10);
t('siatka Y: konce sasiadow sie spotykaja', { ...S, wzor: 4, n_pretow: 10, pret_szer: 20, pret_szer2: 10, pret_rozstaw: 0 }, (P) => {
  const kat = P.bars.p.filter((q) => promien(P, q) > 199.9 && promien(P, q) < 200.2).map((q) => Math.atan2(q[2] - P.RF, q[0]) * 180 / Math.PI);
  return kat.length > 0 && kat.every((a) => { const d = ((a - 18) % 36 + 36) % 36; return Math.min(d, 36 - d) < 4; });
});
for (const wz of [0, 1, 2, 3, 4]) for (const pier of [true, false]) t('koniec ramion w sciance, styl ' + wz + (pier ? ', pierscien' : ''), { wzor: wz, n_pretow: 7, skret: 20, pret_szer: 26, pret_szer2: 16, pret_concave: 18, pierscien: pier, pierscien_grub: 8, pret_faza: 3 }, (P, p) => {
  const sg = p.segmenty, m = P.barrel.p, zew = []; for (let i = 0; i < 33; ++i) zew.push([-m[i * sg][1], promien(P, m[i * sg])]);
  const rz = (z) => { for (let i = 0; i + 1 < zew.length; ++i) if (zew[i][0] <= z && z <= zew[i + 1][0]) return zew[i][1] + (zew[i + 1][1] - zew[i][1]) * (z - zew[i][0]) / Math.max(1e-9, zew[i + 1][0] - zew[i][0]); return 1e9; };
  let naj = -1e9; for (const q of P.bars.p) naj = Math.max(naj, promien(P, q) - rz(-q[1]));
  return naj <= 0.01 && naj > -p.grubosc - 8 ? 'najdalej ' + naj.toFixed(2) + ' mm od zewnatrz' : (console.log('    najdalej ' + naj), false);
});

// ---- gradient: grubosc i szerokosc ramienia w 5 miejscach miedzy piasta a obrecza ----
const G = (k, ...v) => Object.fromEntries(v.map((x, i) => ['grad_' + k + i, x]));
const szer = (P, r) => 2 * Math.max(...P.bars.p.filter((q) => q[0] > 0 && Math.abs(q[2] - P.RF) < 60 && Math.abs(q[0] - r) < 1.6).map((q) => Math.abs(q[2] - P.RF)));
t('gradient szerokosci 50% wszedzie = polowa objetosci', { ...S, ...G('s', 50, 50, 50, 50, 50) }, (P) => blisko(vol(P.bars), 5 * L * 20 * 24));
t('gradient grubosci 150% wszedzie, przod bez zmian', { ...S, ...G('g', 150, 150, 150, 150, 150) }, (P) => Math.abs(przod(P.bars) - (35 + 2 + 24 + 1)) < 1e-6 && blisko(vol(P.bars), 5 * L * 40 * 36));
t('gradient: 200% szerokosci w polowie drogi', { ...S, ...G('s', 100, 100, 200, 100, 100) }, (P) => blisko(szer(P, 78 + L / 2), 80) && blisko(szer(P, 78 + L / 4), 40, 0.03) && blisko(szer(P, 200), 40));
t('gradient nie przeskakuje poza podane punkty', { ...S, ...G('s', 200, 100, 100, 40, 40) }, (P) => { const w = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1].map((k) => szer(P, 78 + L * k)); return w.every((x, i) => x > 15.99 && x < 80.01 && (!i || x <= w[i - 1] + 0.01)) || (console.log('    ' + w), false); });
t('gradient mnozy szerokosc i glebokosc przy obreczy', { ...S, pret_szer2: 20, ...G('s', 100, 100, 100, 100, 200) }, (P) => blisko(szer(P, 200), 40));
for (const wz of [3, 4]) t('gradient na ramionach Y, styl ' + wz, { ...S, wzor: wz, pret_rozstaw: 30, pret_faza: 3, ...G('s', 150, 90, 70, 80, 130), ...G('g', 180, 120, 100, 80, 80) }, (P) => P.rBars.components === 15);
t('gradient z otworami', { ...S, ...G('s', 160, 100, 80, 100, 120), wa_on: true, wa_a: 12, wa_wiaz: 1, wa_r: 140 }, (P) => P.cuts.placed === 5 && P.cuts.poza === 0);

// ---- piasta ----
const HB = { ...S, prety: false, pierscien: false, piasta_grub: 45, piasta_wkles: 0 };
t('piasta grubsza w strone auta o 30 mm: tyl sie cofa, przod i ramiona bez zmian', { ...HB, piasta_tyl: 30 }, (P, p) => { const z = (m) => m.p.map((q) => -q[1]), B = W.build(Object.assign({}, p, { piasta_tyl: 0 })); return Math.abs(Math.min(...z(B.hub)) - Math.min(...z(P.hub)) - 30) < 0.01 && Math.abs(Math.max(...z(B.hub)) - Math.max(...z(P.hub))) < 0.01 && JSON.stringify(B.bars.p) === JSON.stringify(P.bars.p); });
t('piasta w strone auta: maksimum z rozszerzeniem', { ...HB, piasta_tyl: 80, piasta_stozek: 60 });
t('piasta rozszerzona do tylu o 14 mm', { ...HB, piasta_stozek: 14 }, (P) => { const r = (a, b) => Math.max(...P.hub.p.filter((q) => -q[1] >= a && -q[1] <= b).map((q) => promien(P, q))); return Math.abs(r(35, 45) - 98) < 0.01 && Math.abs(r(79, 80) - 76) < 0.01; });
t('piasta: srodek grubszy niz brzeg', { ...HB, piasta_wkles: -15 }, (P) => { const z = (a, b) => Math.max(...P.hub.p.filter((q) => promien(P, q) >= a && promien(P, q) <= b).map((q) => -q[1])); return Math.abs(z(33, 33.6) - (35 + 45 + 15)) < 0.01 && Math.abs(z(75.9, 76.1) - 80) < 0.01; });
for (const d of [1, 2]) t('dekielek ' + d + ' na wypuklej piascie', { ...HB, piasta_wkles: -30, dekielek: d }, (P) => vol(P.extra) > 0);
t('piasta: skrajne wartosci', { ...HB, piasta_grub: 3, piasta_wkles: -90, piasta_stozek: 60 });

// ---- gleboki rant, wygieta tarcza, przetloczenia, okna z obwodka, zeberka, nakretki ----
const z = (m, a, b, P) => { const q = m.p.filter((q) => promien(P, q) >= a && promien(P, q) <= b).map((q) => -q[1]); return [Math.min(...q), Math.max(...q)]; };
const TD = { ...S, prety: false, pierscien: false, piasta_grub: 40, tarcza: true, tarcza_grub: 8, tarcza_z: 36, szerokosc_j: 10, segmenty: 144 };   // przod tarczy na wysokosci 75
const plaska = W.build(Object.assign(W.defaults(), TD));
t('wsuniecie srodka o 50 mm rusza srodek, nie obrecz', { ...S, tarcza: true, dekielek: 1, srodek_wsun: 50 }, (P, p) => { const A = W.build({ ...p, srodek_wsun: 0 }); return Math.abs(przod(A.hub) - przod(P.hub) - 50) < 1e-6 && Math.abs(przod(A.bars) - przod(P.bars) - 50) < 1e-6 && Math.abs(przod(A.disc) - przod(P.disc) - 50) < 1e-6 && Math.abs(przod(A.extra) - przod(P.extra) - 50) < 1e-6 && przod(A.barrel) === przod(P.barrel); });
t('wsuniecie srodka nie wypycha piasty z tylu', { ...S, srodek_wsun: 250 }, (P, p) => Math.max(...P.hub.p.map((q) => q[1])) < p.szerokosc_j * 12.7);
t('concave wygiete dopiero przy obreczy', { ...S, pret_concave: 40, concave_ksz: 5 }, (P, p) => { const A = W.build({ ...p, concave_ksz: 1.5 }), w = (Q) => z(Q.bars, 145, 155, Q)[1]; return w(A) - w(P) > 8 && Math.abs(przod(A.bars) - przod(P.bars)) < 0.01; });
t('wygieta tarcza: przy obreczy o 30 mm wyzej, ta sama grubosc', { ...TD, tarcza_concave: 30 }, (P) => { const [, a] = z(P.disc, 74, 76, P), r = Math.max(...P.disc.p.map((q) => promien(P, q))), [b0, b1] = z(P.disc, r - 0.05, r + 1, P); return Math.abs(a - 75) < 0.01 && Math.abs(b1 - 105) < 0.01 && Math.abs(b1 - b0 - 8) < 0.01 && blisko(vol(P.disc), vol(plaska.disc), 0.03); });
t('wygieta tarcza nie wychodzi poza rant', { ...TD, tarcza_concave: 150 }, (P, p) => przod(P.disc) <= p.szerokosc_j * 12.7 - 2.99);
t('wygieta tarcza do tylu z otworami', { ...TD, tarcza_concave: -40, wa_on: true, wa_a: 40, wa_liczba: 8, wa_r: 150 }, (P) => P.cuts.placed === 8);
for (const h of [12, -12]) t('przetloczenia ' + h + ' mm', { ...TD, faldy: 5, faldy_wys: h, faldy_szer: 20, faldy_szer2: 50 }, (P) => { const q = P.disc.p.filter((q) => Math.abs(q[2] - P.RF) < 0.01 && q[0] > 70).map((q) => -q[1]); return q.length > 0 && Math.abs((h > 0 ? Math.max(...q) - 75 : 67 - Math.min(...q)) - 12) < 0.01 && blisko(vol(P.disc), vol(plaska.disc), 0.01); });
t('przetloczenia na wygietej tarczy z oknami', { ...TD, tarcza_concave: 30, concave_ksz: 4, faldy: 5, faldy_wys: 8, faldy_szer: 10, faldy_szer2: 60, wa_on: true, wa_ksztalt: 10, wa_a: 90, wa_b: 50, wa_zaokr: 12, wa_liczba: 5, wa_r: 160, wa_kat0: 36 }, (P) => P.cuts.placed === 5);
t('okno: pole = wycinek pierscienia bez rogow', { ...TD, wa_on: true, wa_ksztalt: 10, wa_a: 90, wa_b: 50, wa_zaokr: 12, wa_liczba: 5, wa_r: 160, wa_gladkosc: 64 }, (P) => blisko(vol(plaska.disc) - vol(P.disc), 5 * 8 * (90 * 50 - (4 - Math.PI) * 144), 0.01));
t('obwodka wokol 5 okien', { ...TD, wa_on: true, wa_ksztalt: 10, wa_a: 90, wa_b: 50, wa_zaokr: 12, wa_liczba: 5, wa_r: 160, wa_ramka: 6, wa_ramka_wys: 4 }, (P) => P.rExtra.components === 5 && Math.abs(przod(P.extra) - 79) < 0.01);
for (const k of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) t('obwodka, ksztalt ' + k, { ...TD, tarcza_concave: 20, wa_on: true, wa_ksztalt: k, wa_a: 50, wa_b: 26, wa_liczba: 5, wa_r: 150, wa_ramka: 5, wa_ramka_wys: 3 }, (P) => P.rExtra.components === 5);
t('zeberka: 5 kolcow od obreczy', { ...TD, zeb_liczba: 5, zeb_kat0: 36, zeb_od: 70, zeb_do: 100, zeb_szer: 1, zeb_szer2: 16, zeb_wys: 0, zeb_wys2: 10, zeb_gleb: 4 }, (P) => { const r = P.extra.p.map((q) => promien(P, q)); return P.rExtra.components === 5 && Math.max(...r) > P.RF - 45 && Math.max(...r) < P.RF - 17 && blisko(Math.min(...r), Math.max(...r) * 0.7, 0.03); });
t('zeberka na ramionach bez tarczy', { ...S, skret: 40, zeb_liczba: 5, zeb_od: 20, zeb_do: 60 }, (P) => P.rExtra.components === 5);
t('zeberka: od wieksze niz do', { ...S, zeb_liczba: 5, zeb_od: 80, zeb_do: 30 });
for (const k of [1, 2]) t('nakretki kola ' + k, { ...HB, nakretki: k, nakretki_wys: 6 }, (P, p) => { const r = P.bolts.p.map((q) => promien(P, q)); return P.rBolts.components === 5 && Math.abs(przod(P.bolts) - 86) < 0.01 && Math.max(...r) < p.pcd / 2 + p.srub_stozek / 2 && P.sruby === 0; });
t('sruby kola obrocone o 36 stopni', { ...HB, srub_kat0: 36, nakretki: 1 }, (P, p) => { const kat = (m, a) => m.p.some((q) => Math.hypot(q[0] - p.pcd / 2 * Math.cos(a), q[2] - P.RF - p.pcd / 2 * Math.sin(a)) < 0.02), A = W.build({ ...p, srub_kat0: 0 }); return kat(P.bolts, Math.PI / 5) && !kat(P.bolts, 0) && kat(A.bolts, 0) && blisko(vol(P.hub), vol(A.hub), 1e-6); });
t('RC: nowe narzedzia nie psuja felgi', { ...W.rcPatch(), srodek_wsun: 30, tarcza_concave: 4, faldy: 5, faldy_wys: 1, faldy_szer: 2, faldy_szer2: 5, nakretki: 1, zeb_liczba: 5, wa_on: true, wa_ramka: 1, wa_ramka_wys: 0.6 }, (P) => P.bolts.f.length === 0);

// ---- lata 90: skos okna, ramiona w grupie, skret zeberek, nakretka motylkowa ----
const OK = { ...TD, wa_on: true, wa_ksztalt: 10, wa_a: 50, wa_b: 70, wa_zaokr: 8, wa_liczba: 9, wa_r: 150, wa_gladkosc: 96 };
for (const s of [-90, -40, 15, 40, 90]) t('skos okna ' + s + ': pole bez zmian, brzeg obrocony', { ...OK, wa_skos: s, wa_liczba: 1 }, (P) => {
  const kat = (a, b) => { const q = P.disc.p.map((q) => [promien(P, q), Math.atan2(q[2] - P.RF, q[0]) * 180 / Math.PI]).filter((q) => q[0] > a && q[0] < b && Math.abs(q[1]) < 90); return q.reduce((x, y) => x + y[1], 0) / q.length; };
  return P.cuts.placed === 1 && Math.abs(kat(184.9, 185.1) - kat(114.9, 115.1) - s) < 6 && blisko(vol(plaska.disc) - vol(P.disc), 8 * (50 * 70 - (4 - Math.PI) * 64), 0.015); });
t('skos dotyczy tylko okna', { ...OK, wa_ksztalt: 3, wa_skos: 40 }, (P, p) => JSON.stringify(P.disc.p) === JSON.stringify(W.build({ ...p, wa_skos: 0 }).disc.p));
for (const typ of [0, 1]) for (const g of [2, 3, 4, 6]) t('ramiona w grupie: 5 x ' + g + ', uklad ' + typ, { ...S, pret_szer: 14, pret_grupa: g, pret_grupa_typ: typ, pret_grupa_kat: 7 }, (P) => {
  let dl = 0; for (let i = 0; i < g; ++i) { const l = typ ? (i - (g - 1) / 2) * 7 * Math.PI / 180 * 200 : 0; dl += Math.sqrt(200 * 200 - l * l) - Math.sqrt(78 * 78 - l * l); }   // dlugosc ramienia odsunietego w bok o l
  return P.rBars.components === 5 * g && blisko(vol(P.bars), 5 * 14 * 24 * dl, 0.015); });
for (const wz of [0, 2, 3, 4]) t('ramiona w grupie, styl ' + wz, { ...S, wzor: wz, pret_szer: 12, skret: 20, pret_grupa: 3, pret_grupa_typ: 1 }, (P, p) => P.rBars.components === 3 * W.build({ ...p, pret_grupa: 1 }).rBars.components);
t('grupa rownolegla: staly odstep od piasty do obreczy', { ...S, n_pretow: 2, pret_szer: 10, pret_grupa: 2, pret_grupa_typ: 1, pret_grupa_kat: 12 }, (P) => { const lat = 6 * Math.PI / 180 * 200, y = P.bars.p.filter((q) => q[0] > 0).map((q) => Math.abs(q[2] - P.RF)); return Math.abs(Math.min(...y) - lat + 5) < 0.01 && Math.abs(Math.max(...y) - lat - 5) < 0.01 ? 'odsuniecie ' + lat.toFixed(1) + ' mm' : (console.log('    ' + Math.min(...y) + ' ' + Math.max(...y) + ' ' + lat), false); });
t('grupa 1 nie zmienia siatki', { ...S, pret_grupa: 1, pret_grupa_kat: 33, pret_grupa_typ: 1 }, (P) => JSON.stringify(P.bars.p) === JSON.stringify(W.build(Object.assign(W.defaults(), S)).bars.p));
t('najwyzej 360 ramion', { ...S, n_pretow: 180, pret_szer: 1, pret_gleb: 2, np: 4, pret_grupa: 6 }, (P) => P.rBars.components === 360);
for (const typ of [0, 1]) t('otwory na ramionach w grupie, uklad ' + typ, { ...S, pret_szer: 16, pret_szer2: 15, pret_grupa: 3, pret_grupa_typ: typ, pret_grupa_kat: 8, wa_on: true, wa_a: 6, wa_wiaz: 1, wa_r: 150, wa_gladkosc: 48 }, (P, p) => P.cuts.placed === 15 && blisko(vol(W.build({ ...p, wa_on: false }).bars) - vol(P.bars), 15 * Math.PI * 9 * 24, 0.03));
t('skret zeberek', { ...TD, zeb_liczba: 1, zeb_kat0: 0, zeb_od: 50, zeb_do: 90, zeb_skret: 30, zeb_szer: 2, zeb_szer2: 2 }, (P) => { const q = P.extra.p.map((q) => [promien(P, q), Math.atan2(q[2] - P.RF, q[0]) * 180 / Math.PI]).sort((a, b) => a[0] - b[0]); return Math.abs(q[0][1]) < 1 && Math.abs(q[q.length - 1][1] - 30) < 1; });
for (const d of [3, 4]) for (const sr of [0, 90, 250]) t('nakretka motylkowa ' + d + ', srednica ' + sr, { ...HB, dekielek: d, dekielek_sr: sr, dekielek_wys: 30 }, (P) => { const r = P.extra.p.map((q) => promien(P, q)); return P.rExtra.components === (d === 3 ? 4 : 3) && Math.max(...r) < 1.33 * 84 && vol(P.extra) > 0; });
for (const o of [{ dekielek_wys: 1 }, { dekielek_wys: 60 }, { piasta_wkles: -30 }, { piasta_wkles: 40, piasta_grub: 60 }]) t('nakretka motylkowa ' + JSON.stringify(o), { ...HB, dekielek: 3, dekielek_sr: 128, ...o });
// losowe: nowe narzedzia razem ze starymi
{ let s9 = 90; const R = (a, b) => { s9 = (s9 * 1103515245 + 12345) & 0x7fffffff; return a + (b - a) * s9 / 0x7fffffff; }, I = (a, b) => Math.floor(R(a, b + 0.999));
  for (let i = 0; i < 160; ++i) { const o = { wzor: I(0, 4), n_pretow: I(2, 10), skret: R(-90, 90), pret_szer: R(3, 40), pret_gleb: R(4, 40), pret_szer2: I(0, 1) ? R(3, 40) : 0, pret_faza: I(0, 1) ? R(0, 8) : 0, pret_concave: I(0, 1) ? R(-40, 80) : 0, pret_grupa: I(1, 6), pret_grupa_kat: R(1, 40), pret_grupa_typ: I(0, 1), pret_rozstaw: R(0, 40), pret_podzial: R(0, 90), np: I(6, 24), segmenty: 48, tarcza: I(0, 1) > 0, tarcza_z: R(0, 40), tarcza_concave: I(0, 1) ? R(-30, 60) : 0, zeb_liczba: I(0, 9), zeb_skret: R(-180, 180), zeb_od: R(10, 60), zeb_do: R(60, 100), dekielek: I(0, 4), dekielek_sr: I(0, 1) ? R(5, 250) : 0, dekielek_wys: R(1, 60), srednica_cale: R(14, 24), szerokosc_j: R(6, 13) };
    for (const w of ['wa', 'wb']) Object.assign(o, { [w + '_on']: I(0, 2) > 0, [w + '_cel']: I(0, 3), [w + '_ksztalt']: I(0, 2) ? 10 : I(0, 9), [w + '_skos']: R(-90, 90), [w + '_a']: R(4, 90), [w + '_b']: R(4, 100), [w + '_zaokr']: R(0, 30), [w + '_wiaz']: I(0, 3), [w + '_liczba']: I(1, 20), [w + '_r']: R(80, 220), [w + '_gladkosc']: I(6, 40), [w + '_ramka']: I(0, 1) ? 0 : R(1, 12) });
    t('~losowa lata 90 ' + i, o); if (i % 2) t('~losowa hex lata 90 ' + i, { ...o, typ: 2 }); } }

// ---- otwory w nowych ramionach ----
const pelne = (o) => vol(W.build(Object.assign(W.defaults(), o)).bars);
for (const [nz, o] of [['zwezane', { ...S, pret_szer2: 24 }], ['z faza i rowkiem', { ...S, pret_faza: 4, pret_rowek: 40, pret_rowek_gl: 5 }], ['concave', { ...S, szerokosc_j: 12, pret_concave: 40 }]])
  t('otwor w ramieniu: ' + nz, { ...o, wa_on: true, wa_a: 16, wa_wiaz: 1, wa_r: 140, wa_gladkosc: 64 }, (P) => { const d = pelne(o) - vol(P.bars), e = 5 * Math.PI * 64 * 24, k = d / e; return P.cuts.placed === 5 && k < 1.02 && k > (nz === 'z faza i rowkiem' ? 0.75 : 0.98) ? 'ubytek/teoria=' + k.toFixed(3) : (console.log('    k=' + k + ' ' + JSON.stringify(P.cuts)), false); });
const Y = { ...S, wzor: 3, pret_szer2: 18, pret_rozstaw: 40, pret_podzial: 40 };
t('Y: otwory w pniu', { ...Y, wa_on: true, wa_a: 12, wa_wiaz: 1, wa_r: 100 }, (P) => P.cuts.placed === 5 && P.cuts.poza === 0);
t('Y: otwory w obu ramionach', { ...Y, wa_on: true, wa_a: 8, wa_wiaz: 1, wa_r: 175, wa_gladkosc: 48 }, (P) => P.cuts.placed === 10 && P.cuts.poza === 0 && blisko(pelne(Y) - vol(P.bars), 10 * Math.PI * 16 * 24, 0.02));
t('siatka Y: otwory', { ...Y, wzor: 4, n_pretow: 8, pret_rozstaw: 10, wa_on: true, wa_a: 8, wa_wiaz: 1, wa_r: 175 }, (P) => P.cuts.placed > 0);
for (let k = 0; k < 10; ++k) t('Y skrecone, ksztalt otworu ' + k, { ...Y, skret: 25, pret_faza: 3, pret_concave: 15, wa_on: true, wa_ksztalt: k, wa_a: 24, wa_b: 9, wa_wiaz: 1, wa_r: 165 }, (P) => P.cuts.placed > 0);

// ---- dekielki 5-9: szesciokat RS, centerlock, wysoki JDM, plaski na sruby, turbofan ----
{
  const DK = (d, o) => Object.assign({ wzor: 1, n_pretow: 5, dekielek: d, dekielek_wys: 16 }, o || {});
  const obj = (o) => vol(W.build(Object.assign(W.defaults(), o)).extra);
  const wysoko = (o) => przod(W.build(Object.assign(W.defaults(), o)).extra);
  const rmax = (P) => Math.max(...P.extra.p.map((q) => promien(P, q)));
  for (const d of [5, 6, 7, 8, 9]) {
    t('dekielek ' + d + ': zamknieta bryla', DK(d), (P) => vol(P.extra) > 1000);
    t('dekielek ' + d + ': wysokosc dziala', DK(d), () => wysoko(DK(d, { dekielek_wys: 30 })) - wysoko(DK(d, { dekielek_wys: 16 })) > 10);
    t('dekielek ' + d + ': gniazdo na logo ujmuje material', DK(d), () => obj(DK(d, { dekielek_logo: 46, dekielek_logo_gl: 6 })) < obj(DK(d, { dekielek_logo: 24, dekielek_logo_gl: 6 })) - 100);
    t('dekielek ' + d + ': wyoblenie dodaje material', DK(d), () => obj(DK(d, { dekielek_wypuk: 12 })) > obj(DK(d, { dekielek_wypuk: 0 })) + 100);
    t('dekielek ' + d + ': srednica dziala', DK(d, { dekielek_sr: 90 }), (P) => rmax(P) < 52);
    t('dekielek ' + d + ': skrajnie male', DK(d, { dekielek_sr: 1, dekielek_wys: 1, dekielek_logo: 150, dekielek_logo_gl: 12, dekielek_faza: 15, dekielek_zaokr: 30, dekielek_wypuk: -15, dekielek_zbiez: 40, dekielek_nakr: 30, dekielek_ile: 40 }));
    t('dekielek ' + d + ': skrajnie duze', DK(d, { dekielek_sr: 250, dekielek_wys: 60, dekielek_logo: 0, dekielek_faza: 15, dekielek_wypuk: 30, dekielek_nakr: 100, dekielek_ile: 3, dekielek_skret: -90, piasta_wkles: -30 }));
    t('dekielek ' + d + ': bez ozdob', DK(d, { dekielek_ozdoba: false }), (P) => vol(P.extra) > 0);
  }
  t('szesciokat: zaokraglenie narozy ujmuje material', DK(5), () => obj(DK(5, { dekielek_zaokr: 20 })) < obj(DK(5, { dekielek_zaokr: 0 })) - 100);
  t('szesciokat: rozmiar nakretki dziala', DK(5), () => obj(DK(5, { dekielek_nakr: 90 })) > obj(DK(5, { dekielek_nakr: 40 })) + 1000);
  t('turbofan: skret zmienia ksztalt', DK(9), () => Math.abs(rmax(W.build(Object.assign(W.defaults(), DK(9)))) - rmax(W.build(Object.assign(W.defaults(), DK(9))))) === 0 && JSON.stringify(W.build(Object.assign(W.defaults(), DK(9, { dekielek_skret: 60 }))).extra.p) !== JSON.stringify(W.build(Object.assign(W.defaults(), DK(9, { dekielek_skret: -60 }))).extra.p));
}
// ---- suwaki dekielkow: kazdy zmienia ksztalt i na obu koncach zakresu nie psuje siatki; liczba elementow dziala od 3 ----
{
  if (!globalThis.FELGI_PARAMS) require(__dirname + '/params.js');
  const grupa = globalThis.FELGI_PARAMS.GROUPS.find((g) => g.id === 'dekielek').items;
  const ksztalt = (o) => JSON.stringify(W.build(Object.assign(W.defaults(), o)).extra.p);
  const dodatki = (k) => (k.startsWith('dk7_pas_') ? { dk7_pasy: 3 } : k.startsWith('dk5_sruby_') ? { dk5_sruby: 12 } : k === 'dk5_gwint' ? { dk5_srodek: 1 } : k === 'dk5_plak_wys' ? { dk5_srodek: 2 } : {});
  for (const it of grupa.filter((i) => /^dk\d_/.test(i.k))) {
    const typy = it.k.startsWith('dk3') ? [3, 4] : [+it.k[2]];
    const [mn, mx] = it.t === 'bool' ? [false, true] : it.t === 'sel' ? [0, it.o.length - 1] : it.r;
    for (const d of typy) {
      const o = { dekielek: d, dekielek_wys: 18, ...dodatki(it.k), ...(it.k === 'dk5_przes' ? { dk5_rzedy: 2 } : {}) };
      t('suwak ' + it.k + ' zmienia dekielek ' + d, o, () => ksztalt({ ...o, [it.k]: mx }) !== ksztalt({ ...o, [it.k]: mn }));
      for (const skraj of [mn, mx]) t('suwak ' + it.k + ' = ' + skraj + ', dekielek ' + d, { ...o, [it.k]: skraj }, (P) => vol(P.extra) > 0);
    }
  }
  for (const n of [3, 5, 8, 13, 48, 72]) t('plaster: ' + n + ' komorek to inny ksztalt niz ' + (n + 1), { dekielek: 5, dekielek_wys: 18, dk5_ile: n }, () => ksztalt({ dekielek: 5, dk5_ile: n }) !== ksztalt({ dekielek: 5, dk5_ile: n === 72 ? 71 : n + 1 }));
  t('auto pokazuje srednice nakretki w mm', { dekielek: 5 }, () => { const e = W.wymiaryDekielka(Object.assign(W.defaults(), { dekielek: 5 })).e; return e.dk5_nakr_sr > 40 && e.dk5_nakr_sr < e.dekielek_sr && e.dk5_ile === 20; });
  t('eksport samego dekielka', { dekielek: 5 }, (P) => { const b = W.exportStlDekielek(P, 1); return b && b.byteLength === 84 + 50 * (P.dk.koniec - P.dk.od) / 3; });
}
// ---- rant, dekielek, beadlock ----
const B = { ...S, pret_d1: 0, szerokosc_j: 11 };
t('bez dodatkow czesc extra jest pusta', B, (P) => P.extra.f.length === 0);
t('rant 3 stopnie po 5 mm', { ...B, stopnie: 3, stopien_wys: 5 }, (P) => vol(P.extra) > 0 && P.rExtra.components === 1 && P.extra.p.every((q) => promien(P, q) < P.RF));
for (const poz of [0, 50, 100]) t('sruby pierscienia nie chowaja sie w rancie, polozenie ' + poz, { ...B, stopnie: 3, stopien_wys: 4, sruby_typ: 1, sruby_poz: poz }, (P) => {
  const r = Math.min(...P.extra.p.map((q) => promien(P, q))), s = Math.max(...P.bolts.p.map((q) => promien(P, q))); return P.sruby > 0 && s < r ? 'zapas ' + (r - s).toFixed(2) + ' mm' : (console.log('    sruby do ' + s + ', rant od ' + r), false);
});
t('rant bez miejsca (ramiona przy samym rancie)', { ...B, szerokosc_j: 6.5, pret_concave: 150, stopnie: 5, stopien_wys: 20 });
for (const d of [1, 2]) for (const sr of [0, 20, 300]) t('dekielek ' + d + ' o srednicy ' + sr + ' nie zaslania srub', { ...B, dekielek: d, dekielek_sr: sr, dekielek_wys: 12 }, (P, p) => { const r = Math.max(...P.extra.p.map((q) => promien(P, q))); return r <= p.pcd / 2 - p.srub_stozek / 2 && r > p.otwor / 2 ? 'r=' + r.toFixed(1) : (console.log('    r=' + r), false); });
t('beadlock 24 sruby', { ...B, beadlock: true }, (P) => P.extra.p.every((q) => promien(P, q) <= P.RF) && P.srubyBead === 24 && P.bolts.f.length > 0 && P.sruby === 0);
t('beadlock i sruby pierscienia naraz', { ...B, beadlock: true, sruby_typ: 1 }, (P) => P.srubyBead === 24 && P.sruby === 30);
t('beadlock: za duzo srub', { ...B, beadlock: true, beadlock_szer: 60, beadlock_sruby: 200 }, (P) => P.srubyBead > 0 && P.srubyBead < 200);
t('beadlock bez srub', { ...B, beadlock: true, beadlock_sruby: 0 }, (P) => P.srubyBead === 0 && P.bolts.f.length === 0);
t('RC: rant, dekielek i beadlock nie dzialaja', { ...W.rcPatch(), stopnie: 3, dekielek: 2, beadlock: true }, (P) => P.extra.f.length === 0 && P.srubyBead === 0);
t('RC: nowe ramiona', { ...W.rcPatch(), tarcza: false, prety: true, wzor: 3, pret_szer2: 2.5, pret_faza: 0.5, pret_concave: 3, pret_rozstaw: 30 }, (P) => vol(P.bars) > 0);

// ---- gotowe wzory ----
W.presety().slice(27).forEach((x) => t('wzor: ' + x.nazwa, x.p, (P) => P.cuts.poza + P.cuts.zachodza === 0 && !(x.p.sruby_typ && P.sruby < x.p.sruby_liczba)));
W.presety().concat({ nazwa: 'felga startowa', p: W.start() }).filter((x) => x.p.typ !== 1).forEach((x) => t('piasta nie jest cienka: ' + x.nazwa, x.p, (P) => { const z = P.hub.p.map((q) => -q[1]), g = Math.max(...z) - Math.min(...z); return g >= 38 ? g.toFixed(0) + ' mm' : (console.log('    tylko ' + g.toFixed(0) + ' mm'), false); }));
for (const x of W.presety().filter((x) => x.skaluj)) for (const [d, j, et] of [[15, 7, 30], [17, 8, 40], [19, 8, 35], [20, 9, 30], [22, 12.5, 65], [24, 14, 60]]) {
  const c = Object.assign(W.start(), { srednica_cale: d, szerokosc_j: j, et });
  t(x.nazwa + ' na obreczy ' + d + ' x ' + j, Object.assign(W.dopasuj(x.p, c), { srednica_cale: d, szerokosc_j: j, et }), (P) => P.cuts.poza + P.cuts.zachodza === 0 && !(x.p.sruby_typ && P.sruby < 10));
}
t('otwor dookola calego srodka felgi jest pomijany', { prety: false, tarcza: true, wa_on: true, wa_a: 260, wa_b: 205, wa_szyk: 1, wa_liczba: 1 }, (P) => P.cuts.placed === 0 && P.cuts.poza === 1);
// trzy trojkatne otwory z wierzcholkami na jednej prostej: earcut gubil tam trojkat o zerowym polu i siatka nie byla zamknieta
const WSPOL = { tarcza: true, wa_on: true, wa_ksztalt: 5, wa_rzedy: 3 };
t('tarcza: otwory w jednej linii, plaska', { ...WSPOL, wa_obrot: 112.6687432698294, srednica_cale: 23.226574306481787 });
t('tarcza: otwory w jednej linii, wygieta', { ...WSPOL, wa_obrot: 112.6687432698294, tarcza_concave: 113.96273919100071 });
t('tarcza: otwory w jednej linii, mniej otworow', { ...WSPOL, wa_obrot: 110.81608785820009, wa_r: 90.80856264140856 });
// losowe tarcze: wygiete, z przetloczeniami, otworami, obwodkami i zeberkami, takze przy skrajnych ustawieniach
let zi = 77; const los = () => { zi = (zi + 0x6D2B79F5) | 0; let x = Math.imul(zi ^ (zi >>> 15), 1 | zi); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }, od = (a, b) => a + (b - a) * los(), ca = (a, b) => Math.floor(od(a, b + 1));
for (let i = 0; i < 150; ++i) {
  const o = { prety: false, tarcza: true, segmenty: 48, np: 16, srednica_cale: od(14, 26), szerokosc_j: od(6, 15), et: od(-50, 100), srodek_wsun: od(0, 150), concave_ksz: od(1, 8), tarcza_concave: od(-60, 150), tarcza_grub: od(0.5, 40), tarcza_z: od(-30, 80), tarcza_r0: od(30, 150), faldy: ca(0, 36), faldy_wys: od(-40, 40), faldy_szer: od(1, 150), faldy_szer2: od(1, 300), faldy_kat0: od(-180, 180),
    zeb_liczba: ca(0, 20), zeb_od: od(0, 100), zeb_do: od(0, 100), zeb_szer: od(0.5, 60), zeb_szer2: od(0.5, 60), zeb_wys: od(-30, 60), zeb_wys2: od(-30, 60), zeb_gleb: od(0, 80), nakretki: ca(0, 2), nakretki_wys: od(0, 60), srub_kat0: od(-180, 180) };
  for (const w of ['wa', 'wb']) Object.assign(o, { [w + '_on']: true, [w + '_ksztalt']: ca(0, 10), [w + '_a']: od(4, 160), [w + '_b']: od(4, 120), [w + '_zaokr']: od(0, 40), [w + '_obrot']: od(-180, 180), [w + '_szyk']: ca(0, 2), [w + '_liczba']: ca(1, 20), [w + '_r']: od(60, 260), [w + '_rzedy']: ca(1, 5), [w + '_gladkosc']: ca(6, 40), [w + '_ramka']: los() < 0.5 ? 0 : od(0.5, 40), [w + '_ramka_wys']: od(0.5, 40) });
  t('losowa tarcza ' + i, o, (P) => ['hub', 'disc', 'extra', 'bolts'].every((c) => P[c].p.every((q) => q.every(Number.isFinite))));
}
t('gotowych wzorow jest 87', {}, () => W.presety().length === 87);

// ---- piasta hex (typ 2): kazdy wzor samochodowy jako felga RC 1:10 ----
const RH = (p) => Math.max(1, p.rc_hex + p.rc_hex_luz) / 2 / Math.cos(Math.PI / 6);
function hex(P, p, ciasno) {   // wymiary w prawdziwych mm, wolna kieszen hex i wolne miejsce na nakretke osi; ciasno = skrajne ustawienia, wtedy bez miejsca na nakretke
  const rh = RH(p), wsz = CZ.flatMap((k) => P[k].p), R = Math.max(...wsz.map((q) => promien(P, q))), z = wsz.map((q) => -q[1]), hub = P.hub.p.map((q) => [promien(P, q), -q[1]]);
  const naHex = hub.filter((q) => Math.abs(q[0] - rh) < 1e-3).map((q) => q[1]), zb = Math.min(...naHex), zs = Math.max(...naHex), zt = Math.max(...hub.filter((q) => q[0] < rh * 0.8).map((q) => q[1])), inne = CZ.slice(1).filter((k) => k !== 'hub').flatMap((k) => P[k].p.map((q) => [promien(P, q), -q[1]]));
  const zle = [Math.abs(P.RF - p.rc_srednica / 2 - Math.max(0.3, p.rc_rant)) > 0.01 && 'promien ' + P.RF, R > P.RF + 0.01 && 'wystaje poza srednice: ' + R, Math.max(...z) - Math.min(...z) > p.rc_szer + 2 * Math.max(1, p.rc_grub) + 0.1 && !ciasno && 'szerokosc',
    !(zs - zb > 0.4) && 'brak kieszeni', !(zt - zs > 1.1) && 'cienkie dno kieszeni: ' + (zt - zs), inne.some((q) => q[0] < rh - 1e-3 && q[1] < zs - 1e-3) && 'cos w kieszeni', !ciasno && inne.some((q) => q[0] < 4.99 && q[1] > zt) && 'cos na nakretce'].filter(Boolean);
  return zle.length ? (console.log('    ' + zle.join(', ')), false) : (2 * P.RF).toFixed(1) + ' mm, gniazdo ' + (zs - zb).toFixed(1) + ' mm';
}
const AUTA = W.presety().concat({ nazwa: 'felga startowa', p: W.start() }).filter((x) => x.p.typ !== 1);
for (const x of AUTA) {
  const c = W.build(Object.assign(W.defaults(), x.p)).cuts;
  t('hex 52 mm: ' + x.nazwa, { ...x.p, typ: 2 }, (P, p) => P.cuts.placed >= c.placed * 0.9 && P.bars.f.length > 0 === (p.prety && true) && hex(P, p));
  for (const [d, s] of [[48.3, 25], [55.9, 38]]) t('~hex ' + d + ' mm: ' + x.nazwa, { ...x.p, typ: 2, rc_srednica: d, rc_szer: s, segmenty: 48 }, (P, p) => hex(P, p));
}
const RCZ = { rc_srednica: [20, 120], rc_szer: [8, 60], rc_et: [-10, 15], rc_grub: [0.6, 4], rc_studnia: [0.5, 6], rc_rant: [0.3, 4], rc_siedz: [1, 12], rc_hex: [4, 24], rc_hex_luz: [0, 1], rc_hex_gleb: [1, 14], rc_os: [1, 10], rc_naboj_grub: [3, 20] };
for (const i of [0, 3, 26, 27, 32, 41, 44, 48, 52, 54, 57]) for (const k of Object.keys(RCZ)) for (const v of RCZ[k]) t('~hex skrajne ' + k + '=' + v + ' wzor ' + i, { ...W.presety()[i].p, typ: 2, segmenty: 48, [k]: v });
t('hex: wzor wraca do auta bez zmian', {}, () => { const a = W.presety()[3].p, p = Object.assign(W.defaults(), a, { typ: 2 }); W.build(p); p.typ = 0; return JSON.stringify(W.build(p).bars.p) === JSON.stringify(W.build(Object.assign(W.defaults(), a)).bars.p); });

// ---- turbofan i centerlock ----
const TF = { tf_wewn: false, turbo: true };
t('turbofan wylaczony: brak czesci', {}, (P) => P.fan.f.length + P.vanes.f.length + P.rivets.f.length === 0);
t('turbofan: tarcza, 20 lopatek, nity po 3', TF, (P) => P.rFan.components === 1 && P.rVanes.components === 20 && P.rRivets.components >= 60);
t('turbofan plaski: przod tarczy w jednej plaszczyznie', { ...TF, tf_ile: 0, tf_sruby: 0 }, (P) => { const z = P.fan.p.map((q) => -q[1]); return Math.abs(Math.max(...z) - Math.min(...z) - 1.5) < 1e-6; });
t('turbofan stozek 30 mm', { ...TF, tf_stozek: 30 }, (P) => { const z = P.fan.p.map((q) => -q[1]); return Math.abs(Math.max(...z) - Math.min(...z) - 31.5) < 1e-6; });
t('turbofan stozek -30 mm: srodek w glab felgi', { ...TF, tf_stozek: -30, tf_ile: 0, tf_sruby: 0 }, (P) => { const P0 = P.fan.p.map((q) => [promien(P, q), -q[1]]), r = P0.map((q) => q[0]), R = Math.max(...r), r0 = Math.min(...r), z = (rr) => Math.max(...P0.filter((q) => Math.abs(q[0] - rr) < 0.5).map((q) => q[1])); return Math.abs(z(R) - z(r0) - 30) < 0.2; });
t('turbofan wklesly nie wchodzi w ramiona', { ...TF, tf_stozek: -40, tf_ile: 0, tf_sruby: 0, pret_concave: 60 }, (P) => { const R = P.turbo.R, r0 = P.turbo.r0; return P.bars.p.every((q) => { const r = promien(P, q); if (r < r0 || r > R) return true; return -q[1] <= Math.min(...P.fan.p.filter((f) => Math.abs(promien(P, f) - r) < 12).map((f) => -f[1]), 1e9) + 6; }); });
const podTarcza = (P, p) => { const { R, r0 } = P.turbo, f = new Map(); for (const q of P.fan.p) { const r = Math.round(promien(P, q) * 10) / 10; f.set(r, Math.max(f.has(r) ? f.get(r) : -1e9, -q[1])); } const k = [...f.keys()].sort((a, b) => a - b), przodT = (r) => { let i = 1; while (i < k.length - 1 && k[i] < r) ++i; const a = k[i - 1], b = k[i]; return f.get(a) + (f.get(b) - f.get(a)) * Math.max(0, Math.min(1, (r - a) / (b - a))); }; return ['hub', 'bars'].every((n) => P[n].p.every((q) => { const r = promien(P, q); return r < r0 + 1 || r > R - 1 || -q[1] <= przodT(r) - p.tf_grub + 1; })); };
for (const v of [-20, -80]) t('gleboki stozek do srodka nie przebija piasty: ' + v, { turbo: true, tf_stozek: v, tf_ile: 0, tf_sruby: 0, srednica_cale: 22, szerokosc_j: 12.5, et: 65, piasta_grub: 42 }, podTarcza);
t('turbofan: lopatka stoi 90 st. na wysokosc 30', { ...TF, tf_l_wys: 30, tf_l_wys2: 30, tf_l_ksztalt: 0 }, (P) => Math.abs(przod(P.vanes) - przod(P.fan) - 30) < 0.2);
t('turbofan stoi przed ramionami concave', { ...TF, pret_concave: 60, tf_ile: 0 }, (P) => Math.min(...P.fan.p.map((q) => -q[1])) >= przod(P.bars) - 1e-6);
t('turbofan nie zmienia felgi pod spodem', TF, (P) => JSON.stringify(P.bars.p) === JSON.stringify(W.build(W.defaults()).bars.p));
t('turbofan: zgrzewy zamiast nitow', { ...TF, tf_mocow: 1 }, (P) => P.rivets.f.length > 0);
t('turbofan: bez mocowan i srub', { ...TF, tf_mocow: 2, tf_sruby: 0 }, (P) => P.rivets.f.length === 0);
t('turbofan w felce RC jest pomijany', { ...TF, typ: 2 }, (P) => P.fan.f.length === 0);
const TFZ = { tf_sr: [100, 700], tf_grub: [0.5, 6], tf_stozek: [-80, 80], tf_z: [-20, 60], tf_otwor: [20, 500], tf_ile: [0, 60], tf_l_od_sr: [20, 640], tf_l_do_sr: [20, 700], tf_l_wys: [2, 80], tf_l_wys2: [2, 80], tf_l_kat: [-80, 80], tf_l_luk: [-40, 40], tf_stopka: [2, 30], tf_nity: [1, 6], tf_nit_sr: [2, 14], tf_sruby: [0, 40], tf_sruby_sr: [40, 640] };
for (const k of Object.keys(TFZ)) for (const v of TFZ[k]) t('~turbofan ' + k + '=' + v, { ...TF, [k]: v, segmenty: 48 });
const WE = { turbo: true, tf_wewn: true };
const zet = (m) => m.p.map((q) => -q[1]);
t('lopatki w srodku: za tarcza, wystaje tylko nit', WE, (P) => Math.max(...zet(P.vanes)) <= Math.max(...zet(P.fan)) - 1.4 && Math.max(...zet(P.rivets)) > Math.max(...zet(P.fan)));
t('lopatki w srodku: wysokosc 30 za tarcza', { ...WE, et: 10, tf_l_wys: 30, tf_l_wys2: 30, tf_l_ksztalt: 0 }, (P) => Math.abs(Math.max(...zet(P.fan)) - 1.5 - Math.min(...zet(P.vanes)) - 30) < 0.2);
for (const [n, o] of [['domyslna', {}], ['concave', { pret_concave: 60 }], ['pelna tarcza', { prety: false, tarcza: true }], ['grube ramiona', { pret_gleb: 45, pret_wypuk: 25 }]]) t('lopatki w srodku nie wchodza w felge: ' + n, { ...WE, ...o }, (P, p) => {
  const { r1, r2 } = P.turbo, pod = Math.max(...['hub', 'bars', 'ring', 'disc'].flatMap((k) => P[k].p.filter((q) => promien(P, q) >= r1 && promien(P, q) <= r2).map((q) => -q[1])), -1e9);
  return Math.min(...zet(P.vanes)) >= pod + 1 && Math.max(...P.vanes.p.map((q) => promien(P, q))) <= p.srednica_cale * 12.7 - p.grubosc;
});
for (const [k, v] of [['tf_stozek', 80], ['tf_stozek', -80], ['tf_l_kat', -80], ['tf_stopka', 30], ['tf_l_wys', 80], ['tf_sr', 100], ['tf_ile', 60], ['tf_mocow', 1], ['tf_z', -40]]) t('~lopatki w srodku ' + k + '=' + v, { ...WE, [k]: v, segmenty: 48 });
const EN = { turbo: true, tf_wewn: true, tf_sr: 395, tf_l_poza: 10, tf_misa_sr: 196, tf_misa_gl: 112, tf_wciecie: 50, tf_pierscien_sr: 180, tf_ile: 36, tf_l_ksztalt: 3, tf_l_wys: 95, tf_l_wys2: 60, tf_stopka: 2, tf_grub: 3, tf_mocow: 2, tf_sruby: 5, tf_sruby_sr: 148, tf_otwor: 135, srednica_cale: 16, szerokosc_j: 13, et: 20 };
const rmax = (P, m) => Math.max(...m.p.map((q) => promien(P, q)));
t('CAD: lopatki wystaja 10 mm za tarcze', EN, (P) => { const d = rmax(P, P.fan), l = rmax(P, P.vanes); return l - d > 6 && l - d < 14; });
t('CAD: misa w srodku schodzi do felgi', EN, (P) => Math.max(...zet(P.fan)) - Math.min(...zet(P.fan)) > 60);
t('CAD: bez misy tarcza plaska', { ...EN, tf_misa_sr: 0 }, (P) => Math.max(...zet(P.fan)) - Math.min(...zet(P.fan)) < 3.2);
t('CAD: wciecie na zawor', EN, (P) => { const R = rmax(P, P.fan); return P.fan.p.some((q) => Math.abs(promien(P, q) - (R - 25)) < 2 && Math.hypot(q[0], q[1] - P.RF) > 0); });
t('CAD: dlugie lopatki nie wypychaja tarczy przed rant', { ...EN, et: 65 }, (P, p) => Math.max(...zet(P.fan)) <= p.szerokosc_j * 12.7 + 0.5);
for (const [k, v] of [['tf_wciecie', 120], ['tf_misa_gl', 250], ['tf_misa_sr', 400], ['tf_pierscien_sr', 600], ['tf_l_poza', 80], ['tf_stozek', 50], ['tf_otwor', 20]]) t('~CAD ' + k + '=' + v, { ...EN, [k]: v, segmenty: 48 });
const CL = { dekielek: 6, dekielek_wys: 24 };
t('centerlock: kolki w kazdym otworze sruby', CL, (P, p) => P.rBolts.components === p.liczba_srub);
t('centerlock bez kolkow', { ...CL, dk6_kolki: false }, (P) => P.bolts.f.length === 0);
t('centerlock + turbofan: otwor w tarczy wiekszy od nakretki', { ...CL, ...TF }, (P) => Math.min(...P.fan.p.map((q) => promien(P, q))) > Math.max(...P.extra.p.map((q) => promien(P, q))));
for (const [k, l] of Object.entries({ dk6_ile: [3, 36], dk6_sr: [10, 240], dk6_gleb: [0.5, 40], dk6_szer: [1, 120], dk6_pin: [1, 18], dekielek_logo: [0, 150], dekielek_wys: [1, 60] })) for (const v of l) t('~centerlock ' + k + '=' + v, { ...CL, [k]: v, segmenty: 48 });

// ---- losowe kombinacje (powtarzalne) ----
let sd = 4242; const R = (a, b) => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return a + (b - a) * sd / 0x7fffffff; }, I = (a, b) => Math.floor(R(a, b + 0.999));
for (let i = 0; i < 500; ++i) {
  const o = { wzor: I(0, 4), n_pretow: I(2, 14), skret: R(-120, 120), pret_szer: R(2, 70), pret_gleb: R(3, 50), pret_szer2: I(0, 2) ? R(1, 80) : 0, pret_gleb2: I(0, 2) ? R(1, 60) : 0, pret_concave: I(0, 2) ? R(-60, 150) : 0, pret_faza: I(0, 1) ? R(0, 20) : 0, pret_rowek: I(0, 1) ? R(0, 80) : 0, pret_rowek_gl: R(0, 30), pret_podzial: R(0, 90),
    pret_rozstaw: R(0, 60), pret_boki: I(0, 2) ? 4 : I(3, 12), pret_obrot: I(0, 2) ? 0 : R(-90, 90), pret_wypuk: R(-20, 30), pret_d1: I(0, 4) ? 0 : R(170, 420), np: I(8, 40), segmenty: 48, pierscien: I(0, 1) > 0, pierscien_szer: R(5, 120), pierscien_grub: R(1, 40), et: R(-40, 80), szerokosc_j: R(5, 14), srednica_cale: R(13, 24),
    stopnie: I(0, 5), stopien_wys: R(0.5, 15), dekielek: I(0, 9), dekielek_nakr: R(30, 100), dekielek_zaokr: R(0, 30), dekielek_wypuk: R(-15, 30), dekielek_faza: R(0, 15), dekielek_logo: I(0, 1) ? R(5, 150) : 0, dekielek_ile: I(0, 40), dekielek_skret: R(-90, 90), dekielek_sr: I(0, 1) ? R(5, 200) : 0, dekielek_wys: R(1, 40), beadlock: I(0, 2) === 0, beadlock_szer: R(5, 60), beadlock_sruby: I(0, 60), piasta_grub: R(3, 90), piasta_wkles: R(-60, 60), piasta_stozek: I(0, 1) ? R(0, 60) : 0, sruby_typ: I(0, 2), pcd: R(80, 160), liczba_srub: I(3, 8), otwor: R(30, 90) };
  if (i % 3) for (const k of ['g', 's']) Object.assign(o, G(k, R(20, 300), R(20, 300), R(20, 300), R(20, 300), R(20, 300)));
  if (i % 4 === 1) Object.assign(o, { srodek_wsun: I(0, 1) ? R(0, 200) : 0, concave_ksz: R(1, 8), tarcza: I(0, 2) > 0, tarcza_concave: R(-60, 150), tarcza_z: R(-20, 60), tarcza_grub: R(1, 30), faldy: I(0, 12), faldy_wys: R(-30, 30), faldy_szer: R(1, 60), faldy_szer2: R(1, 120), faldy_kat0: R(-90, 90), zeb_liczba: I(0, 12), zeb_kat0: R(-90, 90), zeb_od: R(0, 100), zeb_do: R(0, 100), zeb_szer: R(0.5, 40), zeb_szer2: R(0.5, 40), zeb_wys: R(-10, 30), zeb_wys2: R(-10, 30), zeb_gleb: R(1, 40), nakretki: I(0, 2), nakretki_wys: R(0, 40), srub_kat0: R(-180, 180), wa_ramka: R(0, 15), wa_ramka_wys: R(0.5, 10), wb_ramka: R(0, 15), wb_ramka_wys: R(0.5, 10) });
  if (i % 2) for (const w of ['wa', 'wb']) Object.assign(o, { [w + '_on']: true, [w + '_cel']: o.tarcza ? 3 : 2, [w + '_ksztalt']: I(0, 10), [w + '_a']: R(4, 70), [w + '_b']: R(4, 40), [w + '_boki']: I(3, 9), [w + '_obrot']: R(-180, 180), [w + '_wiaz']: I(0, 3), [w + '_liczba']: I(1, 14), [w + '_r']: R(80, 220), [w + '_rzedy']: I(1, 3), [w + '_gladkosc']: I(6, 40) });
  t('~losowa ' + i, o);
  if (i % 2) t('~losowa hex ' + i, { ...o, typ: 2, rc_srednica: 45 + i % 14, rc_szer: 20 + i % 23, rc_et: i % 9 - 4 });
}
console.log(bad ? 'BLEDY: ' + bad + ' z ' + n : 'WSZYSTKO OK: ' + n + ' testow'); process.exit(bad ? 1 : 0);
