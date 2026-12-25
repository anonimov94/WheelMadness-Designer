# Parametry kreatora

Plik generowany przez `node tools/gen_params_doc.js` z `web/params.js`. Nie edytuj ręcznie.

## Rodzaj felgi

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Przeznaczenie | `typ` | Samochód<br>Model RC, prosta felga<br>Piasta hex: dowolny wzór jako RC 1:10 | Samochód | Z piastą hex każdy wzór samochodowy staje się prawdziwą felgą RC 1:10: 52 mm, hex 12 mm, gotową do druku 3D. |

## Felga RC

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Średnica felgi | `rc_srednica` | 20 – 120 mm | 52 | W miejscu osadzenia opony. Rozmiary 1:10: 52 mm touring i drift, 48,3 mm (1,9″) i 55,9 mm (2,2″) crawler. |
| Szerokość felgi | `rc_szer` | 8 – 60 mm | 26 | Typowo 26 mm. |
| Odsadzenie (offset) | `rc_et` | -10 – 15 mm | 0 | Odsuwa powierzchnię montażu od środka obręczy. |
| Grubość ścianki obręczy | `rc_grub` | 0.6 – 4 mm | 1.6 |  |
| Głębokość rowka w środku obręczy | `rc_studnia` | 0.5 – 6 mm | 2.5 | Zagłębienie na środku, które ułatwia założenie opony. |
| Wysokość krawędzi trzymającej oponę | `rc_rant` | 0.3 – 4 mm | 1.5 |  |
| Szerokość miejsca pod oponę | `rc_siedz` | 1 – 12 mm | 5 |  |
| Rozmiar napędu hex | `rc_hex` | 4 – 24 mm | 12 | Mierzone między płaskimi bokami, standard to 12 mm. |
| Luz hexa (druk 3D) | `rc_hex_luz` | 0 – 1 mm | 0.15 | Zapas, żeby wydrukowana felga weszła na napęd. |
| Głębokość gniazda hex | `rc_hex_gleb` | 1 – 14 mm | 6 |  |
| Otwór na oś | `rc_os` | 1 – 10 mm | 5 |  |
| Promień piasty | `rc_naboj_r` | 4 – 20 mm | 10 |  |
| Grubość piasty | `rc_naboj_grub` | 3 – 20 mm | 9 |  |
| Grubość przedniej tarczy | `rc_tarcza_grub` | 0.6 – 8 mm | 3 |  |

## Obręcz i rant

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Średnica obręczy | `srednica_cale` | 10 – 36 cale | 19 | Czyli „19” w feldze 19-calowej. |
| Szerokość obręczy | `szerokosc_j` | 4 – 21 cale | 8 | Oznaczenie „8J” na feldze to 8 cali. |
| Odsadzenie (ET) | `et` | -150 – 300 mm | 35 | Mniejsze ET = ramiona głębiej w feldze, a koło wystaje dalej na zewnątrz. |
| Grubość ścianki obręczy | `grubosc` | 1 – 60 mm | 4.4 |  |
| Głębokość rowka w środku obręczy | `studnia_gleb` | 3 – 60 mm | 17.8 | Zagłębienie na środku obręczy, które umożliwia założenie opony. |
| Wysokość krawędzi (rantu) | `rant_wys` | 4 – 45 mm | 17.3 | Krawędź, która trzyma oponę. |
| Głęboki rant (wsunięcie środka) | `srodek_wsun` | 0 – 250 mm | 0 | Cofa piastę, ramiona i tarczę w głąb obręczy. Koło zostaje na aucie w tym samym miejscu. Bardzo głęboki środek może wejść w hamulce. |
| Schodki na rancie | `stopnie` | 0 – 8 | 0 | Stopnie między ramionami a krawędzią, jak w głębokich felgach skręcanych. 0 = gładko. |
| Wysokość schodka | `stopien_wys` | 0.5 – 40 mm | 4 | O ile każdy schodek zwęża wnętrze felgi. |
| Pierścień beadlock | `beadlock` | tak / nie | nie | Pierścień przykręcony do krawędzi, jak w felgach terenowych. |
| Szerokość beadlocka | `beadlock_szer` | 6 – 90 mm | 26 | Patrząc od przodu. |
| Śruby beadlocka | `beadlock_sruby` | 0 – 60 | 24 | Liczba zmniejsza się sama, gdyby się stykały. 0 = bez śrub. |

