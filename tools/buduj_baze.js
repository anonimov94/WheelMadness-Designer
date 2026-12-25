// Sprawdza pliki baza/felgi/*.json i sklada z nich baza/spis.json (to pobiera kreator). Uzycie: node tools/buduj_baze.js
// Z argumentem --zasiej najpierw dopisuje do bazy wzory wbudowane w kreator (tylko te, ktorych jeszcze nie ma).
const fs = require('fs'), path = require('path');
globalThis.window = globalThis;
require('../web/wheelgen.js'); require('../web/params.js');
const W = globalThis.WheelGen, D = W.defaults(), dir = path.join(__dirname, '..', 'baza', 'felgi');

if (process.argv.includes('--zasiej')) {
  const N = globalThis.FELGI_PARAMS.PRESETY;
  const slug = (t) => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  fs.mkdirSync(dir, { recursive: true });
  const uzyte = new Set();
  W.presety().forEach((wz, i) => {
    const [en, pl] = N[i], p = {};
    for (const k of Object.keys(wz.p)) if (k in D && wz.p[k] !== D[k]) p[k] = wz.p[k];
    let id = slug(en), n = 2; while (uzyte.has(id)) id = slug(en) + '-' + n++;
    uzyte.add(id);
    const plik = path.join(dir, id + '.json'), tagi = /^3 /.test(en) ? ['3'] : /^4 /.test(en) ? ['4'] : /^90s/i.test(en) ? ['90s'] : [];
    if (!fs.existsSync(plik)) fs.writeFileSync(plik, JSON.stringify({ nazwa: { en, pl }, autor: 'WheelMadness', tagi, p }, null, 1) + '\n');
  });
}

const bledy = [], felgi = [], ident = new Set();
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
  const id = f.slice(0, -5), zle = (co) => bledy.push(f + ': ' + co);
  let o; try { o = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').replace(/^\uFEFF/, '')); } catch (e) { zle('to nie jest JSON'); continue; }
  // Plik z "Udostepnij / importuj" (x_wm) tez jest felga: przerabiamy go w locie, zamiast odrzucac.
  if (o && o.x_wm) {
    const n = String(o.x_nazwa || id), p = {};
    for (const [k, v] of Object.entries(o)) if (k in D && v !== D[k]) p[k] = typeof D[k] === 'boolean' ? !!v : v;
    o = { nazwa: n, autor: '', tagi: [], p };
  }
  const nazwa = typeof o.nazwa === 'string' ? { en: o.nazwa, pl: o.nazwa } : o.nazwa;
  if (!nazwa || !nazwa.en || !nazwa.pl) { zle('brak pola "nazwa"'); continue; }
  if (!o.p || typeof o.p !== 'object') { zle('brak pola "p" (ustawienia)'); continue; }
  for (const [k, v] of Object.entries(o.p)) {
    if (!(k in D)) zle('nieznane ustawienie ' + k);
    else if (typeof v !== typeof D[k] || (typeof v === 'number' && !isFinite(v))) zle('zla wartosc ' + k);
  }
  if (ident.has(id.toLowerCase())) zle('powtorzona nazwa pliku'); ident.add(id.toLowerCase());
  felgi.push({ id, nazwa, autor: String(o.autor || ''), tagi: (Array.isArray(o.tagi) ? o.tagi : []).map(String), p: o.p });
}
if (bledy.length) { console.error(bledy.join('\n')); process.exit(1); }
// jedna felga w wierszu: male roznice w historii
fs.writeFileSync(path.join(dir, '..', 'spis.json'), '{"wersja":1,"felgi":[\n' + felgi.map((x) => JSON.stringify(x)).join(',\n') + '\n]}\n');
console.log('baza/spis.json: ' + felgi.length + ' felg');
