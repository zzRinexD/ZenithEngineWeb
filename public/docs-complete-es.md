Zenith Engine es un motor de videojuegos 3D de código abierto, ligero y de alto rendimiento, escrito desde cero en Rust y Vulkan con un objetivo claro: que puedas crear juegos sin pelear con el motor. Es software de código abierto bajo la **Licencia MIT**: 100% gratuito y sin regalías, tanto para proyectos personales como comerciales.

En lugar de arrastrar décadas de herramientas heredadas, menús interminables o gigabytes de dependencias innecesarias, Zenith Engine apuesta por una arquitectura limpia, directa y predecible donde cada pieza tiene un propósito claro.

## Pilares principales

- **Escena y componentes (ECS encapsulado):** Todo nace vacío como entidad y adquiere identidad mediante componentes explícitos (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Las entidades pueden tener jerarquía padre-hijo (`Parent`/`Children`) y los nombres son únicos por escena. El motor envuelve `hecs` internamente sin exponer sus tipos en la API pública.
- **Scripting en Lua 5.4:** Los scripts también son componentes. Para darle comportamiento a una entidad, agregas un componente Script y referencias el archivo `.lua` correspondiente. Desde ahí puedes escribir la lógica de tus escenas e interfaces de forma rápida y segura, con aislamiento bidireccional entre scripts (`isolation` y `reach`).
- **Renderizado puro en Vulkan 1.3:** Gráficos 3D con sombras dinámicas (hasta 8 luces, 4 proyectando sombra a la vez: direccional, punto, focal y área), modelos glTF/GLB y tubería 2D SDF integrada, optimizado para equipos modestos.
- **Plataformas:** Windows x64 (versión 0.9-beta). Linux y Android están planificados para futuras versiones.









## Instalación

Zenith Engine se distribuye como un paquete listo para usar. No necesitas instalar herramientas de desarrollo ni compilar nada: solo descargar, extraer y ejecutar. Es software de código abierto bajo la **Licencia MIT** (100% gratuito y sin regalías para proyectos personales o comerciales).

### Paso a paso

1. **Descarga el paquete.** Entra a [zenithengine.vercel.app](https://zenithengine.vercel.app) (o a la página de releases de GitHub) y pulsa el botón **Descargar**. Se descargará un archivo `.zip` con todo lo necesario.
2. **Ubica el archivo.** Ve a la carpeta donde se guardó el `.zip` (normalmente la carpeta de Descargas).
3. **Extrae el contenido.** Haz clic derecho sobre el archivo `.zip` y elige la opción de extraer (por ejemplo, "Extraer aquí" o "Extraer en..."). Se creará una nueva carpeta con el contenido del paquete.
4. **Abre la carpeta nueva.** Entra a la carpeta que se generó al extraer.
5. **Ejecuta Zenith Engine.** Dentro de esa carpeta encontrarás el archivo `Zenith.exe`. Haz doble clic sobre él para abrir el motor.
6. **Listo.** Zenith Engine se abrirá y podrás empezar a crear.

> Si Windows muestra un aviso de seguridad al ejecutar, elige "Más información" → "Ejecutar de todos modos".

## Requisitos mínimos

- **GPU compatible con Vulkan 1.3** (con driver actualizado).
- **Windows x64** (versión 0.9-beta).

> El paquete es autocontenido: no requiere instalar runtimes adicionales ni dependencias externas.









Antes de hablar de código Lua o física, conviene orientarse dentro de la ventana del editor. Aquí te explico cómo está organizada la interfaz, cómo mueves la cámara y qué hace cada pieza, para que puedas trabajar sin perderte.

## Anatomía de la interfaz (Los 4 paneles + barra)

GameDitor distribuye fijamente la ventana en cinco zonas: la barra de menú arriba, la Jerarquía a la izquierda, el Componentes/Inspector a la derecha, el Viewport en el centro y el Explorador solo bajo el Viewport. Al final de la ventana hay también una barra de estado.

- **Barra de menú (arriba):** comandos de la aplicación (Archivo, etc.).
- **Jerarquía (izquierda):** el árbol de entidades activas en la escena actual. Permite seguir relaciones padre-hijo, crear entidades (vaciía, carpeta, cámara, entidad UI, Cubo, Esfera, Cápsula, Plano y Luz) y renombrar o eliminar.
- **Explorador (abajo, bajo el Viewport):** navegador real de las carpetas de tu proyecto (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) y creación rápida de prefabs primitivos (Cubo, Esfera, Cápsula, Plano).
- **Componentes / Inspector (derecha):** propiedades editables de la entidad seleccionada (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), con el historial completo de Deshacer/Rehacer (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (centro):** la ventana de trabajo en vivo, con interruptores superiores para alternar rejilla, colisiones y previsualización de UI.

## Interruptores de visualización del Viewport

La barra superior del Viewport expone interruptores de visibilidad que se persisten en `game.zenproj`:

- **Colisiones** — muestra/oculta los gizmos de collider.
- **UI** — muestra/oculta las entidades UI.
- **Entidades lógicas** — muestra/oculta las entidades no renderizables (solo lógica).
- **Iluminación** — activa/desactiva la iluminación de la escena.
- **Cuadrícula** — muestra/oculta la cuadrícula de trabajo.

## Consola integrada

El panel inferior alterna entre **Explorador** y **Consola**; cambia automáticamente a Consola al entrar en Modo Play (F5). La Consola tiene dos pestañas:

- **Errores / Logs:** tarjetas con filtros (Todos, Avisos, Errores, Información), buscador, stack traceback desplegable y botón **Abrir en el editor** que salta directo a la línea del error en el archivo `.lua`.
- **Terminal:** terminal real del sistema operativo (PowerShell / bash) con acceso directo al ejecutable CLI `zenith`.

## Navegación y manipulación en el Viewport

- **Cámara libre:** mantén `Clic Derecho` sobre el Viewport (sin soltarlo) para capturar la cámara. Con las teclas puedes moverte y cambiar el punto de vista:
  - `W` / `S`: avanzar / retroceder.
  - `A` / `D`: mover a la izquierda / derecha.
  - `Space`: subir; `Ctrl` o `C`: bajar.
  - `Shift`: acelerar.
  - Mientras el botón derecho está pulsado, arrastra con el ratón para rotar la cámara.

- **Gizmos interactivos:** en los objetos 3D del mundo y en las entidades UI 2D de la pantalla, los gizmos permiten mover, rotar y escalar. Haz clic sobre un gizmo para actuar sobre el objeto correspondiente.
- **Espacio Local / Global:** el Inspector expone un conmutador Local/Global para editar entidades hijas en espacio local o mundial; los gizmos 3D operan en el mismo espacio.

## Modo Play y prueba instantánea

- **F5 (Play):** arranca la simulación física, el audio y los scripts Lua al instante dentro del editor. Pulsa `F6` para pausar.
- **Esc (Stop):** detiene la partida y restaura la escena exactamente como estaba antes de pulsar Play.
- **Control del cursor en el Viewport:** cuando un script llama a `input.set_cursor_locked(true)`, haz clic dentro del Viewport para capturar el cursor y controlar la cámara del juego, y pulsa `Esc` para soltarlo sin detener la simulación. Cuando el juego no bloquea el cursor, queda libre para interactuar con la UI, y puedes mantener clic derecho arrastrado en el Viewport para inspeccionar la escena con la cámara libre mientras el juego corre.
- **Ahorro automático de GPU (Modo Edición):** en Modo Edición el Viewport entra en ahorro automático de GPU en reposo y se refresca al instante ante cualquier cambio en el Inspector, la Jerarquía o vía la CLI `zenith`.

## El Editor de Código Lua integrado

Cada archivo `.lua` del proyecto (por ejemplo, los de la carpeta `scripts/` o `assets/scripts/`) se abre en su propia pestaña dentro del área central, junto al Viewport.

- **Pestañas de código:** al abrir un `.lua` (doble clic en el Explorador o desde el menú de la Jerarquía), la pestaña muestra el nombre del archivo y un punto si tiene cambios sin guardar. La pestaña se cierra con su botón de cierre.
- **Editor embebido:** el texto se edita con teclado (Tab inserta cuatro espacios, Enter mantiene la indentación del bloque) y el resaltado de sintaxis colorea tokens de Lua (funciones, tablas, números, etc.).
- **Guardar:** `Ctrl+S` guarda el documento en su ruta de proyecto, así el archivo en disco queda actualizado.
- **Sincronización con el Inspector (Lua → Inspector/Viewport):** los cambios escritos en el editor de código integrado solo se aplican al Inspector y a la transformada de la entidad al guardar el archivo (`Ctrl+S`), evitando cambios accidentales mientras escribes.
- **Sincronización con el Inspector (Inspector/Gizmo 2D → Lua):** modificar una variable en el Inspector o arrastrar un Gizmo 2D actualiza el archivo `.lua` y lo guarda automáticamente al instante.
- **Transformadas UI:** si un `.lua` define transformaciones (posición, tamaño y rotación) para entidades UI 2D, esos literales se reescriben automáticamente cuando cambias la transformada en el Viewport o el Inspector.









Un mundo de Zenith Engine no es un conjunto de objetos sueltos: cada cosa que aparece es una entidad, y cada entidad es básicamente un contenedor vacío al que le añades componentes.

## 1. El principio de Entidad Única (ECS)

- Toda entidad nace vacía en la escena: no existe una clase distinta de "enemigo", "luz" o "elemento de UI". La diferencia está en los componentes que tiene.
- Los componentes de identidad son: `Transform` (posición, rotación y escala locales), `MeshRenderer` (renderizado de malla + material), `Light` (luz direccional, de punto, focal o de área), `Camera` (cámara de la escena), `UI` (entidad 2D) y `Script` (lógica en Lua). Se puede añadir un `Collider` (forma de colisión) y un `Physics` (dinámica de cuerpo rígido) a cualquier entidad.
- Sin componentes, la entidad existe pero no hace nada visible.

## 2. Jerarquía Padre-Hijo y Herencia

- Las relaciones se gestionan con `Parent`/`Children`; en el editor se crean arrastrando entidades o creando jerarquía desde la Jerarquía.
- Al emparentar un hijo en un padre, sus transformaciones se interpretan en el espacio del padre: los hijos siguen automáticamente el movimiento, rotación y escala de su padre.
- La jerarquía rechaza ciclos y auto-parentesco; `remove_parent` desliga el hijo, y `despawn` destruye recursivamente a la entidad y a sus descendientes.
- Las carpetas (entidades vacías) sirven para organizar niveles grandes y mantener el árbol legible.
- Los nombres de entidad son estrictamente únicos en cada escena: crear o renombrar una entidad con un nombre existente se rechaza.
- `Ctrl + D` duplica la entidad (o carpeta) seleccionada manteniendo su padre/carpeta original, con nombrado inteligente: `Plano` → `Plano 2` → `Plano 3`, y `Jugador` → `Jugador (2)` → `Jugador (3)`.
- Hacer clic derecho sobre una carpeta ofrece Renombrar y Crear prefab directamente dentro de ella.

## 3. Los tres espacios de coordenadas

- **Local:** la transformación de la propia entidad (`Transform`).
- **Paternal/global:** la composición con el padre (`Global = padre × local`, en orden topológico, con corrección de matriz padre-inversa cuando es necesaria).
- En resumen: los cambios en un padre se propagan a los hijos que lo siguen, así la jerarquía mueve la escena como una sola pieza.

## 4. Iluminación y cámaras de escena

- Las luces vienen en cuatro tipos, seleccionables por entidad: **direccional** (luz infinita tipo sol, sin atenuación, dirección -Z en espacio local), **de punto** (emite en todas las direcciones desde su posición, con un alcance), **focal** (cono alrededor del -Z local, con ángulos interior y exterior en grados más un alcance) y **de área** (emisor cuadrado de lado `size` en el plano XY local, con alcance). Cada luz tiene color, intensidad y un indicador `casts_shadow`. Varias luces pueden coexistir (hasta 8) y sus contribuciones se suman; las sombras dinámicas funcionan simultáneamente, pero solo las **primeras 4 luces marcadas con `casts_shadow`** proyectan mapa de sombras (el resto iluminan sin sombra).
- Cámaras (`Camera`) activas definen qué ve el jugador al iniciar el juego.
- **Consejo práctico para cámaras en primera o tercera persona:** coloca la `Camera` (o una entidad pivote vacía) como **hija directa** de la entidad del jugador. Heredará automáticamente su posición y rotación, así tendrás una cámara en primera o tercera persona sin escribir ningún script de seguimiento. Ajusta el desplazamiento local (por ejemplo `0, 1.6, 0` para la altura de los ojos) para afinar la vista.

## 5. Archivos de Escena (.zen)

- Las escenas se guardan en texto legible (JSON) dentro de `scenes/`, por lo que puedes editar el archivo con cualquier editor de texto.
- Un mismo proyecto puede contener varias escenas, una por archivo.









Después de organizar entidades y jerarquía, el siguiente paso es dar forma visual a tu mundo 3D.

## 1. Primitivas integradas

- **Cubo, Esfera, Cápsula y Plano:** formas geométricas generadas por el motor a partir del código; ideales para prototipar niveles en segundos.
- Se crean desde la Jerarquía y se asignan al componente `MeshRenderer`.

## 2. Importación de modelos 3D (glTF / GLB)

- Coloca archivos `.glb` o `.gltf` en `assets/models/`.
- Asigna el modelo al componente `MeshRenderer` de una entidad.
- Un modelo puede contener varias primitivas (mallas); todas se instancian en la entidad.
- Convenciones glTF: mano derecha, `Y` arriba, origen de UV arriba a la izquierda.

## 3. Texturas y gestión de VRAM (Texture)

- Aplica imágenes (`.png`, `.jpg`) al material de una malla (su componente `Texture`).
- Las texturas embebidas en un `.glb` también se cargan.
- La gestión de texturas es por contenido (hash): si 100 objetos usan la misma textura, la textura se carga una sola vez en VRAM.
- **Mapeo UV avanzado:** el Inspector expone controles UV por textura:
  - **Modo de mapeo:** `Repeat` o `Clamp`.
  - **Repetición (U/V):** número de repeticiones en cada eje.
  - **Desplazamiento (U/V):** desplazamiento de las coordenadas UV.
  - **Rotación UV:** rotación en grados.
- **Compresión automática de GPU:** al exportar, el motor comprime las texturas a formatos de bloque nativos de GPU — **BC1 para texturas opacas (8× menos VRAM)** y **BC3 para texturas con transparencia (4× menos VRAM)**. Los mipmaps se pre-generan y el resultado se empaqueta como `.ztex` dentro de `game.zpak`, por lo que el runtime las carga directamente en VRAM sin descompresión y con arranque instantáneo.

## 4. Optimización visual

- Usa tamaños de textura razonables: los mipmaps se generan automáticamente según el tamaño (niveles de mipmaps según dimensiones), lo que mantiene los FPS altos.
- Reutiliza meshes y modelos idénticos (la carga por contenido deduplica).
- Luces dinámicas con sombras (hasta 8 luces, 4 proyectando sombra a la vez) para dar profundidad sin coste excesivo.









Una vez que el mundo está poblado con entidades, modelos y texturas, el siguiente paso es darles peso, gravedad, solidez y detección de contactos.

## 1. Cómo funciona la física en Zenith Engine

- La simulación avanza a **paso fijo de 1/60 s**, impulsada por **Rapier 3D**, con gravedad hacia abajo (9,81 m/s²).
- La física y los colisionadores están separados en dos componentes distintos: `Collider` (la forma de colisión) y `Physics` (la dinámica del cuerpo rígido).
- El `Collider` define la forma; el componente `Physics` define cómo se mueve.

## 2. El componente Collider (formas de colisión)

- **Formas analíticas rápidas:** `Box` (cubo unitario), `Sphere` (esfera unitaria), `Capsule` (diámetro 0,5 y alto 1,0), `Mesh` (malla de la entidad, trimesh o envolvente convexa) y `Plane` (quad finito).
- El tamaño real sale de multiplicar la forma unitaria por la escala del `Transform`.
- **Propiedades clave:** `offset` (desplazamiento local), `rotation`, `scale` (multiplicador), `friction`, `restitution` (rebote) y `is_trigger` (zona de detección invisible).
- **Trigger:** detecta solapamiento sin bloquear el paso; ideal para checkpoints, trampas o metas.

## 3. El componente Physics (cuerpos rígidos)

- **Tres tipos de cuerpo:**
  - `Dynamic`: afectado por gravedad y fuerzas.
  - `Kinematic`: movido por código, empuja a los demás sin recibir.
  - `Static`: inamovible (suelos y paredes).
- **Parámetros físicos:** `mass` (mínimo 0,01), `use_gravity`, `pushable` (si no, un `Dynamic` no es empujado por otros; solo se mueve por gravedad o por scripts) y `freeze_rotation` (bloqueo por eje X/Y/Z, vital para que el personaje cápsula no se caiga de lado).

## 4. Eventos de contacto en Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` y `on_trigger_exit(other)`.
  - El argumento `other` es una **cadena** con el nombre de la otra entidad, no un objeto entidad completo. No tiene `.name` ni `:send()`. Usa `world.find(other)` si necesitas acceder a la otra entidad.
- Aplicar fuerzas e impulsos: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









La vida sonora del juego se construye disparando sonidos desde Lua cuando ocurren los eventos: música, efectos y sonido espacial 3D vinculado a entidades.

## 1. La filosofía del Audio Bajo Demanda

- En Zenith Engine no existen entidades de audio ensuciando la Jerarquía: los sonidos son recursos en `assets/audio/` (`.wav`, `.ogg`, `.mp3`) que se disparan directamente desde Lua cuando ocurren los eventos.
- El motor gestiona un mezclador, una caché de muestras en RAM y un oyente; no necesitas colocar "altavoces" en la escena. Las muestras se leen una vez del disco y se reutilizan, y sin dispositivo de salida el motor queda en modo silencioso (sin panic).
- El oyente sigue a la `Camera` activa de la escena (posición y orientación), con dos oídos separados 0,18 m a lo largo del eje derecho de la cámara.

## 2. Audio 2D (Música y Efectos Globales)

- **Reproducción única:** `audio.play(ruta, volumen)` para botones, alertas o efectos sin posición.
- **Música de fondo en bucle:** `audio.play_loop(ruta, volumen)` para reproducir en bucle continuo.
- El `volumen` es opcional (por defecto 1,0) y se acota a 0..1.

## 3. Audio Espacial 3D (Posicional y Ligado a Entidades)

- **Atenuación por distancia:** lineal, con volumen 1 en el oyente y 0 a la distancia máxima (por defecto 25 m).
- **Posición fija:** `audio.play_at(ruta, posición, opciones)` dispara un sonido en coordenadas del mundo.
- **Ligado a una entidad:** `audio.play_on(ruta, entidad, opciones)` (puntual) y `audio.loop_on(ruta, entidad, opciones)` (bucle), ideal para motores, antorchas o pasos. El sonido sigue a la entidad mientras se mueve.
- Las `opciones` son una tabla opcional con `volume` (0..1) y `max_dist` (distancia máxima de audibilidad).

## 4. Control por Canal

- Cada reproducción devuelve un `id` opaco (válido dentro del Modo Play) que se usa para controlar el canal.
- `audio.pause(id)`, `audio.resume(id)` (conservan la posición), `audio.set_volume(id, volumen)` y `audio.stop(id)`.
- `audio.stop_all()` detiene todos los canales a la vez.
- Durante la pausa global del Modo Play (`F6`), el audio también se pausa y se reanuda al reanudar.









Cada componente `Script` de una entidad ejecuta su propio código Lua 5.4 en una máquina virtual independiente. Así, un archivo `.lua` no puede colisionar accidentalmente con otro, y cada uno tiene su propio entorno y estado.

## 1. Arquitectura de ejecución

- Cada `Script` tiene su **propia máquina virtual Lua 5.4**: cero colisiones accidentales entre archivos `.lua`.
- Los scripts se ejecutan solo en el **Modo Play** (F5): al pulsar Esc (Stop) la escena se restaura y las máquinas se destruyen.

## 2. El flujo de ejecución (Ciclo de vida)

- **`start()`**: se llama una vez al arrancar el Modo Play. Ideal para inicializar estado.
- **`update(dt)`**: se llama una vez por frame. Usar para movimiento, input y lógica de juego.
- **`fixed_update(dt)`**: se llama por paso fijo de física (1/60 s). Usar para física y movimiento estable.
- **Eventos:** `on_collision(otra)`, `on_collision_exit(otra)`, `on_trigger(otra)`, `on_trigger_exit(otra)`, `on_message(mensaje, dato)`, además de eventos de UI (`on_click`, etc.).

## 3. Variables públicas en el Inspector

- Las variables públicas de un script (número, booleano y texto del nivel superior) se detectan automáticamente y se muestran en el Inspector.
- Se pueden ajustar desde el editor sin tocar el código: por ejemplo `velocidad = 5.0` o `activo = true`.
- Los cambios se aplican en vivo durante el Modo Play y se registran en el historial de Deshacer/Rehacer.

## 4. Control de la propia entidad

- Cada script tiene acceso a `entity` (su entidad) y a sus componentes: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- También a namespaces como `physics`, `input`, `audio`, `world`, `time`, `log` y `game`.
- Para el catálogo completo de variables y funciones, consulta los capítulos de **Referencia de Variables** y **Referencia de Funciones**.









En muchos motores de videojuegos, cualquier script puede buscar cualquier objeto de la escena y modificar sus variables internas sin restricciones. Al principio parece cómodo, pero en proyectos medianos y grandes provoca errores silenciosos, dependencias ocultas y código difícil de mantener. Zenith Engine resuelve esto de raíz con un modelo de seguridad bidireccional basado en el principio de mínimo privilegio: cada script nace completamente aislado como una caja negra y solo permite la comunicación que autorices explícitamente.

## 1. El modelo de doble llave

Para que un Script A (emisor) interactúe con un Script B (receptor), deben cumplirse dos condiciones independientes:

1. **Permiso de salida (`reach` en el emisor):** el Script A debe tener autorización para mirar o actuar fuera de sí mismo.
2. **Permiso de entrada (`isolation` en el receptor):** el Script B debe abrir su puerta al nivel requerido para esa operación.

Si cualquiera de los dos lados no concede el permiso, la operación se rechaza de forma segura sin romper la ejecución del juego.

## 2. Permisos de entrada: `isolation(0..4)`

La función `isolation(nivel)` se declara normalmente dentro de `start()` en el script receptor y determina qué pueden hacer otros scripts con él:

| Nivel | Nombre | Qué permite a scripts externos | Uso recomendado |
|---|---|---|---|
| 0 (por defecto) | Hermético | Nada: nadie puede leer sus variables, enviarle mensajes ni llamar a sus funciones. | Lógica interna crítica, controladores del jugador, botones de UI que no deben alterarse. |
| 1 | Solo lectura | Permite leer sus variables públicas desde fuera (`otro.vida`), pero bloquea cualquier escritura. | Sensores, marcadores de puntuación, barras de estado que otros scripts solo necesitan consultar. |
| 2 | Mensajería | Permite leer sus variables y recibir órdenes desacopladas mediante `entidad:send(mensaje, dato)` hacia `on_message`. | Puertas, enemigos, paneles de UI o sistemas que reaccionan a eventos sin exponer sus variables internas. |
| 3 | Invocación pública | Permite todo lo anterior más llamar directamente a funciones públicas del script (`otro:activar()`), manteniendo bloqueada la escritura directa de variables. | Gestores de audio, interruptores, sistemas con una API controlada de métodos. |
| 4 | Abierto (lectura/escritura) | Acceso total: lectura y escritura directa de variables, mensajería e invocación de funciones. | Herramientas de depuración, prototipado rápido o componentes auxiliares totalmente confiables. |

> Si un script no llama a `isolation(...)`, su nivel por defecto es siempre `0` (Hermético).

## 3. Permisos de salida: `reach(0..2)`

La función `reach(nivel)` se declara en el script emisor y define qué alcance tiene hacia el resto de la escena:

| Nivel | Nombre | Comportamiento hacia otras entidades | Uso recomendado |
|---|---|---|---|
| 0 (por defecto) | Local | Solo puede operar sobre su propia entidad. Cualquier intento de acceder a scripts externos se deniega. | Scripts autónomos (rotación de monedas, plataformas móviles, efectos visuales). |
| 1 | Respetuoso | Puede buscar entidades (`world.find`), leer scripts, enviar mensajes e invocar funciones respetando siempre el `isolation` de cada destino. | La inmensa mayoría de scripts del juego (jugador, armas, botones de UI, triggers). |
| 2 | Soberano | Ignora las restricciones de `isolation` de los scripts destino, con acceso completo a cualquier entidad de la escena. | Controladores maestros del juego, cinemáticas o herramientas de depuración. |

## 4. Tabla de compatibilidad (emisor vs. receptor)

Esta tabla muestra qué ocurre cuando un script con `reach` intenta interactuar con otro script según su `isolation`:

| Acción solicitada por el emisor | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + cualquier `iso` |
|---|---|---|---|---|---|---|---|
| Obtener referencia (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Leer variable pública | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Enviar mensaje (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Llamar función pública | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Escribir variable directamente | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Ejemplos prácticos

### Ejemplo A: comunicación segura mediante funciones (`isolation(3)` + `reach(1)`)

Un gestor de música que permite que otros scripts lo detengan, pero sin dejar que nadie modifique su volumen interno por accidente:

```lua
-- Archivo: gestor_musica.lua (adjunto a la entidad "Musica")
isolation(3) -- Permite leer variables, recibir mensajes y llamar funciones públicas

volumen_actual = 0.8
local canal_id = nil

function start()
    canal_id = audio.play_loop("assets/audio/tema.ogg", volumen_actual)
end

function detener_musica()
    if canal_id ~= nil then
        audio.stop(canal_id)
        canal_id = nil
    end
end
```

Un botón de la interfaz (UI) pide detener la música de forma limpia y controlada:

```lua
-- Archivo: boton_silenciar.lua (adjunto a una Entidad UI)
isolation(0) -- Nadie externo puede alterar este botón
reach(1)     -- Puede interactuar con el mundo respetando permisos

function on_click()
    local entidad = world.find("Musica")
    if entidad ~= nil then
        local musica = entidad:get_script("gestor_musica.lua")
        if musica ~= nil then
            musica:detener_musica() -- Permitido porque gestor_musica tiene isolation(3)
        end
    end
end
```

### Ejemplo B: desacoplamiento total mediante mensajes (`isolation(2)`)

Cuando no quieres que el emisor conozca ni siquiera el nombre del archivo `.lua` del destino, usa `send(mensaje, dato)` con `isolation(2)`:

```lua
-- Archivo: puerta.lua (Receptor)
isolation(2) -- Solo acepta lectura y mensajes

function on_message(mensaje, dato)
    if mensaje == "abrir" then
        entity.position.y = entity.position.y + 3.0
        log.info("Puerta abierta por: " .. tostring(dato))
    end
end
```

```lua
-- Archivo: palanca.lua (Emisor)
reach(1)

function on_trigger(otra_entidad)
    local puerta = world.find("PuertaPrincipal")
    if puerta ~= nil then
        puerta:send("abrir", "PalancaNorte")
    end
end
```

## 6. Buenas prácticas

- Empieza siempre en `isolation(0)` y `reach(0)`: solo sube el nivel cuando una interacción real lo necesite.
- Prefiere `isolation(2)` o `isolation(3)` frente a `isolation(4)`: exponer mensajes o funciones en lugar de escritura directa (`isolation(4)`) garantiza que el propio script valide cualquier cambio en su estado interno.
- Reserva `reach(2)` para sistemas globales: úsalo únicamente en gestores de nivel, cinemáticas o herramientas de depuración.









En Zenith Engine, las interfaces de usuario siguen exactamente la misma filosofía que el resto del motor: no existen tipos rígidos ni widgets prefabricados como "Botón", "Barra de vida" o "Panel" ocultando código mágico por debajo. En su lugar, una interfaz se construye combinando Entidades UI (UI + Transform2D) con un Script Lua donde tú mismo declaras su aspecto visual, su anclaje responsivo y su comportamiento ante clics, teclas o foco.

## 1. Cómo crear tu primer elemento de UI

1. En el panel Jerarquía, haz clic en crear entidad y selecciona **Entidad UI** (o añade los componentes UI y Transform2D a una entidad vacía).
   - Nota: una entidad UI es estrictamente 2D y no puede mezclarse con componentes 3D como Mesh, Collider o Physics.
2. En el Inspector (o directamente arrastrando el Gizmo 2D en el Viewport), ajusta su posición (X, Y), tamaño (Ancho, Alto) y rotación.
3. Adjúntale un componente Script con un archivo `.lua` donde defines sus propiedades visuales y eventos.

## 2. Ejemplo completo: crear un botón interactivo desde cero

Para que un rectángulo se comporte como un botón que cambia de color al pasar el ratón y ejecuta una acción al hacer clic, simplemente declara sus propiedades y eventos en Lua:

```lua
isolation(0)
reach(0)

-- 1. Posición y tamaño (sincronizados bidireccionalmente con el Gizmo 2D)
position = { 100.0, 100.0 }
size     = { 220.0, 60.0 }
rotation = 0.0

-- 2. Apariencia visual (Panel redondeado SDF + Texto centrado)
visible = true
enabled = true

-- Los colores aceptan tablas indexadas `{ r, g, b, a }` o nombradas `{ r = ..., g = ..., b = ..., a = ... }`, valores 0..1:
background_color = { 0.14, 0.18, 0.28, 0.95 }
border_color     = { 0.35, 0.55, 0.95, 1.0 }
border_width     = 2.0
corner_radius    = 12.0

text             = "Jugar"
font_size        = 20
color            = { r = 1, g = 1, b = 1, a = 1 }
alignment        = "center"

-- 3. Eventos de interacción
function on_hover_enter()
    ui.background_color = { r = 0.22, g = 0.30, b = 0.48, a = 0.98 }
end

function on_hover_exit()
    ui.background_color = { 0.14, 0.18, 0.28, 0.95 }
end

function on_click()
    log.info("¡Botón pulsado!")
end
```

> Dentro de los manejadores de eventos (`on_hover_enter`, `on_click`, etc.) usa el prefijo `ui.` (`ui.background_color = ...`). En la cabecera del script (fuera de funciones) se declaran sin prefijo (`background_color = { ... }`).

> Ambos formatos son válidos: tablas indexadas `{ r, g, b, a }` y tablas nombradas `{ r = ..., g = ..., b = ..., a = ... }`; los canales omitidos toman su valor por defecto (`0`, o `1` para `a`).

## 3. Presencia: Incidental (HUD) vs Diegética (Mundo 3D)

En el componente UI puedes elegir cómo y dónde existe la interfaz:

- **Incidental (por defecto):** interfaz proyectada directamente sobre la pantalla (HUD, menús, marcadores de vida, inventario).
  - Permanece activa e interactiva incluso cuando pausas el mundo 3D con `F6`.
  - Tiene prioridad máxima al recibir clics del ratón.
- **Diegética:** interfaz proyectada como un plano real dentro del mundo 3D (XY, XZ o ZY), ideal para pantallas de computadoras, carteles, paneles de control o indicadores sobre objetos.
  - Puede ser hija de una entidad 3D para seguir su posición en el mundo.
  - Es ocluida por muros y objetos 3D, responde a clics mediante trazado de rayos 3D y se congela junto con el mundo al pausar con `F6`.

## 4. Capas, Jerarquía y Recorte (`clip_children`)

- **Capas (`layer`):** define el orden macro de dibujo e interacción (1..∞). Un elemento con `layer = 2` siempre se dibuja encima y captura clics antes que uno con `layer = 1`. A igual capa, gana el que aparezca más abajo en la Jerarquía.
- **Contenedores y recorte (`clip_children = true`):** si haces una entidad UI hija de otra y activas `clip_children = true` en el padre, todo lo que sobresalga del rectángulo padre quedará recortado tanto visualmente como en los clics (ideal para listas desplazables).

## 5. Diseño responsivo (`anchor` y `dock`) y teclado

- **Anclajes (`anchor`):** mantienen el elemento pegado a un punto relativo de la ventana o contenedor al cambiar de resolución (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"`, etc.).
- **Acoplamiento (`dock`):** ajusta automáticamente el elemento a un borde (`"top"`, `"bottom"`, `"left"`, `"right"`) o rellena todo el contenedor (`"fill"`).
- **Navegación con teclado:** activa `tab_stop = true` y asigna `tab_index` para recorrer tus controles con Tab / Shift+Tab (disparando `on_focus()` y `on_blur()`) y activarlos con Enter o Space (disparando `on_click()`).

## 6. Controles rápidos en el Viewport

- **Interruptor global "Mostrar UI":** en la barra superior del Viewport puedes ocultar o mostrar toda la previsualización de UI mientras editas el escenario 3D.
- **Visibilidad individual (Mostrar en Viewport):** cada componente UI tiene su propia casilla para ocultarlo en el editor sin afectar su aparición durante el juego.









Este capítulo es el catálogo completo de las funciones y variables que puedes usar desde los scripts Lua de Zenith Engine. Para cada entrada se indica qué hace y un ejemplo mínimo de uso.

## Ciclo de vida

| Función | Descripción | Ejemplo |
|---|---|---|
| `start()` | Se llama una vez al arrancar el Modo Play. Ideal para inicializar estado. | `function start() isolation(2) end` |
| `on_hover_enter()` | Se llama cuando el cursor entra sobre la entidad (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Se llama cuando el cursor sale de la entidad (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Se llama al pulsar la entidad (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Se llama al soltar la entidad (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Se llama al hacer clic sobre la entidad (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Se llama cuando la entidad recibe el foco (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Se llama cuando la entidad pierde el foco (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Se llama una vez por frame. Usar para movimiento, input y lógica de juego. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Se llama por paso fijo de física (1/60 s). Usar para física y movimiento estable. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Se llama al empezar un contacto sólido. | `function on_collision(other) log.info("golpe") end` |
| `on_collision_exit(other)` | Se llama al terminar un contacto sólido. | `function on_collision_exit(other) log.info("salió") end` |
| `on_trigger(other)` | Se llama al entrar en un disparador. | `function on_trigger(other) log.info("disparador") end` |
| `on_trigger_exit(other)` | Se llama al salir de un disparador. | `function on_trigger_exit(other) log.info("salió del disparador") end` |
| `on_message(message, data)` | Se llama al recibir `entity:send(message, data)`. | `function on_message(message, data) if message == "abrir" then ... end end` |

## Seguridad

| Función | Descripción | Ejemplo |
|---|---|---|
| `isolation(0..4)` | Fija el nivel de entrada: 0 hermético (por defecto), 4 abierto. | `isolation(2)` |
| `reach(0..2)` | Fija el nivel de salida: 0 no interactúa, 1 respeta el isolation del destino, 2 lo ignora. | `reach(1)` |

## Entidad (`entity`)

| Función / propiedad | Descripción | Ejemplo |
|---|---|---|
| `entity.position` | Posición de la entidad (tabla `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotación de la entidad (tabla `{x, y, z}` en grados). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Escala de la entidad (tabla `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Obtiene la referencia al script de otra entidad (según isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Envía un mensaje desacoplado a otra entidad. | `entity:send("abrir", "Palanca")` |

## Física (`physics`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Fija la velocidad lineal. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Devuelve la velocidad actual. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Aplica un impulso instantáneo. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Aplica una fuerza continua. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `audio.play(ruta[, volumen])` | Reproduce una vez (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(ruta[, volumen])` | Reproduce en bucle (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(ruta, posición[, opciones])` | Reproduce en una posición fija del mundo (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(ruta, entidad[, opciones])` | Reproduce una vez ligado a una entidad (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(ruta, entidad[, opciones])` | Reproduce en bucle ligado a una entidad (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Pausa un canal (conserva la posición). | `audio.pause(canal_id)` |
| `audio.resume(id)` | Reanuda un canal pausado. | `audio.resume(canal_id)` |
| `audio.stop(id)` | Detiene un canal. | `audio.stop(canal_id)` |
| `audio.set_volume(id, volumen)` | Cambia el volumen en vivo (0..1). | `audio.set_volume(canal_id, 0.3)` |
| `audio.stop_all()` | Detiene todos los canales. | `audio.stop_all()` |

## Input (`input`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `input.is_key_down(tecla)` | ¿Está la tecla pulsada ahora? Teclas válidas: letras/dígitos sueltos (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(tecla)` | ¿Se pulsó la tecla este frame? Mismas teclas válidas que `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Eje de movimiento (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Desplazamiento del ratón desde el frame anterior. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(boton)` | ¿Está el botón del ratón pulsado? Botones válidos: `"left"` (por defecto), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Captura y bloquea el cursor en el centro de la ventana (`true`, ocultándolo por defecto) o lo libera (`false`). Ideal para cámaras orbitales o FPS. En el editor, pausar con F6 o detener con Esc libera el cursor automáticamente. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Devuelve `true` si el cursor está actualmente capturado. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Muestra (`true`) u oculta (`false`) el puntero del sistema de forma explícita. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Devuelve `true` si el puntero del sistema es visible. | `local vis = input.is_cursor_visible()` |

## Mundo (`world`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `world.find(name)` | Busca una entidad por nombre; devuelve la entidad o `nil`. | `local puerta = world.find("MainDoor")` |

## Variables declarativas de UI (se declaran sin prefijo `ui.` en la cabecera del script)

Estas variables se declaran en el nivel superior del archivo `.lua` (fuera de funciones) **sin** el prefijo `ui.`, por ejemplo `background_color = { r = 0.14, ... }`. Dentro de funciones se leen y escriben con el prefijo `ui.`, por ejemplo `ui.background_color`. Se sincronizan con el Inspector.

| Variable (cabecera) | Acceso en funciones | Descripción |
|---|---|---|
| `visible` | `ui.visible` | Mostrar/ocultar el elemento. |
| `enabled` | `ui.enabled` | Si el elemento recibe input. |
| `position` | `ui.position` | Posición `{ x, y }` en píxeles. |
| `size` | `ui.size` | Tamaño `{ ancho, alto }` en píxeles. |
| `rotation` | `ui.rotation` | Rotación en grados. |
| `layer` | `ui.layer` | Orden de dibujo/interacción (1..∞). |
| `clip_children` | `ui.clip_children` | Recortar el desbordamiento de elementos hijos. |
| `background_color` | `ui.background_color` | Fondo RGBA `{ r, g, b, a }` o `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Color de borde RGBA. |
| `border_width` | `ui.border_width` | Grosor del borde en píxeles. |
| `corner_radius` | `ui.corner_radius` | Radio de redondeo de esquinas en píxeles. |
| `text` | `ui.text` | Contenido de texto. |
| `font_size` | `ui.font_size` | Tamaño de fuente en píxeles. |
| `color` | `ui.color` | Color del texto RGBA. |
| `alignment` | `ui.alignment` | Alineación de texto (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Punto de anclaje (`"top_left"`, `"center"`, ...) o tabla `{ x, y }`. |
| `dock` | `ui.dock` | Borde de acoplamiento (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Si el elemento puede recibir foco con Tab. |
| `tab_index` | `ui.tab_index` | Orden de navegación con Tab. |
| `presence` | `ui.presence` | Presencia del elemento (`"Incidental"` HUD o `"Diegetic"` mundo 3D). |
| `text_key` | `ui.text_key` | Clave de texto localizable. |
| `texture` | `ui.texture` | Ruta de textura. |
| `tint_color` | `ui.tint_color` | Color de tinte (r, g, b, a). |

> En la cabecera del script (fuera de funciones) se declaran sin el prefijo `ui.`: `background_color = { r = 0.14, ... }`. Dentro de los manejadores de eventos (`on_hover_enter`, `on_click`, etc.) se leen y escriben con el prefijo `ui.`: `ui.background_color = { ... }`. Desde otra entidad se usa `entity.ui.background_color`.

## Log (`log`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `log.info(text)` | Mensaje informativo. | `log.info("Hola")` |
| `log.warn(text)` | Advertencia. | `log.warn("Cuidado")` |
| `log.error(text)` | Error. | `log.error("Fallo")` |

## Juego (`game`)

| Función | Descripción | Ejemplo |
|---|---|---|
| `game.quit()` | Pide al editor detener el Modo Play. | `game.quit()` |









Este capítulo es el catálogo completo de las variables y propiedades que puedes leer y modificar desde los scripts Lua de Zenith Engine. Para cada entrada se indica qué es y un ejemplo mínimo de uso.

## Entidad (`entity`)

Los vectores (`position`, `rotation`, `scale`) son tablas Lua `{x, y, z}`, no hay un tipo `Vec3` global. Puedes asignar la tabla completa o modificar cada eje por separado.

| Variable / propiedad | Descripción | Ejemplo |
|---|---|---|
| `entity.name` | Nombre de la entidad (lectura/escritura). | `entity.name = "Jugador"` |
| `entity.id` | Identificador único. | `local id = entity.id` |
| `entity.position` | Posición (lectura/escritura). Soporta tabla completa `{x, y, z}` y modificación por eje individual. | `entity.position = { x = 0, y = 5, z = 0 }` o `entity.position.y = 5` |
| `entity.rotation` | Rotación (lectura/escritura). Soporta tabla completa `{x, y, z}` y modificación por eje individual. | `entity.rotation = { x = 0, y = 90, z = 0 }` o `entity.rotation.y = 90` |
| `entity.scale` | Escala (lectura/escritura). Soporta tabla completa `{x, y, z}` y modificación por eje individual. | `entity.scale = { x = 2, y = 2, z = 2 }` o `entity.scale.x = 2` |
| `entity.world_position` | Posición en espacio mundial (lectura/escritura). Soporta tabla completa `{x, y, z}` y modificación por eje individual. | `entity.world_position = { x = 0, y = 5, z = 0 }` o `entity.world_position.y = 5` |
| `entity.world_rotation` | Rotación en espacio mundial en grados (lectura/escritura). Soporta tabla completa `{x, y, z}` y modificación por eje individual. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` o `entity.world_rotation.y = 90` |
| `entity.world_scale` | Escala en espacio mundial (solo lectura). | `local s = entity.world_scale` |
| `entity.forward` | Vector director frontal normalizado (solo lectura). | `local f = entity.forward` |
| `entity.right` | Vector director derecho normalizado (solo lectura). | `local r = entity.right` |
| `entity.up` | Vector director arriba normalizado (solo lectura). | `local u = entity.up` |
| `entity.collider` | Sub-tabla del componente Collider (lectura/escritura). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Forma de colisión (string). Valores válidos: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Coeficiente de fricción (número). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Rebote (0 = no rebota, 1 = rebote perfecto). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Si el collider es un disparador (detecta solapamiento sin bloquear). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Desplazamiento local `{ x, y, z }` respecto al Transform de la entidad. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Rotación local `[x, y, z]` en grados (Euler, orden YXZ). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Multiplicador de escala local `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Margen vacío alrededor del collider (metros). Por defecto 0.01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Sub-tabla del componente Light. Expone `color`, `intensity` y `range` (el alcance se aplica a luces de punto, focales y de área). | `entity.light.intensity = 2.0` |
| `entity.physics` | Sub-tabla del componente Physics. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Tipo de cuerpo (string). Valores válidos: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Masa en kg (mínimo 0.01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Si se aplica gravedad (booleano). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Si otros cuerpos pueden empujarlo (booleano). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Bloqueo de rotación por eje `[x, y, z]` (array de booleanos). | `entity.physics.freeze_rotation = { false, true, false }` |

## Tiempo (`time`)

| Variable / propiedad | Descripción | Ejemplo |
|---|---|---|
| `time.delta` | Delta del frame en segundos. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Tiempo acumulado desde el inicio del Modo Play. | `log.info(tostring(time.elapsed))` |

## Textura (`entity.texture`)

| Variable / propiedad | Descripción | Ejemplo |
|---|---|---|
| `entity.texture.wrap_mode` | Modo de mapeo de la textura (string). Valores válidos: `"repeat"` y `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | Repetición UV (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | Desplazamiento UV (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | Rotación UV en grados (número). | `entity.texture.uv_rotation = 45` |

Desplazamiento UV animado en `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variable / propiedad | Descripción | Ejemplo |
|---|---|---|
| `entity.ui.presence` | Presencia del elemento UI (string). Valores válidos: `"Incidental"` (HUD) y `"Diegetic"` (mundo 3D). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Texto mostrado (string). | `entity.ui.text = "Hola"` |
| `entity.ui.text_key` | Clave de texto localizable (string). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Ruta de la textura (string). | `entity.ui.texture = "assets/ui/boton.png"` |
| `entity.ui.alignment` | Alineación del texto (string). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Capa de renderizado (número). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Visibilidad (booleano). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Habilitado (booleano). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Color de fondo (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Color del borde (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Color de tinte (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Color principal (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Ancho del borde (número). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Radio de las esquinas (número). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Tamaño de fuente (número). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variable / propiedad | Descripción | Ejemplo |
|---|---|---|
| `entity.transform2d.position` | Posición 2D (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | Tamaño 2D (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotación en grados (número). | `entity.transform2d.rotation = 45` |

> Las variables declarativas de UI (`visible`, `background_color`, `text`, etc.) se declaran sin el prefijo `entity.ui.` en la cabecera de un script UI y están documentadas en el capítulo **Referencia de Funciones Lua** (`## Variables declarativas de UI`).









Una vez que tu juego funciona en el Modo Play del editor, convertirlo en un ejecutable independiente para distribuirlo a otros jugadores toma apenas unos segundos.

## 1. Cómo exportar tu proyecto

1. Abre tu proyecto en el editor visual (`Zenith.exe`, GameDitor).
2. En la barra superior, ve a **Archivo → Exportar…**.
3. Elige una carpeta de destino limpia y confirma la exportación.

**Exportación instantánea:** si tienes `gn-runtime.exe` junto al ejecutable del editor (incluido por defecto en las descargas oficiales), la exportación copia el runtime precompilado y empaqueta tus escenas y recursos en menos de un segundo, sin necesidad de tener Rust ni compiladores instalados en tu equipo.

## 1.1 Configuración del juego (zen.config)

Haz clic en el **icono de engranaje** del editor para abrir el panel de configuración del juego (`zen.config`):

- **Nombre del ejecutable** (`.exe`).
- **Título de la ventana**.
- **Icono** (`.ico`).
- **Modo de ventana:** `Windowed`, `Maximized`, `BorderlessFullscreen` o `Fullscreen`.
- **Resolución** y **escena inicial**.

## 1.2 Asistente de exportación

El nuevo **Asistente de Exportación** permite:

- **Seleccionar las escenas** a incluir en la exportación.
- Elegir el modo de empaquetado:
  - **Empaquetado binario** (`game.zpak`) — por defecto, empaqueta todo en un único binario.
  - **Carpeta abierta** — mantiene `scenes/` y `assets/` como archivos sueltos (útil para mods).

## 1.3 Herramienta CLI `zenith`

Junto al editor se distribuye la herramienta de línea de comandos (`zenith`) para scripting y automatización:

- `zenith create` — crea una nueva entidad.
- `zenith move` — mueve una entidad.
- `zenith rotate` — rota una entidad.
- `zenith scale` — escala una entidad.
- `zenith list` — lista las entidades de una escena.
- `zenith inspect` — inspecciona una entidad o componente.

## 2. Estructura del juego exportado

En la carpeta de destino se generará una estructura limpia y lista para comprimir en `.zip` y compartir:

```text
MiJuegoExportado/
├─ MiJuego.exe          # Ejecutable independiente basado en gn-runtime
├─ game.zenproj         # Configuración del juego (título de ventana, escena inicial)
├─ scenes/
│  └─ main.zen          # Escenas del juego
└─ assets/
   ├─ models/           # Modelos 3D (.glb / .gltf)
   ├─ textures/         # Texturas (.png / .jpg)
   ├─ audio/            # Efectos y música
   └─ scripts/          # Scripts Lua del juego
```

## 3. Distribución y Soporte para Mods

- **Sin dependencias externas:** el jugador final solo necesita hacer doble clic sobre `MiJuego.exe` en cualquier PC compatible con Vulkan 1.3 (sin instaladores adicionales).
- **Compresión automática de texturas:** las texturas se pre-comprimen a BC1 (opacas, 8× menos VRAM) o BC3 (con transparencia, 4× menos VRAM) y se empaquetan como `.ztex` dentro de `game.zpak`, por lo que el juego exportado arranca al instante y usa mucha menos memoria de vídeo.
- **Amigable con los mods:** al mantener `scenes/` y `assets/` en carpetas estándar junto al ejecutable, la comunidad puede modificar niveles, texturas o scripts Lua fácilmente si decides permitirlo.
- **Título de ventana:** al exportar, el título de la ventana del ejecutable independiente toma automáticamente el nombre de la escena inicial (en lugar del nombre interno del proyecto de desarrollo).
- **Interacciones nativas en `gn-runtime`:** todas las interacciones de ratón, la UI 2D/3D y la captura de cursor funcionan de forma nativa en el runtime exportado.