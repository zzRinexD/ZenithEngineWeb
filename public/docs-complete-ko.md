Zenith Engine is an open-source, lightweight, high-performance 3D game engine built from scratch in Rust and Vulkan with a clear goal: let you make games without fighting the engine. It is open-source software under the **MIT License**: 100% free, with no royalties, for both personal and commercial projects.

Instead of dragging along decades of inherited tooling, endless menus, or gigabytes of unnecessary dependencies, Zenith Engine bets on a clean, direct, and predictable architecture where every piece has a clear purpose.

## Core pillars

- **Scene and components (ECS encapsulated):** Everything starts empty as an entity and gains identity through explicit components (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`). Entities can have parent-child hierarchy (`Parent`/`Children`) and names are unique per scene. The engine wraps `hecs` internally without exposing its types in the public API.
- **Lua 5.4 scripting:** Scripts are components too. To give an entity behavior, you add a Script component and point it to the corresponding `.lua` file. From there you can write the logic for your scenes and interfaces quickly and safely, with bidirectional script isolation (`isolation` and `reach`).
- **Pure Vulkan 1.3 rendering:** Fast 3D graphics with dynamic shadows (up to 8 lights, 4 casting shadows at once: directional, point, spot and area), glTF/GLB models, and an integrated 2D SDF pipeline, optimized to run smoothly even on modest hardware.
- **Platforms:** Windows x64 (version 0.9-beta). Linux and Android are planned for future versions.









## Installation

Zenith Engine ships as a ready-to-use package. You don't need to install any development tools or compile anything: just download, extract, and run. It is open-source software under the **MIT License** (100% free, no royalties, for personal and commercial projects).

### Step by step

1. **Download the package.** Go to [zenithengine.vercel.app](https://zenithengine.vercel.app) (or to the GitHub releases page) and click the **Download** button. A `.zip` file with everything you need will be downloaded.
2. **Find the file.** Open the folder where the `.zip` was saved (usually the Downloads folder).
3. **Extract the contents.** Right-click the `.zip` file and choose the extract option (for example, "Extract here" or "Extract to..."). A new folder will be created with the package contents.
4. **Open the new folder.** Enter the folder that was created when extracting.
5. **Run Zenith Engine.** Inside that folder you'll find the `Zenith.exe` file. Double-click it to open the engine.
6. **Done.** Zenith Engine will open and you can start creating.

> If Windows shows a security warning when running, choose "More info" → "Run anyway".

## Minimum requirements

- **GPU compatible with Vulkan 1.3** (with an up-to-date driver).
- **Windows x64** (version 0.9-beta).

> The package is self-contained: no additional runtimes or external dependencies are required.









Before we talk about Lua code or physics, it's worth orienting yourself inside the editor window. Here's how the interface is organized, how to move the camera and what each piece does, so you can work without getting lost.

## Anatomy of the interface (4 panels + status bar)

GameDitor distributes the window fixed into five zones: the menu bar on top, the Hierarchy on the left, the Components/Inspector on the right, the Viewport in the center and the Explorer only below the Viewport. At the bottom there is also a status bar.

- **Menu bar (top):** application commands (File, etc.).
- **Hierarchy (left):** the tree of active entities in the current scene. Lets you follow parent-child relations, create entities (empty, folder, camera, UI entity, Cube, Sphere, Capsule, Plane and Light) and rename or delete them.
- **Explorer (bottom, under the Viewport):** real file browser for your project's folders (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`) and quick creation of primitive prefabs (Cube, Sphere, Capsule, Plane).
- **Components / Inspector (right):** editable properties of the selected entity (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script), with the full undo/redo history (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (center):** the live work area, with top toggles to switch grid, collisions and UI preview.

## Viewport display toggles

The top bar of the Viewport exposes visibility switches that persist in `game.zenproj`:

- **Collisions** — show/hide collider gizmos.
- **UI** — show/hide UI entities.
- **Logical entities** — show/hide non-renderable (logic-only) entities.
- **Lighting** — toggle scene lighting.
- **Grid** — show/hide the work grid.

## Integrated console

The bottom panel alternates between **Explorer** and **Console**; it switches to Console automatically when entering Play mode (F5). The Console has two tabs:

- **Errors / Logs:** cards with filters (All, Warnings, Errors, Info), a search box, an expandable stack traceback and an **Open in editor** button that jumps straight to the offending line in the `.lua` file.
- **Terminal:** a real system terminal (PowerShell / bash) with direct access to the `zenith` CLI executable.

## Navigation and manipulation in the Viewport

- **Free camera:** hold `Right-click` over the Viewport (without releasing it) to capture the camera. With the keys you can move and change the viewpoint:
  - `W` / `S`: forward / back.
  - `A` / `D`: move left / right.
  - `Space`: up; `Ctrl` or `C`: down.
  - `Shift`: faster.
  - While the right button is held, drag with the mouse to rotate the camera.

- **Interactive gizmos:** on 3D objects in the world and on 2D UI entities on screen, the gizmos let you move, rotate and scale. Click on a gizmo to act on the corresponding object.
- **Local / Global space:** the Inspector exposes a Local/Global toggle to edit child entities in local or world space; the 3D gizmos operate in the same space.

## Play mode and instant testing

- **F5 (Play):** starts physics, audio and Lua scripts instantly inside the editor. Press `F6` to pause.
- **Esc (Stop):** stops the play and restores the scene exactly as it was before pressing Play.
- **Cursor control in the Viewport:** when a script calls `input.set_cursor_locked(true)`, click inside the Viewport to capture the cursor and control the game camera; press `Esc` to release it without stopping the simulation. When the game does not lock the cursor, it stays free to interact with the UI, and you can still hold right-drag inside the Viewport to inspect the scene with the free camera while the game runs.
- **GPU auto-save (Edit mode):** in Edit mode the Viewport enters automatic GPU savings when idle and refreshes instantly on any change in the Inspector, the Hierarchy or via the `zenith` CLI.

## Integrated Lua code editor

Each `.lua` file in the project (for example, the ones in the `scripts/` or `assets/scripts/` folders) opens in its own tab in the central area, alongside the Viewport.

- **Code tabs:** opening a `.lua` (double-click in the Explorer or via the Hierarchy menu) shows a tab with the file name and a dot if it has unsaved changes. The tab closes with its close button.
- **Embedded editor:** text is edited with the keyboard (Tab inserts four spaces, Enter keeps the block indentation) and syntax highlighting colors Lua tokens (functions, tables, numbers, etc.).
- **Save:** `Ctrl+S` saves the document to its project path, so the file on disk is updated.
- **Sync with the Inspector (Lua → Inspector/Viewport):** changes written in the integrated code editor only apply to the Inspector and to the entity's transform when saving the file (`Ctrl+S`), avoiding accidental changes while you type.
- **Sync with the Inspector (Inspector/2D Gizmo → Lua):** modifying a variable in the Inspector or dragging a 2D Gizmo updates the `.lua` file and saves it automatically instantly.
- **UI transforms:** if a `.lua` defines transforms (position, size and rotation) for 2D UI entities, those literals are rewritten automatically when you change the transform in the Viewport or the Inspector.









A world in Zenith Engine is not a set of loose objects: every thing you see is an entity, and every entity is basically an empty container to which you add components.

## 1. The principle of Single-Entity (ECS)

- Every entity starts empty in the scene: there is no separate class of "enemy", "light" or "UI element". The difference is in the components it has.
- The identity components are: `Transform` (local position, rotation and scale), `MeshRenderer` (mesh + material rendering), `Light` (directional, point, spot or area light), `Camera` (scene camera), `UI` (2D entity) and `Script` (Lua logic). A `Collider` (collision shape) and `Physics` (rigid body dynamics) can be added to any entity.
- Without components, the entity exists but does nothing visible.

## 2. Parent-Child Hierarchy and Inheritance

- Relations are managed with `Parent`/`Children`; in the editor they are created by dragging entities or creating hierarchy from the Hierarchy panel.
- When a child is parented to a parent, its transforms are interpreted in the parent's space: children follow their parent's movement, rotation and scale automatically.
- The hierarchy rejects cycles and self-parenting; `remove_parent` detaches the child, and `despawn` recursively destroys the entity and its descendants.
- Folders (empty entities) help organize large scenes and keep the tree readable.
- Entity names are strictly unique within a scene: creating or renaming an entity to an existing name is rejected.
- `Ctrl + D` duplicates the selected entity (or folder) keeping its original parent/folder, with smart naming: `Plane` → `Plane 2` → `Plane 3`, and `Player` → `Player (2)` → `Player (3)`.
- Right-clicking a folder offers Rename and Create prefab directly inside it.

## 3. The three coordinate spaces

- **Local:** the entity's own transform (`Transform`).
- **Parental/global:** the composition with the parent (`Global = parent × local`, in topological order, with a parent-inverse correction when needed).
- In short: changes in a parent propagate to the children that follow it, so the hierarchy moves the scene as one piece.

## 4. Lighting and scene cameras

- Lights come in four kinds, selectable per entity: **directional** (infinite sun-like light, no attenuation, direction is -Z in local space), **point** (emits in all directions from its position, with a range), **spot** (cone around -Z in local space, with inner and outer angles in degrees plus a range) and **area** (square emitter of side `size` in the local XY plane, with a range). Each light has color, intensity and a `casts_shadow` flag. Several lights can coexist (up to 8) and their contributions add up; dynamic shadows work simultaneously, but only the **first 4 lights marked with `casts_shadow`** cast a shadow map (the rest light without shadows).
- Active cameras (`Camera`) define what the player sees when starting the game.
- **Practical tip for first/third person cameras:** place the `Camera` (or an empty pivot entity) as a **direct child** of the player entity. It will automatically inherit the player's position and rotation, so you get a first- or third-person camera without writing any follow script. Adjust the child's local offset (for example `0, 1.6, 0` for eye height) to fine-tune the view.

## 5. Scene files (.zen)

- Scenes are saved as readable text (JSON) inside `scenes/`, so you can edit the file with any text editor.
- A single project can contain several scenes, one per file.









After organizing entities and hierarchy, the next step is to give your 3D world visual form.

## 1. Built-in primitives

- **Cube, Sphere, Capsule and Plane:** geometric shapes generated by the engine from code; ideal for prototyping levels in seconds.
- They are created from the Hierarchy and assigned to the `MeshRenderer` component.

## 2. 3D model import (glTF / GLB)

- Place `.glb` or `.gltf` files in `assets/models/`.
- Assign the model to the `MeshRenderer` component of an entity.
- A model can contain several primitives (meshes); all are instantiated in the entity.
- glTF conventions: right-handed, `Y` up, UV origin at the top-left.

## 3. Textures and VRAM management (Texture)

- Apply images (`.png`, `.jpg`) to the material of a mesh (its `Texture` component).
- Textures embedded in a `.glb` are also loaded.
- Texture management is by content (hash): if 100 objects share the same texture, it is loaded only once into VRAM.
- **Advanced UV mapping:** the Inspector exposes per-texture UV controls:
  - **Mapping mode:** `Repeat` or `Clamp`.
  - **Tiling (U/V):** repetition count on each axis.
  - **Offset (U/V):** displacement of the UV coordinates.
  - **UV rotation:** rotation in degrees.
- **Automatic GPU compression:** on export the engine compresses textures to native GPU block formats — **BC1 for opaque textures (8× VRAM savings)** and **BC3 for textures with transparency (4× VRAM savings)**. Mipmaps are pre-generated and the result is packed as `.ztex` inside `game.zpak`, so the runtime loads them directly into VRAM with no decompression and instant startup.

## 4. Visual optimization

- Use reasonable texture sizes: mipmaps are generated automatically from the size (mip levels per dimension), which keeps FPS high.
- Reuse identical meshes and models (content-keyed loading deduplicates).
- Dynamic lights with shadows (up to 8 lights, 4 casting shadows at once) for depth without excessive cost.









Once the world is populated with entities, models and textures, the next step is to give them weight, gravity, solidity and contact detection.

## 1. How physics works in Zenith Engine

- The simulation advances at a **fixed step of 1/60 s**, driven by **Rapier 3D**, with gravity pointing down (9.81 m/s²).
- Physics and colliders are split into two distinct components: `Collider` (the collision shape) and `Physics` (the rigid-body dynamics).
- The `Collider` defines the shape; the `Physics` component defines how it moves.

## 2. The Collider component (collision shapes)

- **Fast analytic shapes:** `Box` (unit cube), `Sphere` (unit sphere), `Capsule` (0.5 diameter and 1.0 height), `Mesh` (entity mesh, trimesh or convex hull) and `Plane` (finite quad).
- The real size comes from multiplying the unit shape by the `Transform` scale.
- **Key properties:** `offset` (local displacement), `rotation`, `scale` (multiplier), `friction`, `restitution` (bounciness) and `is_trigger` (invisible detection zone).
- **Trigger:** detects overlap without blocking movement; ideal for checkpoints, traps or goals.

## 3. The Physics component (rigid bodies)

- **Three body types:**
  - `Dynamic`: affected by gravity and forces.
  - `Kinematic`: moved by code, pushes others without receiving.
  - `Static`: immovable (floors and walls).
- **Physical parameters:** `mass` (minimum 0.01), `use_gravity`, `pushable` (if false, a `Dynamic` is not pushed by others; it only moves by gravity or scripts) and `freeze_rotation` (lock per axis X/Y/Z, vital so the capsule character does not fall sideways).

## 4. Contact events in Lua

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)` and `on_trigger_exit(other)`.
  - The `other` argument is a **string** with the name of the other entity, not a full entity object. It does not have `.name` or `:send()`. Use `world.find(other)` if you need to access the other entity.
- Apply forces and impulses: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









The sound of the game is built by triggering sounds from Lua when events happen: music, effects and spatial 3D sound tied to entities.

## 1. The on-demand audio philosophy

- In Zenith Engine there are no audio entities cluttering the Hierarchy: sounds are resources in `assets/audio/` (`.wav`, `.ogg`, `.mp3`) that are triggered directly from Lua when events happen.
- The engine manages a mixer, a sample cache in RAM and a listener; you don't need to place "speakers" in the scene. Samples are read once from disk and reused, and without an output device the engine runs in silent mode (no panic).
- The listener follows the active `Camera` of the scene (position and orientation), with two ears 0.18 m apart along the camera's right axis.

## 2. 2D Audio (Music and Global Effects)

- **One-shot playback:** `audio.play(path, volume)` for buttons, alerts or positionless effects.
- **Looping background music:** `audio.play_loop(path, volume)` for continuous looping.
- `volume` is optional (defaults to 1.0) and is clamped to 0..1.

## 3. Spatial 3D Audio (Positional and Tied to Entities)

- **Distance attenuation:** linear, with volume 1 at the listener and 0 at the maximum distance (default 25 m).
- **Fixed position:** `audio.play_at(path, position, options)` fires a sound at world coordinates.
- **Tied to an entity:** `audio.play_on(path, entity, options)` (one-shot) and `audio.loop_on(path, entity, options)` (looping), ideal for engines, torches or footsteps. The sound follows the entity as it moves.
- `options` is an optional table with `volume` (0..1) and `max_dist` (maximum audible distance).

## 4. Per-channel control

- Each playback returns an opaque `id` (valid within Play mode) used to control the channel.
- `audio.pause(id)`, `audio.resume(id)` (keeps position), `audio.set_volume(id, volume)` and `audio.stop(id)`.
- `audio.stop_all()` stops all channels at once.
- During the global pause of Play mode (`F6`), audio is also paused and resumes when play resumes.









Each `Script` component of an entity runs its own Lua 5.4 code in an independent virtual machine. This way, one `.lua` file cannot accidentally collide with another, and each has its own environment and state.

## 1. Execution architecture

- Each `Script` has its **own Lua 5.4 virtual machine**: zero accidental collisions between `.lua` files.
- Scripts run only in **Play mode** (F5): pressing Esc (Stop) restores the scene and destroys the machines.

## 2. Execution flow (Lifecycle)

- **`start()`**: called once when Play mode starts. Ideal for initializing state.
- **`update(dt)`**: called once per frame. Use for movement, input and game logic.
- **`fixed_update(dt)`**: called per fixed physics step (1/60 s). Use for physics and stable movement.
- **Events:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, plus UI events (`on_click`, etc.).

## 3. Public variables in the Inspector

- The public variables of a script (top-level number, boolean and string fields) are detected automatically and shown in the Inspector.
- They can be tuned from the editor without touching the code: for example `velocidad = 5.0` or `activo = true`.
- Changes apply live during Play mode and are recorded in the undo/redo history.

## 4. Controlling the entity itself

- Each script has access to `entity` (its entity) and its components: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- Also to namespaces such as `physics`, `input`, `audio`, `world`, `time`, `log` and `game`.
- For the full catalog of variables and functions, see the **Variable Reference** and **Function Reference** chapters.









In many game engines, any script can look up any object in the scene and modify its internal variables without restrictions. At first it seems convenient, but in medium and large projects it causes silent bugs, hidden dependencies and hard-to-maintain code. Zenith Engine solves this at the root with a bidirectional security model based on the principle of least privilege: every script starts completely isolated as a black box and only allows the communication you explicitly authorize.

## 1. The double-key model

For a Script A (emitter) to interact with a Script B (receiver), two independent conditions must hold:

1. **Output permission (`reach` in the emitter):** Script A must be authorized to look at or act outside itself.
2. **Input permission (`isolation` in the receiver):** Script B must open its door to the level required for that operation.

If either side does not grant permission, the operation is rejected safely without breaking the game's execution.

## 2. Input permissions: `isolation(0..4)`

The `isolation(level)` function is normally declared inside `start()` in the receiver script and determines what other scripts can do with it:

| Level | Name | What it allows external scripts | Recommended use |
|---|---|---|---|
| 0 (default) | Hermetic | Nothing: nobody can read its variables, send it messages or call its functions. | Critical internal logic, player controllers, UI buttons that must not be altered. |
| 1 | Read-only | Allows reading its public variables from outside (`other.life`), but blocks any write. | Sensors, score markers, status bars that other scripts only need to query. |
| 2 | Messaging | Allows reading its variables and receiving decoupled orders via `entity:send(message, data)` into `on_message`. | Doors, enemies, UI panels or systems that react to events without exposing their internal variables. |
| 3 | Public invocation | Allows everything above plus calling public functions of the script directly (`other:activate()`), while keeping direct variable writes blocked. | Audio managers, switches, systems with a controlled method API. |
| 4 | Open (read/write) | Full access: direct read and write of variables, messaging and function calls. | Debug tools, rapid prototyping or fully trusted auxiliary components. |

> If a script does not call `isolation(...)`, its default level is always `0` (Hermetic).

## 3. Output permissions: `reach(0..2)`

The `reach(level)` function is declared in the emitter script and defines its reach toward the rest of the scene:

| Level | Name | Behavior toward other entities | Recommended use |
|---|---|---|---|
| 0 (default) | Local | Can only operate on its own entity. Any attempt to access external scripts is denied. | Autonomous scripts (coin rotation, moving platforms, visual effects). |
| 1 | Respectful | Can find entities (`world.find`), read scripts, send messages and call functions, always respecting each destination's `isolation`. | The vast majority of game scripts (player, weapons, UI buttons, triggers). |
| 2 | Sovereign | Ignores the `isolation` restrictions of destination scripts, with full access to any entity in the scene. | Master game controllers, cinematics or debug tools. |

## 4. Compatibility table (emitter vs. receiver)

This table shows what happens when a script with `reach` tries to interact with another script depending on its `isolation`:

| Action requested by the emitter | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + any `iso` |
|---|---|---|---|---|---|---|---|
| Get reference (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Read public variable | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Send message (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| Call public function | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| Write variable directly | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. Practical examples

### Example A: safe communication through functions (`isolation(3)` + `reach(1)`)

A music manager that lets other scripts stop it, but without letting anyone modify its internal volume by accident:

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

A UI button asks to stop the music cleanly and in a controlled way:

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

### Example B: total decoupling through messages (`isolation(2)`)

When you don't want the emitter to even know the name of the destination's `.lua` file, use `send(message, data)` with `isolation(2)`:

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

## 6. Best practices

- Always start with `isolation(0)` and `reach(0)`: only raise the level when a real interaction needs it.
- Prefer `isolation(2)` or `isolation(3)` over `isolation(4)`: exposing messages or functions instead of direct writes (`isolation(4)`) guarantees that the script itself validates any change to its internal state.
- Reserve `reach(2)` for global systems: use it only in level managers, cinematics or debug tools.









In Zenith Engine, user interfaces follow exactly the same philosophy as the rest of the engine: there are no rigid types or prefabricated widgets like "Button", "Health bar" or "Panel" hiding magic code underneath. Instead, an interface is built by combining UI Entities (UI + Transform2D) with a Lua Script where you declare its visual appearance, its responsive anchoring and its behavior on clicks, keys or focus.

## 1. How to create your first UI element

1. In the Hierarchy panel, click create entity and select **UI Entity** (or add the UI and Transform2D components to an empty entity).
   - Note: a UI entity is strictly 2D and cannot be mixed with 3D components like Mesh, Collider or Physics.
2. In the Inspector (or directly dragging the 2D Gizmo in the Viewport), adjust its position (X, Y), size (Width, Height) and rotation.
3. Attach a Script component with a `.lua` file where you define its visual properties and events.

## 2. Complete example: build an interactive button from scratch

For a rectangle to behave like a button that changes color on hover and runs an action on click, just declare its properties and events in Lua:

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

> Inside event handlers (`on_hover_enter`, `on_click`, etc.) use the `ui.` prefix (`ui.background_color = ...`). In the script header (outside functions) declare them without prefix (`background_color = { ... }`).

> Both indexed `{ r, g, b, a }` and named `{ r = ..., g = ..., b = ..., a = ... }` tables are valid; missing channels default to `0` (or `1` for `a`).

## 3. Presence: Incidental (HUD) vs Diegetic (3D World)

In the UI component you can choose how and where the interface exists:

- **Incidental (default):** interface projected directly on screen (HUD, menus, health markers, inventory).
  - Stays active and interactive even when pausing the 3D world with `F6`.
  - Has top priority when receiving mouse clicks.
- **Diegetic:** interface projected as a real plane inside the 3D world (XY, XZ or ZY), ideal for computer screens, signs, control panels or indicators on objects.
  - Can be a child of a 3D entity to follow its position in the world.
  - Is occluded by walls and 3D objects, responds to clicks via 3D raycasting and freezes together with the world when pausing with `F6`.

## 4. Layers, Hierarchy and Clipping (`clip_children`)

- **Layers (`layer`):** defines the macro draw and interaction order (1..∞). An element with `layer = 2` is always drawn on top and captures clicks before one with `layer = 1`. At equal layer, the one lower in the Hierarchy wins.
- **Containers and clipping (`clip_children = true`):** if you make a UI entity a child of another and enable `clip_children = true` on the parent, everything overflowing the parent rectangle is clipped both visually and for clicks (ideal for scrollable lists).

## 5. Responsive design (`anchor` and `dock`) and keyboard

- **Anchors (`anchor`):** keep the element pinned to a relative point of the window or container when resolution changes (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"`, etc.).
- **Docking (`dock`):** automatically adjusts the element to an edge (`"top"`, `"bottom"`, `"left"`, `"right"`) or fills the whole container (`"fill"`).
- **Keyboard navigation:** enable `tab_stop = true` and assign `tab_index` to traverse your controls with Tab / Shift+Tab (firing `on_focus()` and `on_blur()`) and activate them with Enter or Space (firing `on_click()`).