## Ramiona: układ

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Pokaż ramiona | `prety` | tak / nie | tak | Wyłącz, jeśli felga ma być samą tarczą. |
| Styl ramion | `wzor` | Siatka (krzyżowane)<br>Pojedyncze<br>Podwójne<br>Ramiona Y<br>Siatka Y | Siatka (krzyżowane) | Siatka: dwa zestawy ramion, które się krzyżują. Y: ramię rozdziela się na dwie odnogi. |
| Liczba ramion | `n_pretow` | 2 – 180 | 12 | Siatka: liczba w każdym z dwóch zestawów. Podwójne: liczba par. |
| Skręt ramion | `skret` | -540 – 540 ° | 67 | O ile ramię skręca między piastą a obręczą. 0 = proste. |
| Ramiona w grupie | `pret_grupa` | 1 – 6 | 1 | 1 = równo rozłożone, 2 = pary, 4 = czwórki. Liczba ramion oznacza wtedy liczbę grup. |
| Odstęp ramion w grupie | `pret_grupa_kat` | 1 – 60 ° | 10 | Kąt między sąsiednimi ramionami grupy, mierzony przy obręczy. |
| Kierunek ramion w grupie | `pret_grupa_typ` | Od środka<br>Równolegle | Od środka | Równolegle: odstęp jest taki sam od piasty do obręczy. |
| Rozstaw w parze | `pret_rozstaw` | 0 – 90 ° | 10 | Kąt między dwoma ramionami w parze albo odnogami Y. Siatka Y: o ile odnogi sięgają za odnogi sąsiadów. |
| Miejsce podziału Y | `pret_podzial` | 0 – 90 % | 40 | 0 = od razu przy piaście (kształt V), więcej = bliżej obręczy. |
| Początek ramion (od środka) | `pret_r0` | 4 – 300 mm | 78 | W jakiej odległości od środka felgi zaczynają się ramiona. |
| Średnica końca ramion (0 = do obręczy) | `pret_d1` | 0 – 900 mm | 0 | Pozwala skrócić ramiona. |
| Wysunięcie ramion | `pret_z` | -75 – 150 mm | 2 | Wartość dodatnia wysuwa ramiona do przodu. |
| Wygięcie ramion | `pret_wypuk` | -90 – 150 mm | 3 | Wygina środek ramienia na zewnątrz, wartość ujemna – do środka. |
| Wklęsłość (concave) | `pret_concave` | -60 – 150 mm | 0 | Wysuwa ramiona do przodu przy obręczy, więc środek jest głębiej. Nigdy nie wystają poza krawędź felgi. |
| Miejsce wygięcia (concave) | `concave_ksz` | 1 – 8 | 1.5 | Działa na ramiona i na wygiętą tarczę. 1 = równy spadek, więcej = dłużej płasko, a wygięcie dopiero przy obręczy. |

## Ramiona: grubość

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Szerokość ramienia | `pret_szer` | 1 – 225 mm | 28 | Patrząc na felgę od przodu. |
| Głębokość ramienia | `pret_gleb` | 1 – 225 mm | 20 | Od przodu do tyłu. |
| Szerokość przy obręczy (0 = ta sama) | `pret_szer2` | 0 – 225 mm | 0 | Zwęża albo poszerza ramię w stronę obręczy. Y: szerokość każdej odnogi, 0 = automatycznie. |
| Głębokość przy obręczy (0 = ta sama) | `pret_gleb2` | 0 – 225 mm | 0 | Przód zostaje na miejscu, zmienia się tylko tył ramienia. |
| Ścięte krawędzie | `pret_faza` | 0 – 40 mm | 0 | Ścina przednie krawędzie pod kątem, jak w felgach kutych. Dla kwadratowych, nieobróconych ramion. |
| Szerokość rowka (0 = brak) | `pret_rowek` | 0 – 80 % | 0 | Część szerokości ramienia. W stylach Y rowek mają tylko odnogi. |
| Głębokość rowka | `pret_rowek_gl` | 0.5 – 60 mm | 4 |  |
| Liczba krawędzi (4 = kwadrat, 24 = okrągłe) | `pret_boki` | 3 – 96 | 4 | Liczba boków przekroju ramienia. |
| Obrót ramienia wokół osi | `pret_obrot` | -270 – 270 ° | 0 | Przy 45° kwadratowe ramię ma krawędź z przodu. |

## Ramiona: gradient od piasty do obręczy

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Grubość przy piaście | `grad_g0` | 10 – 300 % | 100 | Procent głębokości ramienia. 100 = bez zmian. Przód zostaje na miejscu, zmienia się tył. |
| Grubość w 1/4 drogi | `grad_g1` | 10 – 300 % | 100 |  |
| Grubość w połowie drogi | `grad_g2` | 10 – 300 % | 100 |  |
| Grubość w 3/4 drogi | `grad_g3` | 10 – 300 % | 100 |  |
| Grubość przy obręczy | `grad_g4` | 10 – 300 % | 100 |  |
| Szerokość przy piaście | `grad_s0` | 10 – 300 % | 100 | Procent szerokości ramienia. 100 = bez zmian. |
| Szerokość w 1/4 drogi | `grad_s1` | 10 – 300 % | 100 |  |
| Szerokość w połowie drogi | `grad_s2` | 10 – 300 % | 100 |  |
| Szerokość w 3/4 drogi | `grad_s3` | 10 – 300 % | 100 |  |
| Szerokość przy obręczy | `grad_s4` | 10 – 300 % | 100 |  |

