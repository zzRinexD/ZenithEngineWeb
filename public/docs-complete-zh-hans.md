Zenith Engine 是一个开源、轻量、高性能的 3D 游戏引擎，从零用 Rust 与 Vulkan 构建，目标明确：让你做游戏时不必与引擎搏斗。它是 **MIT 许可证**下的开源软件：100% 免费，无版税，适用于个人与商业项目。

Zenith Engine 没有拖着几十年继承的工具、无尽的菜单或数 GB 不必要的依赖，而是押注于干净、直接、可预测的架构，其中每一块都有明确目的。

## 核心支柱

- **场景与组件 (封装的 ECS)：** 一切从空实体开始，通过显式组件 (`Transform`、`MeshRenderer`、`Light`、`Camera`、`UI`、`Script`、`Collider`、`Physics`) 获得身份。实体可以有父子层级 (`Parent`/`Children`)，名称在场景内唯一。引擎内部封装 `hecs`，不在公开 API 中暴露其类型。
- **Lua 5.4 脚本：** 脚本也是组件。要给实体行为，添加 Script 组件并指向对应的 `.lua` 文件。从那里你可以快速、安全地编写场景与界面逻辑，具备双向脚本隔离 (`isolation` 与 `reach`)。
- **纯 Vulkan 1.3 渲染：** 快速 3D 图形，带动态阴影 (最多 8 盏灯，同时 4 盏投射阴影：directional、point、spot、area)、glTF/GLB 模型与集成 2D SDF 管线，针对在 modest 硬件上流畅运行优化。
- **平台：** Windows x64 (版本 0.9-beta)。Linux 与 Android 计划在未来版本支持。









## 安装

Zenith Engine 以即用包形式提供。你无需安装任何开发工具或编译任何东西：只需下载、解压、运行。它是 **MIT 许可证**下的开源软件 (100% 免费，无版税，适用于个人与商业项目)。

### 逐步

