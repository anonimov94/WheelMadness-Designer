// Test wyciec w ramionach i srub: siatki musza byc zamkniete, a objetosc spadac zgodnie z ksztaltem. Uruchom: node test_ciecia.js [czesc/ile_czesci]
globalThis.earcut = require('./lib/earcut.min.js'); require('./wheelgen.js');
const W = globalThis.WheelGen, [ktora, ileCz] = (process.argv[2] || '1/1').split('/').map(Number); let bad = 0, n = 0, nr = 0;
const vol = (m) => { let v = 0; for (let i = 0; i < m.f.length; i += 3) { const [a, b, c] = [m.p[m.f[i]], m.p[m.f[i + 1]], m.p[m.f[i + 2]]]; v += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6; } return v; };
function t(name, o, chk) {
  if (nr++ % ileCz !== ktora - 1) return;
  const p = Object.assign(W.defaults(), o), t0 = Date.now(), P = W.build(p), s = W.stats(P), ms = Date.now() - t0, r = chk ? chk(P, p) : '';
  const ok = s.open === 0 && s.nonManifold === 0 && r !== false; ++n; if (!ok) ++bad;
  if (!ok || name[0] !== '~') console.log((ok ? 'OK  ' : 'ZLE ') + name.padEnd(46), 'open=' + s.open, 'nm=' + s.nonManifold, 'cuts=' + JSON.stringify(P.cuts), 'srub=' + P.sruby, 'tris=' + s.tris, ms + 'ms', r);
}
const S = { wzor: 1, n_pretow: 5, skret: 0, pret_szer: 40, pret_gleb: 24, pret_wypuk: 0 };
const base = vol(W.build(Object.assign(W.defaults(), S)).bars);
// otwor okragly 20 mm w prostym ramieniu 24 mm: ubytek = 5 * pole * 24
t('1 otwor na ramie: objetosc', { ...S, wa_on: true, wa_a: 20, wa_wiaz: 1, wa_r: 150, wa_gladkosc: 64 }, (P) => { const d = base - vol(P.bars), e = 5 * Math.PI * 100 * 24; return Math.abs(d / e - 1) < 0.01 && P.cuts.placed === 5 ? 'ubytek/teoria=' + (d / e).toFixed(4) : false; });
t('wyciecie wychodzace poza krawedz', { ...S, n_pretow: 10, wa_on: true, wa_a: 50, wa_wiaz: 2, wa_r: 130 }, (P) => P.cuts.placed > 0);
t('przeciecie ramienia na pol (otwor > szerokosc)', { ...S, wa_on: true, wa_a: 60, wa_wiaz: 1, wa_r: 150 }, (P) => P.cuts.placed === 5 && vol(P.bars) < base * 0.75);
t('siatka, otwory w obu rodzinach', { wa_on: true, wa_a: 14, wa_wiaz: 1, wa_r: 160 }, (P) => P.cuts.placed > 0);
t('tarcza i ramiona naraz (cel 3)', { ...S, tarcza: true, wa_on: true, wa_cel: 3, wa_a: 18, wa_wiaz: 1, wa_r: 150 }, (P) => P.cuts.placed === 10);
t('tarcza, cel auto: ramiona nietkniete', { ...S, tarcza: true, wa_on: true, wa_a: 18, wa_r: 150 }, (P) => Math.abs(vol(P.bars) - base) < 1);
for (let k = 0; k < 11; ++k) t('ksztalt ' + k + ' na skreconych ramionach', { wzor: 1, n_pretow: 7, skret: 40, pret_szer: 36, wa_on: true, wa_ksztalt: k, wa_a: 40, wa_b: 18, wa_wiaz: 1, wa_r: 150 }, (P) => P.cuts.placed === 7);
for (const b of [3, 5, 6, 8, 24]) t('przekroj ' + b + ' bokow obrocony 20 st.', { ...S, pret_boki: b, pret_obrot: 20, wa_on: true, wa_a: 16, wa_wiaz: 1, wa_r: 150 }, (P) => P.cuts.placed === 5);
t('sruby dwuczesciowa', { ...S, sruby_typ: 1 }, (P) => P.sruby === 30);
t('sruby trzyczesciowa w parach', { sruby_typ: 2, sruby_liczba: 40, sruby_grupa: 2 }, (P) => P.sruby === 40);
t('sruby za duze i za gesto (przyciete)', { sruby_typ: 1, sruby_m: 16, sruby_liczba: 90, pierscien_grub: 12 }, (P) => P.sruby > 0 && P.sruby <= 90);
t('sruby bez pierscienia', { sruby_typ: 1, pierscien: false }, (P) => P.sruby === 0);
// losowe kombinacje (powtarzalne)
let sd = 12345; const R = (a, b) => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return a + (b - a) * sd / 0x7fffffff; }, I = (a, b) => Math.floor(R(a, b + 0.999));
for (let i = 0; i < 600; ++i) {
  const o = { wzor: I(0, 2), n_pretow: I(3, 16), skret: R(-90, 90), pret_szer: R(6, 60), pret_gleb: R(4, 40), pret_boki: I(3, 12), pret_obrot: R(-90, 90), pret_wypuk: R(-20, 30), np: I(8, 40), segmenty: 48, sruby_typ: I(0, 2), sruby_m: R(3, 14), sruby_liczba: I(5, 60), sruby_grupa: I(1, 3) };
  for (const w of ['wa', 'wb']) Object.assign(o, { [w + '_on']: true, [w + '_cel']: 2, [w + '_ksztalt']: I(0, 10), [w + '_a']: R(4, 90), [w + '_b']: R(4, 50), [w + '_boki']: I(3, 9), [w + '_obrot']: R(-180, 180), [w + '_szyk']: I(0, 2), [w + '_wiaz']: I(0, 3), [w + '_liczba']: I(1, 14), [w + '_r']: R(70, 220), [w + '_rzedy']: I(1, 3), [w + '_gladkosc']: I(6, 40) });
  t('~losowy ' + i, o);
}
console.log(bad ? 'BLEDY: ' + bad + ' z ' + n : 'WSZYSTKO OK: ' + n + ' testow'); process.exit(bad ? 1 : 0);