## Piasta i śruby koła

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Średnica piasty | `piasta_srednica` | 60 – 390 mm | 168 | Środkowa płyta, z której wychodzą ramiona. |
| Grubość piasty | `piasta_grub` | 3 – 120 mm | 16 | Od strony auta do przodu piasty. |
| Grubość piasty w stronę auta | `piasta_tyl` | 0 – 80 mm | 0 | Dokłada materiał za powierzchnią montażu; przód zostaje w miejscu. Na prawdziwym aucie działa jak dystans: koło wystaje dalej. |
| Wklęsłość piasty (concave) | `piasta_wkles` | -60 – 90 mm | 6 | Plus: środek piasty jest cieńszy niż brzeg. Minus: środek jest grubszy. |
| Rozszerzenie piasty do tyłu | `piasta_stozek` | 0 – 60 mm | 0 | Piasta płynnie poszerza się w stronę auta, pod ramionami. |
| Otwór w środku | `otwor` | 20 – 180 mm | 66.7 |  |
| Liczba śrub koła | `liczba_srub` | 3 – 15 | 5 |  |
| Rozstaw śrub koła (PCD) | `pcd` | 50 – 300 mm | 112 | Średnica okręgu śrub, np. 112 w oznaczeniu 5x112. |
| Otwór na śrubę koła | `srub_otwor` | 4 – 45 mm | 14.2 |  |
| Gniazdo śruby koła | `srub_stozek` | 8 – 60 mm | 21.6 | Szerszy stożek wokół otworu. |
| Głębokość gniazda śruby | `srub_gleb` | 1 – 90 mm | 6.4 |  |
| Obrót śrub koła | `srub_kat0` | -180 – 180 ° | 0 | Obraca piastę z otworami na śruby, np. 36° ustawia 5 śrub między 5 ramionami. |
| Nakrętki koła | `nakretki` | Brak<br>Sześciokątne<br>Zaokrąglone | Brak | Wkłada nakrętki w gniazda śrub koła. |
| Wysokość nakrętek | `nakretki_wys` | 0 – 60 mm | 6 | O ile wystają ponad piastę. |

## Pierścień przy obręczy

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Pokaż pierścień | `pierscien` | tak / nie | tak | Łączy końce ramion z obręczą. Na nim siedzą śruby skręcanej felgi. |
| Głębokość pierścienia | `pierscien_szer` | 1 – 450 mm | 80 | Od przodu do tyłu. |
| Szerokość czoła pierścienia | `pierscien_grub` | 0.5 – 150 mm | 25 | Patrząc od przodu. Szerszy daje więcej miejsca na śruby. |

## Śruby imbusowe (felga skręcana)

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Budowa felgi | `sruby_typ` | Jednoczęściowa (bez śrub)<br>Dwuczęściowa (śruby z przodu)<br>Trzyczęściowa (śruby + nakrętki z tyłu) | Jednoczęściowa (bez śrub) | Dodaje śruby imbusowe na czole pierścienia, jak w felgach skręcanych. |
| Liczba śrub | `sruby_liczba` | 3 – 90 | 30 | Zmniejszana automatycznie, gdyby się stykały. |
| Rozmiar śruby (M) | `sruby_m` | 3 – 16 mm | 8 | M8 ma łeb 12 mm. Za duże śruby zmniejszają się do szerokości pierścienia. |
| Położenie na pierścieniu | `sruby_poz` | 0 – 100 % | 50 | 0 = przy wewnętrznej krawędzi, 100 = przy obręczy. |
| Wysokość łba | `sruby_wyst` | 15 – 100 % | 100 | Mniejsza wartość = śruby jakby wpuszczone w pierścień. |
| Obrót okręgu śrub | `sruby_kat0` | -180 – 180 ° | 0 |  |
| Śruby w grupie | `sruby_grupa` | 1 – 6 | 1 | 2 = pary, 3 = trójki, 1 = równo rozłożone. |
| Odstęp w grupie | `sruby_grupa_kat` | 1 – 30 ° | 5 |  |