1. **下载包。** 访问 [zenithengine.vercel.app](https://zenithengine.vercel.app) (或 GitHub releases 页面) 并点击 **下载** 按钮。将下载一个包含所需全部内容的 `.zip` 文件。
2. **找到文件。** 打开保存 `.zip` 的文件夹 (通常为下载文件夹)。
3. **解压内容。** 右键 `.zip` 文件并选择解压选项 (例如「解压到此处」或「解压到...」)。将创建一个包含包内容的新文件夹。
4. **打开新文件夹。** 进入解压时创建的文件夹。
5. **运行 Zenith Engine。** 在该文件夹中你会找到 `Zenith.exe` 文件。双击它打开引擎。
6. **完成。** Zenith Engine 将打开，你可以开始创建。

> 若 Windows 在运行时显示安全警告，选择「更多信息」→「仍要运行」。

## 最低要求

- **支持 Vulkan 1.3 的 GPU** (驱动需更新)。
- **Windows x64** (版本 0.9-beta)。

> 包是自包含的：无需额外运行时或外部依赖。









在讨论 Lua 代码或物理之前，先熟悉编辑器窗口很有帮助。

## 界面构成 (4 个面板 + 状态栏)

GameDitor 将窗口固定分为五个区域：顶部菜单栏、左侧层级、右侧组件/Inspector、中央 Viewport，以及仅位于 Viewport 下方的 Explorer。底部还有状态栏。

- **菜单栏 (顶部)：** 应用命令 (文件等)。
- **层级 (左侧)：** 当前场景中活动实体的树。可跟踪父子关系、创建实体 (空、文件夹、相机、UI 实体、立方体、球体、胶囊、平面、灯光) 并重命名或删除。
- **Explorer (下方，Viewport 之下)：** 项目文件夹的真实文件浏览器 (`scenes/`、`assets/models/`、`textures/`、`audio/`、`scripts/`)，以及快速创建基本体 prefab (立方体、球体、胶囊、平面)。
- **组件 / Inspector (右侧)：** 所选实体的可编辑属性 (Transform、Mesh、Texture、Collider、Physics、Light、Camera、UI、Script)，带完整撤销/重做历史 (`Ctrl+Z` / `Ctrl+Y`)。
- **Viewport (中央)：** 实时工作区，顶部有切换网格、碰撞与 UI 预览的开关。

## Viewport 显示开关

Viewport 顶部栏提供保存在 `game.zenproj` 中的可见性开关：

- **Collisions** — 显示/隐藏碰撞体 gizmo。
- **UI** — 显示/隐藏 UI 实体。
- **Logical entities** — 显示/隐藏不可渲染 (仅逻辑) 的实体。
- **Lighting** — 切换场景光照。
- **Grid** — 显示/隐藏工作网格。

## 集成控制台

底部面板在 **Explorer** 与 **Console** 之间切换；进入 Play 模式 (F5) 时自动切换到 Console。Console 有两个标签页：

- **Errors / Logs：** 带过滤器 (All、Warnings、Errors、Info) 的卡片、搜索框、可展开的栈回溯，以及 **Open in editor** 按钮，直接跳转到 `.lua` 文件中的问题行。
- **Terminal：** 真实的系统终端 (PowerShell / bash)，可直接访问 `zenith` CLI 可执行文件。

## Viewport 中的导航与操作

- **自由相机：** 在 Viewport 上按住 `Right-click` (不松开) 以捕获相机。用按键移动与改变视角：
  - `W` / `S`：前进 / 后退。
  - `A` / `D`：左移 / 右移。
  - `Space`：上；`Ctrl` 或 `C`：下。
  - `Shift`：更快。
  - 按住右键时拖动鼠标旋转相机。
- **交互式 gizmo：** 世界中的 3D 对象与屏幕上的 2D UI 实体上，gizmo 允许移动、旋转与缩放。点击 gizmo 以作用于对应对象。
- **Local / Global space：** Inspector 提供 Local/Global 切换，以在局部或世界空间中编辑子实体；3D gizmo 在相同空间工作。

## Play 模式与即时测试

- **F5 (Play)：** 在编辑器内即时启动物理、音频与 Lua 脚本。`F6` 暂停。
- **Esc (Stop)：** 停止 Play 并精确恢复按下 Play 前的场景。
- **Viewport 中的光标控制：** 当脚本调用 `input.set_cursor_locked(true)` 时，点击 Viewport 内部捕获光标并控制游戏相机；按 `Esc` 释放而不停止模拟。当游戏不锁定光标时，它保持自由以与 UI 交互，你仍可在游戏运行时在 Viewport 内按住右键拖动，用自由相机检视场景。
- **GPU 自动保存 (Edit 模式)：** 在 Edit 模式下，Viewport 在空闲时进入自动 GPU 节约，并在 Inspector、层级或 `zenith` CLI 发生任何更改时即时刷新。

## 集成 Lua 代码编辑器

项目内的每个 `.lua` 文件 (例如 `scripts/` 或 `assets/scripts/` 文件夹) 都在中央区域 (Viewport 旁边) 以独立标签页打开。

- **代码标签页：** 打开 `.lua` (在 Explorer 中双击，或通过层级菜单) 会显示带文件名的标签页，若有未保存更改则带点。标签页可通过关闭按钮关闭。
- **嵌入式编辑器：** 文本用键盘编辑 (Tab 插入四个空格，Enter 保持块缩进)，语法高亮为 Lua 令牌 (函数、表、数字等) 着色。
- **保存：** `Ctrl+S` 将文档保存到项目路径，更新磁盘上的文件。
- **与 Inspector 同步 (Lua → Inspector/Viewport)：** 在集成代码编辑器中写入的更改仅在保存文件 (`Ctrl+S`) 时应用到 Inspector 与实体变换，避免输入时的意外更改。
- **与 Inspector 同步 (Inspector/2D Gizmo → Lua)：** 在 Inspector 中修改变量或拖动 2D Gizmo 会更新 `.lua` 文件并立即自动保存。
- **UI 变换：** 若 `.lua` 定义了 2D UI 实体的变换 (位置、大小、旋转)，这些字面量会在 Viewport 或 Inspector 中更改变换时自动重写。









Zenith Engine 的世界不是松散对象的集合：你看到的一切都是实体，而每个实体本质上是添加组件的空容器。

## 1. Single-Entity 原则 (ECS)

- 每个实体在场景中都从空开始：不存在单独的「敌人」「灯光」或「UI 元素」类。差异在于它拥有的组件。
- 标识组件：`Transform` (局部位置、旋转与缩放)、`MeshRenderer` (mesh + 材质渲染)、`Light` (directional、point、spot、area 光)、`Camera` (场景相机)、`UI` (2D 实体) 和 `Script` (Lua 逻辑)。任意实体都可以添加 `Collider` (碰撞形状) 与 `Physics` (刚体动力学)。
- 没有组件时，实体存在但不可见。

## 2. 父子层级与继承

- 关系通过 `Parent`/`Children` 管理；在编辑器中通过拖拽实体或从层级面板创建层级来建立。
- 当子节点挂到父节点下，其变换在父节点的空间中解释：子节点自动跟随父节点的移动、旋转与缩放。
- 层级拒绝循环与自挂载；`remove_parent` 断开子节点，`despawn` 递归销毁实体及其后代。
- 文件夹 (空实体) 帮助组织大型场景并保持树可读。
- 实体名称在场景内严格唯一：创建或重命名实体为已有名称会被拒绝。
- `Ctrl + D` 复制所选实体 (或文件夹)，保持原始父级/文件夹，并使用智能命名：`Plane` → `Plane 2` → `Plane 3`，`Player` → `Player (2)` → `Player (3)`。
- 右键文件夹可直接在其内「重命名」和「创建 prefab」。

## 3. 三个坐标空间

- **局部：** 实体自身的变换 (`Transform`)。
- **父子/全局：** 与父节点的组合 (`Global = parent × local`，按拓扑顺序，必要时带父节点逆修正)。
- 简而言之：父节点的更改会传播到跟随它的子节点，因此层级将场景作为一个整体移动。

## 4. 光照与场景相机

- 灯光有四种类型，可按实体选择：**directional** (类似太阳的无限光，无衰减，局部空间 -Z 方向)、**point** (从其位置向所有方向发射，带范围)、**spot** (局部空间 -Z 周围的锥体，带度数的内角/外角加范围) 和 **area** (局部 XY 平面边长为 `size` 的方形发射器，带范围)。每个灯光有颜色、强度和 `casts_shadow` 标志。多个灯光可共存 (最多 8 盏)，其贡献相加；动态阴影同时工作，但只有 **前 4 盏标记 `casts_shadow` 的灯光** 会投射 shadow map (其余灯光无阴影)。
- 活动相机 (`Camera`) 定义游戏开始时玩家看到的内容。
- **第一/第三人称相机的实用提示：** 将 `Camera` (或空的 pivot 实体) 作为玩家实体的 **直接子节点**。它会自动继承玩家的位置与旋转，从而无需跟随脚本即可获得第一/第三人称相机。调整子节点的局部偏移 (例如眼睛高度 `0, 1.6, 0`) 来微调视图。

## 5. 场景文件 (.zen)

- 场景以可读文本 (JSON) 保存在 `scenes/` 中，因此你可以用任何文本编辑器编辑文件。
- 一个项目可以包含多个场景，每文件一个。









组织好实体与层级之后，下一步是为你的 3D 世界赋予视觉形态。

## 1. 内置基本体

- **Cube、Sphere、Capsule、Plane：** 由引擎从代码生成的几何形状；非常适合几秒内原型化关卡。
- 它们从「层级」面板创建并分配给 `MeshRenderer` 组件。

## 2. 3D 模型导入 (glTF / GLB)

- 将 `.glb` 或 `.gltf` 文件放入 `assets/models/`。
- 将模型分配给实体的 `MeshRenderer` 组件。
- 一个模型可以包含多个基本体 (mesh)；全部都会在实体中实例化。
- glTF 约定：右手坐标系、`Y` 向上、UV 原点在左上。

## 3. 纹理与 VRAM 管理 (Texture)

- 将图片 (`.png`、`.jpg`) 应用到 mesh 的材质 (其 `Texture` 组件)。
- 嵌入在 `.glb` 中的纹理也会被加载。
- 纹理管理按内容 (哈希) 进行：如果 100 个对象共享同一纹理，它只会在 VRAM 中加载一次。
- **高级 UV 映射：** Inspector 提供按纹理的 UV 控制:
  - **映射模式：** `Repeat` 或 `Clamp`。
  - **Tiling (U/V)：** 每个轴上的重复次数。
  - **Offset (U/V)：** UV 坐标的偏移。
  - **UV 旋转：** 以度为单位的旋转。
- **自动 GPU 压缩：** 导出时引擎将纹理压缩为原生 GPU 块格式 — **BC1 用于不透明纹理 (VRAM 节省 8×)** 和 **BC3 用于带透明的纹理 (VRAM 节省 4×)**。Mipmap 会被预生成，结果打包为 `game.zpak` 内的 `.ztex`，因此 runtime 可直接加载到 VRAM，无需解压且即时启动。

## 4. 视觉优化

- 使用合理的纹理尺寸：mipmap 会根据尺寸自动生成 (每维度的 mip 级别)，从而保持高帧率。
- 复用相同的 mesh 和模型 (按内容键的加载会去重)。
- 带阴影的动态灯光 (最多 8 盏灯，同时 4 盏投射阴影) 带来深度感，而不会产生过高开销。









一旦世界被实体、模型和纹理填充，下一步就是给它们重量、重力、实体感与接触检测。

## 1. Zenith Engine 中物理的工作方式

- 模拟以 **1/60 秒的固定步长** 推进，由 **Rapier 3D** 驱动，重力指向下 (9.81 m/s²)。
- 物理与碰撞体分为两个不同的组件：`Collider` (碰撞形状) 和 `Physics` (刚体动力学)。
- `Collider` 定义形状；`Physics` 组件定义它如何移动。

## 2. Collider 组件 (碰撞形状)

- **快速解析形状：** `Box` (单位立方体)、`Sphere` (单位球)、`Capsule` (直径 0.5、高度 1.0)、`Mesh` (实体的 mesh、trimesh 或 convex hull) 和 `Plane` (有限 quad)。
- 真实尺寸来自单位形状乘以 `Transform` 的缩放。
- **关键属性：** `offset` (局部偏移)、`rotation`、`scale` (乘数)、`friction`、`restitution` (弹性) 和 `is_trigger` (不可见的检测区域)。
- **Trigger：** 检测重叠而不阻挡移动；适合检查点、陷阱或目标。

## 3. Physics 组件 (刚体)

- **三种体类型：**
  - `Dynamic`：受重力和力的影响。
  - `Kinematic`：由代码移动，推动其他物体但不受推动。
  - `Static`：不可动 (地板与墙壁)。
- **物理参数：** `mass` (最小 0.01)、`use_gravity`、`pushable` (若为 false，`Dynamic` 不会被其他物体推动；仅通过重力或脚本移动) 和 `freeze_rotation` (按轴 X/Y/Z 锁定，对防止胶囊角色侧翻至关重要)。

## 4. Lua 中的接触事件

- `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)` 和 `on_trigger_exit(other)`。
  - `other` 参数是包含另一实体 **名称的字符串**，而非完整的实体对象。它没有 `.name` 也没有 `:send()`。若需访问另一实体，请使用 `world.find(other)`。
- 施加力与冲量：`physics.set_velocity`、`physics.apply_impulse`、`physics.apply_force`、`physics.get_velocity`。









游戏的声音通过在事件发生时从 Lua 触发声音来构建：音乐、音效以及绑定到实体的空间 3D 声音。

## 1. 按需音频的哲学

- 在 Zenith Engine 中没有杂乱层级的音频实体：声音是 `assets/audio/` (`.wav`、`.ogg`、`.mp3`) 中的资源，在事件发生时直接从 Lua 触发。
- 引擎管理混音器、RAM 中的采样缓存和监听器；你无需在场景中放置「扬声器」。采样从磁盘读取一次并复用，没有输出设备时引擎以静默模式运行 (不 panic)。
- 监听器跟随场景的活动 `Camera` (位置与朝向)，沿相机右轴相距 0.18 m 的两只耳朵。

## 2. 2D 音频 (音乐与全局音效)

- **一次性播放：** `audio.play(path, volume)` 用于按钮、提示或无位置的音效。
- **循环背景音乐：** `audio.play_loop(path, volume)` 用于持续循环。
- `volume` 可选 (默认 1.0)，并被限制在 0..1。

## 3. 空间 3D 音频 (位置与实体绑定)

- **距离衰减：** 线性，监听器处音量 1，最大距离处 0 (默认 25 m)。
- **固定位置：** `audio.play_at(path, position, options)` 在世界坐标触发声音。
- **绑定到实体：** `audio.play_on(path, entity, options)` (一次性) 和 `audio.loop_on(path, entity, options)` (循环)，适合引擎、火把或脚步声。声音会跟随实体移动。
- `options` 是可选表，包含 `volume` (0..1) 和 `max_dist` (最大可听距离)。

## 4. 按通道控制

- 每次播放返回一个不透明的 `id` (在 Play 模式内有效)，用于控制通道。
- `audio.pause(id)`、`audio.resume(id)` (保持位置)、`audio.set_volume(id, volume)` 和 `audio.stop(id)`。
- `audio.stop_all()` 一次性停止所有通道。
- 在 Play 模式的全局暂停 (`F6`) 期间，音频也会暂停，并在 play 恢复时恢复。









每个实体的 `Script` 组件都在独立的虚拟机中执行自己的 Lua 5.4 代码。这样，一个 `.lua` 文件不会意外与另一个冲突，且各自拥有自己的环境与状态。

## 1. 执行架构

- 每个 `Script` 拥有 **自己的 Lua 5.4 虚拟机**：`.lua` 文件之间零意外冲突。
- 脚本仅在 **Play 模式** (F5) 下运行：按 Esc (Stop) 会恢复场景并销毁机器。

## 2. 执行流程 (生命周期)

- **`start()`：** Play 模式开始时调用一次。适合初始化状态。
- **`update(dt)`：** 每帧调用一次。用于移动、输入与游戏逻辑。
- **`fixed_update(dt)`：** 每个固定物理步 (1/60 秒) 调用。用于物理与稳定移动。
- **事件：** `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)`、`on_trigger_exit(other)`、`on_message(message, data)`，以及 UI 事件 (`on_click` 等)。

## 3. Inspector 中的公开变量

- 脚本的公开变量 (顶部的数值、布尔与字符串字段) 会被自动检测并显示在 Inspector 中。
- 可以在不触碰代码的情况下从编辑器调节：例如 `velocidad = 5.0` 或 `activo = true`。
- 更改在 Play 模式期间实时应用，并记录在撤销/重做历史中。

## 4. 控制实体自身

- 每个脚本都可以访问 `entity` (其实体) 及其组件：`entity.position`、`entity.rotation`、`entity.scale`、`entity.collider`、`entity.light`、`entity.physics`。
- 还可以访问 `physics`、`input`、`audio`、`world`、`time`、`log`、`game` 等命名空间。
- 变量与函数的完整目录请参见 **变量参考** 与 **函数参考** 章节。









在许多游戏引擎中，任何脚本都可以查找场景中的任意对象并无限制地修改其内部变量。起初看似方便，但在中大型项目中会导致静默 bug、隐藏依赖和难以维护的代码。Zenith Engine 从根上用基于最小权限原则的双向安全模型解决：每个脚本都以完全隔离的黑盒启动，只允许你明确授权的通信。

## 1. 双钥模型

要让 Script A (发送方) 与 Script B (接收方) 交互，必须满足两个独立条件：

1. **输出权限 (`reach`，发送方)：** Script A 必须被授权在自身之外查看或行动。
2. **输入权限 (`isolation`，接收方)：** Script B 必须按该操作所需的级别打开它的门。

若任一方未授予权限，操作会被安全地拒绝，不会破坏游戏执行。

## 2. 输入权限：`isolation(0..4)`

`isolation(level)` 函数通常在接收方脚本的 `start()` 内声明，决定其他脚本能对它做什么：

| 级别 | 名称 | 对外部脚本允许的内容 | 推荐用途 |
|---|---|---|---|
| 0 (默认) | 密闭 | 无：没人能读取其变量、发送消息或调用函数。 | 关键内部逻辑、玩家控制器、不得被改动的 UI 按钮。 |
| 1 | 只读 | 允许从外部读取其公开变量 (`other.life`)，但阻止任何写入。 | 只需查询的传感器、分数标记、状态条。 |
| 2 | 消息 | 允许读取其变量，并通过 `on_message` 接收 `entity:send(message, data)` 的解耦命令。 | 对事件反应而不暴露内部变量的门、敌人、UI 面板或系统。 |
| 3 | 公开调用 | 允许上述全部，加上直接调用脚本的公开函数 (`other:activate()`)，同时阻止直接变量写入。 | 音频管理器、开关、具有受控方法 API 的系统。 |
| 4 | 开放 (读/写) | 完全访问：变量的直接读写、消息与函数调用。 | 调试工具、快速原型或完全可信的辅助组件。 |

> 若脚本未调用 `isolation(...)`，其默认级别始终为 `0` (密闭)。

## 3. 输出权限：`reach(0..2)`

`reach(level)` 函数在发送方脚本中声明，定义它对场景其余部分的可达范围：

| 级别 | 名称 | 对其他实体的行为 | 推荐用途 |
|---|---|---|---|
| 0 (默认) | 本地 | 只能操作自身实体。任何访问外部脚本的尝试都会被拒绝。 | 自治脚本 (硬币旋转、移动平台、视觉效果)。 |
| 1 | 尊重 | 可查找实体 (`world.find`)、读取脚本、发送消息、调用函数，始终尊重每个目标的 `isolation`。 | 绝大多数游戏脚本 (玩家、武器、UI 按钮、触发器)。 |
| 2 | 主权 | 忽略目标脚本的 `isolation` 限制，完全访问场景中的任意实体。 | 主游戏控制器、过场或调试工具。 |

## 4. 兼容性表 (发送方 vs. 接收方)

此表显示当带 `reach` 的脚本根据对方的 `isolation` 尝试与另一个脚本交互时会发生什么：

| 发送方请求的动作 | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + 任意 `iso` |
|---|---|---|---|---|---|---|---|
| 获取引用 (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 读取公开变量 | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 发送消息 (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| 调用公开函数 | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| 直接写入变量 | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. 实践示例

### 示例 A：通过函数的安全通信 (`isolation(3)` + `reach(1)`)

允许其他脚本停止它，但不让任何人意外修改其内部音量的音乐管理器：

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

UI 按钮以干净、受控的方式请求停止音乐：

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

### 示例 B：通过消息的完全解耦 (`isolation(2)`)

当你不希望发送方甚至知道目标 `.lua` 文件的名称时，使用带 `isolation(2)` 的 `send(message, data)`：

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

## 6. 最佳实践

- 始终从 `isolation(0)` 和 `reach(0)` 开始：仅在真实交互需要时提高级别。
- 优先使用 `isolation(2)` 或 `isolation(3)` 而非 `isolation(4)`：暴露消息或函数而非直接写入 (`isolation(4)`)，可保证脚本自身验证其内部状态的任何更改。
- 将 `reach(2)` 保留给全局系统：仅在关卡管理器、过场或调试工具中使用。









在 Zenith Engine 中，用户界面遵循与引擎其余部分相同的哲学：没有僵化的类型或预制的「按钮」「生命条」「面板」小部件在底层隐藏魔法代码。相反，界面通过结合 UI Entities (UI + Transform2D) 与 Lua 脚本构建，你在其中声明其视觉外观、响应式锚定以及点击、按键或焦点时的行为。

## 1. 如何创建第一个 UI 元素

1. 在层级面板中点击创建实体并选择 **UI Entity** (或向空实体添加 UI 与 Transform2D 组件)。
   - 注意：UI 实体严格为 2D，不能与 Mesh、Collider 或 Physics 等 3D 组件混用。
2. 在 Inspector (或直接在 Viewport 拖动 2D Gizmo) 中调整其位置 (X, Y)、大小 (Width, Height) 与旋转。
3. 附加一个带 `.lua` 文件的 Script 组件，在其中定义其视觉属性与事件。

## 2. 完整示例：从零构建交互式按钮

要让一个矩形表现为悬停变色、点击执行动作的按钮，只需在 Lua 中声明其属性与事件：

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

> 在事件处理函数内 (`on_hover_enter`、`on_click` 等) 使用 `ui.` 前缀 (`ui.background_color = ...`)。在脚本头部 (函数外) 无前缀声明 (`background_color = { ... }`)。

> 索引表 `{ r, g, b, a }` 与命名表 `{ r = ..., g = ..., b = ..., a = ... }` 均有效；缺失的通道默认为 `0` (或 `a` 为 `1`)。

## 3. 存在感：Incidental (HUD) vs Diegetic (3D 世界)

在 UI 组件中你可以选择界面如何、在哪里存在：

- **Incidental (默认)：** 直接投影到屏幕的界面 (HUD、菜单、生命标记、库存)。
  - 即使用 `F6` 暂停 3D 世界也保持活动与可交互。
  - 接收鼠标点击具有最高优先级。
- **Diegetic：** 作为 3D 世界内部真实平面投影的界面 (XY、XZ 或 ZY)，适合电脑屏幕、标牌、控制面板或物体上的指示器。
  - 可作为 3D 实体的子节点，以跟随其在世界中的位置。
  - 被墙壁与 3D 物体遮挡，通过 3D 射线检测响应点击，并在用 `F6` 暂停时与世界一起冻结。

## 4. 层、层级与裁剪 (`clip_children`)

- **层 (`layer`)：** 定义绘制与交互的宏观顺序 (1..∞)。`layer = 2` 的元素始终绘制在上层，并先于 `layer = 1` 的元素捕获点击。同层时，层级中更低的元素胜出。
- **容器与裁剪 (`clip_children = true`)：** 若将一个 UI 实体设为另一个的子节点，并在父节点上启用 `clip_children = true`，则超出父矩形的部分在视觉与点击上都会被裁剪 (适合可滚动列表)。

## 5. 响应式设计 (`anchor` 与 `dock`) 与键盘

- **锚点 (`anchor`)：** 在分辨率变化时将元素固定到窗口或容器的相对点 (`"top_left"`、`"top_center"`、`"top_right"`、`"center"`、`"bottom_left"`、`"bottom_right"` 等)。
- **停靠 (`dock`)：** 自动将元素调整到某一边 (`"top"`、`"bottom"`、`"left"`、`"right"`) 或填满整个容器 (`"fill"`)。
- **键盘导航：** 启用 `tab_stop = true` 并分配 `tab_index`，即可用 Tab / Shift+Tab 遍历控件 (触发 `on_focus()` 与 `on_blur()`)，用 Enter 或 Space 激活 (触发 `on_click()`)。

## 6. Viewport 中的快捷控制

- **全局「Show UI」开关：** 在 Viewport 顶部栏中，编辑 3D 场景时可隐藏或显示整个 UI 预览。
- **单独可见性 (Show in Viewport)：** 每个 UI 组件都有自己的复选框，可在编辑器中隐藏它而不影响游戏中的外观。









本章是 Zenith Engine 的 Lua 脚本可用函数与变量的完整目录。每条目说明其作用并给出最小使用例。

## 生命周期

| 函数 | 说明 | 示例 |
|---|---|---|
| `start()` | Play 模式开始时调用一次。适合初始化状态。 | `function start() isolation(2) end` |
| `on_hover_enter()` | 光标进入实体时 (UI)。 | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | 光标离开实体时 (UI)。 | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | 实体被按下时 (UI)。 | `function on_pressed() log.info("pressed") end` |
| `on_released()` | 实体被释放时 (UI)。 | `function on_released() log.info("released") end` |
| `on_click()` | 实体被点击时 (UI)。 | `function on_click() log.info("click") end` |
| `on_focus()` | 实体获得焦点时 (UI)。 | `function on_focus() log.info("focus") end` |
| `on_blur()` | 实体失去焦点时 (UI)。 | `function on_blur() log.info("blur") end` |
| `update(dt)` | 每帧调用一次。用于移动、输入与游戏逻辑。 | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | 每个固定物理步 (1/60 秒) 调用。用于物理与稳定移动。 | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | 固体接触开始时。 | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | 固体接触结束时。 | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | 进入 trigger 时。 | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | 离开 trigger 时。 | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | 收到 `entity:send(message, data)` 时。 | `function on_message(message, data) if message == "open" then ... end end` |

## 安全

| 函数 | 说明 | 示例 |
|---|---|---|
| `isolation(0..4)` | 设置输入级别：0 密闭 (默认)，4 开放。 | `isolation(2)` |
| `reach(0..2)` | 设置输出级别：0 不交互，1 尊重目标的 isolation，2 忽略。 | `reach(1)` |

## 实体 (`entity`)

| 函数 / 属性 | 说明 | 示例 |
|---|---|---|
| `entity.position` | 实体位置 (表 `{x, y, z}`)。 | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | 实体旋转 (度数表 `{x, y, z}`)。 | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | 实体缩放 (表 `{x, y, z}`)。 | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | 获取另一脚本的引用 (受 isolation/reach 约束)。 | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | 向另一实体发送解耦消息。 | `entity:send("open", "Lever")` |

## 物理 (`physics`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `physics.set_velocity(x, y, z)` | 设置线速度。 | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | 返回当前速度。 | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | 施加瞬时冲量。 | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | 施加持续力。 | `physics.apply_force(0, 0, 10)` |

## 音频 (`audio`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `audio.play(path[, volume])` | 播放一次 (2D)。 | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | 循环 (2D)。 | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | 在固定世界位置播放 (3D)。 | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | 绑定到实体播放一次 (3D)。 | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | 绑定到实体循环 (3D)。 | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | 暂停通道 (保持位置)。 | `audio.pause(channel_id)` |
| `audio.resume(id)` | 恢复暂停的通道。 | `audio.resume(channel_id)` |
| `audio.stop(id)` | 停止通道。 | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | 实时改变音量 (0..1)。 | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | 停止所有通道。 | `audio.stop_all()` |

## 输入 (`input`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `input.is_key_down(key)` | 键当前是否按下？有效键：单个字母/数字 (`"w"`、`"a"`、`"1"`)、`"space"`、`"shift"`、`"control"`/`"ctrl"`、`"up"`/`"arrowup"`、`"down"`/`"arrowdown"`、`"left"`/`"arrowleft"`、`"right"`/`"arrowright"`、`"enter"`/`"return"`、`"escape"`/`"esc"`、`"tab"`、`"backspace"`。 | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | 本帧是否按下该键？与 `is_key_down` 相同的有效键。 | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | 移动轴 (-1..1)。 | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | 自上一帧以来的鼠标位移。 | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | 鼠标按钮是否按下？有效按钮：`"left"` (默认)、`"right"`、`"middle"`。 | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | 将光标锁定到窗口中心 (`true`，默认隐藏) 或释放 (`false`)。适合轨道/FPS 相机。在编辑器中，用 F6 暂停或 Esc 停止会自动释放光标。 | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | 光标当前被捕获时返回 `true`。 | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | 显式显示 (`true`) 或隐藏 (`false`) 系统指针。 | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | 系统指针可见时返回 `true`。 | `local vis = input.is_cursor_visible()` |

## 世界 (`world`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `world.find(name)` | 按名称查找实体；返回实体或 `nil`。 | `local door = world.find("MainDoor")` |

## UI 声明式变量 (在脚本头部不带 `ui.` 前缀声明)

这些变量在 `.lua` 文件的顶层 (函数外) **不带** `ui.` 前缀声明，例如 `background_color = { r = 0.14, ... }`。在函数内通过 `ui.` 前缀读写，例如 `ui.background_color`。它们与 Inspector 同步。

| 变量 (头部) | 函数内访问 | 说明 |
|---|---|---|
| `visible` | `ui.visible` | 显示/隐藏元素。 |
| `enabled` | `ui.enabled` | 元素是否接收输入。 |
| `position` | `ui.position` | 位置 `{ x, y }` (像素)。 |
| `size` | `ui.size` | 尺寸 `{ width, height }` (像素)。 |
| `rotation` | `ui.rotation` | 度数旋转。 |
| `layer` | `ui.layer` | 绘制/交互顺序 (1..∞)。 |
| `clip_children` | `ui.clip_children` | 裁剪子元素溢出。 |
| `background_color` | `ui.background_color` | 背景 RGBA `{ r, g, b, a }` 或 `{ r = ..., g = ..., b = ..., a = ... }`，0..1。 |
| `border_color` | `ui.border_color` | 边框 RGBA。 |
| `border_width` | `ui.border_width` | 边框厚度 (像素)。 |
| `corner_radius` | `ui.corner_radius` | 圆角半径 (像素)。 |
| `text` | `ui.text` | 文本内容。 |
| `font_size` | `ui.font_size` | 字号 (像素)。 |
| `color` | `ui.color` | 文本颜色 RGBA。 |
| `alignment` | `ui.alignment` | 文本对齐 (`"center"`、`"left"`、`"right"`)。 |
| `anchor` | `ui.anchor` | 锚点名称 (`"top_left"`、`"center"`、...) 或表 `{ x, y }`。 |
| `dock` | `ui.dock` | 停靠边 (`"none"`、`"top"`、`"bottom"`、`"left"`、`"right"`、`"fill"`)。 |
| `tab_stop` | `ui.tab_stop` | 元素是否可通过 Tab 获得焦点。 |
| `tab_index` | `ui.tab_index` | Tab 导航顺序。 |
| `presence` | `ui.presence` | UI 元素的存在感 (`"Incidental"` HUD 或 `"Diegetic"` 3D 世界)。 |
| `text_key` | `ui.text_key` | 可本地化文本键。 |
| `texture` | `ui.texture` | 纹理路径。 |
| `tint_color` | `ui.tint_color` | 着色 (r, g, b, a)。 |

> 在脚本头部 (函数外) 无 `ui.` 前缀声明：`background_color = { r = 0.14, ... }`。在事件处理函数内 (`on_hover_enter`、`on_click` 等) 用 `ui.` 前缀读写：`ui.background_color = { ... }`。从其他实体使用 `entity.ui.background_color`。

## Log (`log`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `log.info(text)` | 信息消息。 | `log.info("Hello")` |
| `log.warn(text)` | 警告。 | `log.warn("Caution")` |
| `log.error(text)` | 错误。 | `log.error("Failure")` |

## 游戏 (`game`)

| 函数 | 说明 | 示例 |
|---|---|---|
| `game.quit()` | 请求编辑器停止 Play 模式。 | `game.quit()` |









本章是 Zenith Engine 的 Lua 脚本可读写变量与属性的完整目录。每条目说明其含义并给出最小使用例。

## 实体 (`entity`)

向量 (`position`、`rotation`、`scale`) 是 Lua 表 `{x, y, z}`；不存在全局 `Vec3` 类型。你可以赋值整个表或单独修改各轴。

| 变量 / 属性 | 说明 | 示例 |
|---|---|---|
| `entity.name` | 实体名称 (读/写)。 | `entity.name = "Player"` |
| `entity.id` | 唯一标识符。 | `local id = entity.id` |
| `entity.position` | 位置 (读/写)。支持完整表 `{x, y, z}` 与按轴修改。 | `entity.position = { x = 0, y = 5, z = 0 }` 或 `entity.position.y = 5` |
| `entity.rotation` | 旋转 (读/写)。支持完整表 `{x, y, z}` 与按轴修改。 | `entity.rotation = { x = 0, y = 90, z = 0 }` 或 `entity.rotation.y = 90` |
| `entity.scale` | 缩放 (读/写)。支持完整表 `{x, y, z}` 与按轴修改。 | `entity.scale = { x = 2, y = 2, z = 2 }` 或 `entity.scale.x = 2` |
| `entity.world_position` | 世界空间位置 (读/写)。支持完整表 `{x, y, z}` 与按轴修改。 | `entity.world_position = { x = 0, y = 5, z = 0 }` 或 `entity.world_position.y = 5` |
| `entity.world_rotation` | 世界空间旋转 (度，读/写)。支持完整表 `{x, y, z}` 与按轴修改。 | `entity.world_rotation = { x = 0, y = 90, z = 0 }` 或 `entity.world_rotation.y = 90` |
| `entity.world_scale` | 世界空间缩放 (只读)。 | `local s = entity.world_scale` |
| `entity.forward` | 归一化的 forward 方向向量 (只读)。 | `local f = entity.forward` |
| `entity.right` | 归一化的 right 方向向量 (只读)。 | `local r = entity.right` |
| `entity.up` | 归一化的 up 方向向量 (只读)。 | `local u = entity.up` |
| `entity.collider` | Collider 组件的子表 (读/写)。 | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | 碰撞形状 (字符串)。有效值：`"box"`、`"sphere"`、`"capsule"`、`"mesh"`、`"plane"`。 | `entity.collider.shape = "box"` |
| `entity.collider.friction` | 摩擦系数 (数值)。 | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | 弹性 (0 = 无反弹，1 = 完美反弹)。 | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | 碰撞体是否为 trigger (检测重叠而不阻挡)。 | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | 相对于实体 Transform 的局部偏移 `{ x, y, z }`。 | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | 局部旋转 `[x, y, z]` (度，Euler，YXZ 顺序)。 | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | 局部缩放乘数 `{ x, y, z }`。 | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | 碰撞体周围的空边距 (米)。默认 0.01。 | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Light 组件的子表。暴露 `color`、`intensity` 与 `range` (range 适用于 point、spot、area 灯)。 | `entity.light.intensity = 2.0` |
| `entity.physics` | Physics 组件的子表。 | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | 体类型 (字符串)。有效值：`"dynamic"`、`"static"`、`"kinematic"`。 | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | 质量 (kg，最小 0.01)。 | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | 是否应用重力 (布尔)。 | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | 其他物体能否推动它 (布尔)。 | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | 按轴 `[x, y, z]` 锁定旋转 (布尔数组)。 | `entity.physics.freeze_rotation = { false, true, false }` |

## 时间 (`time`)

| 变量 / 属性 | 说明 | 示例 |
|---|---|---|
| `time.delta` | 帧间隔 (秒)。 | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Play 模式开始以来的累计时间。 | `log.info(tostring(time.elapsed))` |

## 纹理 (`entity.texture`)

| 变量 / 属性 | 说明 | 示例 |
|---|---|---|
| `entity.texture.wrap_mode` | 纹理映射模式 (字符串)。有效值：`"repeat"` 与 `"clamp"`。 | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV 平铺 (x, y)。 | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV 偏移 (x, y)。 | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV 旋转 (度，数值)。 | `entity.texture.uv_rotation = 45` |

`update(dt)` 中的动画 UV 滚动：

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| 变量 / 属性 | 说明 | 示例 |
|---|---|---|
| `entity.ui.presence` | UI 元素的存在感 (字符串)。有效值：`"Incidental"` (HUD) 与 `"Diegetic"` (3D 世界)。 | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | 显示文本 (字符串)。 | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | 可本地化文本键 (字符串)。 | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | 纹理路径 (字符串)。 | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | 文本对齐 (字符串)。 | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | 渲染层 (数值)。 | `entity.ui.layer = 2` |
| `entity.ui.visible` | 可见性 (布尔)。 | `entity.ui.visible = true` |
| `entity.ui.enabled` | 启用 (布尔)。 | `entity.ui.enabled = false` |
| `entity.ui.background_color` | 背景色 (r, g, b, a)。 | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | 边框色 (r, g, b, a)。 | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | 着色 (r, g, b, a)。 | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | 主色 (r, g, b, a)。 | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | 边框宽度 (数值)。 | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | 圆角半径 (数值)。 | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | 字号 (数值)。 | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| 变量 / 属性 | 说明 | 示例 |
|---|---|---|
| `entity.transform2d.position` | 2D 位置 (x, y)。 | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D 尺寸 (x, y)。 | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | 度数旋转 (数值)。 | `entity.transform2d.rotation = 45` |

> UI 声明式变量 (`visible`、`background_color`、`text` 等) 在 UI 脚本头部不带 `entity.ui.` 前缀声明，记录在 **Lua 函数参考** 章节 (`## Variables declarativas de UI`)。









一旦游戏在编辑器的 Play 模式下运行，将其转为用于分发的独立可执行文件只需几秒。

## 1. 如何导出项目

1. 在可视化编辑器 (`Zenith.exe`、GameDitor) 中打开项目。
2. 在顶部栏进入 **File → Export…**。
3. 选择一个干净的目标文件夹并确认导出。

**即时导出：** 若编辑器可执行文件旁有 `gn-runtime.exe` (官方下载默认包含)，导出会复制预编译的 runtime，并在不到一秒内打包你的场景与资源，无需在机器上安装 Rust 或编译器。

## 1.1 游戏配置 (zen.config)

点击编辑器中的 **齿轮图标** 打开游戏配置面板 (`zen.config`)：

- **可执行文件名** (`.exe`)。
- **窗口标题**。
- **图标** (`.ico`)。
- **窗口模式：** `Windowed`、`Maximized`、`BorderlessFullscreen` 或 `Fullscreen`。
- **分辨率** 与 **起始场景**。

## 1.2 导出向导

新的 **导出向导** 允许你：

- **选择要包含在导出中的场景**。
- 选择打包模式：
  - **二进制包** (`game.zpak`) — 默认，将所有内容打包为单个二进制。
  - **开放文件夹** — 保持 `scenes/` 与 `assets/` 为松散文件 (适合 mod)。

## 1.3 CLI 工具 `zenith`

随编辑器提供命令行工具 (`zenith`) 用于脚本与自动化：

- `zenith create` — 创建新实体。
- `zenith move` — 移动实体。
- `zenith rotate` — 旋转实体。
- `zenith scale` — 缩放实体。
- `zenith list` — 列出场景中的实体。
- `zenith inspect` — 检查实体或组件。

## 2. 导出游戏的结构

在目标文件夹中生成干净的结构，可压缩为 `.zip` 并分享：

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

## 3. 分发与 Mod 支持

- **无外部依赖：** 最终用户只需在任何 Vulkan 1.3 兼容 PC 上双击 `MyGame.exe` (无需额外安装程序)。
- **自动纹理压缩：** 纹理会被预压缩为 BC1 (不透明，VRAM 节省 8×) 或 BC3 (透明，VRAM 节省 4×)，并打包为 `game.zpak` 内的 `.ztex`，因此导出的游戏即时启动并使用更少的显存。
- **Mod 友好：** 在可执行文件旁以标准文件夹保留 `scenes/` 与 `assets/`，允许社区在你选择允许时轻松修改关卡、纹理或 Lua 脚本。
- **窗口标题：** 导出时，可执行文件的窗口标题会自动采用起始场景的名称 (而不是开发项目的内部名称)。
- **`gn-runtime` 中的原生交互：** 所有鼠标交互、2D/3D UI 与光标捕获在导出的 runtime 中原生工作。