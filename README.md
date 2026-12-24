![WheelMadness: design your wheels, print them, drive your RC](docs/img/banner.jpg)

# WheelMadness Designer

**English** · [Polski](README.pl.md)

Design your own alloy wheels in the browser with a live 3D preview, then 3D print them for your RC car or open them in Blender. Free, open source, nothing to install.

**[Open the designer](https://anonimov94.github.io/WheelMadness-Designer/designer.html)** · [Website](https://anonimov94.github.io/WheelMadness-Designer/) · [Docs](https://anonimov94.github.io/WheelMadness-Designer/docs.html)

![Moving the sliders in the designer changes the wheel at once](docs/img/designer.gif)

## What you can design

- 67 ready-made designs to start from, 153 settings to change them
- A hex hub that turns any design into a 1:10 RC wheel: 52 mm, 1.9″ or 2.2″, with a 12 mm hex
- Rim diameter, width, offset (ET), lip and centre groove, in the units used on real wheels
- Spokes in many styles: straight, twisted, Y, mesh, turbine, concave, thicker or thinner step by step from the hub to the rim
- Holes and slots cut straight into the spokes, or into a flat or curved disc behind them
- Socket-head bolts for a two-piece or three-piece look, a deep or stepped lip, lug nuts, a centre cap, ribs and a beadlock ring
- Export as STL for 3D printing or OBJ for Blender, always as a closed mesh
- English and Polish

![Twelve of the ready-made designs](docs/img/designs.jpg)

*Models exported from the designer and rendered in Blender.*

![Twenty designs in 90s style](docs/img/90s.jpg)

*The 20 newest designs, in 90s style: parallel spokes, a sawblade, a turbofan, 100 wires with a spinner nut and more.*

## Print a wheel for your RC car

1. Pick a design and press **Hex hub (RC 1:10)**.
2. Set the width and offset of your car. Spokes never get thinner than 1.2 to 2 mm, so they can be printed.
3. Choose **Download**, then **STL model (3D printing)**.
4. Print one and try it on. If the hex is too tight, raise “Hex clearance”.

Printed wheels are for RC cars and display only. Never put them on a real car.

## Without the internet

[Download the designer](https://anonimov94.github.io/WheelMadness-Designer/WheelMadness-Designer.html) as one file (save the page) and open it with a double click.

## For developers

Everything runs in the browser, there is no server and no build step for the code. Page sources are in `web/`, the website in `docs/` is made from them.

| File | What it does |
|---|---|
| `web/wheelgen.js` | The generator: settings in, closed triangle meshes out. Also OBJ and STL export |
| `web/params.js` | The only table of names, hints and ranges, in English and Polish |
| `web/app.js` | The designer: sliders, 3D preview, saving |
| `web/udostepnij.js` | Sharing a wheel as a `WM1:` code or a file |
| `web/felga3d.js` | The turning wheel on the start page |

```
python tools/buduj_web.py          # web/ -> docs/, and the one-file designer
node tools/gen_params_doc.js       # after changing params.js
python tools/zdjecia_wzorow.py     # pictures of the designs, after adding one
cd web && node test_js.js && node test_ciecia.js && node test_nowe.js && node test_wzorzec.js
```

The tests check that every design gives a closed mesh and that older designs keep their shape. All settings: [`docs/PARAMETERS.md`](docs/PARAMETERS.md). Comments in the code are in Polish.

## Licence

[MIT](LICENSE): use it, change it, share it and build on it, just keep the licence text. Ideas, bug reports and pull requests are welcome.

It includes three.js (MIT), earcut (ISC) and the Barlow fonts (OFL). Details: [`NOTICE.md`](NOTICE.md).