## Dekielek (kołpak środkowy)

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Wielkość nakrętki w starszych wzorach | `dekielek_nakr` | 30 – 100 % | 62 |  |
| Liczba elementów w starszych wzorach | `dekielek_ile` | 0 – 40 | 0 |  |
| Dekielek | `dekielek` | Brak<br>Okrągły<br>Z nakrętką<br>Motylkowa, 3 skrzydełka<br>Motylkowa, 2 skrzydełka<br>Sześciokąt RS<br>Centerlock<br>Wysoki JDM<br>Płaski na śruby<br>Turbofan | Brak | Zasłania otwór w środku. Duża nakrętka motylkowa zasłania też śruby koła. |
| Średnica dekielka | `dekielek_sr` | 20 – 260 mm | 0 |  |
| Wysokość dekielka (nakrętki) | `dekielek_wys` | 1 – 60 mm | 6 |  |
| Średnica wewnętrzna obwódki | `dk1_obw_sr` | 5 – 240 mm | 0 |  |
| Głębokość wgłębienia | `dk1_wgl` | 0.5 – 30 mm | 0 |  |
| Średnica środkowego guzika | `dk1_guz_sr` | 2 – 230 mm | 0 |  |
| Wybrzuszenie guzika | `dk1_guz_wys` | -10 – 30 mm | 0 |  |
| Faza na krawędzi | `dk1_faza` | 0.2 – 12 mm | 2.5 |  |
| Liczba boków nakrętki | `dk2_boki` | 3 – 16 | 6 |  |
| Średnica nakrętki | `dk2_sr` | 10 – 240 mm | 0 | Mierzona po rogach. |
| Wysokość kołnierza | `dk2_kryza` | 0.5 – 15 mm | 3 |  |
| Faza nakrętki | `dk2_faza` | 0.2 – 10 mm | 2.5 |  |
| Średnica otworu | `dk2_otw_sr` | 2 – 200 mm | 0 |  |
| Głębokość otworu | `dk2_wgl` | 0.5 – 30 mm | 0 |  |
| Liczba skrzydełek | `dk3_ile` | 2 – 8 | 0 |  |
| Rozpiętość skrzydełek (średnica) | `dk3_rozp` | 20 – 420 mm | 0 |  |
| Szerokość skrzydełka u nasady | `dk3_szer` | 4 – 160 mm | 0 |  |
| Szerokość skrzydełka na końcu | `dk3_koniec` | 3 – 140 mm | 0 |  |
| Średnica, od której rosną skrzydełka | `dk3_nasada_sr` | 2 – 150 mm | 0 |  |
| Średnica szyjki korpusu | `dk3_korpus_sr` | 8 – 240 mm | 0 |  |
| Średnica czubka | `dk3_czub_sr` | 6 – 220 mm | 0 |  |
| Kształt komórek | `dk5_ksztalt` | Pięciokąt (klasyk)<br>Sześciokąt<br>Koło<br>Romb<br>Czworokąt<br>Łza<br>Szczelina | Pięciokąt (klasyk) |  |
| Liczba komórek dookoła | `dk5_ile` | 3 – 72 | 0 |  |
| Liczba rzędów komórek | `dk5_rzedy` | 1 – 4 | 1 |  |
| Co drugi rząd przesunięty | `dk5_przes` | tak / nie | tak |  |
| Obrót każdej komórki | `dk5_obrot_kom` | -180 – 180 ° | 0 |  |
| Średnica początku komórek | `dk5_od_sr` | 20 – 240 mm | 0 |  |
| Średnica końca komórek | `dk5_do_sr` | 25 – 250 mm | 0 |  |
| Grubość żebra między komórkami | `dk5_zebro` | 0.2 – 12 mm | 0 |  |
| Szerokość skosu ścianki | `dk5_sciana` | 0.3 – 15 mm | 0 |  |
| Promień narożników komórek | `dk5_zaokr_kom` | 0.05 – 8 mm | 0 |  |
| Głębokość komórek | `dk5_gleb` | 0.4 – 18 mm | 0 |  |
| Rowek między ściankami | `dk5_rowek` | 0.05 – 10 mm | 0 |  |
| Ucięte komórki przy brzegu | `dk5_rzad` | tak / nie | tak |  |
| Falowany brzeg | `dk5_fala` | tak / nie | tak |  |
| Głębokość fali | `dk5_fala_gl` | 0.2 – 18 mm | 0 |  |
| Liczba fal | `dk5_fala_ile` | 3 – 72 | 0 |  |
| Średnica kołnierza w środku | `dk5_kol_sr` | 20 – 220 mm | 0 |  |
| Wysokość wałka kołnierza | `dk5_walek` | 0.1 – 15 mm | 0 |  |
| Śrubki na kołnierzu | `dk5_sruby` | 0 – 72 | 0 |  |
| Średnica okręgu śrubek | `dk5_sruby_sr` | 15 – 240 mm | 0 |  |
| Rozmiar śrubek M | `dk5_sruby_m` | 1.5 – 12 mm | 0 |  |
| Średnica nakrętki | `dk5_nakr_sr` | 10 – 240 mm | 0 | Mierzona po rogach. |
| Liczba boków nakrętki | `dk5_boki` | 3 – 16 | 6 |  |
| Obrót nakrętki | `dk5_nakr_obrot` | -180 – 180 ° | 0 |  |
| Szerokość płaskiego pierścienia na czole | `dk5_pier` | 0.4 – 40 mm | 0 |  |
| Wysokość kołnierzyka wokół środka | `dk5_kryzka` | 0.2 – 8 mm | 0 |  |
| Środek nakrętki | `dk5_srodek` | Gniazdo na logo<br>Otwór z gwintem<br>Wypukła plakietka | Gniazdo na logo |  |
| Liczba zwojów gwintu | `dk5_gwint` | 0 – 8 | 3 |  |
| Wypukłość plakietki | `dk5_plak_wys` | 0.2 – 25 mm | 0 |  |
| Dokładność siatki dekielka | `dk5_jakosc` | Lekka<br>Normalna<br>Gęsta (do druku) | Normalna |  |
| Liczba żłobków | `dk6_ile` | 3 – 36 | 0 |  |
| Średnica nakrętki | `dk6_sr` | 10 – 240 mm | 0 |  |
| Głębokość żłobków | `dk6_gleb` | 0.5 – 40 mm | 0 |  |
| Szerokość żłobków | `dk6_szer` | 1 – 120 mm | 0 |  |
| Grubość drutu zabezpieczającego | `dk6_pin` | 1 – 18 mm | 0 |  |
| Obrót przerwy drutu | `dk6_pin_kat` | -180 – 180 ° | 0 |  |
| Kołki napędowe w otworach śrub | `dk6_kolki` | tak / nie | tak | Felga centerlock jest napędzana kołkami, nie trzyma się na śrubach. |
| Średnica walca | `dk7_sr` | 10 – 240 mm | 0 |  |
| Liczba pierścieni na walcu | `dk7_pasy` | 0 – 6 | 0 |  |
| Grubość pierścieni | `dk7_pas_grub` | 0.5 – 8 mm | 2 |  |
| Wystawanie pierścieni | `dk7_pas_wyst` | 0.3 – 6 mm | 1 |  |
| Liczba śrub | `dk8_ile` | 3 – 48 | 0 |  |
| Średnica okręgu śrub | `dk8_rs_sr` | 15 – 240 mm | 0 |  |
| Rozmiar śrub M | `dk8_m` | 2 – 12 mm | 0 |  |
| Szerokość żeber | `dk8_zeb_szer` | 0.5 – 30 mm | 0 |  |
| Wysokość żeber | `dk8_zeb_wys` | 0.3 – 10 mm | 2 |  |
| Średnica końca żeber | `dk8_zeb_do_sr` | 20 – 250 mm | 0 |  |
| Liczba łopatek | `dk9_ile` | 3 – 60 | 0 |  |
| Średnica początku łopatek | `dk9_od_sr` | 5 – 220 mm | 0 |  |
| Średnica końca łopatek | `dk9_do_sr` | 20 – 250 mm | 0 |  |
| Szerokość łopatki przy brzegu | `dk9_szer` | 0.5 – 60 mm | 0 |  |
| Wysokość łopatek przy brzegu | `dk9_wys_konc` | 0.5 – 60 mm | 0 |  |
| Szerokość obwódki | `dk9_obw` | 0.5 – 40 mm | 0 |  |
| Wysokość obwódki | `dk9_obw_wys` | 0.5 – 40 mm | 0 |  |
| Średnica środkowej kopułki | `dk9_kop_sr` | 8 – 220 mm | 0 |  |
| Promień narożników nakrętki | `dekielek_zaokr` | 0 – 30 mm | 4 |  |
| Faza na krawędzi | `dekielek_faza` | 0 – 15 mm | 3 |  |
| Wyoblenie czoła | `dekielek_wypuk` | -15 – 30 mm | 2 | Plus: wypukłe. Minus: wklęsłe. |
| Zbieżność (stożek) | `dekielek_zbiez` | 0 – 40 % | 8 |  |
| Skręt łopatek | `dekielek_skret` | -90 – 90 ° | 35 |  |
| Średnica logo (0 = brak) | `dekielek_logo` | 0 – 150 mm | 40 |  |
| Głębokość gniazda na logo | `dekielek_logo_gl` | 0.5 – 12 mm | 5 |  |
| Ozdoby: plaster / drut / żebra / obwódka | `dekielek_ozdoba` | tak / nie | tak |  |
| Obrót całego dekielka | `dekielek_obrot` | -180 – 180 ° | 0 |  |

