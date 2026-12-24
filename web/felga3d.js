// Podglad felgi 3D dla stron: strona glowna, galeria wzorow, zdjecia wzorow (tools/zdjecia_wzorow). Wymaga three.min.js, earcut.min.js i wheelgen.js.
//   const f = Felga3D.nowa(element, { opona: true, kreci: true });   f.ustaw(ustawienia);  f.kolor('zloty');  f.obrot = -0.6
// Metal jest z obrazka "matcap" rysowanego tutaj, a nie z mapy odbic: mapa odbic na czesci kart graficznych daje czarna felge.
(function (root) {
  'use strict';
  const KOLORY = { srebrny: [0xffffff, 'Silver', 'Srebrny'], zloty: [0xffcb55, 'Gold', 'Złoty'], niebieski: [0x4c93ff, 'Blue', 'Niebieski'], czerwony: [0xff3b42, 'Red', 'Czerwony'], grafit: [0x858d9b, 'Graphite', 'Grafitowy'], braz: [0xd9985f, 'Bronze', 'Brązowy'] };
  let metal = null, guma = null;
  function matcap(rysuj) { const c = document.createElement('canvas'); c.width = c.height = 512; rysuj(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; }
  function tekstury() {
    if (metal) return;
    metal = matcap((g) => {
      const l = g.createLinearGradient(0, 0, 0, 512); for (const [x, k] of [[0, '#ffffff'], [0.24, '#dfe3e8'], [0.45, '#a3a9b2'], [0.56, '#6a707a'], [0.66, '#8d939c'], [1, '#4b5059']]) l.addColorStop(x, k); g.fillStyle = l; g.fillRect(0, 0, 512, 512);
      const s = g.createRadialGradient(256, 256, 60, 256, 256, 258); s.addColorStop(0, 'rgba(255,255,255,.34)'); s.addColorStop(0.5, 'rgba(255,255,255,.06)'); s.addColorStop(0.86, 'rgba(20,24,30,.12)'); s.addColorStop(1, 'rgba(20,24,30,.5)'); g.fillStyle = s; g.fillRect(0, 0, 512, 512);
      g.filter = 'blur(9px)'; g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(170, 104, 104, 34, -0.42, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(418, 150, 26, 190); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(70, 280, 18, 120);
    });
    guma = matcap((g) => { const r = g.createRadialGradient(190, 130, 20, 256, 256, 270); r.addColorStop(0, '#6d7178'); r.addColorStop(0.45, '#3a3d43'); r.addColorStop(1, '#141518'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); });
  }
  // Napis na boku opony: obwod podzielony na dwie polowy, na kazdej ten sam pasek.
  function pasekNapisu(tekst) {
    const c = document.createElement('canvas'); c.width = 4096; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textBaseline = 'middle';
    g.font = 'italic 800 128px "Barlow Condensed","Arial Narrow",sans-serif'; g.textAlign = 'center'; g.fillText('W H E E L M A D N E S S', 1024, 70);
    g.font = 'italic 700 96px "Barlow Condensed","Arial Narrow",sans-serif'; g.fillText(tekst, 3072, 70); return c;
  }
  function obrotowa(profil, n) {   // profil [[r, z], ...] wokol osi z
    const p = [], u = [], f = [];
    for (let i = 0; i <= n; i++) { const a = 2 * Math.PI * i / n, s = Math.sin(a), c = Math.cos(a); profil.forEach((q, j) => { p.push(q[0] * s, q[0] * c, q[1]); u.push(2 * i / n, j / (profil.length - 1)); }); }
    const m = profil.length; for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, b = a + m; f.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(f); g.computeVertexNormals();
    const v = g.attributes.normal; for (let j = 0; j < m; j++) { const e = n * m + j, w = new THREE.Vector3(v.getX(j) + v.getX(e), v.getY(j) + v.getY(e), v.getZ(j) + v.getZ(e)).normalize(); v.setXYZ(j, w.x, w.y, w.z); v.setXYZ(e, w.x, w.y, w.z); }   // bez szwu na laczeniu obwodu
    return g;
  }
  const krok = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  function nowa(el, o) {
    o = Object.assign({ opona: true, kreci: false, obrot: -0.55, pochyl: 0.1, margines: 1.1, piksele: 2 }, o); tekstury();
    const W = root.WheelGen, r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!o.zdjecie }); r.outputEncoding = THREE.sRGBEncoding; r.setPixelRatio(Math.min(root.devicePixelRatio || 1, o.piksele)); el.appendChild(r.domElement); r.domElement.style.cssText = 'display:block;width:100%;height:100%';
    const scena = new THREE.Scene(), kam = new THREE.PerspectiveCamera(24, 1, 0.05, 60), stoj = new THREE.Group(), kolo = new THREE.Group(); stoj.add(kolo); scena.add(stoj);
    const mat = new THREE.MeshMatcapMaterial({ matcap: metal, vertexColors: true }), stal = new THREE.MeshMatcapMaterial({ matcap: metal, vertexColors: true, color: 0xe9ecf0 });
    const gum = new THREE.MeshMatcapMaterial({ matcap: guma, side: THREE.DoubleSide }), nap = new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false });
    let widac = true, brudne = true, ciag = null, ost = 0, tekst = '', ped = 0;
    const F = { obrot: o.obrot, pochyl: o.pochyl, toczenie: 0, wheel: null, kreci: o.kreci && !matchMedia('(prefers-reduced-motion:reduce)').matches };
    function czysc() { for (const m of kolo.children.slice()) { m.geometry.dispose(); kolo.remove(m); } }
    // Ustawienia felgi (te same klucze co w params.js). Zwraca felge z wheelgen.js.
    F.ustaw = function (p) {
      p = Object.assign(W.defaults(), p); const w = W.build(p), b = W.toBuffers(w, 1), RF = w.RF, s = 1 / RF; let z0 = 1e9, z1 = -1e9; czysc();
      for (let i = 1; i < b.barrel.pos.length; i += 3) { const z = -b.barrel.pos[i]; if (z < z0) z0 = z; if (z > z1) z1 = z; }
      for (const k of Object.keys(b)) {
        if (!b[k].count) continue; const q = b[k].pos, n = b[k].nrm, P = new Float32Array(q.length), N = new Float32Array(q.length), C = new Float32Array(q.length), ile = k === 'barrel' ? 0.86 : 0.42;
        for (let i = 0; i < q.length; i += 3) {
          const z = -q[i + 1], x = q[i], y = q[i + 2] - RF; P[i] = x * s; P[i + 1] = y * s; P[i + 2] = (z - z1) * s; N[i] = n[i]; N[i + 1] = n[i + 2]; N[i + 2] = -n[i + 1];
          const c = 1 - ile * krok(0.04, 0.8, (z1 - z) / (z1 - z0)); C[i] = C[i + 1] = C[i + 2] = c;   // im glebiej w feldze, tym ciemniej
        }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); kolo.add(new THREE.Mesh(g, k === 'bolts' || k === 'nakretki' ? stal : mat));
      }
      F.promien = 1;
      if (o.opona) {
        const h = 0.25, sz = (z1 - z0) * s; F.promien = 1 + h;
        kolo.add(new THREE.Mesh(obrotowa([[0.955, -0.03], [1.005, 0.004], [1.05, 0.03], [1 + 0.42 * h, 0.052], [1 + 0.72 * h, 0.03], [1 + 0.93 * h, -0.03], [1 + h, -0.1], [1 + h, -sz + 0.1], [1 + 0.9 * h, -sz], [1.0, -sz + 0.01]], 128), gum));
        const t = p.typ ? `RC ${Math.round(2 * RF)} MM` : `${+p.srednica_cale.toFixed(1)} × ${+p.szerokosc_j.toFixed(1)}J  ET${Math.round(p.et)}`;
        if (t !== tekst || !nap.map) { tekst = t; if (nap.map) nap.map.dispose(); nap.map = new THREE.CanvasTexture(pasekNapisu(t)); nap.map.wrapS = THREE.RepeatWrapping; nap.map.anisotropy = r.capabilities.getMaxAnisotropy(); nap.map.encoding = THREE.sRGBEncoding; nap.needsUpdate = true; }
        kolo.add(new THREE.Mesh(obrotowa([[1 + 0.27 * h, 0.0475], [1 + 0.42 * h, 0.0565], [1 + 0.57 * h, 0.05], [1 + 0.72 * h, 0.0355]], 160), nap));
      }
      kolo.position.z = (z1 - z0) * s * 0.42;   // obrot wokol srodka szerokosci, zeby kolo nie uciekalo na bok
      F.wheel = w; brudne = true; if (!F.kreci) rysuj(); return w;
    };
    F.kolor = (n) => { mat.color.setHex((KOLORY[n] || KOLORY.srebrny)[0]).convertSRGBToLinear(); brudne = true; rysuj(); };
    F.rozped = (v) => { if (F.kreci) ped = v; };   // krotkie zakrecenie po zmianie wzoru
    function rysuj() { if (!F.wheel) return; stoj.rotation.set(F.pochyl, F.obrot, 0); kolo.rotation.z = -F.toczenie; r.render(scena, kam); brudne = false; }
    F.rysuj = rysuj; F.odswiezNapis = () => { tekst = ''; };
    F.rozmiar = function (w, h) { r.setSize(w, h, false); kam.aspect = w / h; const R = (o.opona ? 1.25 : 1) * o.margines, t = Math.tan(kam.fov * Math.PI / 360); kam.position.z = R / (t * Math.min(1, kam.aspect)) + 0.45; kam.updateProjectionMatrix(); rysuj(); };
    if (!o.zdjecie) {
      new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (w && h) F.rozmiar(w, h); }).observe(el);
      new IntersectionObserver((x) => { widac = x[0].isIntersecting; ost = 0; }).observe(el);
      const c = r.domElement; c.style.touchAction = 'pan-y'; c.style.cursor = 'grab';
      c.addEventListener('pointerdown', (e) => { ciag = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); c.style.cursor = 'grabbing'; });
      c.addEventListener('pointermove', (e) => { if (!ciag) return; F.obrot += (e.clientX - ciag[0]) * 0.008; F.pochyl = Math.max(-1, Math.min(1, F.pochyl + (e.clientY - ciag[1]) * 0.004)); ciag = [e.clientX, e.clientY]; brudne = true; if (!F.kreci) rysuj(); });
      for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { ciag = null; c.style.cursor = 'grab'; });
      (function petla(t) { if (widac && !document.hidden) { if (F.kreci && !ciag && ost) { const dt = Math.min(0.05, (t - ost) / 1000); ped *= Math.exp(-dt * 2.6); F.toczenie += dt * (0.22 + ped); brudne = true; } if (brudne) rysuj(); } ost = t; requestAnimationFrame(petla); })(0);
    }
    F.kolor('srebrny');
    F.siatka = (tak) => { mat.wireframe = stal.wireframe = tak; brudne = true; rysuj(); };
    F.dane = () => { rysuj(); return r.domElement.toDataURL('image/png'); };
    return F;
  }
  root.Felga3D = { nowa, KOLORY };
})(window);
