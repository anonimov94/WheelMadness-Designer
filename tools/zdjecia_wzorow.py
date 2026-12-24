# Zdjecia wszystkich gotowych wzorow (docs/img/wz00.jpg ...), zdjecie na strone glowna (start.jpg) i baner (banner.jpg).
# Uzycie: python tools/zdjecia_wzorow.py, potem otworz w przegladarce wypisany adres i poczekaj na napis "Gotowe". Ctrl+C konczy.
# Rysuje przegladarka (web/felga3d.js, ten sam kod co na stronie), ten skrypt tylko podaje pliki z repozytorium i zapisuje obrazki.
# Po dodaniu wzoru w params.js uruchom jeszcze raz. Kolory felg sa w tablicy K na dole.
import http.server, os, re, sys
R = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 18769
STRONA = r'''<!DOCTYPE html><meta charset="utf-8"><title>Zdjecia wzorow</title><link rel="stylesheet" href="/web/wspolne.css"><body style="padding:20px"><h1 id="s">Czekaj...</h1><div id="p" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-top:20px"></div>
<script src="/web/lib/three.min.js"></script><script src="/web/lib/earcut.min.js"></script><script src="/web/wheelgen.js"></script><script src="/web/felga3d.js"></script><script>
(async () => {
  const s = document.getElementById('s'), W = WheelGen, wz = W.presety(); await Promise.all(['italic 800 20px', 'italic 700 20px'].map((f) => document.fonts.load(f + ' "Barlow Condensed"')).concat([document.fonts.load('600 20px Barlow'), document.fonts.load('600 20px Barlow', 'ż')]));
  const K = { 0: 'zloty', 3: 'czerwony', 6: 'niebieski', 8: 'grafit', 10: 'niebieski', 12: 'zloty', 14: 'czerwony', 16: 'niebieski', 18: 'czerwony', 20: 'zloty', 23: 'czerwony', 24: 'zloty', 26: 'zloty', 27: 'braz', 29: 'grafit', 32: 'zloty', 34: 'niebieski', 35: 'braz', 36: 'grafit', 38: 'braz', 41: 'niebieski', 44: 'grafit', 46: 'zloty', 50: 'grafit', 53: 'grafit', 54: 'zloty', 56: 'zloty', 60: 'zloty', 64: 'czerwony', 66: 'zloty', 68: 'czerwony', 70: 'zloty', 73: 'niebieski', 75: 'zloty', 78: 'grafit', 81: 'zloty', 83: 'niebieski', 84: 'braz', 86: 'czerwony' };
  const d = document.createElement('div'), F = Felga3D.nowa(d, { zdjecie: true, piksele: 1, obrot: -0.42, pochyl: 0.06, margines: 1.08 });
  const plotno = (w, h, tlo) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = tlo; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; return [c, g]; };
  const zapisz = async (c, n, q) => { const b = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', q)); await fetch('/zapisz/' + n, { method: 'POST', body: b }); const i = new Image(); i.src = URL.createObjectURL(b); document.getElementById('p').append(i); };
  const felga = (i, kolor, o) => { Object.assign(F, { obrot: -0.42, pochyl: 0.06, toczenie: 0 }, o); F.ustaw(Object.assign({}, wz[i].p, { segmenty: 240, np: 48 })); F.kolor(kolor); return d.firstChild; };
  F.rozmiar(960, 960);
  for (let i = 0; i < wz.length; i++) { s.textContent = i + ' / ' + wz.length; const [c, g] = plotno(480, 480, '#f5f4f3'); g.drawImage(felga(i, K[i] || 'srebrny'), 0, 0, 480, 480); await zapisz(c, 'wz' + String(i).padStart(2, '0') + '.jpg', 0.84); await new Promise((r) => setTimeout(r)); }
  F.rozmiar(1800, 1800);
  { const [c, g] = plotno(1100, 1100, '#ff6b57'); g.drawImage(felga(52, 'srebrny', { obrot: -0.55, pochyl: 0.1 }), 0, 0, 1100, 1100); await zapisz(c, 'start.jpg', 0.86); }
  { const [c, g] = plotno(1600, 800, '#ff6b57'); g.fillStyle = '#ee5641'; g.fillRect(0, 640, 1600, 160);
    for (const [i, k, x, r] of [[41, 'niebieski', 1190, 400], [40, 'srebrny', 810, 610]]) { const y = 715 - r; g.fillStyle = '#c23f2d'; g.beginPath(); g.ellipse(x + r * 0.53, y + r * 0.965, r * 0.36, r * 0.035, 0, 0, 7); g.fill(); g.drawImage(felga(i, k, { obrot: -0.5 }), x, y, r, r); }
    g.fillStyle = '#17181c'; g.textBaseline = 'alphabetic'; g.font = '600 86px Barlow'; g.letterSpacing = '-2px'; ['Design your wheels.', 'Print them.', 'Drive your RC.'].forEach((t, i) => g.fillText(t, 70, 310 + i * 92));
    g.font = 'italic 800 64px "Barlow Condensed"'; g.letterSpacing = '0px'; g.fillText('WHEELMADNESS', 70, 140); await zapisz(c, 'banner.jpg', 0.88); }
  s.textContent = 'Gotowe';
})();
</script>'''
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a): super().__init__(*a, directory=R)
    def end_headers(s): s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(s, *a): pass
    def do_GET(s):
        if s.path != '/': return super().do_GET()
        b = STRONA.encode(); s.send_response(200); s.send_header('Content-Type', 'text/html; charset=utf-8'); s.send_header('Content-Length', str(len(b))); s.end_headers(); s.wfile.write(b)
    def do_POST(s):
        n = re.fullmatch(r'/zapisz/((?:wz\d\d|start|banner)\.jpg)', s.path)
        if not n: return s.send_error(400)
        with open(os.path.join(R, 'docs', 'img', n[1]), 'wb') as f: f.write(s.rfile.read(int(s.headers['Content-Length'])))
        s.send_response(204); s.end_headers()
print('http://127.0.0.1:%d/' % PORT, flush=True); http.server.ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
