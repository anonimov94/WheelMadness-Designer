![WheelMadness: zaprojektuj felgi, wydrukuj je i jeździj swoim RC](docs/img/banner.jpg)

# WheelMadness Designer

[English](README.md) · **Polski**

Zaprojektuj własne felgi w przeglądarce, z podglądem 3D na żywo, a potem wydrukuj je do swojego auta RC albo otwórz w Blenderze. Za darmo, z otwartym kodem i bez instalowania.

**[Otwórz kreator](https://anonimov94.github.io/WheelMadness-Designer/designer.html?lang=pl)** · [Strona](https://anonimov94.github.io/WheelMadness-Designer/?lang=pl) · [Dokumentacja](https://anonimov94.github.io/WheelMadness-Designer/docs.html?lang=pl)

![Ruch suwaków w kreatorze od razu zmienia felgę](docs/img/designer.gif)

## Co możesz zaprojektować

- 87 gotowych wzorów na start i 153 ustawienia do ich zmiany
- Piasta hex, która z każdego wzoru robi felgę RC 1:10: 52 mm, 1,9″ albo 2,2″, z hexem 12 mm
- Średnica, szerokość, odsadzenie (ET), rant i rowek środkowy, w jednostkach prawdziwych felg
- Ramiona w wielu stylach: proste, skręcone, Y, siatka, turbina, concave, grubsze albo cieńsze krok po kroku od piasty do obręczy
- Otwory i szczeliny wycięte prosto w ramionach albo w płaskiej lub wygiętej tarczy za nimi
- Śruby imbusowe jak w feldze dwu- i trzyczęściowej, głęboki albo schodkowy rant, nakrętki, dekielek, żeberka i pierścień beadlock
- Zapis do STL (druk 3D) albo OBJ (Blender), zawsze jako zamknięta siatka
- Po polsku i angielsku

![Dwanaście gotowych wzorów](docs/img/designs.jpg)

*Modele zapisane z kreatora, zdjęcia zrobione w Blenderze.*

![Dwadzieścia wzorów w stylu lat 90.](docs/img/90s.jpg)

*20 najnowszych wzorów, w stylu lat 90.: równoległe ramiona, piła, turbowentylator, 100 drutów z nakrętką motylkową i inne.*

## Wydrukuj felgę do swojego RC

1. Wybierz wzór i naciśnij **Piasta hex (RC 1:10)**.
2. Ustaw szerokość i odsadzenie swojego auta. Ramiona nigdy nie są cieńsze niż 1,2 do 2 mm, żeby dało się je wydrukować.
3. Wybierz **Pobierz**, a potem **Model STL (druk 3D)**.
4. Wydrukuj jedną i przymierz. Gdy hex wchodzi za ciasno, zwiększ „Luz hexa”.

Wydrukowane felgi są tylko do aut RC i na półkę. Nigdy nie zakładaj ich na prawdziwy samochód.

## Bez internetu

[Pobierz kreator](https://anonimov94.github.io/WheelMadness-Designer/WheelMadness-Designer.html) jako jeden plik (zapisz stronę) i otwórz go dwuklikiem.

## Dla programistów

Wszystko działa w przeglądarce, bez serwera. Źródła stron są w `web/`, a strona w `docs/` powstaje z nich. Opis plików i poleceń jest w [angielskim README](README.md#for-developers). Wszystkie ustawienia: [`docs/PARAMETRY.md`](docs/PARAMETRY.md).

## Licencja

[MIT](LICENSE): możesz używać, zmieniać, udostępniać i rozwijać, wystarczy zostawić tekst licencji. Pomysły, zgłoszenia błędów i pull requesty są mile widziane.

W środku są three.js (MIT), earcut (ISC) i czcionki Barlow (OFL). Szczegóły: [`NOTICE.md`](NOTICE.md).
