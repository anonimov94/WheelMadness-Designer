// Test grafiki i naklejki turbofanu (turbofan.js). Uruchom: node test_turbofan.js
globalThis.earcut = require('./lib/earcut.min.js'); require('./wheelgen.js'); require('./turbofan.js');
const W = globalThis.WheelGen, T = globalThis.Turbofan; let bad = 0, n = 0;
const ok = (name, c) => { ++n; if (!c) { ++bad; console.log('ZLE ' + name); } };
const P = (o) => Object.assign(W.defaults(), { turbo: true }, o);
const geo = W.build(P()).turbo, svg = (o) => T.svg(P(o), geo), D = 2 * T.promien(P(), geo);
ok('naklejka w skali 1:1', svg().includes('width="' + D.toFixed(2) + 'mm"') && svg().includes('viewBox="' + (-D / 2).toFixed(2)));
ok('naklejka domyslnie na cala tarcze', D / 2 === geo.R);
ok('mniejsza naklejka na zyczenie', T.promien(P({ tf_nak_sr: 300 }), geo) === 150 && T.promien(P({ tf_nak_sr: 700 }), geo) === geo.R && T.promien(P({ tf_nak_sr: 1 }), geo) === geo.r0 + 5);
ok('otwory na nity w liniach ciecia', geo.otwory.length === 60 && (svg().match(/class="otwor"/g) || []).length === 60);
ok('bez wzoru i napisow: samo tlo i linie ciecia', !svg().includes('<text') && !svg().includes('class="wzor"'));
const rozne = new Set();
for (let w = 1; w < T.WZORY.length; ++w) for (const rzut of [0, 1]) {
  const s = svg({ tf_gr_wzor: w, tf_gr_rzut: rzut });
  ok('wzor ' + w + ' rzut ' + rzut + ' rysuje bez NaN', s.includes('class="wzor"') && !/NaN|Infinity|undefined/.test(s)); rozne.add(s);
  ok('wzor ' + w + ' skrajne', !/NaN|Infinity|undefined/.test(svg({ tf_gr_wzor: w, tf_gr_rzut: rzut, tf_gr_ile: 3, tf_gr_rzedy: 12, tf_gr_od_sr: 700, tf_gr_do_sr: 20, tf_gr_linia: 30, tf_gr_skala: 300, tf_gr_x: -200 })));
}
ok('kazdy wzor i rzut wyglada inaczej', rozne.size >= (T.WZORY.length - 1) * 2 - 1);
const zly = svg({ tf_t1: '<script>&"', tf_kolor_tlo: 'x', tf_kolor_tarczy: '"/><script>', tf_t1_kolor: 'url(javascript:1)' });
ok('napis i kolory z bazy nie psuja SVG', !zly.includes('<script') && !zly.includes('javascript') && zly.includes('&lt;script&gt;&amp;&quot;'));
ok('dwa napisy po okregu', (svg({ tf_t1: 'RACING', tf_t2: 'TURBO' }).match(/<textPath/g) || []).length === 2);
ok('wlasna czcionka w pliku', T.svg(P({ tf_t1: 'A', tf_t1_czc: T.CZCIONKI.length - 1 }), geo, { czcionka: 'data:font/ttf;base64,AAAA' }).includes('@font-face'));
ok('bez wlasnej czcionki nie ma @font-face', !svg({ tf_t1: 'A', tf_t1_czc: T.CZCIONKI.length - 1 }).includes('@font-face'));
console.log(bad ? 'BLEDY: ' + bad + ' z ' + n : 'WSZYSTKO OK: ' + n + ' testow'); process.exit(bad ? 1 : 0);
