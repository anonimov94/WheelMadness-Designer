# Buduje strony z folderu web/ do docs/ (GitHub Pages). Uzycie: python tools/buduj_web.py
# Zrodla sa TYLKO w web/ (strony) oraz docs/img i docs/fonts (zdjecia i czcionki). Reszte docs/*.html, *.css, *.js, lib/ ten skrypt zapisuje od nowa.
# docs/WheelMadness-Designer.html = caly kreator w jednym pliku, dziala bez internetu.
import base64, hashlib, os, re
R = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); J = lambda *p: os.path.join(R, *p)
rd = lambda *p: open(J(*p), encoding='utf-8').read()
STRONY = ['index.html', 'designer.html', 'docs.html']; JEDEN = 'WheelMadness-Designer.html'
SKRYPTY = ['wspolne.js', 'wheelgen.js', 'turbofan.js', 'params.js', 'presety_uzytkownika.js', 'app.js', 'udostepnij.js', 'felga3d.js']
LIB = ['three.min.js', 'OrbitControls.js', 'earcut.min.js', 'LICENSE-three.txt', 'LICENSE-earcut.txt']
WER = re.search(r"wersja: '([\d.]+)'", rd('web/wspolne.js'))[1]
wzgl = lambda s: s.replace('../docs/', '')
pliki = {n: wzgl(rd('web', n)).replace('<html lang="en">', '<!-- Wygenerowane z web/%s przez tools/buduj_web.py. WheelMadness %s, licencja MIT (plik LICENSE). -->\n<html lang="en">' % (n, WER), 1) for n in STRONY}
pliki['wspolne.css'] = wzgl(rd('web/wspolne.css'))
for n in SKRYPTY: pliki[n] = wzgl(rd('web', n))
for n in LIB: pliki['lib/' + n] = rd('web/lib', n)
pliki['maszyna.js'] = rd('web/maszyna.js')   # scena z maszyna: doczytywana dopiero po kliknieciu, nie wchodzi do wersji w jednym pliku
# Kazdy plik, do ktorego strony sie odwoluja, musi istniec. img/wz*.jpg = wszystkie gotowe wzory (tools/zdjecia_wzorow.py).
zasoby = sorted({x for n in STRONY + ['wspolne.css'] for x in re.findall(r'(?:img|fonts)/[\w.-]+\.\w+', pliki[n])} | {'img/wz%02d.jpg' % i for i in range(len(re.findall(r"\['", re.search(r'const PRESETY = \[(.*?)\];', rd('web/params.js'), re.S)[1])))} | {'fonts/OFL.txt'})
for z in zasoby: assert os.path.exists(J('docs', z)), 'brak docs/' + z

# Kreator w jednym pliku: style, czcionki, skrypty i licencje bibliotek wstawione w tekst. WM_SOLO = pasek z linkami do strony w internecie.
b64 = lambda p: base64.b64encode(open(J('docs', p), 'rb').read()).decode()
css = re.sub(r'url\((fonts/[\w.-]+)\)', lambda m: 'url(data:font/woff2;base64,%s)' % b64(m[1]), pliki['wspolne.css'])
lic = '\n\n'.join([rd('LICENSE'), 'three.js:\n' + rd('web/lib/LICENSE-three.txt'), 'earcut:\n' + rd('web/lib/LICENSE-earcut.txt'), 'Barlow:\n' + rd('docs/fonts/OFL.txt')]).replace('--', '- -')
h = pliki['designer.html'].replace('<link rel="stylesheet" href="wspolne.css">', '<style>\n' + css + '\n</style>').replace('<script src="wspolne.js">', '<script>window.WM_SOLO = 1;</script>\n<script src="wspolne.js">')
h = re.sub(r'<script src="([\w./]+)"></script>', lambda m: '<script>\n' + pliki[m[1]].replace('</script>', '<\\/script>') + '\n</script>', h) + '\n<!--\n' + lic + '\n-->\n'
assert not re.search(r'(?:src|href)="(?!https?:|data:|#|\$)[^"]', h), re.search(r'(?:src|href)="(?!https?:|data:|#|\$)[^"]{0,60}', h)[0]
pliki[JEDEN] = h
for n in STRONY:
    for x in re.findall(r'(?:src|href)="([^":#$]+?)(?:#[^"]*)?"', pliki[n]): assert x in pliki or x in zasoby or os.path.exists(J('docs', x)), (n, x)
# Skroty tresci w adresach (app.js?v=...): po zmianie przegladarka od razu bierze nowe pliki, a nie stare z pamieci.
skrot = lambda x: x + '?v=' + hashlib.sha1(pliki[x].encode()).hexdigest()[:8]
for n in STRONY: pliki[n] = re.sub(r'(<(?:script src|link rel="stylesheet" href)=")([\w./]+)(")', lambda m: m[1] + skrot(m[2]) + m[3], pliki[n])
for n, s in pliki.items():
    p = J('docs', n); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8', newline='\n').write(s)
open(J('docs/.nojekyll'), 'w').close(); print('docs/', len(pliki), 'plikow, wersja', WER, '|', JEDEN, len(h) // 1024, 'KB')