## Turbofan (tarcza z łopatkami)

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Załóż turbofan | `turbo` | tak / nie | nie | Osobna tarcza na froncie felgi z łopatkami z blachy. Działa z każdą felgą i dekielkiem. |
| Średnica tarczy | `tf_sr` | 0 – 700 mm | 0 | 0 = automatycznie, pod obręcz. |
| Łopatki wewnątrz felgi | `tf_wewn` | tak / nie | tak | Łopatki są za tarczą i poruszają powietrze. Tarcza odsuwa się na tyle, ile trzeba, ale nie przed rant; wtedy łopatki są krótsze. |
| Grubość blachy tarczy | `tf_grub` | 0.5 – 6 mm | 1.5 |  |
| Stożek (0 = płasko, minus = do środka) | `tf_stozek` | -80 – 80 mm | 0 | Plus: środek tarczy wystaje. Minus: wpada w głąb felgi. Naklejkę można pobrać tylko dla płaskiej tarczy. |
| Odsunięcie tarczy od felgi | `tf_z` | -40 – 80 mm | 2 |  |
| Otwór w środku (0 = auto) | `tf_otwor` | 0 – 500 mm | 0 |  |
| Misa w środku, średnica (0 = brak) | `tf_misa_sr` | 0 – 400 mm | 0 | Tarcza schodzi w głąb wokół nakrętki. |
| Głębokość misy | `tf_misa_gl` | 5 – 160 mm | 60 | Schodzi tylko tak głęboko, ile jest miejsca przed frontem felgi. |
| Pierścień ze śrubami wokół nakrętki (0 = brak) | `tf_pierscien_sr` | 0 – 400 mm | 0 |  |
| Wcięcie na zawór, średnica (0 = brak) | `tf_wciecie` | 0 – 120 mm | 0 |  |
| Położenie wcięcia | `tf_wciecie_kat` | 0 – 360 ° | 135 |  |
| Łopatki wystają za tarczę | `tf_l_poza` | 0 – 80 mm | 0 | Tarcza się zmniejsza, łopatki zostają. |
| Liczba łopatek | `tf_ile` | 0 – 60 | 20 |  |
| Początek łopatek, średnica (0 = auto) | `tf_l_od_sr` | 0 – 640 mm | 0 |  |
| Koniec łopatek, średnica (0 = auto) | `tf_l_do_sr` | 0 – 700 mm | 0 |  |
| Kształt łopatki | `tf_l_ksztalt` | Prosta<br>Zaokrąglone końce<br>Płetwa rosnąca na zewnątrz<br>Głęboka ze ściętym końcem | Zaokrąglone końce |  |
| Wysokość łopatki od środka | `tf_l_wys` | 2 – 80 mm | 22 |  |
| Wysokość łopatki na zewnątrz | `tf_l_wys2` | 2 – 80 mm | 22 |  |
| Skos łopatek | `tf_l_kat` | -80 – 80 ° | 18 | Minus daje lustrzany wentylator na drugą stronę auta. |
| Wygięcie łopatek w łuk | `tf_l_luk` | -40 – 40 ° | 0 |  |
| Szerokość stopki łopatki | `tf_stopka` | 2 – 30 mm | 10 | Zagięta pod 90° część, która leży na tarczy. |
| Mocowanie łopatek | `tf_mocow` | Nity<br>Zgrzewy<br>Niewidoczne | Nity |  |
| Nity / zgrzewy na łopatkę | `tf_nity` | 1 – 6 | 3 |  |
| Średnica nitu | `tf_nit_sr` | 2 – 14 mm | 5 |  |
| Śruby mocujące tarczę | `tf_sruby` | 0 – 40 | 10 |  |
| Okrąg śrub, średnica (0 = auto) | `tf_sruby_sr` | 0 – 640 mm | 0 |  |
| Kolor tarczy | `tf_kolor_tarczy` | #rrggbb | #e8e9ec |  |
| Kolor łopatek | `tf_kolor_lop` | #rrggbb | #c9ccd2 |  |
| Kolor nitów i śrub | `tf_kolor_nit` | #rrggbb | #8d929b |  |
| Średnica naklejki (0 = cała tarcza) | `tf_nak_sr` | 0 – 700 mm | 0 |  |
| Wzór na tarczy | `tf_gr_wzor` | Brak<br>Mozaika z sześciokątów<br>Siatka szprych (styl RS)<br>Podwójne szprychy<br>Gwiazda<br>Szachownica<br>Mozaika z trójkątów<br>Pasy wyścigowe<br>Kratownica wyścigowa z polami | Brak |  |
| Rzutowanie | `tf_gr_rzut` | Z przodu (płaskie)<br>Po okręgu (cylindryczne) | Z przodu (płaskie) | Z przodu: płasko na tarczę. Po okręgu: wzór wygina się wzdłuż koła. |
| Liczba powtórzeń / szprych | `tf_gr_ile` | 3 – 96 | 24 |  |
| Liczba rzędów | `tf_gr_rzedy` | 1 – 12 | 3 |  |
| Grubość linii / odstęp | `tf_gr_linia` | 0.5 – 30 mm | 3 |  |
| Wzór od średnicy (0 = auto) | `tf_gr_od_sr` | 0 – 700 mm | 0 |  |
| Wzór do średnicy (0 = auto) | `tf_gr_do_sr` | 0 – 700 mm | 0 |  |
| Obrót wzoru | `tf_gr_obrot` | -180 – 180 ° | 0 |  |
| Położenie wzoru X | `tf_gr_x` | -200 – 200 mm | 0 |  |
| Położenie wzoru Y | `tf_gr_y` | -200 – 200 mm | 0 |  |
| Skala wzoru | `tf_gr_skala` | 20 – 300 % | 100 |  |
| Pełne pola w kratownicy | `tf_gr_pola` | 0 – 6 | 3 |  |
| Kolor wzoru | `tf_kolor_wzor` | #rrggbb | #17181c |  |
| Kolor akcentu | `tf_kolor_akcent` | #rrggbb | #c8102e |  |
| Napis 1: litery po okręgu | `tf_t1` | tekst |  |  |
| Napis 1: czcionka | `tf_t1_czc` | Gruba<br>Impact<br>Wyścigowa pochyła<br>Techniczna<br>Maszynowa<br>Szeryfowa<br>Odręczna<br>Moja czcionka (z pliku) | Gruba |  |
| Napis 1: wysokość liter | `tf_t1_roz` | 3 – 80 mm | 28 |  |
| Napis 1: średnica okręgu (0 = auto) | `tf_t1_sr` | 0 – 700 mm | 0 |  |
| Napis 1: powtórzenia po okręgu | `tf_t1_powt` | 1 – 8 | 1 |  |
| Napis 1: położenie | `tf_t1_kat` | -180 – 180 ° | 0 |  |
| Napis 1: odstęp liter | `tf_t1_odstep` | -3 – 30 mm | 2 |  |
| Napis 1: do czytania na dole | `tf_t1_odwr` | tak / nie | nie |  |
| Napis 1: kolor | `tf_t1_kolor` | #rrggbb | #17181c |  |
| Napis 2: litery po okręgu | `tf_t2` | tekst |  |  |
| Napis 2: czcionka | `tf_t2_czc` | Gruba<br>Impact<br>Wyścigowa pochyła<br>Techniczna<br>Maszynowa<br>Szeryfowa<br>Odręczna<br>Moja czcionka (z pliku) | Gruba |  |
| Napis 2: wysokość liter | `tf_t2_roz` | 3 – 80 mm | 20 |  |
| Napis 2: średnica okręgu (0 = auto) | `tf_t2_sr` | 0 – 700 mm | 0 |  |
| Napis 2: powtórzenia po okręgu | `tf_t2_powt` | 1 – 8 | 1 |  |
| Napis 2: położenie | `tf_t2_kat` | -180 – 180 ° | 180 |  |
| Napis 2: odstęp liter | `tf_t2_odstep` | -3 – 30 mm | 2 |  |
| Napis 2: do czytania na dole | `tf_t2_odwr` | tak / nie | tak |  |
| Napis 2: kolor | `tf_t2_kolor` | #rrggbb | #c8102e |  |

