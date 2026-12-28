Zenith Engine to otwartoźródłowy, lekki i wydajny silnik gier 3D zbudowany od podstaw w Rust i Vulkan z jasnym celem: pozwolić ci robić gry bez walki z silnikiem. To oprogramowanie open source na licencji **MIT**: 100% darmowe, bez royalty, dla projektów osobistych i komercyjnych.

Zamiast ciągnąć za sobą dekady odziedziczonego toolingu, niekończące się menu czy gigabajty niepotrzebnych zależności, Zenith Engine stawia na czystą, bezpośrednią i przewidywalną architekturę, w której każdy element ma jasny cel.

## Główne filary

- **Sceny i komponenty (hermetyczne ECS):** wszystko zaczyna się puste jako encja i zyskuje tożsamość przez jawne komponenty (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Encje mogą mieć hierarchię rodzic-dziecko (`Parent`/`Children`), a nazwy są unikalne per scena. Silnik opakowuje `hecs` wewnętrznie bez ujawniania jego typów w publicznym API.
- **Skrypting Lua 5.4:** skrypty to też komponenty. Aby dać encji zachowanie, dodajesz komponent Script i wskazujesz odpowiedni plik `.lua`. Od tego momentu możesz szybko i bezpiecznie pisać logikę scen i interfejsów, z bidirectionalną izolacją skryptów (`isolation` i `reach`).
- **Czysty rendering Vulkan 1.3:** szybka grafika 3D z dynamicznymi cieniami (do 8 świateł, 4 rzucających cienie jednocześnie: directional, point, spot i area), modelami glTF/GLB i zintegrowanym potokiem 2D SDF, zoptymalizowanym do płynnego działania nawet na skromnym sprzęcie.
- **Platformy:** Windows x64 (wersja 0.9-beta). Linux i Android planowane na przyszłe wersje.









## Instalacja

Zenith Engine dostarczany jest jako gotowy do użycia pakiet. Nie musisz instalować żadnych narzędzi deweloperskich ani niczego kompilować: wystarczy pobrać, rozpakować i uruchomić. To oprogramowanie open source na licencji **MIT** (100% darmowe, bez royalty, dla projektów osobistych i komercyjnych).

### Krok po kroku

1. **Pobierz pakiet.** Wejdź na [zenithengine.vercel.app](https://zenithengine.vercel.app) (lub na stronę releases GitHub) i kliknij przycisk **Pobierz**. Pobierze się plik `.zip` ze wszystkim, czego potrzebujesz.
2. **Znajdź plik.** Otwórz folder, w którym zapisano `.zip` (zazwyczaj folder Pobrane).
3. **Rozpakuj zawartość.** Kliknij prawym przyciskiem na plik `.zip` i wybierz opcję rozpakowania (na przykład « Wyodrębnij tutaj » lub « Wyodrębnij do... »). Powstanie nowy folder z zawartością pakietu.
4. **Otwórz nowy folder.** Wejdź do folderu utworzonego przy rozpakowywaniu.
5. **Uruchom Zenith Engine.** W tym folderze znajdziesz plik `Zenith.exe`. Kliknij go dwukrotnie, aby otworzyć silnik.
6. **Gotowe.** Zenith Engine się otworzy i możesz zacząć tworzyć.

> Jeśli Windows wyświetli ostrzeżenie bezpieczeństwa przy uruchamianiu, wybierz « Więcej informacji » → « Uruchom mimo to ».

## Wymagania minimalne

- **GPU zgodna z Vulkan 1.3** (z aktualnym sterownikiem).
- **Windows x64** (wersja 0.9-beta).

> Pakiet jest samowystarczalny: nie wymaga dodatkowych runtime'ów ani zależności zewnętrznych.









Zanim porozmawiamy o kodzie Lua czy fizyce, warto zorientować się w oknie edytora. Oto jak zorganizowany jest interfejs, jak poruszać kamerą i co robi każdy element, żebyś mógł pracować bez gubienia się.

## Anatomia interfejsu (4 panele + pasek stanu)

GameDitor dzieli okno na sztywne pięć stref: pasek menu na górze, Hierarchię po lewej, Komponenty/Inspector po prawej, Viewport w centrum i Explorer tylko pod Viewportem. Na dole jest też pasek stanu.

- **Pasek menu (góra):** polecenia aplikacji (Plik itd.).
- **Hierarchia (lewo):** drzewo aktywnych encji w bieżącej scenie. Pozwala śledzić relacje rodzic-dziecko, tworzyć encje (pusta, folder, kamera, encja UI, Sześcian, Kula, Kapsuła, Płaszczyzna i Światło) oraz zmieniać nazwy i usuwać.
- **Explorer (dół, pod Viewportem):** prawdziwa przeglądarka plików folderów projektu (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) i szybkie tworzenie prefabrykatów prymitywów (Sześcian, Kula, Kapsuła, Płaszczyzna).
- **Komponenty / Inspector (prawo):** edytowalne właściwości wybranej encji (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), z pełną historią cofnij/ponów (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (środek):** żywe pole robocze, z górnymi przełącznikami do zmiany siatki, kolizji i podglądu UI.

## Przełączniki wyświetlania Viewportu

Górny pasek Viewportu udostępnia przełączniki widoczności, które utrwalane są w `game.zenproj`:

- **Collisions** — pokaż/ukryj gizma koliderów.
- **UI** — pokaż/ukryj encje UI.
- **Logical entities** — pokaż/ukryj encje nierenderowalne (tylko logika).
- **Lighting** — przełącz oświetlenie sceny.
- **Grid** — pokaż/ukryj siatkę roboczą.

## Zintegrowana konsola

Dolny panel przełącza się między **Explorerem** a **Konsolą**; przy wchodzeniu w tryb Play (F5) przełącza się automatycznie na Konsolę. Konsola ma dwa taby:

- **Errors / Logs:** karty z filtrami (All, Warnings, Errors, Info), pole wyszukiwania, rozwijalny stack traceback i przycisk **Open in editor**, który przechodzi bezpośrednio do linii błędu w pliku `.lua`.
- **Terminal:** prawdziwy terminal systemowy (PowerShell / bash) z bezpośrednim dostępem do pliku wykonywalnego `zenith` CLI.

## Nawigacja i manipulacja w Viewporcie

- **Wolna kamera:** przytrzymaj `Right-click` nad Viewportem (bez puszczania), by przechwycić kamerę. Klawiszami możesz poruszać się i zmieniać punkt widzenia:
  - `W` / `S`: do przodu / do tyłu.
  - `A` / `D`: w lewo / w prawo.
  - `Space`: w górę; `Ctrl` albo `C`: w dół.
  - `Shift`: szybciej.
  - Gdy prawy przycisk jest trzymany, przeciągaj myszą, by obracać kamerę.
- **Interaktywne gizma:** na obiektach 3D w świecie i na encjach UI 2D na ekranie gizma pozwalają poruszać, obracać i skalować. Kliknij gizmo, by działać na odpowiadający obiekt.
- **Local / Global space:** Inspector udostępnia przełącznik Local/Global do edycji encji dzieci w przestrzeni lokalnej lub świata; gizma 3D działają w tej samej przestrzeni.

## Tryb Play i natychmiastowe testowanie

- **F5 (Play):** uruchamia fizykę, audio i skrypty Lua natychmiast w edytorze. `F6` pauzuje.
- **Esc (Stop):** zatrzymuje play i przywraca scenę dokładnie taką, jaka była przed naciśnięciem Play.
- **Kontrola kursora w Viewporcie:** gdy skrypt wywoła `input.set_cursor_locked(true)`, kliknij w Viewport, by przechwycić kursor i sterować kamerą gry; naciśnij `Esc`, by go zwolnić bez zatrzymywania symulacji. Gdy gra nie blokuje kursora, pozostaje on wolny do interakcji z UI, a ty możesz nadal przytrzymywać prawy przycisk i przeciągać w Viewporcie, by badać scenę wolną kamerą, gdy gra działa.
- **Autozapis GPU (tryb Edit):** w trybie Edit Viewport przechodzi w automatyczne oszczędzanie GPU przy bezczynności i odświeża natychmiast przy każdej zmianie w Inspectorze, Hierarchii lub przez CLI `zenith`.

## Zintegrowany edytor kodu Lua

Każdy plik `.lua` w projekcie (np. te w folderach `scripts/` lub `assets/scripts/`) otwiera się w osobnej karcie w centralnej strefie, obok Viewportu.

- **Karty kodu:** otwarcie `.lua` (podwójne kliknięcie w Explorerze lub przez menu Hierarchii) pokazuje kartę z nazwą pliku i kropką, jeśli są niezapisane zmiany. Kartę zamyka się przyciskiem zamknięcia.
- **Osadzony edytor:** tekst edytuje się klawiaturą (Tab wstawia cztery spacje, Enter zachowuje wcięcie bloku), a podświetlanie składni koloruje tokeny Lua (funkcje, tablice, liczby itd.).
- **Zapis:** `Ctrl+S` zapisuje dokument na ścieżce projektu, więc plik na dysku jest aktualizowany.
- **Sync z Inspektorem (Lua → Inspector/Viewport):** zmiany napisane w zintegrowanym edytorze kodu stosują się do Inspectora i transformacji encji dopiero przy zapisie pliku (`Ctrl+S`), unikając przypadkowych zmian podczas pisania.
- **Sync z Inspektorem (Inspector/Gizmo 2D → Lua):** zmiana zmiennej w Inspectorze albo przeciągnięcie Gizmo 2D aktualizuje plik `.lua` i zapisuje go automatycznie natychmiast.
- **Transformacje UI:** jeśli `.lua` definiuje transformacje (pozycja, rozmiar i rotacja) dla encji UI 2D, te literały są automatycznie przepisywane przy zmianie transformacji w Viewporcie lub Inspectorze.









Świat w Zenith Engine to nie zbiór luźnych obiektów: wszystko, co widzisz, to encja, a każda encja to zasadniczo pusty kontener, do którego dodajesz komponenty.

## 1. Zasada Single-Entity (ECS)

- Każda encja zaczyna pusta w scenie: nie ma osobnej klasy « wroga », « światła » czy « elementu UI ». Różnica tkwi w komponentach, które posiada.
- Komponenty tożsamości to: `Transform` (lokalna pozycja, rotacja i skala), `MeshRenderer` (renderowanie siatki + materiału), `Light` (światło kierunkowe, punktowe, spot lub area), `Camera` (kamera sceny), `UI` (encja 2D) i `Script` (logika Lua). Do dowolnej encji można dodać `Collider` (kształt kolizji) i `Physics` (dynamika ciała sztywnego).
- Bez komponentów encja istnieje, ale nie robi nic widocznego.

## 2. Hierarchia rodzic-dziecko i dziedziczenie

- Relacje zarządzane są przez `Parent`/`Children`; w edytorze tworzy się je, przeciągając encje, albo tworząc hierarchię z panelu Hierarchia.
- Gdy dziecko jest parentowane do rodzica, jego transformacje interpretowane są w przestrzeni rodzica: dzieci automatycznie podążają za ruchem, rotacją i skalą rodzica.
- Hierarchia odrzuca cykle i parentowanie samego siebie; `remove_parent` odłącza dziecko, a `despawn` rekurencyjnie niszczy encję i jej potomków.
- Foldery (puste encje) pomagają organizować duże sceny i utrzymać drzewo czytelnym.
- Nazwy encji są ściśle unikalne w ramach sceny: tworzenie lub zmiana nazwy encji na istniejącą jest odrzucane.
- `Ctrl + D` duplikuje wybraną encję (lub folder), zachowując oryginalnego rodzica/folder, z inteligentnym nazewnictwem: `Plane` → `Plane 2` → `Plane 3`, i `Player` → `Player (2)` → `Player (3)`.
- Kliknięcie prawym przyciskiem na folderze oferuje Zmień nazwę i Utwórz prefab bezpośrednio w nim.

## 3. Trzy przestrzenie współrzędnych

- **Lokalna:** własna transformacja encji (`Transform`).
- **Rodzicielska/globalna:** kompozycja z rodzicem (`Global = parent × local`, w porządku topologicznym, z korekcją odwrotności rodzica w razie potrzeby).
- W skrócie: zmiany rodzica propagują się do dzieci, które go podążają, więc hierarchia porusza sceną jak jednym kawałkiem.

## 4. Oświetlenie i kamery sceny

- Światła występują w czterech rodzajach, wybieralnych per encja: **kierunkowe** (nieskończone światło typu słońce, bez tłumienia, kierunek -Z w przestrzeni lokalnej), **punktowe** (emituje we wszystkich kierunkach z pozycji, z zasięgiem), **spot** (stożek wokół -Z w przestrzeni lokalnej, z kątami wewnętrznym i zewnętrznym w stopniach plus zasięg) i **area** (kwadratowy emiter o boku `size` w płaszczyźnie XY lokalnej, z zasięgiem). Każde światło ma kolor, intensywność i flagę `casts_shadow`. Kilka świateł może koegzystować (do 8) i ich wkłady się sumują; dynamiczne cienie działają jednocześnie, ale tylko **pierwsze 4 światła oznaczone `casts_shadow`** rzucają shadow map (pozostałe świecą bez cienia).
- Aktywne kamery (`Camera`) określają, co widzi gracz przy starcie gry.
- **Praktyczna wskazówka dla kamer pierwszo-/trzecioosobowych:** umieść `Camera` (lub pustą encję pivot) jako **bezpośrednie dziecko** encji gracza. Automatycznie odziedziczy pozycję i rotację gracza, dając kamerę pierwszo- lub trzecioosobową bez żadnego skryptu śledzenia. Dostosuj lokalne przesunięcie dziecka (np. `0, 1.6, 0` dla wysokości oczu), by dopracować widok.

## 5. Pliki sceny (.zen)

- Sceny zapisywane są jako czytelny tekst (JSON) w `scenes/`, więc możesz edytować plik dowolnym edytorem tekstu.
- Projekt może zawierać wiele scen, po jednej na plik.









Po uporządkowaniu encji i hierarchii kolejnym krokiem jest nadanie światu 3D formy wizualnej.

## 1. Wbudowane prymitywy

- **Sześcian, Kula, Kapsuła i Płaszczyzna:** kształty geometryczne generowane przez silnik z kodu; idealne do szybkiego prototypowania poziomów.
- Tworzy się je z Hierarchii i przypisuje do komponentu `MeshRenderer`.

## 2. Import modeli 3D (glTF / GLB)

- Umieść pliki `.glb` lub `.gltf` w `assets/models/`.
- Przypisz model do komponentu `MeshRenderer` encji.
- Model może zawierać kilka prymitywów (siatek); wszystkie są instancjonowane w encji.
- Konwencje glTF: układ prawoskrętny, `Y` w górę, początek UV w lewym górnym rogu.

## 3. Tekstury i zarządzanie VRAM (Texture)

- Stosuj obrazy (`.png`, `.jpg`) na materiał siatki (jej komponent `Texture`).
- Tekstury osadzone w `.glb` również są ładowane.
- Zarządzanie teksturami odbywa się po zawartości (hash): jeśli 100 obiektów współdzieli tę samą teksturę, ładowana jest ona do VRAM tylko raz.
- **Zaawansowane mapowanie UV:** Inspector udostępnia sterowanie UV per tekstura:
  - **Tryb mapowania:** `Repeat` lub `Clamp`.
  - **Tiling (U/V):** liczba powtórzeń na każdej osi.
  - **Offset (U/V):** przesunięcie współrzędnych UV.
  - **Rotacja UV:** rotacja w stopniach.
- **Automatyczna kompresja GPU:** przy eksporcie silnik kompresuje tekstury do natywnych formatów bloków GPU — **BC1 dla tekstur nieprzezroczystych (oszczędność VRAM 8×)** i **BC3 dla tekstur z przezroczystością (oszczędność VRAM 4×)**. Mipmappy są wstępnie generowane, a wynik pakowany jako `.ztex` wewnątrz `game.zpak`, dzięki czemu runtime ładuje je bezpośrednio do VRAM bez dekompresji i z natychmiastowym startem.

## 4. Optymalizacja wizualna

- Używaj rozsądnych rozmiarów tekstur: mipmappy generowane są automatycznie z rozmiaru (poziomy mip na wymiar), co utrzymuje wysokie FPS.
- Ponownie używaj identycznych siatek i modeli (ładowanie po kluczu zawartości deduplikuje).
- Dynamiczne światła z cieniami (do 8 świateł, 4 rzucające cienie jednocześnie) dla głębi bez nadmiernego kosztu.









Gdy świat jest zapełniony encjami, modelami i teksturami, kolejnym krokiem jest nadanie im ciężaru, grawitacji, solidności i wykrywania kontaktu.

## 1. Jak działa fizyka w Zenith Engine

- Symulacja postępuje w **stałym kroku 1/60 s**, napędzana przez **Rapier 3D**, z grawitacją skierowaną w dół (9,81 m/s²).
- Fizyka i kolider są podzielone na dwa odrębne komponenty: `Collider` (kształt kolizji) i `Physics` (dynamika ciała sztywnego).
- `Collider` definiuje kształt; komponent `Physics` definiuje, jak się porusza.

## 2. Komponent Collider (kształty kolizji)

- **Szybkie kształty analityczne:** `Box` (sześcian jednostkowy), `Sphere` (kula jednostkowa), `Capsule` (średnica 0,5 i wysokość 1,0), `Mesh` (siatka encji, trimesh lub convex hull) i `Plane` (skończony quad).
- Rzeczywisty rozmiar powstaje z pomnożenia kształtu jednostkowego przez skalę `Transform`.
- **Kluczowe właściwości:** `offset` (przesunięcie lokalne), `rotation`, `scale` (mnożnik), `friction`, `restitution` (sprężystość) i `is_trigger` (niewidoczna strefa wykrywania).
- **Trigger:** wykrywa nakładanie się bez blokowania ruchu; idealny dla checkpointów, pułapek lub celów.

## 3. Komponent Physics (ciała sztywne)

- **Trzy typy ciał:**
  - `Dynamic`: poddane działaniu grawitacji i sił.
  - `Kinematic`: poruszane kodem, pcha inne bez otrzymywania.
  - `Static`: nieruchome (podłogi i ściany).
- **Parametry fizyczne:** `mass` (minimum 0,01), `use_gravity`, `pushable` (jeśli false, `Dynamic` nie jest pchany przez inne; porusza się tylko grawitacją lub skryptami) i `freeze_rotation` (blokada per os X/Y/Z, kluczowa, by kapsuła postaci nie przewracała się na bok).

## 4. Zdarzenia kontaktu w Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` i `on_trigger_exit(other)`.
  - Argument `other` to **string** z nazwą drugiej encji, nie pełny obiekt encji. Nie ma `.name` ani `:send()`. Użyj `world.find(other)`, jeśli potrzebujesz dostępu do drugiej encji.
- Stosuj siły i impulsy: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









Dźwięk gry buduje się przez wyzwalanie dźwięków z Lua, gdy zachodzą zdarzenia: muzyka, efekty i przestrzenny dźwięk 3D powiązany z encjami.

## 1. Filozofia audio na żądanie

- W Zenith Engine nie ma encji audio zaśmiecających Hierarchię: dźwięki to zasoby w `assets/audio/` (`.wav`, `.ogg`, `.mp3`) wyzwalane bezpośrednio z Lua, gdy zachodzą zdarzenia.
- Silnik zarządza mikserem, cache'em próbek w RAM i słuchaczem; nie musisz umieszczać « głośników » w scenie. Próbki czytane są raz z dysku i ponownie używane, a bez urządzenia wyjściowego silnik działa w trybie cichym (bez panic).
- Słuchacz podąża za aktywną `Camera` sceny (pozycja i orientacja), z dwoma uszami oddalonymi o 0,18 m wzdłuż prawej osi kamery.

## 2. Audio 2D (muzyka i globalne efekty)

- **Odtwarzanie one-shot:** `audio.play(path, volume)` dla przycisków, alertów lub efektów bez pozycji.
- **Zapętlona muzyka tła:** `audio.play_loop(path, volume)` dla ciągłego zapętlenia.
- `volume` jest opcjonalne (domyślnie 1,0) i ograniczone do 0..1.

## 3. Przestrzenne audio 3D (pozycyjne i powiązane z encjami)

- **Tłumienie odległościowe:** liniowe, z głośnością 1 przy słuchaczu i 0 przy maksymalnej odległości (domyślnie 25 m).
- **Stała pozycja:** `audio.play_at(path, position, options)` wyzwala dźwięk we współrzędnych świata.
- **Powiązane z encją:** `audio.play_on(path, entity, options)` (one-shot) i `audio.loop_on(path, entity, options)` (zapętlone), idealne dla silników, pochodni czy kroków. Dźwięk podąża za encją, gdy się porusza.
- `options` to opcjonalna tabela z `volume` (0..1) i `max_dist` (maksymalna odległość słyszalna).

## 4. Sterowanie per kanał

- Każde odtwarzanie zwraca nieprzezroczyste `id` (ważne w trybie Play) używane do sterowania kanałem.
- `audio.pause(id)`, `audio.resume(id)` (zachowuje pozycję), `audio.set_volume(id, volume)` i `audio.stop(id)`.
- `audio.stop_all()` zatrzymuje wszystkie kanały naraz.
- Podczas globalnej pauzy trybu Play (`F6`) audio również jest pauzowane i wznawiane, gdy play wraca.









Każdy komponent `Script` encji wykonuje własny kod Lua 5.4 w niezależnej maszynie wirtualnej. Dzięki temu plik `.lua` nie może przypadkowo zderzyć się z innym, a każdy ma własne środowisko i stan.

## 1. Architektura wykonania

- Każdy `Script` ma **własną maszynę wirtualną Lua 5.4**: zero przypadkowych kolizji między plikami `.lua`.
- Skrypty działają tylko w **trybie Play** (F5): naciśnięcie Esc (Stop) przywraca scenę i niszczy maszyny.

## 2. Przepływ wykonania (cykl życia)

- **`start()`**: wywoływane raz przy starcie trybu Play. Idealne do inicjalizacji stanu.
- **`update(dt)`**: wywoływane raz na klatkę. Używaj do ruchu, wejścia i logiki gry.
- **`fixed_update(dt)`**: wywoływane na każdy ustalony krok fizyki (1/60 s). Używaj do fizyki i stabilnego ruchu.
- **Zdarzenia:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, plus zdarzenia UI (`on_click` itd.).

## 3. Zmienne publiczne w Inspectorze

- Zmienne publiczne skryptu (pola numeryczne, logiczne i stringowe na górze) są wykrywane automatycznie i wyświetlane w Inspectorze.
- Można je dostroić w edytorze bez dotykania kodu: na przykład `velocidad = 5.0` albo `activo = true`.
- Zmiany stosują się na żywo w trybie Play i są rejestrowane w historii cofnij/ponów.

## 4. Kontrola samej encji

- Każdy skrypt ma dostęp do `entity` (swojej encji) i jej komponentów: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Również do przestrzeni nazw takich jak `physics`, `input`, `audio`, `world`, `time`, `log` i `game`.
- Pełny katalog zmiennych i funkcji znajdziesz w rozdziałach **Dokumentacja zmiennych** i **Dokumentacja funkcji**.









W wielu silnikach gier każdy skrypt może odszukać dowolny obiekt sceny i modyfikować jego zmienne wewnętrzne bez ograniczeń. Na początku wydaje się to wygodne, ale w średnich i dużych projektach powoduje ciche błędy, ukryte zależności i kod trudny w utrzymaniu. Zenith Engine rozwiązuje to u źródła modelem bezpieczeństwa bidirectionalnym opartym na zasadzie najmniejszych uprawnień: każdy skrypt startuje całkowicie izolowany jako czarna skrzynka i pozwala tylko na komunikację, którą jawnie autoryzujesz.

## 1. Model podwójnego klucza

Aby Script A (nadawca) mógł współdziałać ze Scriptem B (odbiorca), muszą być spełnione dwa niezależne warunki:

1. **Uprawnienie wyjścia (`reach` w nadawcy):** Script A musi być uprawniony do patrzenia lub działania poza sobą.
2. **Uprawnienie wejścia (`isolation` w odbiorcy):** Script B musi otworzyć swoje drzwi na poziom wymagany dla tej operacji.

Jeśli jedna ze stron nie udzieli uprawnienia, operacja jest bezpiecznie odrzucana, bez przerywania wykonania gry.

## 2. Uprawnienia wejścia: `isolation(0..4)`

Funkcja `isolation(level)` jest normalnie deklarowana w `start()` skryptu odbiorcy i określa, co inne skrypty mogą z nim robić:

| Poziom | Nazwa | Co pozwala skryptom zewnętrznym | Zalecane użycie |
|---|---|---|---|
| 0 (domyślny) | Hermetyczny | Nic: nikt nie może czytać jego zmiennych, wysyłać mu wiadomości ani wywoływać jego funkcji. | Krytyczna logika wewnętrzna, kontrolery gracza, przyciski UI, które nie powinny być zmieniane. |
| 1 | Tylko odczyt | Pozwala czytać jego zmienne publiczne z zewnątrz (`other.life`), ale blokuje jakikolwiek zapis. | Sensory, znaczniki punktów, paski statusu, które inne skrypty mają tylko odpytywać. |
| 2 | Wiadomości | Pozwala czytać jego zmienne i odbierać odłączone polecenia przez `entity:send(message, data)` w `on_message`. | Drzwi, wrogowie, panele UI lub systemy reagujące na zdarzenia bez udostępniania zmiennych wewnętrznych. |
| 3 | Wywołanie publiczne | Pozwala na wszystko powyżej plus wywoływanie publicznych funkcji skryptu bezpośrednio (`other:activate()`), przy blokadzie bezpośrednich zapisów zmiennych. | Menedżery audio, przełączniki, systemy z kontrolowanym API metod. |
| 4 | Otwarty (odczyt/zapis) | Pełny dostęp: bezpośredni odczyt i zapis zmiennych, wiadomości i wywołania funkcji. | Narzędzia debugowania, szybkie prototypowanie lub w pełni zaufane komponenty pomocnicze. |

> Jeśli skrypt nie wywoła `isolation(...)`, jego domyślny poziom to zawsze `0` (Hermetyczny).

## 3. Uprawnienia wyjścia: `reach(0..2)`

Funkcja `reach(level)` jest deklarowana w skrypcie nadawcy i określa jego zasięg wobec reszty sceny:

| Poziom | Nazwa | Zachowanie wobec innych encji | Zalecane użycie |
|---|---|---|---|
| 0 (domyślny) | Lokalny | Może działać tylko na własnej encji. Każda próba dostępu do zewnętrznych skryptów jest odrzucana. | Samodzielne skrypty (obracanie monety, ruchome platformy, efekty wizualne). |
| 1 | Respektujący | Może znajdować encje (`world.find`), czytać skrypty, wysyłać wiadomości i wywoływać funkcje, zawsze respektując `isolation` każdego celu. | Zdecydowana większość skryptów gry (gracz, broń, przyciski UI, triggery). |
| 2 | Suwerenny | Ignoruje ograniczenia `isolation` skryptów docelowych, z pełnym dostępem do dowolnej encji sceny. | Kontrolery master gry, cinematics lub narzędzia debugowania. |

## 4. Tabela kompatybilności (nadawca vs. odbiorca)

Tabela pokazuje, co się dzieje, gdy skrypt z `reach` próbuje współdziałać z innym skryptem w zależności od jego `isolation`:

| Akcja żądana przez nadawcę | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + dowolne `iso` |
|---|---|---|---|---|---|---|---|
| Pobranie referencji (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Odczyt zmiennej publicznej | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Wysłanie wiadomości (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Wywołanie funkcji publicznej | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Bezpośredni zapis zmiennej | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Praktyczne przykłady

### Przykład A: bezpieczna komunikacja przez funkcje (`isolation(3)` + `reach(1)`)

Menedżer muzyki, który pozwala innym skryptom go zatrzymać, ale bez możliwości przypadkowej zmiany wewnętrznego volume:

```lua
-- File: music_manager.lua (attached to the "Music" entity)
isolation(3) -- Allows reading variables, receiving messages and calling public functions

volume = 0.8
local channel_id = nil

function start()
    channel_id = audio.play_loop("assets/audio/theme.ogg", volume)
end

function stop_music()
    if channel_id ~= nil then
        audio.stop(channel_id)
        channel_id = nil
    end
end
```

Przycisk UI prosi o czyste i kontrolowane zatrzymanie muzyki:

```lua
-- File: mute_button.lua (attached to a UI Entity)
isolation(0) -- Nobody external can alter this button
reach(1)     -- Can interact with the world respecting permissions

function on_click()
    local entity = world.find("Music")
    if entity ~= nil then
        local music = entity:get_script("music_manager.lua")
        if music ~= nil then
            music:stop_music() -- Allowed because music_manager has isolation(3)
        end
    end
end
```

### Przykład B: całkowite rozdzielenie przez wiadomości (`isolation(2)`)

Gdy nie chcesz, aby nadawca znał nawet nazwę pliku `.lua` celu, użyj `send(message, data)` z `isolation(2)`:

```lua
-- File: door.lua (Receiver)
isolation(2) -- Only accepts reading and messages

function on_message(message, data)
    if message == "open" then
        entity.position.y = entity.position.y + 3.0
        log.info("Door opened by: " .. tostring(data))
    end
end
```

```lua
-- File: lever.lua (Emitter)
reach(1)

function on_trigger(other_entity)
    local door = world.find("MainDoor")
    if door ~= nil then
        door:send("open", "LeverNorth")
    end
end
```

## 6. Dobre praktyki

- Zawsze zaczynaj od `isolation(0)` i `reach(0)`: podnoś poziom tylko wtedy, gdy rzeczywista interakcja tego wymaga.
- Preferuj `isolation(2)` lub `isolation(3)` zamiast `isolation(4)`: udostępnianie wiadomości lub funkcji zamiast bezpośrednich zapisów (`isolation(4)`) gwarantuje, że sam skrypt zwaliduje każdą zmianę swojego stanu wewnętrznego.
- Zarezerwuj `reach(2)` dla systemów globalnych: używaj go tylko w menedżerach poziomów, cinematics lub narzędziach debugowania.









W Zenith Engine interfejsy użytkownika podążają dokładnie za tą samą filozofią co reszta silnika: nie ma sztywnych typów ani prefabrykowanych widgetów jak « Przycisk », « Pasek życia » czy « Panel » ukrywających pod spodem magiczny kod. Zamiast tego interfejs buduje się, łącząc UI Entities (UI + Transform2D) ze skryptem Lua, w którym deklarujesz jego wygląd wizualny, responsywne kotwiczenie i zachowanie przy kliknięciach, klawiszach czy focusie.

## 1. Jak stworzyć pierwszy element UI

1. W panelu Hierarchia kliknij utwórz encję i wybierz **UI Entity** (albo dodaj komponenty UI i Transform2D do pustej encji).
   - Uwaga: encja UI jest ściśle 2D i nie może być mieszana z komponentami 3D takimi jak Mesh, Collider czy Physics.
2. W Inspectorze (albo przeciągając bezpośrednio Gizmo 2D w Viewporcie) dostosuj pozycję (X, Y), rozmiar (Width, Height) i rotację.
3. Dołącz komponent Script z plikiem `.lua`, w którym definiujesz jego właściwości wizualne i zdarzenia.

## 2. Pełny przykład: zbudować interaktywny przycisk od zera

Aby prostokąt zachowywał się jak przycisk zmieniający kolor przy najechaniu i wykonujący akcję przy kliknięciu, wystarczy zadeklarować jego właściwości i zdarzenia w Lua:

```lua
isolation(0)
reach(0)

-- 1. Position and size (bidirectionally synced with the 2D Gizmo)
position = { 100.0, 100.0 }
size     = { 220.0, 60.0 }
rotation = 0.0

-- 2. Visual appearance (rounded SDF panel + centered text)
visible = true
enabled = true

-- Colors accept either indexed tables `{ r, g, b, a }` or named tables `{ r = ..., g = ..., b = ..., a = ... }`, values 0..1:
background_color = { 0.14, 0.18, 0.28, 0.95 }
border_color     = { 0.35, 0.55, 0.95, 1.0 }
border_width     = 2.0
corner_radius    = 12.0

text             = "Play"
font_size        = 20
color            = { r = 1, g = 1, b = 1, a = 1 }
alignment        = "center"

-- 3. Interaction events
function on_hover_enter()
    ui.background_color = { r = 0.22, g = 0.30, b = 0.48, a = 0.98 }
end

function on_hover_exit()
    ui.background_color = { 0.14, 0.18, 0.28, 0.95 }
end

function on_click()
    log.info("Button pressed!")
end
```

> Wewnątrz handlerów zdarzeń (`on_hover_enter`, `on_click` itd.) używaj prefiksu `ui.` (`ui.background_color = ...`). W nagłówku skryptu (poza funkcjami) deklaruj je bez prefiksu (`background_color = { ... }`).

> Zarówno tablice indeksowane `{ r, g, b, a }`, jak i nazwane `{ r = ..., g = ..., b = ..., a = ... }` są ważne; brakujące kanały przyjmują domyślnie `0` (lub `1` dla `a`).

## 3. Obecność: Incidental (HUD) vs Diegetyczna (świat 3D)

W komponencie UI możesz wybrać, jak i gdzie istnieje interfejs:

- **Incidental (domyślny):** interfejs projektowany bezpośrednio na ekranie (HUD, menu, wskaźniki życia, ekwipunek).
  - Pozostaje aktywny i interaktywny nawet przy wstrzymaniu świata 3D przez `F6`.
  - Ma najwyższy priorytet przy odbieraniu kliknięć myszy.
- **Diegetyczna:** interfejs projektowany jako rzeczywista płaszczyzna wewnątrz świata 3D (XY, XZ lub ZY), idealna dla ekranów komputerów, tablic, paneli sterowania czy wskaźników na obiektach.
  - Może być dzieckiem encji 3D, by podążać za jej pozycją w świecie.
  - Jest okludowana przez ściany i obiekty 3D, reaguje na kliknięcia przez raycasting 3D i zamarza razem ze światem przy wstrzymaniu przez `F6`.

## 4. Warstwy, hierarchia i przycinanie (`clip_children`)

- **Warstwy (`layer`):** definiuje makro-porządek rysowania i interakcji (1..∞). Element z `layer = 2` jest zawsze rysowany na wierzchu i przechwytuje kliknięcia przed elementem z `layer = 1`. Przy równej warstwie wygrywa ten niżej w Hierarchii.
- **Kontenery i przycinanie (`clip_children = true`):** jeśli uczynisz UI entity dzieckiem innej i włączysz `clip_children = true` u rodzica, wszystko, co wystaje poza prostokąt rodzica, jest przycinane zarówno wizualnie, jak i dla kliknięć (idealne dla przewijanych list).

## 5. Design responsywny (`anchor` i `dock`) i klawiatura

- **Kotwice (`anchor`):** utrzymuje element przypięty do względnego punktu okna lub kontenera przy zmianie rozdzielczości (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"` itd.).
- **Dokowanie (`dock`):** automatycznie dopasowuje element do krawędzi (`"top"`, `"bottom"`, `"left"`, `"right"`) lub wypełnia cały kontener (`"fill"`).
- **Nawigacja klawiaturą:** włącz `tab_stop = true` i przypisz `tab_index`, by przechodzić po kontrolkach Tabem / Shift+Tabem (wywołując `on_focus()` i `on_blur()`) i aktywować je Enterem lub Spacją (wywołując `on_click()`).

## 6. Szybkie sterowanie w Viewporcie

- **Globalny przełącznik « Show UI »:** na górnej belce Viewportu możesz ukryć lub pokazać podgląd całego UI podczas edycji sceny 3D.
- **Indywidualna widoczność (Show in Viewport):** każdy komponent UI ma własne pole wyboru, by ukryć go w edytorze bez wpływu na wygląd w trakcie gry.









Ten rozdział to pełny katalog funkcji i zmiennych, których możesz używać ze skryptów Lua w Zenith Engine. Każdy wpis mówi, co robi, i podaje minimalny przykład użycia.

## Cykl życia

| Funkcja | Opis | Przykład |
|---|---|---|
| `start()` | Wywoływane raz przy starcie trybu Play. Idealne do inicjalizacji stanu. | `function start() isolation(2) end` |
| `on_hover_enter()` | Wywoływane, gdy kursor wchodzi na encję (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Wywoływane, gdy kursor opuszcza encję (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Wywoływane, gdy encja jest naciskana (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Wywoływane, gdy encja jest zwalniana (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Wywoływane, gdy encja jest klikana (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Wywoływane, gdy encja otrzymuje focus (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Wywoływane, gdy encja traci focus (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Wywoływane raz na klatkę. Używaj do ruchu, wejścia i logiki gry. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Wywoływane na każdy ustalony krok fizyki (1/60 s). Używaj do fizyki i stabilnego ruchu. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Wywoływane, gdy zaczyna się kontakt solidny. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Wywoływane, gdy kończy się kontakt solidny. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Wywoływane przy wejściu do triggera. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Wywoływane przy wyjściu z triggera. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Wywoływane przy odbiorze `entity:send(message, data)`. | `function on_message(message, data) if message == "open" then ... end end` |

## Bezpieczeństwo

| Funkcja | Opis | Przykład |
|---|---|---|
| `isolation(0..4)` | Ustawia poziom wejścia: 0 hermetyczny (domyślny), 4 otwarty. | `isolation(2)` |
| `reach(0..2)` | Ustawia poziom wyjścia: 0 nie interaguje, 1 respektuje isolation celu, 2 ignoruje. | `reach(1)` |

## Encja (`entity`)

| Funkcja / właściwość | Opis | Przykład |
|---|---|---|
| `entity.position` | Pozycja encji (tablica `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotacja encji (tablica `{x, y, z}` w stopniach). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Skala encji (tablica `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Pobiera referencję do innego skryptu (podlega isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Wysyła odłączoną wiadomość do innej encji. | `entity:send("open", "Lever")` |

## Fizyka (`physics`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Ustawia prędkość liniową. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Zwraca aktualną prędkość. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Stosuje natychmiastowy impuls. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Stosuje ciągłą siłę. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `audio.play(path[, volume])` | Odtwarza raz (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Zapętla (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Odtwarza na stałej pozycji świata (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Odtwarza raz powiązane z encją (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Zapętla powiązane z encją (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Pauzuje kanał (zachowuje pozycję). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Wznawia zapauzowany kanał. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Zatrzymuje kanał. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Zmienia głośność na żywo (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Zatrzymuje wszystkie kanały. | `audio.stop_all()` |

## Wejście (`input`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `input.is_key_down(key)` | Czy klawisz jest teraz wciśnięty? Poprawne klawisze: pojedyncze litery/cyfry (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | Czy klawisz został wciśnięty w tej klatce? Te same poprawne klawisze co `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Oś ruchu (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Przesunięcie myszy od ostatniej klatki. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | Czy przycisk myszy jest wciśnięty? Poprawne przyciski: `"left"` (domyślny), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Blokuje kursor w centrum okna (`true`, domyślnie ukryty) albo go zwalnia (`false`). Idealne dla kamer orbitalnych lub FPS. W edytorze pauza przez F6 albo stop przez Esc zwalnia kursor automatycznie. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Zwraca `true`, jeśli kursor jest obecnie przechwycony. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Pokazuje (`true`) albo ukrywa (`false`) systemowy wskaźnik jawnie. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Zwraca `true`, jeśli systemowy wskaźnik jest widoczny. | `local vis = input.is_cursor_visible()` |

## Świat (`world`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `world.find(name)` | Znajduje encję po nazwie; zwraca encję albo `nil`. | `local door = world.find("MainDoor")` |

## Zmienne deklaratywne UI (deklarowane bez prefiksu `ui.` w nagłówku skryptu)

Te zmienne są deklarowane na najwyższym poziomie pliku `.lua` (poza funkcjami) **bez** prefiksu `ui.`, np. `background_color = { r = 0.14, ... }`. Wewnątrz funkcji czyta się/ zapisuje je z prefiksem `ui.`, np. `ui.background_color`. Są synchronizowane z Inspektorem.

| Zmienna (nagłówek) | Dostęp w funkcjach | Opis |
|---|---|---|
| `visible` | `ui.visible` | Pokaż/ukryj element. |
| `enabled` | `ui.enabled` | Czy element odbiera wejście. |
| `position` | `ui.position` | Pozycja `{ x, y }` w pikselach. |
| `size` | `ui.size` | Rozmiar `{ width, height }` w pikselach. |
| `rotation` | `ui.rotation` | Rotacja w stopniach. |
| `layer` | `ui.layer` | Porządek rysowania/interakcji (1..∞). |
| `clip_children` | `ui.clip_children` | Przycinanie overflow elementów dzieci. |
| `background_color` | `ui.background_color` | Tło RGBA `{ r, g, b, a }` albo `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Obramowanie RGBA. |
| `border_width` | `ui.border_width` | Grubość obramowania w pikselach. |
| `corner_radius` | `ui.corner_radius` | Promień zaokrąglenia rogów w pikselach. |
| `text` | `ui.text` | Treść tekstu. |
| `font_size` | `ui.font_size` | Rozmiar czcionki w pikselach. |
| `color` | `ui.color` | Kolor tekstu RGBA. |
| `alignment` | `ui.alignment` | Wyrównanie tekstu (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Nazwa punktu kotwiczenia (`"top_left"`, `"center"`, ...) albo tablica `{ x, y }`. |
| `dock` | `ui.dock` | Krawędź dokowania (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Czy element może otrzymać focus przez Tab. |
| `tab_index` | `ui.tab_index` | Kolejność nawigacji Tabem. |
| `presence` | `ui.presence` | Obecność elementu UI (`"Incidental"` HUD albo `"Diegetic"` świat 3D). |
| `text_key` | `ui.text_key` | Lokalizowalny klucz tekstu. |
| `texture` | `ui.texture` | Ścieżka tekstury. |
| `tint_color` | `ui.tint_color` | Kolor tint (r, g, b, a). |

> W nagłówku skryptu (poza funkcjami) deklaruj je bez prefiksu `ui.`: `background_color = { r = 0.14, ... }`. Wewnątrz handlerów zdarzeń (`on_hover_enter`, `on_click` itd.) czytaj/zapisuj z prefiksem `ui.`: `ui.background_color = { ... }`. Z innej encji używaj `entity.ui.background_color`.

## Log (`log`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `log.info(text)` | Wiadomość informacyjna. | `log.info("Hello")` |
| `log.warn(text)` | Ostrzeżenie. | `log.warn("Caution")` |
| `log.error(text)` | Błąd. | `log.error("Failure")` |

## Gra (`game`)

| Funkcja | Opis | Przykład |
|---|---|---|
| `game.quit()` | Prosi edytor o zatrzymanie trybu Play. | `game.quit()` |









Ten rozdział to pełny katalog zmiennych i właściwości, które możesz czytać i modyfikować ze skryptów Lua w Zenith Engine. Każdy wpis mówi, czym jest, i podaje minimalny przykład użycia.

## Encja (`entity`)

Wektory (`position`, `rotation`, `scale`) to tablice Lua `{x, y, z}`; nie istnieje globalny typ `Vec3`. Możesz przypisać całą tablicę albo modyfikować każdą oś osobno.

| Zmienna / właściwość | Opis | Przykład |
|---|---|---|
| `entity.name` | Nazwa encji (odczyt/zapis). | `entity.name = "Player"` |
| `entity.id` | Unikalny identyfikator. | `local id = entity.id` |
| `entity.position` | Pozycja (odczyt/zapis). Obsługuje pełną tablicę `{x, y, z}` i modyfikację per oś. | `entity.position = { x = 0, y = 5, z = 0 }` albo `entity.position.y = 5` |
| `entity.rotation` | Rotacja (odczyt/zapis). Obsługuje pełną tablicę `{x, y, z}` i modyfikację per oś. | `entity.rotation = { x = 0, y = 90, z = 0 }` albo `entity.rotation.y = 90` |
| `entity.scale` | Skala (odczyt/zapis). Obsługuje pełną tablicę `{x, y, z}` i modyfikację per oś. | `entity.scale = { x = 2, y = 2, z = 2 }` albo `entity.scale.x = 2` |
| `entity.world_position` | Pozycja w przestrzeni świata (odczyt/zapis). Obsługuje pełną tablicę `{x, y, z}` i modyfikację per oś. | `entity.world_position = { x = 0, y = 5, z = 0 }` albo `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotacja w przestrzeni świata w stopniach (odczyt/zapis). Obsługuje pełną tablicę `{x, y, z}` i modyfikację per oś. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` albo `entity.world_rotation.y = 90` |
| `entity.world_scale` | Skala w przestrzeni świata (tylko odczyt). | `local s = entity.world_scale` |
| `entity.forward` | Znormalizowany wektor kierunku forward (tylko odczyt). | `local f = entity.forward` |
| `entity.right` | Znormalizowany wektor kierunku right (tylko odczyt). | `local r = entity.right` |
| `entity.up` | Znormalizowany wektor kierunku up (tylko odczyt). | `local u = entity.up` |
| `entity.collider` | Podtablica komponentu Collider (odczyt/zapis). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Kształt kolizji (string). Poprawne wartości: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Współczynnik tarcia (liczba). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Sprężystość (0 = brak odbicia, 1 = idealne odbicie). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Czy kolider jest triggerem (wykrywa nakładanie się bez blokowania). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Lokalne przesunięcie `{ x, y, z }` względem Transform encji. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Lokalna rotacja `[x, y, z]` w stopniach (Euler, kolejność YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Lokalny mnożnik skali `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Pusty margines wokół kolidera (metry). Domyślnie 0,01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Podtablica komponentu Light. Udostępnia `color`, `intensity` i `range` (range dotyczy świateł point, spot i area). | `entity.light.intensity = 2.0` |
| `entity.physics` | Podtablica komponentu Physics. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Typ ciała (string). Poprawne wartości: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Masa w kg (minimum 0,01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Czy grawitacja się stosuje (boolean). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Czy inne ciała mogą pchać to (boolean). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Blokada rotacji per oś `[x, y, z]` (tablica booleanów). | `entity.physics.freeze_rotation = { false, true, false }` |

## Czas (`time`)

| Zmienna / właściwość | Opis | Przykład |
|---|---|---|
| `time.delta` | Delta klatki w sekundach. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Skumulowany czas od startu trybu Play. | `log.info(tostring(time.elapsed))` |

## Tekstura (`entity.texture`)

| Zmienna / właściwość | Opis | Przykład |
|---|---|---|
| `entity.texture.wrap_mode` | Tryb mapowania tekstury (string). Poprawne wartości: `"repeat"` i `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | Tiling UV (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | Offset UV (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | Rotacja UV w stopniach (liczba). | `entity.texture.uv_rotation = 45` |

Animowany scroll UV w `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Zmienna / właściwość | Opis | Przykład |
|---|---|---|
| `entity.ui.presence` | Obecność elementu UI (string). Poprawne wartości: `"Incidental"` (HUD) i `"Diegetic"` (świat 3D). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Wyświetlany tekst (string). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Lokalizowalny klucz tekstu (string). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Ścieżka tekstury (string). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Wyrównanie tekstu (string). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Warstwa renderowania (liczba). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Widoczność (boolean). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Włączony (boolean). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Kolor tła (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Kolor obramowania (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Kolor tint (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Kolor główny (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Szerokość obramowania (liczba). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Promień rogów (liczba). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Rozmiar czcionki (liczba). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Zmienna / właściwość | Opis | Przykład |
|---|---|---|
| `entity.transform2d.position` | Pozycja 2D (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | Rozmiar 2D (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotacja w stopniach (liczba). | `entity.transform2d.rotation = 45` |

> Zmienne deklaratywne UI (`visible`, `background_color`, `text` itd.) są deklarowane bez prefiksu `entity.ui.` w nagłówku skryptu UI i są udokumentowane w rozdziale **Dokumentacja funkcji Lua** (`## Variables declarativas de UI`).









Gdy twoja gra działa w trybie Play w edytorze, zamiana jej w samodzielny plik wykonywalny do dystrybucji zajmuje zaledwie kilka sekund.

## 1. Jak wyeksportować projekt

1. Otwórz projekt w edytorze wizualnym (`Zenith.exe`, GameDitor).
2. Na górnej belce przejdź do **File → Export…**.
3. Wybierz czysty folder docelowy i potwierdź eksport.

**Eksport natychmiastowy:** jeśli masz `gn-runtime.exe` obok pliku wykonywalnego edytora (domyślnie w oficjalnych pobraniach), eksport kopiuje prekompilowany runtime i pakuje sceny oraz assety w mniej niż sekundę, bez potrzeby instalowania Rusta ani kompilatorów na twojej maszynie.

## 1.1 Konfiguracja gry (zen.config)

Kliknij **ikonę zębatki** w edytorze, by otworzyć panel konfiguracji gry (`zen.config`):

- **Nazwa pliku wykonywalnego** (`.exe`).
- **Tytuł okna**.
- **Ikona** (`.ico`).
- **Tryb okna:** `Windowed`, `Maximized`, `BorderlessFullscreen` lub `Fullscreen`.
- **Rozdzielczość** i **scena startowa**.

## 1.2 Kreator eksportu

Nowy **kreator eksportu** pozwala ci:

- **Wybrać sceny** do uwzględnienia w eksporcie.
- Wybrać tryb pakowania:
  - **Pakiet binarny** (`game.zpak`) — domyślny, pakuje wszystko w jeden binarny.
  - **Otwarty folder** — zachowuje `scenes/` i `assets/` jako luźne pliki (przydatne dla modów).

## 1.3 Narzędzie CLI `zenith`

Narzędzie wiersza poleceń (`zenith`) dostarczane jest wraz z edytorem do skryptowania i automatyzacji:

- `zenith create` — tworzy nową encję.
- `zenith move` — przesuwa encję.
- `zenith rotate` — obraca encję.
- `zenith scale` — skaluje encję.
- `zenith list` — listuje encje w scenie.
- `zenith inspect` — inspekcjonuje encję lub komponent.

## 2. Struktura wyeksportowanej gry

W folderze docelowym generowana jest czysta struktura, gotowa do spakowania w `.zip` i udostępnienia:

```text
MyGameExported/
├─ MyGame.exe          # Standalone executable based on gn-runtime
├─ game.zenproj        # Game configuration (window title, starting scene)
├─ scenes/
│  └─ main.zen         # Game scenes
└─ assets/
   ├─ models/          # 3D models (.glb / .gltf)
   ├─ textures/        # Textures (.png / .jpg)
   ├─ audio/           # Sounds and music
   └─ scripts/         # Lua scripts of the game
```

## 3. Dystrybucja i wsparcie modów

- **Bez zewnętrznych zależności:** użytkownik końcowy musi tylko kliknąć dwukrotnie `MyGame.exe` na dowolnym PC zgodnym z Vulkan 1.3 (bez dodatkowych instalatorów).
- **Automatyczna kompresja tekstur:** tekstury są wstępnie kompresowane do BC1 (nieprzezroczyste, oszczędność VRAM 8×) lub BC3 (przezroczyste, oszczędność VRAM 4×) i pakowane jako `.ztex` wewnątrz `game.zpak`, dzięki czemu wyeksportowana gra startuje natychmiast i zużywa znacznie mniej pamięci wideo.
- **Przyjazne modom:** utrzymanie `scenes/` i `assets/` w standardowych folderach obok pliku wykonywalnego pozwala społeczności modyfikować poziomy, tekstury czy skrypty Lua łatwo, jeśli zdecydujesz się na to zezwolić.
- **Tytuł okna:** przy eksporcie tytuł okna pliku wykonywalnego automatycznie przyjmuje nazwę sceny startowej (zamiast wewnętrznego nazwy projektu deweloperskiego).
- **Natywne interakcje w `gn-runtime`:** wszystkie interakcje myszy, UI 2D/3D i przechwytywanie kursora działają natywnie w wyeksportowanym runtime.