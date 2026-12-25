# Baza felg / Wheel library

Kreator pobiera `spis.json` z gałęzi `main` przy otwarciu bazy, więc nowa felga jest widoczna bez nowego wydania.
The designer downloads `spis.json` from `main`, so a new wheel shows up without a new release.

## Dodawanie felgi / Adding a wheel

1. W kreatorze: **Baza felg** → **Zapisz moją felgę do pliku**. (**Wheel library** → **Save my wheel as a file**.)
2. Wgraj plik do `baza/felgi/` (na GitHubie: *Add file → Upload files*; osoby z zewnątrz robią to przez pull request).
3. `spis.json` przebuduje się sam (GitHub Actions). Lokalnie: `node tools/buduj_baze.js`.

## Plik felgi / Wheel file

```json
{ "nazwa": { "en": "My wheel", "pl": "Moja felga" }, "autor": "nick", "tagi": ["5"], "p": { "n_pretow": 5 } }
```

`p` to tylko ustawienia inne niż domyślne (lista: `docs/PARAMETRY.md`). Only settings that differ from the defaults.