## Tarcza (pełny front)

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Pokaż tarczę | `tarcza` | tak / nie | nie | Płyta między piastą a obręczą, płaska albo wygięta. Można w niej wycinać otwory. |
| Grubość tarczy | `tarcza_grub` | 0.5 – 40 mm | 8 |  |
| Wysunięcie tarczy | `tarcza_z` | -50 – 100 mm | 8 | Wartość dodatnia wysuwa tarczę do przodu. |
| Początek tarczy (od środka) | `tarcza_r0` | 2 – 300 mm | 75 |  |
| Średnica tarczy (0 = do obręczy) | `tarcza_d1` | 0 – 900 mm | 0 |  |
| Wygięcie tarczy (concave) | `tarcza_concave` | -60 – 150 mm | 0 | Wysuwa tarczę do przodu przy obręczy, więc robi się z niej misa. Nigdy nie wystaje poza krawędź felgi. |
| Przetłoczenia tarczy (0 = brak) | `faldy` | 0 – 36 | 0 | Ostre linie od piasty do obręczy, jak w tłoczonej blasze. |
| Wysokość przetłoczenia | `faldy_wys` | -40 – 40 mm | 8 | Plus = grzbiet, minus = rowek. |
| Szerokość przetłoczenia przy piaście | `faldy_szer` | 1 – 150 mm | 12 |  |
| Szerokość przetłoczenia przy obręczy | `faldy_szer2` | 1 – 300 mm | 50 |  |
| Obrót przetłoczeń | `faldy_kat0` | -180 – 180 ° | 0 |  |