## 6. Quick controls in the Viewport

- **Global "Show UI" toggle:** in the top bar of the Viewport you can hide or show the whole UI preview while editing the 3D scene.
- **Individual visibility (Show in Viewport):** each UI component has its own checkbox to hide it in the editor without affecting its appearance during the game.









This chapter is the complete catalog of the functions and variables you can use from Zenith Engine Lua scripts. Each entry states what it does and a minimal usage example.

## Lifecycle

| Function | Description | Example |
|---|---|---|
| `start()` | Called once when Play mode starts. Ideal for initializing state. | `function start() isolation(2) end` |
| `on_hover_enter()` | Called when the cursor enters the entity (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | Called when the cursor leaves the entity (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | Called when the entity is pressed (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | Called when the entity is released (UI). | `function on_released() log.info("released") end` |
| `on_click()` | Called when the entity is clicked (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | Called when the entity receives focus (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | Called when the entity loses focus (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | Called once per frame. Use for movement, input and game logic. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | Called per fixed physics step (1/60 s). Use for physics and stable movement. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | Called when a solid contact begins. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | Called when a solid contact ends. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | Called when entering a trigger. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | Called when leaving a trigger. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | Called when receiving `entity:send(message, data)`. | `function on_message(message, data) if message == "open" then ... end end` |

## Security

| Function | Description | Example |
|---|---|---|
| `isolation(0..4)` | Sets the input level: 0 hermetic (default), 4 open. | `isolation(2)` |
| `reach(0..2)` | Sets the output level: 0 does not interact, 1 respects the destination's isolation, 2 ignores it. | `reach(1)` |

## Entity (`entity`)

| Function / property | Description | Example |
|---|---|---|
| `entity.position` | Position of the entity (table `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | Rotation of the entity (table `{x, y, z}` in degrees). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | Scale of the entity (table `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | Gets a reference to another script (subject to isolation/reach). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | Sends a decoupled message to another entity. | `entity:send("open", "Lever")` |

## Physics (`physics`)

| Function | Description | Example |
|---|---|---|
| `physics.set_velocity(x, y, z)` | Sets the linear velocity. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | Returns the current velocity. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | Applies an instant impulse. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | Applies a continuous force. | `physics.apply_force(0, 0, 10)` |

## Audio (`audio`)

| Function | Description | Example |
|---|---|---|
| `audio.play(path[, volume])` | Plays once (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | Loops (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | Plays at a fixed world position (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | Plays once tied to an entity (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | Loops tied to an entity (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | Pauses a channel (keeps position). | `audio.pause(channel_id)` |
| `audio.resume(id)` | Resumes a paused channel. | `audio.resume(channel_id)` |
| `audio.stop(id)` | Stops a channel. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | Changes volume live (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | Stops all channels. | `audio.stop_all()` |

## Input (`input`)

| Function | Description | Example |
|---|---|---|
| `input.is_key_down(key)` | Is the key held now? Valid keys: single letters/digits (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | Was the key pressed this frame? Same valid keys as `is_key_down`. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | Movement axis (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | Mouse displacement since last frame. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | Is the mouse button held? Valid buttons: `"left"` (default), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | Locks the cursor to the center of the window (`true`, hidden by default) or releases it (`false`). Ideal for orbital or FPS cameras. In the editor, pausing with F6 or stopping with Esc releases the cursor automatically. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | Returns `true` if the cursor is currently captured. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | Shows (`true`) or hides (`false`) the system pointer explicitly. | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | Returns `true` if the system pointer is visible. | `local vis = input.is_cursor_visible()` |

## World (`world`)

| Function | Description | Example |
|---|---|---|
| `world.find(name)` | Finds an entity by name; returns the entity or `nil`. | `local door = world.find("MainDoor")` |

## UI declarative variables (declared without `ui.` prefix in the script header)

These variables are declared at the top level of the `.lua` file (outside functions) **without** the `ui.` prefix, e.g. `background_color = { r = 0.14, ... }`. Inside functions they are read/write through the `ui.` prefix, e.g. `ui.background_color`. They are synced with the Inspector.

| Variable (header) | Accessed in functions | Description |
|---|---|---|
| `visible` | `ui.visible` | Show/hide the element. |
| `enabled` | `ui.enabled` | Whether the element receives input. |
| `position` | `ui.position` | Position `{ x, y }` in pixels. |
| `size` | `ui.size` | Size `{ width, height }` in pixels. |
| `rotation` | `ui.rotation` | Rotation in degrees. |
| `layer` | `ui.layer` | Draw/interaction order (1..∞). |
| `clip_children` | `ui.clip_children` | Clip overflow of child elements. |
| `background_color` | `ui.background_color` | Background RGBA `{ r, g, b, a }` or `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | Border RGBA. |
| `border_width` | `ui.border_width` | Border thickness in pixels. |
| `corner_radius` | `ui.corner_radius` | Corner rounding radius in pixels. |
| `text` | `ui.text` | Text content. |
| `font_size` | `ui.font_size` | Font size in pixels. |
| `color` | `ui.color` | Text color RGBA. |
| `alignment` | `ui.alignment` | Text alignment (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | Anchor point name (`"top_left"`, `"center"`, ...) or `{ x, y }` table. |
| `dock` | `ui.dock` | Dock edge (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Whether the element can receive Tab focus. |
| `tab_index` | `ui.tab_index` | Tab navigation order. |
| `presence` | `ui.presence` | Presence of the UI element (`"Incidental"` HUD or `"Diegetic"` 3D world). |
| `text_key` | `ui.text_key` | Localizable text key. |
| `texture` | `ui.texture` | Texture path. |
| `tint_color` | `ui.tint_color` | Tint color (r, g, b, a). |

> In the script header (outside functions) declare them without the `ui.` prefix: `background_color = { r = 0.14, ... }`. Inside event handlers (`on_hover_enter`, `on_click`, etc.) read/write them with the `ui.` prefix: `ui.background_color = { ... }`. From another entity use `entity.ui.background_color`.

## Log (`log`)

| Function | Description | Example |
|---|---|---|
| `log.info(text)` | Informational message. | `log.info("Hello")` |
| `log.warn(text)` | Warning. | `log.warn("Caution")` |
| `log.error(text)` | Error. | `log.error("Failure")` |

## Game (`game`)

| Function | Description | Example |
|---|---|---|
| `game.quit()` | Asks the editor to stop Play mode. | `game.quit()` |









This chapter is the complete catalog of the variables and properties you can read and modify from Zenith Engine Lua scripts. Each entry states what it is and a minimal usage example.

## Entity (`entity`)

Vectors (`position`, `rotation`, `scale`) are Lua tables `{x, y, z}`; there is no global `Vec3` type. You can assign the full table or modify each axis individually.

| Variable / property | Description | Example |
|---|---|---|
| `entity.name` | Entity name (read/write). | `entity.name = "Player"` |
| `entity.id` | Unique identifier. | `local id = entity.id` |
| `entity.position` | Position (read/write). Supports full table `{x, y, z}` and per-axis modification. | `entity.position = { x = 0, y = 5, z = 0 }` or `entity.position.y = 5` |
| `entity.rotation` | Rotation (read/write). Supports full table `{x, y, z}` and per-axis modification. | `entity.rotation = { x = 0, y = 90, z = 0 }` or `entity.rotation.y = 90` |
| `entity.scale` | Scale (read/write). Supports full table `{x, y, z}` and per-axis modification. | `entity.scale = { x = 2, y = 2, z = 2 }` or `entity.scale.x = 2` |
| `entity.world_position` | World-space position (read/write). Supports full table `{x, y, z}` and per-axis modification. | `entity.world_position = { x = 0, y = 5, z = 0 }` or `entity.world_position.y = 5` |
| `entity.world_rotation` | World-space rotation in degrees (read/write). Supports full table `{x, y, z}` and per-axis modification. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` or `entity.world_rotation.y = 90` |
| `entity.world_scale` | World-space scale (read-only). | `local s = entity.world_scale` |
| `entity.forward` | Normalized forward direction vector (read-only). | `local f = entity.forward` |
| `entity.right` | Normalized right direction vector (read-only). | `local r = entity.right` |
| `entity.up` | Normalized up direction vector (read-only). | `local u = entity.up` |
| `entity.collider` | Sub-table of the Collider component (read/write). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | Collision shape (string). Valid values: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | Friction coefficient (number). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | Bounciness (0 = no bounce, 1 = perfect bounce). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | Whether the collider is a trigger (detects overlap without blocking). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | Local offset `{ x, y, z }` relative to the entity Transform. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | Local rotation `[x, y, z]` in degrees (Euler, YXZ order). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | Local scale multiplier `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | Empty margin around the collider (meters). Default 0.01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Sub-table of the Light component. Exposes `color`, `intensity` and `range` (range applies to point, spot and area lights). | `entity.light.intensity = 2.0` |
| `entity.physics` | Sub-table of the Physics component. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | Body type (string). Valid values: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | Mass in kg (minimum 0.01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | Whether gravity applies (boolean). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | Whether other bodies can push this one (boolean). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | Lock rotation per axis `[x, y, z]` (boolean array). | `entity.physics.freeze_rotation = { false, true, false }` |

## Time (`time`)

| Variable / property | Description | Example |
|---|---|---|
| `time.delta` | Frame delta in seconds. | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Accumulated time since Play mode started. | `log.info(tostring(time.elapsed))` |

## Texture (`entity.texture`)

| Variable / property | Description | Example |
|---|---|---|
| `entity.texture.wrap_mode` | Texture mapping mode (string). Valid values: `"repeat"` and `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV tiling (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV offset (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV rotation in degrees (number). | `entity.texture.uv_rotation = 45` |

Animated UV scroll in `update(dt)`:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| Variable / property | Description | Example |
|---|---|---|
| `entity.ui.presence` | Presence of the UI element (string). Valid values: `"Incidental"` (HUD) and `"Diegetic"` (3D world). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | Displayed text (string). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | Localizable text key (string). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | Texture path (string). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | Text alignment (string). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | Render layer (number). | `entity.ui.layer = 2` |
| `entity.ui.visible` | Visibility (boolean). | `entity.ui.visible = true` |
| `entity.ui.enabled` | Enabled (boolean). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | Background color (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | Border color (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | Tint color (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | Main color (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | Border width (number). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | Corner radius (number). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | Font size (number). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| Variable / property | Description | Example |
|---|---|---|
| `entity.transform2d.position` | 2D position (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D size (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | Rotation in degrees (number). | `entity.transform2d.rotation = 45` |

> The declarative UI variables (`visible`, `background_color`, `text`, etc.) are declared without the `entity.ui.` prefix in the header of a UI script and are documented in the **Lua Function Reference** chapter (`## Variables declarativas de UI`).









Once your game works in Play mode in the editor, turning it into a standalone executable for distribution takes just a few seconds.

## 1. How to export your project

1. Open your project in the visual editor (`Zenith.exe`, GameDitor).
2. In the top bar, go to **File → Export…**.
3. Choose a clean destination folder and confirm the export.

**Instant export:** if you have `gn-runtime.exe` next to the editor executable (included by default in official downloads), the export copies the precompiled runtime and packages your scenes and assets in less than a second, without needing Rust or compilers installed on your machine.

## 1.1 Game configuration (zen.config)

Click the **gear icon** in the editor to open the game configuration panel (`zen.config`):

- **Executable name** (`.exe`).
- **Window title**.
- **Icon** (`.ico`).
- **Window mode:** `Windowed`, `Maximized`, `BorderlessFullscreen` or `Fullscreen`.
- **Resolution** and **starting scene**.

## 1.2 Export wizard

The new **Export wizard** lets you:

- **Select scenes** to include in the export.
- Choose the packaging mode:
  - **Binary package** (`game.zpak`) — default, packs everything into a single binary.
  - **Open folder** — keeps `scenes/` and `assets/` as loose files (useful for mods).

## 1.3 CLI tool `zenith`

A command-line tool (`zenith`) ships alongside the editor for scripting and automation:

- `zenith create` — create a new entity.
- `zenith move` — move an entity.
- `zenith rotate` — rotate an entity.
- `zenith scale` — scale an entity.
- `zenith list` — list entities in a scene.
- `zenith inspect` — inspect an entity or component.

## 2. Structure of the exported game

In the destination folder a clean structure is generated, ready to compress into a `.zip` and share:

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

## 3. Distribution and Mod Support

- **No external dependencies:** the end user just needs to double-click `MyGame.exe` on any Vulkan 1.3 compatible PC (no additional installers).
- **Automatic texture compression:** textures are pre-compressed to BC1 (opaque, 8× VRAM savings) or BC3 (transparent, 4× VRAM savings) and packed as `.ztex` inside `game.zpak`, so the exported game starts instantly and uses far less video memory.
- **Mod friendly:** keeping `scenes/` and `assets/` in standard folders next to the executable lets the community modify levels, textures or Lua scripts easily if you choose to allow it.
- **Window title:** when exporting, the executable's window title automatically takes the name of the starting scene (instead of the internal development project name).
- **Native interactions in `gn-runtime`:** all mouse interactions, the 2D/3D UI and cursor capture work natively in the exported runtime.