Zenith Engine ist eine Open-Source-, leichtgewichtige und leistungsstarke 3D-Spiele-Engine, von Grund auf in Rust und Vulkan entwickelt, mit einem klaren Ziel: Ihnen ermöglichen, Spiele zu machen, ohne gegen die Engine kämpfen zu müssen. Es ist Open-Source-Software unter der **MIT-Lizenz**: 100 % kostenlos, ohne Royalties, für persönliche und kommerzielle Projekte.

Statt jahrzehntelang gewachsener Tooling, endloser Menüs oder Gigabytes unnötiger Abhängigkeiten mitzuschleppen, setzt Zenith Engine auf eine saubere, direkte und vorhersehbare Architektur, bei der jedes Teil einen klaren Zweck hat.

## Grundpfeiler

- **Szenen und Komponenten (verkapseltes ECS):** Alles beginnt leer als Entität und gewinnt Identität durch explizite Komponenten (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Entitäten können eine Eltern-Kind-Hierarchie (`Parent`/`Children`) haben und Namen sind pro Szene eindeutig. Der Motor kapselt `hecs` intern ein, ohne dessen Typen in der öffentlichen API offenzulegen.
- **Lua-5.4-Scripting:** Skripte sind ebenfalls Komponenten. Um einer Entität Verhalten zu geben, fügen Sie eine Script-Komponente hinzu und verweisen Sie auf die entsprechende `.lua`-Datei. Von dort aus können Sie schnell und sicher die Logik Ihrer Szenen und Interfaces schreiben, mit bidirektionaler Skriptisolation (`isolation` und `reach`).
- **Reines Vulkan-1.3-Rendering:** schnelle 3D-Grafik mit dynamischen Schatten (bis zu 8 Lichter, 4 werfen gleichzeitig Schatten: directional, point, spot und area), glTF/GLB-Modellen und einer integrierten 2D-SDF-Pipeline, optimiert, um auch auf bescheidener Hardware flüssig zu laufen.
- **Plattformen:** Windows x64 (Version 0.9-beta). Linux und Android sind für zukünftige Versionen geplant.









## Installation

Zenith Engine wird als einsatzbereites Paket ausgeliefert. Sie müssen keine Entwicklungswerkzeuge installieren oder etwas kompilieren: einfach herunterladen, entpacken und starten. Es ist Open-Source-Software unter der **MIT-Lizenz** (100 % kostenlos, ohne Royalties, für persönliche und kommerzielle Projekte).

### Schritt für Schritt

1. **Das Paket herunterladen.** Gehen Sie zu [zenithengine.vercel.app](https://zenithengine.vercel.app) (oder zur GitHub-Releases-Seite) und klicken Sie auf den **Download**-Button. Eine `.zip`-Datei mit allem, was Sie brauchen, wird heruntergeladen.
2. **Die Datei finden.** Öffnen Sie den Ordner, in dem die `.zip` gespeichert wurde (meist der Downloads-Ordner).
3. **Den Inhalt entpacken.** Rechtsklicken Sie auf die `.zip`-Datei und wählen Sie die Entpack-Option (z. B. „Hier entpacken“ oder „Entpacken in...“). Es wird ein neuer Ordner mit dem Paketinhalt erstellt.
4. **Den neuen Ordner öffnen.** Betreten Sie den beim Entpacken erstellten Ordner.
5. **Zenith Engine starten.** In diesem Ordner finden Sie die Datei `Zenith.exe`. Doppelklicken Sie darauf, um die Engine zu öffnen.
6. **Fertig.** Zenith Engine öffnet sich und Sie können mit dem Erstellen beginnen.

> Wenn Windows beim Starten eine Sicherheitswarnung anzeigt, wählen Sie „Weitere Informationen“ → „Trotzdem ausführen“.

## Mindestanforderungen

- **GPU mit Vulkan-1.3-Unterstützung** (mit aktuellem Treiber).
- **Windows x64** (Version 0.9-beta).

> Das Paket ist in sich geschlossen: keine zusätzlichen Runtimes oder externen Abhängigkeiten erforderlich.









Bevor wir über Lua-Code oder Physik sprechen, ist es sinnvoll, sich im Editor-Fenster zu orientieren. Hier ist beschrieben, wie die Oberfläche aufgebaut ist, wie Sie die Kamera bewegen und was jedes Teil macht, damit Sie ohne Verwirrung arbeiten können.

## Anatomie der Oberfläche (4 Panels + Statusleiste)

GameDitor teilt das Fenster fest in fünf Zonen: die Menüleiste oben, die Hierarchie links, die Komponenten/Inspector rechts, den Viewport in der Mitte und den Explorer nur unterhalb des Viewports. Unten gibt es außerdem eine Statusleiste.

- **Menüleiste (oben):** Anwendungsbefehle (Datei usw.).
- **Hierarchie (links):** der Baum der aktiven Entitäten in der aktuellen Szene. Lässt Sie Eltern-Kind-Beziehungen verfolgen, Entitäten erstellen (leer, Ordner, Kamera, UI-Entität, Würfel, Kugel, Kapsel, Ebene und Licht) sowie umbenennen oder löschen.
- **Explorer (unten, unter dem Viewport):** echter Dateibrowser für die Ordner Ihres Projekts (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) und schnelles Erstellen von primitiven Prefabs (Würfel, Kugel, Kapsel, Ebene).
- **Komponenten / Inspector (rechts):** bearbeitbare Eigenschaften der ausgewählten Entität (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script) mit vollständiger Undo/Redo-Historie (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (Mitte):** der Live-Arbeitsbereich, mit oberen Umschaltern zum Wechseln von Grid, Kollisionen und UI-Vorschau.

## Viewport-Anzeigeumschalter

Die obere Leiste des Viewports bietet Sichtbarkeitsschalter, die in `game.zenproj` persistiert werden:

- **Collisions** — Collider-Gizmos ein-/ausblenden.
- **UI** — UI-Entitäten ein-/ausblenden.
- **Logical entities** — nicht renderbare (nur-logik-)Entitäten ein-/ausblenden.
- **Lighting** — Szenenbeleuchtung umschalten.
- **Grid** — Arbeitsebene ein-/ausblenden.

## Integrierte Konsole

Das untere Panel wechselt zwischen **Explorer** und **Console**; im Play-Modus (F5) wechselt es automatisch zur Console. Die Console hat zwei Tabs:

- **Errors / Logs:** Karten mit Filtern (All, Warnings, Errors, Info), Suchfeld, erweiterbare Stack-Traceback und ein **Open in editor**-Button, der direkt in der `.lua`-Datei zur fehlerhaften Zeile springt.
- **Terminal:** echtes Systemterminal (PowerShell / bash) mit direktem Zugriff auf die `zenith`-CLI-ausführbare Datei.

## Navigation und Manipulation im Viewport

- **Freie Kamera:** halten Sie `Right-click` über dem Viewport (ohne loszulassen), um die Kamera zu erfassen. Mit den Tasten können Sie sich bewegen und den Blickwinkel ändern:
  - `W` / `S`: vorwärts / rückwärts.
  - `A` / `D`: nach links / rechts bewegen.
  - `Space`: hoch; `Ctrl` oder `C`: runter.
  - `Shift`: schneller.
  - Während die rechte Taste gehalten wird, ziehen Sie mit der Maus, um die Kamera zu drehen.
- **Interaktive Gizmos:** an 3D-Objekten in der Welt und an 2D-UI-Entitäten auf dem Bildschirm lassen die Gizmos Sie bewegen, rotieren und skalieren. Klicken Sie auf ein Gizmo, um auf das entsprechende Objekt zu wirken.
- **Local / Global Space:** der Inspector stellt einen Local/Global-Umschalter bereit, um Kind-Entitäten im lokalen oder Welt-Raum zu bearbeiten; die 3D-Gizmos arbeiten im selben Raum.

## Play-Modus und sofortiges Testen

- **F5 (Play):** startet Physik, Audio und Lua-Skripte sofort im Editor. Mit `F6` pausieren.
- **Esc (Stop):** stoppt das Play und stellt die Szene genau so wieder her, wie sie vor dem Drücken von Play war.
- **Cursor-Kontrolle im Viewport:** wenn ein Skript `input.set_cursor_locked(true)` aufruft, klicken Sie im Viewport, um den Cursor zu erfassen und die Spielkamera zu steuern; drücken Sie `Esc`, um ihn freizugeben, ohne die Simulation zu stoppen. Wenn das Spiel den Cursor nicht sperrt, bleibt er frei, um mit der UI zu interagieren, und Sie können weiterhin per Rechtsklick-Ziehen im Viewport die Szene mit der freien Kamera inspizieren, während das Spiel läuft.
- **GPU-Auto-Save (Edit-Modus):** im Edit-Modus geht der Viewport bei Inaktivität in automatische GPU-Einsparung und aktualisiert sofort bei jeder Änderung im Inspector, der Hierarchie oder über die `zenith`-CLI.

## Integrierter Lua-Code-Editor

Jede `.lua`-Datei im Projekt (z. B. die in den Ordnern `scripts/` oder `assets/scripts/`) öffnet sich in einem eigenen Tab im zentralen Bereich, neben dem Viewport.

- **Code-Tabs:** das Öffnen einer `.lua` (Doppelklick im Explorer oder über das Hierarchie-Menü) zeigt einen Tab mit dem Dateinamen und einem Punkt, wenn ungespeicherte Änderungen vorhanden sind. Der Tab schließt mit seiner Schließen-Schaltfläche.
- **Eingebetteter Editor:** Text wird mit der Tastatur bearbeitet (Tab fügt vier Leerzeichen ein, Enter behält die Block-Einrückung) und Syntax-Highlighting färbt Lua-Tokens (Funktionen, Tabellen, Zahlen usw.).
- **Speichern:** `Ctrl+S` speichert das Dokument in seinen Projektpfad, sodass die Datei auf der Festplatte aktualisiert wird.
- **Sync mit dem Inspector (Lua → Inspector/Viewport):** im integrierten Code-Editor geschriebene Änderungen gelten für Inspector und Transformation der Entität erst beim Speichern der Datei (`Ctrl+S`), um versehentliche Änderungen beim Tippen zu vermeiden.
- **Sync mit dem Inspector (Inspector/2D-Gizmo → Lua):** das Ändern einer Variablen im Inspector oder das Ziehen eines 2D-Gizmos aktualisiert die `.lua`-Datei und speichert sie sofort automatisch.
- **UI-Transformationen:** wenn eine `.lua` Transformationen (Position, Größe und Rotation) für 2D-UI-Entitäten definiert, werden diese Literale automatisch neu geschrieben, wenn Sie die Transformation im Viewport oder im Inspector ändern.









Eine Welt in Zenith Engine ist keine Sammlung loser Objekte: alles, was Sie sehen, ist eine Entität, und jede Entität ist im Grunde ein leerer Container, dem Sie Komponenten hinzufügen.

## 1. Das Single-Entity-Prinzip (ECS)

- Jede Entität startet leer in der Szene: es gibt keine separate Klasse von „Feind“, „Licht“ oder „UI-Element“. Der Unterschied liegt in den Komponenten, die sie hat.
- Die Identitätskomponenten sind: `Transform` (lokale Position, Rotation und Skalierung), `MeshRenderer` (Mesh- und Material-Rendering), `Light` (directional-, point-, spot- oder area-Licht), `Camera` (Szenenkamera), `UI` (2D-Entität) und `Script` (Lua-Logik). Einer beliebigen Entität können ein `Collider` (Kollisionsform) und `Physics` (starre-Körper-Dynamik) hinzugefügt werden.
- Ohne Komponenten existiert die Entität, tut aber nichts Sichtbares.

## 2. Eltern-Kind-Hierarchie und Vererbung

- Beziehungen werden mit `Parent`/`Children` verwaltet; im Editor werden sie durch Ziehen von Entitäten oder durch Erstellen der Hierarchie aus dem Hierarchie-Panel erstellt.
- Wenn ein Kind an ein Elternteil gehängt wird, werden seine Transformationen im Raum des Elternteils interpretiert: Kinder folgen automatisch der Bewegung, Rotation und Skalierung des Elternteils.
- Die Hierarchie lehnt Zyklen und Selbst-Parenting ab; `remove_parent` löst das Kind, und `despawn` zerstört rekursiv die Entität und ihre Nachkommen.
- Ordner (leere Entitäten) helfen, große Szenen zu organisieren und den Baum lesbar zu halten.
- Entitätsnamen sind innerhalb einer Szene strikt eindeutig: das Erstellen oder Umbenennen einer Entität auf einen vorhandenen Namen wird abgelehnt.
- `Ctrl + D` dupliziert die ausgewählte Entität (oder den Ordner) unter Beibehaltung des ursprünglichen Elternteils/Ordners, mit intelligentem Naming: `Plane` → `Plane 2` → `Plane 3`, und `Player` → `Player (2)` → `Player (3)`.
- Rechtsklick auf einen Ordner bietet Umbenennen und Prefab direkt darin erstellen.

## 3. Die drei Koordinatenräume

- **Lokal:** die eigene Transformation der Entität (`Transform`).
- **Parental/global:** die Komposition mit dem Elternteil (`Global = parent × local`, in topologischer Reihenfolge, mit einer Eltern-Invers-Korrektur, falls nötig).
- Kurz: Änderungen an einem Elternteil propagieren zu den Kindern, die ihm folgen, sodass die Hierarchie die Szene wie ein einziges Stück bewegt.

## 4. Beleuchtung und Szenenkameras

- Lichter gibt es in vier Arten, pro Entität wählbar: **directional** (unendliches Sonnenlicht, keine Abschwächung, Richtung -Z im lokalen Raum), **point** (strahlt in alle Richtungen von seiner Position, mit Reichweite), **spot** (Kegel um -Z im lokalen Raum, mit innerem und äußerem Winkel in Grad plus Reichweite) und **area** (quadratischer Emitter der Seite `size` in der lokalen XY-Ebene, mit Reichweite). Jedes Licht hat Farbe, Intensität und ein `casts_shadow`-Flag. Mehrere Lichter können koexistieren (bis zu 8) und ihre Beiträge addieren sich; dynamische Schatten funktionieren gleichzeitig, aber nur die **ersten 4 mit `casts_shadow` markierten Lichter** werfen eine Shadow Map (die restlichen leuchten ohne Schatten).
- Aktive Kameras (`Camera`) definieren, was der Spieler beim Start des Spiels sieht.
- **Praktischer Tipp für Erste-/Dritte-Person-Kameras:** platzieren Sie die `Camera` (oder eine leere Pivot-Entität) als **direktes Kind** der Spielerentität. Sie erbt automatisch Position und Rotation des Spielers, sodass Sie eine Erste- oder Dritte-Person-Kamera ohne Follow-Skript erhalten. Passen Sie den lokalen Offset des Kindes (z. B. `0, 1.6, 0` für Augenhöhe) an, um die Sicht zu verfeinern.

## 5. Szenendateien (.zen)

- Szenen werden als lesbarer Text (JSON) in `scenes/` gespeichert, sodass Sie die Datei mit jedem Texteditor bearbeiten können.
- Ein Projekt kann mehrere Szenen enthalten, eine pro Datei.









Nachdem Entitäten und Hierarchie organisiert sind, folgt der nächste Schritt: der 3D-Welt eine visuelle Form geben.

## 1. Integrierte Primitive

- **Cube, Sphere, Capsule und Plane:** geometrische Formen, die der Motor aus Code generiert; ideal, um Level in Sekunden zu prototypen.
- Sie werden über die Hierarchie erstellt und der `MeshRenderer`-Komponente zugewiesen.

## 2. 3D-Modellimport (glTF / GLB)

- Legen Sie `.glb`- oder `.gltf`-Dateien in `assets/models/`.
- Weisen Sie das Modell der `MeshRenderer`-Komponente einer Entität zu.
- Ein Modell kann mehrere Primitive (Meshes) enthalten; alle werden in der Entität instanziiert.
- glTF-Konventionen: rechtshändig, `Y` nach oben, UV-Ursprung oben links.

## 3. Texturen und VRAM-Verwaltung (Texture)

- Wenden Sie Bilder (`.png`, `.jpg`) auf das Material eines Meshs an (dessen `Texture`-Komponente).
- Auch in einem `.glb` eingebettete Texturen werden geladen.
- Die Texturverwaltung erfolgt nach Inhalt (Hash): wenn 100 Objekte dieselbe Textur teilen, wird sie nur einmal in den VRAM geladen.
- **Erweitertes UV-Mapping:** der Inspector bietet UV-Steuerungen pro Textur:
  - **Mapping-Modus:** `Repeat` oder `Clamp`.
  - **Tiling (U/V):** Wiederholungszahl auf jeder Achse.
  - **Offset (U/V):** Verschiebung der UV-Koordinaten.
  - **UV-Rotation:** Rotation in Grad.
- **Automatische GPU-Kompression:** beim Export komprimiert der Motor Texturen in native GPU-Blockformate — **BC1 für opake Texturen (8× VRAM-Einsparung)** und **BC3 für Texturen mit Transparenz (4× VRAM-Einsparung)**. Mipmaps werden vorab erzeugt und das Ergebnis als `.ztex` in `game.zpak` verpackt, sodass die Runtime sie direkt in den VRAM ohne Dekompression und mit sofortigem Start lädt.

## 4. Visuelle Optimierung

- Verwenden Sie vernünftige Texturgrößen: Mipmaps werden automatisch aus der Größe erzeugt (Mip-Level pro Dimension), was die FPS hoch hält.
- Identische Meshes und Modelle wiederverwenden (Content-Keyed Loading dedupliziert).
- Dynamische Lichter mit Schatten (bis zu 8 Lichter, 4 werfen gleichzeitig Schatten) für Tiefe ohne übermäßige Kosten.









Sobald die Welt mit Entitäten, Modellen und Texturen bevölkert ist, folgt der nächste Schritt: ihr Gewicht, Schwerkraft, Solidität und Kontakterkennung zu geben.

## 1. Wie Physik in Zenith Engine funktioniert

- Die Simulation schreitet in **festen Schritten von 1/60 s** voran, gesteuert von **Rapier 3D**, mit Schwerkraft nach unten (9,81 m/s²).
- Physik und Collider sind in zwei verschiedene Komponenten geteilt: `Collider` (die Kollisionsform) und `Physics` (die Dynamik des starren Körpers).
- Der `Collider` definiert die Form; die `Physics`-Komponente definiert, wie sie sich bewegt.

## 2. Die Collider-Komponente (Kollisionsformen)

- **Schnelle analytische Formen:** `Box` (Einheitswürfel), `Sphere` (Einheitskugel), `Capsule` (Durchmesser 0,5 und Höhe 1,0), `Mesh` (Mesh der Entität, Trimesh oder Convex Hull) und `Plane` (endliches Quad).
- Die tatsächliche Größe ergibt sich aus der Multiplikation der Einheitsform mit dem `Transform`-Scale.
- **Schlüsseleigenschaften:** `offset` (lokale Verschiebung), `rotation`, `scale` (Multiplikator), `friction`, `restitution` (Elastizität) und `is_trigger` (unsichtbare Erkennungszone).
- **Trigger:** erkennt Überlappung, ohne Bewegung zu blockieren; ideal für Checkpoints, Fallen oder Ziele.

## 3. Die Physics-Komponente (starre Körper)

- **Drei Körpertypen:**
  - `Dynamic`: von Schwerkraft und Kräften beeinflusst.
  - `Kinematic`: durch Code bewegt, stößt andere, ohne selbst gestoßen zu werden.
  - `Static`: unbeweglich (Böden und Wände).
- **Physikalische Parameter:** `mass` (Minimum 0,01), `use_gravity`, `pushable` (wenn false, wird ein `Dynamic` nicht von anderen gestoßen; er bewegt sich nur durch Schwerkraft oder Skripte) und `freeze_rotation` (Sperre pro Achse X/Y/Z, lebenswichtig, damit die Kapsel des Charakters nicht seitlich umfällt).

## 4. Kontaktevents in Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` und `on_trigger_exit(other)`.
  - Das Argument `other` ist ein **String** mit dem Namen der anderen Entität, kein vollständiges Entitätsobjekt. Es hat kein `.name` und kein `:send()`. Verwenden Sie `world.find(other)`, wenn Sie auf die andere Entität zugreifen müssen.
- Kräfte und Impulse anwenden: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









Der Sound des Spiels wird aufgebaut, indem aus Lua heraus Klänge ausgelöst werden, wenn Ereignisse stattfinden: Musik, Effekte und räumlicher 3D-Sound, an Entitäten gebunden.

## 1. Die Audio-auf-Abruf-Philosophie

- In Zenith Engine gibt es keine Audio-Entitäten, die die Hierarchie zustellen: Klänge sind Ressourcen in `assets/audio/` (`.wav`, `.ogg`, `.mp3`), die direkt aus Lua ausgelöst werden, wenn Ereignisse stattfinden.
- Der Motor verwaltet einen Mixer, einen Sample-Cache im RAM und einen Listener; Sie müssen keine „Lautsprecher“ in der Szene platzieren. Samples werden einmal von der Festplatte gelesen und wiederverwendet, und ohne Ausgabegerät läuft der Motor im stillen Modus (kein Panic).
- Der Listener folgt der aktiven `Camera` der Szene (Position und Ausrichtung), mit zwei Ohren, 0,18 m entlang der rechten Achse der Kamera auseinander.

## 2. 2D-Audio (Musik und globale Effekte)

- **Einmalige Wiedergabe:** `audio.play(path, volume)` für Buttons, Warnungen oder positionslose Effekte.
- **Loopende Hintergrundmusik:** `audio.play_loop(path, volume)` für kontinuierliches Looping.
- `volume` ist optional (Standard 1,0) und wird auf 0..1 begrenzt.

## 3. Räumliches 3D-Audio (positionsbezogen und an Entitäten gebunden)

- **Distanzdämpfung:** linear, mit Volume 1 am Listener und 0 bei maximaler Distanz (Standard 25 m).
- **Feste Position:** `audio.play_at(path, position, options)` löst einen Klang an Weltkoordinaten aus.
- **An eine Entität gebunden:** `audio.play_on(path, entity, options)` (einmalig) und `audio.loop_on(path, entity, options)` (loopend), ideal für Motoren, Fackeln oder Schritte. Der Klang folgt der Entität, während sie sich bewegt.
- `options` ist eine optionale Tabelle mit `volume` (0..1) und `max_dist` (maximal hörbare Distanz).

## 4. Steuerung pro Kanal

- Jede Wiedergabe gibt eine opake `id` (gültig innerhalb des Play-Modus) zurück, mit der der Kanal gesteuert wird.
- `audio.pause(id)`, `audio.resume(id)` (behält die Position), `audio.set_volume(id, volume)` und `audio.stop(id)`.
- `audio.stop_all()` stoppt alle Kanäle auf einmal.
- Während der globalen Pause des Play-Modus (`F6`) wird auch Audio pausiert und bei Fortsetzung des Plays fortgesetzt.









Jede `Script`-Komponente einer Entität führt ihren eigenen Lua-5.4-Code in einer unabhängigen virtuellen Maschine aus. Auf diese Weise kann eine `.lua`-Datei nicht versehentlich mit einer anderen kollidieren, und jede hat ihre eigene Umgebung und ihren eigenen Zustand.

## 1. Ausführungsarchitektur

- Jedes `Script` hat seine **eigene Lua-5.4-virtuelle Maschine**: keine versehentlichen Kollisionen zwischen `.lua`-Dateien.
- Skripte laufen nur im **Play-Modus** (F5): Drücken von Esc (Stop) stellt die Szene wieder her und zerstört die Maschinen.

## 2. Ausführungsfluss (Lebenszyklus)

- **`start()`**: einmal beim Start des Play-Modus aufgerufen. Ideal, um Zustand zu initialisieren.
- **`update(dt)`**: einmal pro Frame aufgerufen. Verwenden Sie es für Bewegung, Eingabe und Spiellogik.
- **`fixed_update(dt)`**: pro festem Physik-Schritt (1/60 s) aufgerufen. Verwenden Sie es für Physik und stabile Bewegung.
- **Events:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, plus UI-Events (`on_click` usw.).

## 3. Öffentliche Variablen im Inspector

- Die öffentlichen Variablen eines Scripts (numerische, boolesche und String-Felder oben) werden automatisch erkannt und im Inspector angezeigt.
- Sie können im Editor ohne Codeänderung angepasst werden: z. B. `velocidad = 5.0` oder `activo = true`.
- Änderungen gelten live während des Play-Modus und werden in der Undo/Redo-Historie erfasst.

## 4. Kontrolle der Entität selbst

- Jedes Script hat Zugriff auf `entity` (seine Entität) und deren Komponenten: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Ebenso auf Namespaces wie `physics`, `input`, `audio`, `world`, `time`, `log` und `game`.
- Für den vollständigen Katalog der Variablen und Funktionen siehe die Kapitel **Variablen-Referenz** und **Funktions-Referenz**.









In vielen Spiele-Engines kann jedes Skript jedes Objekt der Szene finden und seine internen Variablen ohne Einschränkung verändern. Das wirkt zunächst bequem, führt in mittleren und großen Projekten aber zu stillen Bugs, versteckten Abhängigkeiten und schwer wartbarem Code. Zenith Engine löst das Problem an der Wurzel mit einem bidirektionalen Sicherheitsmodell, das auf dem Prinzip der geringsten Privilegien basiert: jedes Skript startet völlig isoliert als Black Box und erlaubt nur die Kommunikation, die Sie explizit autorisieren.

## 1. Das Doppelschlüssel-Modell

Damit ein Script A (Sender) mit einem Script B (Empfänger) interagieren kann, müssen zwei unabhängige Bedingungen erfüllt sein:

1. **Ausgabeberechtigung (`reach` im Sender):** Script A muss berechtigt sein, außerhalb seiner selbst zu schauen oder zu agieren.
2. **Eingabeberechtigung (`isolation` im Empfänger):** Script B muss seine Tür zum für diese Operation nötigen Level öffnen.

Wenn eine Seite die Berechtigung nicht erteilt, wird die Operation sicher abgelehnt, ohne die Ausführung des Spiels zu unterbrechen.

## 2. Eingabeberechtigungen: `isolation(0..4)`

Die Funktion `isolation(level)` wird normalerweise in `start()` des Empfänger-Skripts deklariert und bestimmt, was andere Skripte mit ihm tun dürfen:

| Level | Name | Was sie externen Skripten erlaubt | Empfohlene Verwendung |
|---|---|---|---|
| 0 (Standard) | Hermetisch | Nichts: niemand kann seine Variablen lesen, ihm Nachrichten senden oder seine Funktionen aufrufen. | Kritische interne Logik, Spieler-Controller, UI-Buttons, die nicht verändert werden dürfen. |
| 1 | Nur lesen | Erlaubt das Lesen seiner öffentlichen Variablen von außen (`other.life`), blockiert aber jede Schreiboperation. | Sensoren, Punktemarker, Statusbalken, die andere Skripte nur abfragen müssen. |
| 2 | Messaging | Erlaubt das Lesen seiner Variablen und das Empfangen entkoppelter Befehle über `entity:send(message, data)` in `on_message`. | Türen, Gegner, UI-Panels oder Systeme, die auf Ereignisse reagieren, ohne interne Variablen offenzulegen. |
| 3 | Öffentlicher Aufruf | Erlaubt alles oben Genannte plus das direkte Aufrufen öffentlicher Funktionen des Skripts (`other:activate()`), während direkte Variablen-Schreibvorgänge blockiert bleiben. | Audiomanager, Schalter, Systeme mit einer kontrollierten Methoden-API. |
| 4 | Offen (Lesen/Schreiben) | Vollzugriff: direktes Lesen und Schreiben von Variablen, Messaging und Funktionsaufrufe. | Debug-Tools, schnelles Prototyping oder vollständig vertrauenswürdige Hilfskomponenten. |

> Wenn ein Skript `isolation(...)` nicht aufruft, ist sein Standard-Level immer `0` (Hermetisch).

## 3. Ausgabeberechtigungen: `reach(0..2)`

Die Funktion `reach(level)` wird im Sender-Skript deklariert und definiert seine Reichweite in die restliche Szene:

| Level | Name | Verhalten gegenüber anderen Entitäten | Empfohlene Verwendung |
|---|---|---|---|
| 0 (Standard) | Lokal | Kann nur auf seiner eigenen Entität arbeiten. Jeder Versuch, auf externe Skripte zuzugreifen, wird abgelehnt. | Autonome Skripte (Münzrotation, bewegliche Plattformen, visuelle Effekte). |
| 1 | Respektvoll | Kann Entitäten finden (`world.find`), Skripte lesen, Nachrichten senden und Funktionen aufrufen, wobei stets die `isolation` jedes Ziels respektiert wird. | Die große Mehrheit der Spiele-Skripte (Spieler, Waffen, UI-Buttons, Trigger). |
| 2 | Souverän | Ignoriert die `isolation`-Einschränkungen der Ziel-Skripte mit Vollzugriff auf jede Entität der Szene. | Master-Spiel-Controller, Cinematics oder Debug-Tools. |

## 4. Kompatibilitätstabelle (Sender vs. Empfänger)

Diese Tabelle zeigt, was passiert, wenn ein Skript mit `reach` versucht, mit einem anderen Skript zu interagieren, abhängig von dessen `isolation`:

| Vom Sender angeforderte Aktion | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + jedes `iso` |
|---|---|---|---|---|---|---|---|
| Referenz holen (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Öffentliche Variable lesen | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Nachricht senden (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Öffentliche Funktion aufrufen | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Variable direkt schreiben | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Praktische Beispiele

### Beispiel A: sichere Kommunikation über Funktionen (`isolation(3)` + `reach(1)`)

Ein Musikmanager, der anderen Skripten erlaubt, ihn zu stoppen, aber niemandem erlaubt, versehentlich sein internes Volume zu verändern:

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

Ein UI-Button bittet sauber und kontrolliert darum, die Musik zu stoppen:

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

### Beispiel B: vollständige Entkopplung über Nachrichten (`isolation(2)`)

Wenn Sie nicht wollen, dass der Sender auch nur den Namen der `.lua`-Datei des Ziels kennt, verwenden Sie `send(message, data)` mit `isolation(2)`:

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

## 6. Best Practices

- Beginnen Sie immer mit `isolation(0)` und `reach(0)`: erhöhen Sie das Level nur, wenn eine echte Interaktion es benötigt.
- Bevorzugen Sie `isolation(2)` oder `isolation(3)` statt `isolation(4)`: das Offenlegen von Nachrichten oder Funktionen statt direkter Schreibvorgänge (`isolation(4)`) garantiert, dass das Skript selbst jede Änderung seines internen Zustands validiert.
- Reservieren Sie `reach(2)` für globale Systeme: verwenden Sie es nur in Level-Managern, Cinematics oder Debug-Tools.









In Zenith Engine folgen Benutzeroberflächen exakt derselben Philosophie wie der Rest der Engine: es gibt keine starren Typen und keine vorgefertigten Widgets wie „Button“, „Health bar“ oder „Panel“, die darunter magischen Code verstecken. Stattdessen wird eine Interface aufgebaut, indem UI-Entities (UI + Transform2D) mit einem Lua-Skript kombiniert werden, in dem Sie Aussehen, responsives Anker und Verhalten bei Klicks, Tasten oder Fokus deklarieren.

## 1. So erstellen Sie Ihr erstes UI-Element

1. Klicken Sie im Hierarchie-Panel auf Entität erstellen und wählen Sie **UI Entity** (oder fügen Sie die Komponenten UI und Transform2D einer leeren Entität hinzu).
   - Hinweis: eine UI-Entität ist strikt 2D und kann nicht mit 3D-Komponenten wie Mesh, Collider oder Physics vermischt werden.
2. Passen Sie im Inspector (oder durch direktes Ziehen des 2D-Gizmos im Viewport) Position (X, Y), Größe (Width, Height) und Rotation an.
3. Hängen Sie eine Script-Komponente mit einer `.lua`-Datei an, in der Sie visuelle Eigenschaften und Events definieren.

## 2. Vollständiges Beispiel: einen interaktiven Button von Grund auf bauen

Damit sich ein Rechteck wie ein Button verhält, der beim Hover die Farbe ändert und beim Klick eine Aktion ausführt, deklarieren Sie einfach Eigenschaften und Events in Lua:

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

> Innerhalb von Event-Handlern (`on_hover_enter`, `on_click` usw.) verwenden Sie das Präfix `ui.` (`ui.background_color = ...`). Im Skript-Header (außerhalb von Funktionen) deklarieren Sie sie ohne Präfix (`background_color = { ... }`).

> Sowohl indizierte Tabellen `{ r, g, b, a }` als auch benannte Tabellen `{ r = ..., g = ..., b = ..., a = ... }` sind gültig; fehlende Kanäle verwenden den Standard `0` (oder `1` für `a`).

## 3. Präsenz: Incidental (HUD) vs. Diegetisch (3D-Welt)

In der UI-Komponente können Sie wählen, wie und wo die Interface existiert:

- **Incidental (Standard):** Interface, die direkt auf den Bildschirm projiziert wird (HUD, Menüs, Lebensmarker, Inventar).
  - Bleibt aktiv und interaktiv, selbst wenn die 3D-Welt mit `F6` pausiert wird.
  - Hat höchste Priorität beim Empfangen von Mausklicks.
- **Diegetisch:** Interface, die als reale Ebene innerhalb der 3D-Welt projiziert wird (XY, XZ oder ZY), ideal für Computerschirme, Schilder, Bedienpanels oder Indikatoren auf Objekten.
  - Kann Kind einer 3D-Entität sein, um deren Position in der Welt zu folgen.
  - Wird von Wänden und 3D-Objekten verdeckt, reagiert auf Klicks per 3D-Raycasting und friert zusammen mit der Welt beim Pausieren mit `F6` ein.

## 4. Ebenen, Hierarchie und Clipping (`clip_children`)

- **Ebenen (`layer`):** definiert die makroebene Zeichen- und Interaktionsreihenfolge (1..∞). Ein Element mit `layer = 2` wird immer darüber gezeichnet und fängt Klicks vor einem mit `layer = 1` ab. Bei gleicher Ebene gewinnt das, das in der Hierarchie weiter unten steht.
- **Container und Clipping (`clip_children = true`):** wenn Sie eine UI-Entity zu einem Kind einer anderen machen und `clip_children = true` beim Elternteil aktivieren, wird alles, was über das Eltern-Rechteck hinausragt, sowohl visuell als auch für Klicks beschnitten (ideal für scrollbare Listen).

## 5. Responsives Design (`anchor` und `dock`) und Tastatur

- **Anker (`anchor`):** hält das Element bei Auflösungsänderungen an einem relativen Punkt des Fensters oder Containers (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"` usw.).
- **Docking (`dock`):** passt das Element automatisch an eine Kante an (`"top"`, `"bottom"`, `"left"`, `"right"`) oder füllt den ganzen Container (`"fill"`).
- **Tastaturnavigation:** aktivieren Sie `tab_stop = true` und vergeben Sie `tab_index`, um Ihre Steuerelemente mit Tab / Shift+Tab zu durchlaufen (löst `on_focus()` und `on_blur()` aus) und mit Enter oder Leertaste zu aktivieren (löst `on_click()` aus).

## 6. Schnellsteuerung im Viewport

- **Globale „Show UI“-Umschaltung:** in der oberen Leiste des Viewports können Sie die Vorschau der gesamten UI beim Bearbeiten der 3D-Szene ein- oder ausblenden.
- **Individuelle Sichtbarkeit (Show in Viewport):** jede UI-Komponente hat ein eigenes Kontrollkästchen, um sie im Editor auszublenden, ohne ihr Aussehen während des Spiels zu beeinflussen.









Dieses Kapitel ist der vollständige Katalog der Funktionen und Variablen, die Sie aus Zenith-Engine-Lua-Skripten nutzen können. Jeder Eintrag nennt, was er tut, und gibt ein minimales Nutzungsbeispiel.

## Lebenszyklus

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `start()` | Wird einmal beim Start des Play-Modus aufgerufen. Ideal, um Zustand zu initialisieren. | `function start() isolation(2) end` |
| `on_hover_enter()` | Wird aufgerufen, wenn der Cursor die Entität betritt (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Wird aufgerufen, wenn der Cursor die Entität verlässt (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Wird aufgerufen, wenn die Entität gedrückt wird (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Wird aufgerufen, wenn die Entität losgelassen wird (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Wird aufgerufen, wenn die Entität geklickt wird (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Wird aufgerufen, wenn die Entität den Fokus erhält (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Wird aufgerufen, wenn die Entität den Fokus verliert (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Wird einmal pro Frame aufgerufen. Verwenden Sie es für Bewegung, Eingabe und Spiellogik. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Wird pro festem Physik-Schritt (1/60 s) aufgerufen. Verwenden Sie es für Physik und stabile Bewegung. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Wird aufgerufen, wenn ein solider Kontakt beginnt. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Wird aufgerufen, wenn ein solider Kontakt endet. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Wird aufgerufen, wenn ein Trigger betreten wird. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Wird aufgerufen, wenn ein Trigger verlassen wird. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Wird beim Empfang von `entity:send(message, data)` aufgerufen. | `function on_message(message, data) if message == "open" then ... end end` |

## Sicherheit

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `isolation(0..4)` | Setzt das Eingabe-Level: 0 hermetisch (Standard), 4 offen. | `isolation(2)` |
| `reach(0..2)` | Setzt das Ausgabe-Level: 0 interagiert nicht, 1 respektiert die isolation des Ziels, 2 ignoriert sie. | `reach(1)` |

## Entität (`entity`)

| Funktion / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `entity.position` | Position der Entität (Tabelle `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotation der Entität (Tabelle `{x, y, z}` in Grad). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Skalierung der Entität (Tabelle `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Holt eine Referenz auf ein anderes Skript (unterliegt isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Sendet eine entkoppelte Nachricht an eine andere Entität. | `entity:send("open", "Lever")` |

## Physik (`physics`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Setzt die lineare Geschwindigkeit. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Gibt die aktuelle Geschwindigkeit zurück. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Wendet einen sofortigen Impuls an. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Wendet eine kontinuierliche Kraft an. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `audio.play(path[, volume])` | Spielt einmal (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Looped (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Spielt an einer festen Welt-Position (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Spielt einmal, an eine Entität gebunden (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Looped, an eine Entität gebunden (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Pausiert einen Kanal (behält die Position). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Setzt einen pausierten Kanal fort. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Stoppt einen Kanal. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Ändert das Volume live (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Stoppt alle Kanäle. | `audio.stop_all()` |

## Eingabe (`input`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `input.is_key_down(key)` | Ist die Taste gerade gedrückt? Gültige Tasten: einzelne Buchstaben/Ziffern (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | Wurde die Taste in diesem Frame gedrückt? Dieselben gültigen Tasten wie `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Bewegungsachse (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Mausbewegung seit dem letzten Frame. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | Ist die Maustaste gedrückt? Gültige Tasten: `"left"` (Standard), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Sperrt den Cursor in der Fenstermitte (`true`, standardmäßig versteckt) oder gibt ihn frei (`false`). Ideal für Orbit- oder FPS-Kameras. Im Editor gibt Pause mit F6 oder Stop mit Esc den Cursor automatisch frei. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Gibt `true` zurück, wenn der Cursor aktuell erfasst ist. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Zeigt (`true`) oder versteckt (`false`) den Systemzeiger explizit. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Gibt `true` zurück, wenn der Systemzeiger sichtbar ist. | `local vis = input.is_cursor_visible()` |

## Welt (`world`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `world.find(name)` | Findet eine Entität nach Name; gibt die Entität oder `nil` zurück. | `local door = world.find("MainDoor")` |

## Deklarative UI-Variablen (ohne das Präfix `ui.` im Skript-Header deklariert)

Diese Variablen werden auf der obersten Ebene der `.lua`-Datei (außerhalb von Funktionen) **ohne** das Präfix `ui.` deklariert, z. B. `background_color = { r = 0.14, ... }`. Innerhalb von Funktionen werden sie mit dem Präfix `ui.` gelesen/geschrieben, z. B. `ui.background_color`. Sie werden mit dem Inspector synchronisiert.

| Variable (Header) | Zugriff in Funktionen | Beschreibung |
|---|---|---|
| `visible` | `ui.visible` | Element anzeigen/ausblenden. |
| `enabled` | `ui.enabled` | Ob das Element Eingabe erhält. |
| `position` | `ui.position` | Position `{ x, y }` in Pixeln. |
| `size` | `ui.size` | Größe `{ width, height }` in Pixeln. |
| `rotation` | `ui.rotation` | Rotation in Grad. |
| `layer` | `ui.layer` | Zeichen-/Interaktionsreihenfolge (1..∞). |
| `clip_children` | `ui.clip_children` | Überlauf der Kind-Elemente abschneiden. |
| `background_color` | `ui.background_color` | Hintergrund RGBA `{ r, g, b, a }` oder `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Rand RGBA. |
| `border_width` | `ui.border_width` | Randstärke in Pixeln. |
| `corner_radius` | `ui.corner_radius` | Eckenrundungsradius in Pixeln. |
| `text` | `ui.text` | Textinhalt. |
| `font_size` | `ui.font_size` | Schriftgröße in Pixeln. |
| `color` | `ui.color` | Textfarbe RGBA. |
| `alignment` | `ui.alignment` | Textausrichtung (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Name des Ankerpunkts (`"top_left"`, `"center"`, ...) oder Tabelle `{ x, y }`. |
| `dock` | `ui.dock` | Andockkante (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Ob das Element per Tab Fokus erhalten kann. |
| `tab_index` | `ui.tab_index` | Tab-Navigationsreihenfolge. |
| `presence` | `ui.presence` | Präsenz des UI-Elements (`"Incidental"` HUD oder `"Diegetic"` 3D-Welt). |
| `text_key` | `ui.text_key` | Lokalisierbarer Textschlüssel. |
| `texture` | `ui.texture` | Texturpfad. |
| `tint_color` | `ui.tint_color` | Tint-Farbe (r, g, b, a). |

> Im Skript-Header (außerhalb von Funktionen) deklarieren Sie sie ohne das Präfix `ui.`: `background_color = { r = 0.14, ... }`. In Event-Handlern (`on_hover_enter`, `on_click` usw.) lesen/schreiben Sie mit dem Präfix `ui.`: `ui.background_color = { ... }`. Von einer anderen Entität aus verwenden Sie `entity.ui.background_color`.

## Log (`log`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `log.info(text)` | Informationsnachricht. | `log.info("Hello")` |
| `log.warn(text)` | Warnung. | `log.warn("Caution")` |
| `log.error(text)` | Fehler. | `log.error("Failure")` |

## Spiel (`game`)

| Funktion | Beschreibung | Beispiel |
|---|---|---|
| `game.quit()` | Fordert den Editor auf, den Play-Modus zu stoppen. | `game.quit()` |









Dieses Kapitel ist der vollständige Katalog der Variablen und Eigenschaften, die Sie aus Zenith-Engine-Lua-Skripten lesen und verändern können. Jeder Eintrag nennt, was es ist, und gibt ein minimales Nutzungsbeispiel.

## Entität (`entity`)

Vektoren (`position`, `rotation`, `scale`) sind Lua-Tabellen `{x, y, z}`; es gibt keinen globalen `Vec3`-Typ. Sie können die komplette Tabelle zuweisen oder jede Achse einzeln verändern.

| Variable / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `entity.name` | Name der Entität (lesen/schreiben). | `entity.name = "Player"` |
| `entity.id` | Eindeutige Kennung. | `local id = entity.id` |
| `entity.position` | Position (lesen/schreiben). Unterstützt komplette Tabelle `{x, y, z}` und Änderung pro Achse. | `entity.position = { x = 0, y = 5, z = 0 }` oder `entity.position.y = 5` |
| `entity.rotation` | Rotation (lesen/schreiben). Unterstützt komplette Tabelle `{x, y, z}` und Änderung pro Achse. | `entity.rotation = { x = 0, y = 90, z = 0 }` oder `entity.rotation.y = 90` |
| `entity.scale` | Skalierung (lesen/schreiben). Unterstützt komplette Tabelle `{x, y, z}` und Änderung pro Achse. | `entity.scale = { x = 2, y = 2, z = 2 }` oder `entity.scale.x = 2` |
| `entity.world_position` | Position im Welt-Raum (lesen/schreiben). Unterstützt komplette Tabelle `{x, y, z}` und Änderung pro Achse. | `entity.world_position = { x = 0, y = 5, z = 0 }` oder `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotation im Welt-Raum in Grad (lesen/schreiben). Unterstützt komplette Tabelle `{x, y, z}` und Änderung pro Achse. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` oder `entity.world_rotation.y = 90` |
| `entity.world_scale` | Skalierung im Welt-Raum (nur lesen). | `local s = entity.world_scale` |
| `entity.forward` | Normalisierter Forward-Richtungsvektor (nur lesen). | `local f = entity.forward` |
| `entity.right` | Normalisierter Right-Richtungsvektor (nur lesen). | `local r = entity.right` |
| `entity.up` | Normalisierter Up-Richtungsvektor (nur lesen). | `local u = entity.up` |
| `entity.collider` | Untertabelle der Collider-Komponente (lesen/schreiben). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Kollisionsform (String). Gültige Werte: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Reibungskoeffizient (Zahl). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Elastizität (0 = kein Bounce, 1 = perfekter Bounce). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Ob der Collider ein Trigger ist (erkennt Überlappung, ohne zu blockieren). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Lokaler Offset `{ x, y, z }` relativ zum Transform der Entität. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Lokale Rotation `[x, y, z]` in Grad (Euler, Reihenfolge YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Lokaler Skalierungs-Multiplikator `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Leerer Rand um den Collider (Meter). Standard 0,01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Untertabelle der Light-Komponente. Exponiert `color`, `intensity` und `range` (range gilt für point-, spot- und area-Lichter). | `entity.light.intensity = 2.0` |
| `entity.physics` | Untertabelle der Physics-Komponente. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Körpertyp (String). Gültige Werte: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Masse in kg (Minimum 0,01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Ob Schwerkraft gilt (Boolesch). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Ob andere Körper diesen stoßen können (Boolesch). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Rotationssperre pro Achse `[x, y, z]` (Boolesch-Array). | `entity.physics.freeze_rotation = { false, true, false }` |

## Zeit (`time`)

| Variable / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `time.delta` | Frame-Delta in Sekunden. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Akkumulierte Zeit seit Start des Play-Modus. | `log.info(tostring(time.elapsed))` |

## Textur (`entity.texture`)

| Variable / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `entity.texture.wrap_mode` | Textur-Mapping-Modus (String). Gültige Werte: `"repeat"` und `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV-Tiling (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV-Offset (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV-Rotation in Grad (Zahl). | `entity.texture.uv_rotation = 45` |

Animiertes UV-Scrolling in `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variable / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `entity.ui.presence` | Präsenz des UI-Elements (String). Gültige Werte: `"Incidental"` (HUD) und `"Diegetic"` (3D-Welt). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Angezeigter Text (String). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Lokalisierbarer Textschlüssel (String). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Texturpfad (String). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Textausrichtung (String). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Render-Ebene (Zahl). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Sichtbarkeit (Boolesch). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Aktiviert (Boolesch). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Hintergrundfarbe (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Randfarbe (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Tint-Farbe (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Hauptfarbe (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Randbreite (Zahl). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Eckenradius (Zahl). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Schriftgröße (Zahl). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variable / Eigenschaft | Beschreibung | Beispiel |
|---|---|---|
| `entity.transform2d.position` | 2D-Position (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D-Größe (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotation in Grad (Zahl). | `entity.transform2d.rotation = 45` |

> Die deklarativen UI-Variablen (`visible`, `background_color`, `text` usw.) werden ohne das Präfix `entity.ui.` im Header eines UI-Skripts deklariert und sind im Kapitel **Lua-Funktionsreferenz** (`## Variables declarativas de UI`) dokumentiert.









Sobald Ihr Spiel im Play-Modus im Editor funktioniert, dauert es nur wenige Sekunden, es in eine eigenständige ausführbare Datei für die Distribution umzuwandeln.

## 1. So exportieren Sie Ihr Projekt

1. Öffnen Sie Ihr Projekt im visuellen Editor (`Zenith.exe`, GameDitor).
2. In der oberen Leiste gehen Sie zu **File → Export…**.
3. Wählen Sie einen leeren Zielordner und bestätigen Sie den Export.

**Sofort-Export:** Wenn Sie `gn-runtime.exe` neben der Editor-ausführbaren Datei haben (in offiziellen Downloads standardmäßig enthalten), kopiert der Export die vorkompilierte Runtime und packt Ihre Szenen und Assets in weniger als einer Sekunde, ohne dass Rust oder Compiler auf Ihrem Rechner installiert sein müssen.

## 1.1 Spielkonfiguration (zen.config)

Klicken Sie auf das **Zahnrad-Symbol** im Editor, um das Spielkonfigurationspanel (`zen.config`) zu öffnen:

- **Name der ausführbaren Datei** (`.exe`).
- **Fenstertitel**.
- **Symbol** (`.ico`).
- **Fenstermodus:** `Windowed`, `Maximized`, `BorderlessFullscreen` oder `Fullscreen`.
- **Auflösung** und **Startszene**.

## 1.2 Export-Assistent

Der neue **Export-Assistent** ermöglicht Ihnen:

- **Szenen auszuwählen**, die in den Export einbezogen werden sollen.
- Den Verpackungsmodus zu wählen:
  - **Binärpaket** (`game.zpak`) — Standard, packt alles in ein einzelnes Binär.
  - **Offener Ordner** — behält `scenes/` und `assets/` als lose Dateien (nützlich für Mods).

## 1.3 CLI-Werkzeug `zenith`

Ein Kommandozeilenwerkzeug (`zenith`) wird zusammen mit dem Editor für Scripting und Automatisierung ausgeliefert:

- `zenith create` — erstellt eine neue Entität.
- `zenith move` — bewegt eine Entität.
- `zenith rotate` — rotiert eine Entität.
- `zenith scale` — skaliert eine Entität.
- `zenith list` — listet Entitäten einer Szene.
- `zenith inspect` — inspiziert eine Entität oder Komponente.

## 2. Struktur des exportierten Spiels

Im Zielordner wird eine saubere Struktur erzeugt, die bereit ist, in `.zip` komprimiert und geteilt zu werden:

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

## 3. Distribution und Mod-Unterstützung

- **Keine externen Abhängigkeiten:** der Endbenutzer muss nur `MyGame.exe` auf einem beliebigen Vulkan-1.3-kompatiblen PC doppelklicken (keine zusätzlichen Installer).
- **Automatische Texturkompression:** Texturen werden vorab zu BC1 (opak, 8× VRAM-Einsparung) oder BC3 (transparent, 4× VRAM-Einsparung) komprimiert und als `.ztex` in `game.zpak` verpackt, sodass das exportierte Spiel sofort startet und viel weniger Videospeicher nutzt.
- **Mod-freundlich:** das Beibehalten von `scenes/` und `assets/` in Standardordnern neben der ausführbaren Datei ermöglicht es der Community, Level, Texturen oder Lua-Skripte leicht zu verändern, falls Sie dies erlauben.
- **Fenstertitel:** beim Export übernimmt der Fenstertitel der ausführbaren Datei automatisch den Namen der Startszene (statt des internen Entwicklungsnamens des Projekts).
- **Native Interaktionen in `gn-runtime`:** alle Mausinteraktionen, die 2D/3D-UI und die Cursor-Erfassung funktionieren nativ in der exportierten Runtime.