## Żeberka i kolce

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Liczba żeberek (0 = brak) | `zeb_liczba` | 0 – 60 | 0 | Dodatkowe wąskie listwy na tarczy, a gdy jej nie ma – na wysokości ramion. |
| Obrót żeberek | `zeb_kat0` | -180 – 180 ° | 36 | Np. 36° ustawia 5 żeberek między 5 ramionami. |
| Początek żeberka | `zeb_od` | 0 – 100 % | 25 | 0 = środek felgi, 100 = obręcz. |
| Koniec żeberka | `zeb_do` | 0 – 100 % | 60 | 0 = środek felgi, 100 = obręcz. |
| Skręt żeberek | `zeb_skret` | -180 – 180 ° | 0 | O ile żeberko skręca między początkiem a końcem. 0 = proste. |
| Szerokość na początku | `zeb_szer` | 0.5 – 150 mm | 14 | Mała szerokość daje ostry kolec. |
| Szerokość na końcu | `zeb_szer2` | 0.5 – 150 mm | 8 |  |
| Wysokość na początku | `zeb_wys` | -30 – 60 mm | 6 | Ponad tarczą albo przodem ramion. |
| Wysokość na końcu | `zeb_wys2` | -30 – 60 mm | 4 |  |
| Głębokość żeberka | `zeb_gleb` | 0 – 80 mm | 6 | Jak daleko sięga do tyłu. Widać to tam, gdzie przechodzi nad otworem. |

## Otwory – zestaw A

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Wycinaj te otwory | `wa_on` | tak / nie | nie | Włącza ten zestaw otworów. Są wycinane w tarczy, a gdy tarczy nie ma – prosto w ramionach. |
| Gdzie wycinać | `wa_cel` | Automatycznie<br>Tylko tarcza<br>Tylko ramiona<br>Tarcza i ramiona | Automatycznie | Automatycznie: w tarczy, jeśli jest włączona, a jeśli nie – w ramionach. |
| Kształt otworu | `wa_ksztalt` | Koło<br>Elipsa<br>Prostokąt<br>Prostokąt zaokrąglony<br>Romb<br>Trójkąt<br>Wielokąt<br>Gwiazda<br>Łza<br>Szczelina po łuku<br>Zaokrąglone okno | Koło | Kształt pojedynczego otworu. |
| Długość otworu (lub średnica) | `wa_a` | 0.5 – 400 mm | 50 | Wymiar od piasty w stronę obręczy. Dla koła to średnica, dla szczeliny i okna – długość wzdłuż okręgu. |
| Szerokość otworu | `wa_b` | 0.5 – 400 mm | 30 | Wymiar w poprzek. Dla gwiazdy: średnica wewnętrznych wierzchołków. Dla szczeliny i okna: wymiar od piasty w stronę obręczy. |
| Liczba rogów / ramion gwiazdy | `wa_boki` | 3 – 32 | 6 | Dotyczy wielokąta i gwiazdy. |
| Promień zaokrąglenia rogów | `wa_zaokr` | 0 – 200 mm | 6 | Dotyczy prostokąta zaokrąglonego i okna. |
| Skos okna | `wa_skos` | -90 – 90 ° | 0 | Obraca zewnętrzny brzeg okna względem wewnętrznego. Tak powstają felgi typu piła i wir. |
| Obrót każdego otworu | `wa_obrot` | -360 – 360 ° | 0 | Obraca każdy otwór wokół jego środka. |
| Rozmieszczenie otworów | `wa_szyk` | Okręgi wokół środka<br>Prostokątna siatka<br>Spirala | Okręgi wokół środka | Jak otwory są rozłożone na feldze. |
| Dopasuj otwory do ramion | `wa_wiaz` | Nie, użyj liczby otworów<br>Na każdym ramieniu<br>Między ramionami<br>Po dwa na ramię | Nie, użyj liczby otworów | Ustawia otwory na ramionach albo między nimi i idzie za ich skrętem. |
| Liczba otworów | `wa_liczba` | 1 – 120 | 10 | Na jednym okręgu. W siatce: liczba kolumn. W spirali: liczba na zwój. |
| Odległość od środka felgi | `wa_r` | 3 – 450 mm | 150 | Promień pierwszego okręgu otworów. |
| Obrót całego układu | `wa_kat0` | -360 – 360 ° | 0 | Obraca wszystkie otwory razem wokół środka felgi. |
| Liczba rzędów | `wa_rzedy` | 1 – 30 | 1 | Kolejne okręgi otworów. W spirali: liczba zwojów. |
| Odstęp między rzędami | `wa_odstep` | -300 – 300 mm | 30 | Wartość ujemna: kolejne rzędy bliżej piasty. |
| Odstęp między kolumnami | `wa_odstep2` | 1 – 300 mm | 30 | Dotyczy prostokątnej siatki. |
| Przesunięcie kolejnych rzędów | `wa_przes` | -360 – 360 ° | 0 | Przestawia kolejne rzędy o ten kąt. |
| Szerokość obwódki (0 = brak) | `wa_ramka` | 0 – 40 mm | 0 | Zaokrąglona obwódka dookoła każdego otworu w tarczy. |
| Wysokość obwódki | `wa_ramka_wys` | 0.5 – 40 mm | 3 | O ile obwódka wystaje ponad tarczę. |
| Gładkość krawędzi | `wa_gladkosc` | 6 – 180 | 32 | Liczba punktów na obwodzie. Więcej = gładszy otwór, ale cięższa siatka. |

