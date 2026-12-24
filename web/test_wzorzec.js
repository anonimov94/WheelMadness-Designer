// Pilnuje, zeby stare felgi wygladaly jak dawniej: siatki przy starych ustawieniach musza byc takie same jak w test_wzorzec.json.
// Uruchom: node test_wzorzec.js      Swiadoma zmiana wygladu: node test_wzorzec.js --zapisz
globalThis.earcut = require('./lib/earcut.min.js'); require('./wheelgen.js');
const fs = require('fs'), path = require('path'), W = globalThis.WheelGen, plik = path.join(__dirname, 'test_wzorzec.json');
const CZESCI = ['barrel', 'hub', 'bars', 'ring', 'disc', 'bolts'];
// Ustawienia 27 dawnych wzorow i felgi startowej sprzed zmiany piasty (tak zapisane sa felgi uzytkownikow); dzisiejsze wzory maja grubsza piaste.
const STARE = JSON.parse(fs.readFileSync(path.join(__dirname, 'test_wzorzec_stare.json'), 'utf8'));
// "wierzcholki/trojkaty/suma" czesci; pozycje z dokladnoscia 0,001 mm
function suma(m) {
  let h = 2166136261; const d = (x) => { h = Math.imul(h ^ (x & 0xffff), 16777619); h = Math.imul(h ^ (x >> 16 & 0xffff), 16777619); };
  for (const q of m.p) for (const x of q) d(Math.round(x * 1000) | 0);
  for (const i of m.f) d(i);
  return m.p.length + '/' + m.f.length / 3 + '/' + (h >>> 0).toString(16);
}
const opis = (p) => { const P = W.build(p); return CZESCI.map((k) => suma(P[k])).join(' '); };
const lista = { domyslna: W.defaults() };
for (const k of Object.keys(STARE)) lista[k] = Object.assign(W.defaults(), STARE[k]);
let sd = 777; const R = (a, b) => { sd = (sd * 1103515245 + 12345) & 0x7fffffff; return a + (b - a) * sd / 0x7fffffff; }, I = (a, b) => Math.floor(R(a, b + 0.999));
for (let i = 0; i < 60; ++i) lista['losowa ' + i] = Object.assign(W.defaults(), { wzor: I(0, 2), n_pretow: I(3, 14), skret: R(-90, 90), pret_szer: R(6, 50), pret_gleb: R(6, 40), pret_boki: I(3, 12), pret_obrot: R(-90, 90), pret_wypuk: R(-20, 30), pret_z: R(-10, 20), pret_d1: I(0, 3) ? 0 : R(250, 420), np: I(8, 40), segmenty: 48, pierscien: I(0, 3) > 0, et: R(-20, 60), szerokosc_j: R(7, 13), srednica_cale: R(16, 23),
  sruby_typ: I(0, 2), wa_on: I(0, 1) > 0, wa_cel: 2, wa_ksztalt: I(0, 9), wa_a: R(4, 60), wa_b: R(4, 40), wa_wiaz: I(0, 3), wa_r: R(90, 200), wa_rzedy: I(1, 2) });
const teraz = {}; for (const k of Object.keys(lista)) teraz[k] = opis(lista[k]);
if (process.argv[2] === '--zapisz') { fs.writeFileSync(plik, JSON.stringify(teraz, null, 1) + '\n'); console.log('zapisano', Object.keys(teraz).length); process.exit(0); }
const wz = JSON.parse(fs.readFileSync(plik, 'utf8')); let zle = 0;
for (const k of Object.keys(wz)) if (wz[k] !== teraz[k]) { ++zle; if (zle < 6) console.log('ZLE ' + k + '\n  bylo ' + wz[k] + '\n  jest ' + teraz[k]); }
console.log(zle ? 'BLEDY: ' + zle : 'WSZYSTKO OK: ' + Object.keys(wz).length + ' felg takich samych jak przed zmianami'); process.exit(zle ? 1 : 0);
