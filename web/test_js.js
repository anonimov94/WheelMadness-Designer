globalThis.earcut = require('./lib/earcut.min.js');
require('./wheelgen.js');
const W = globalThis.WheelGen;
function row(n, p){
  const t0=Date.now(); const P=W.build(p); const ms=Date.now()-t0;
  const s=(m,r)=>`v=${m.p.length} t=${m.f.length/3} open=${r.openEdges} nm=${r.nonManifold}`;
  console.log(n.padEnd(28), ms+' ms |', 'beben', s(P.barrel,P.rBarrel),'| piasta',s(P.hub,P.rHub),'| prety',s(P.bars,P.rBars),'| pierscien',s(P.ring,P.rRing),'| tarcza',s(P.disc,P.rDisc),'cuts',JSON.stringify(P.cuts),'| razem',W.stats(P).tris);
}
row('domyslna', W.defaults());
for (const pr of W.presety()) row(pr.nazwa, pr.p);
let p=W.defaults(); p.liczba_srub=3; p.pcd=70; row('3 sruby PCD70', p);
p=W.defaults(); p.liczba_srub=10; p.pcd=200; p.piasta_wkles=60; p.piasta_grub=80; row('10 srub PCD200', p);
p=W.defaults(); p.pierscien=false; p.pret_boki=3; row('pierscien off, trojkat', p);
// eksport
const P=W.build(W.defaults()); const o=W.exportObj(P,0.001); console.log('OBJ znakow', o.join('').length, 'STL bajtow', W.exportStl(P).byteLength);