## Otwory – zestaw B

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Wycinaj te otwory | `wb_on` | tak / nie | nie | Włącza ten zestaw otworów. Są wycinane w tarczy, a gdy tarczy nie ma – prosto w ramionach. |
| Gdzie wycinać | `wb_cel` | Automatycznie<br>Tylko tarcza<br>Tylko ramiona<br>Tarcza i ramiona | Automatycznie | Automatycznie: w tarczy, jeśli jest włączona, a jeśli nie – w ramionach. |
| Kształt otworu | `wb_ksztalt` | Koło<br>Elipsa<br>Prostokąt<br>Prostokąt zaokrąglony<br>Romb<br>Trójkąt<br>Wielokąt<br>Gwiazda<br>Łza<br>Szczelina po łuku<br>Zaokrąglone okno | Koło | Kształt pojedynczego otworu. |
| Długość otworu (lub średnica) | `wb_a` | 0.5 – 400 mm | 16 | Wymiar od piasty w stronę obręczy. Dla koła to średnica, dla szczeliny i okna – długość wzdłuż okręgu. |
| Szerokość otworu | `wb_b` | 0.5 – 400 mm | 16 | Wymiar w poprzek. Dla gwiazdy: średnica wewnętrznych wierzchołków. Dla szczeliny i okna: wymiar od piasty w stronę obręczy. |
| Liczba rogów / ramion gwiazdy | `wb_boki` | 3 – 32 | 6 | Dotyczy wielokąta i gwiazdy. |
| Promień zaokrąglenia rogów | `wb_zaokr` | 0 – 200 mm | 6 | Dotyczy prostokąta zaokrąglonego i okna. |
| Skos okna | `wb_skos` | -90 – 90 ° | 0 | Obraca zewnętrzny brzeg okna względem wewnętrznego. Tak powstają felgi typu piła i wir. |
| Obrót każdego otworu | `wb_obrot` | -360 – 360 ° | 0 | Obraca każdy otwór wokół jego środka. |
| Rozmieszczenie otworów | `wb_szyk` | Okręgi wokół środka<br>Prostokątna siatka<br>Spirala | Okręgi wokół środka | Jak otwory są rozłożone na feldze. |
| Dopasuj otwory do ramion | `wb_wiaz` | Nie, użyj liczby otworów<br>Na każdym ramieniu<br>Między ramionami<br>Po dwa na ramię | Nie, użyj liczby otworów | Ustawia otwory na ramionach albo między nimi i idzie za ich skrętem. |
| Liczba otworów | `wb_liczba` | 1 – 120 | 20 | Na jednym okręgu. W siatce: liczba kolumn. W spirali: liczba na zwój. |
| Odległość od środka felgi | `wb_r` | 3 – 450 mm | 190 | Promień pierwszego okręgu otworów. |
| Obrót całego układu | `wb_kat0` | -360 – 360 ° | 0 | Obraca wszystkie otwory razem wokół środka felgi. |
| Liczba rzędów | `wb_rzedy` | 1 – 30 | 1 | Kolejne okręgi otworów. W spirali: liczba zwojów. |
| Odstęp między rzędami | `wb_odstep` | -300 – 300 mm | 30 | Wartość ujemna: kolejne rzędy bliżej piasty. |
| Odstęp między kolumnami | `wb_odstep2` | 1 – 300 mm | 30 | Dotyczy prostokątnej siatki. |
| Przesunięcie kolejnych rzędów | `wb_przes` | -360 – 360 ° | 0 | Przestawia kolejne rzędy o ten kąt. |
| Szerokość obwódki (0 = brak) | `wb_ramka` | 0 – 40 mm | 0 | Zaokrąglona obwódka dookoła każdego otworu w tarczy. |
| Wysokość obwódki | `wb_ramka_wys` | 0.5 – 40 mm | 3 | O ile obwódka wystaje ponad tarczę. |
| Gładkość krawędzi | `wb_gladkosc` | 6 – 180 | 32 | Liczba punktów na obwodzie. Więcej = gładszy otwór, ale cięższa siatka. |

## Jakość siatki

| Nazwa | Klucz | Zakres | Domyślnie | Opis |
|---|---|---|---|---|
| Gładkość okręgów | `segmenty` | 24 – 540 | 144 | Więcej = bardziej okrągła obręcz, cięższy model. |
| Gładkość ramion | `np` | 8 – 180 | 40 | Więcej = gładsze wygięte ramiona. |
