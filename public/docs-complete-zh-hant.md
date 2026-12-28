Zenith Engine 是一個開源、輕量、高效能的 3D 遊戲引擎，從零用 Rust 與 Vulkan 構建，目標明確：讓你做遊戲時不必與引擎搏鬥。它是 **MIT 許可證**下的開源軟件：100% 免費，無版稅，適用於個人與商業項目。

Zenith Engine 沒有拖着幾十年繼承的工具、無盡的菜單或數 GB 不必要的依賴，而是押注於乾淨、直接、可預測的架構，其中每一塊都有明確目的。

## 核心支柱

- **場景與組件 (封裝的 ECS)：** 一切從空實體開始，通過顯式組件 (`Transform`、`MeshRenderer`、`Light`、`Camera`、`UI`、`Script`、`Collider`、`Physics`) 獲得身份。實體可以有父子層級 (`Parent`/`Children`)，名稱在場景內唯一。引擎內部封裝 `hecs`，不在公開 API 中暴露其類型。
- **Lua 5.4 腳本：** 腳本也是組件。要給實體行爲，添加 Script 組件並指向對應的 `.lua` 檔案。從那裏你可以快速、安全地編寫場景與界面邏輯，具備雙向腳本隔離 (`isolation` 與 `reach`)。
- **純 Vulkan 1.3 算繪：** 快速 3D 圖形，帶動態陰影 (最多 8 盞燈，同時 4 盞投射陰影：directional、point、spot、area)、glTF/GLB 模型與集成 2D SDF 管線，針對在 modest 硬件上流暢運行優化。
- **平臺：** Windows x64 (版本 0.9-beta)。Linux 與 Android 計劃在未來版本支持。









## 安裝

Zenith Engine 以即用包形式提供。你無需安裝任何開發工具或編譯任何東西：只需下載、解壓、運行。它是 **MIT 許可證**下的開源軟件 (100% 免費，無版稅，適用於個人與商業項目)。

### 逐步

1. **下載包。** 訪問 [zenithengine.vercel.app](https://zenithengine.vercel.app) (或 GitHub releases 頁面) 並點擊 **下載** 按鈕。將下載一個包含所需全部內容的 `.zip` 檔案。
2. **找到檔案。** 打開保存 `.zip` 的檔案夾 (通常爲下載檔案夾)。
3. **解壓內容。** 右鍵 `.zip` 檔案並選擇解壓選項 (例如「解壓到此處」或「解壓到...」)。將創建一個包含包內容的新檔案夾。
4. **打開新檔案夾。** 進入解壓時創建的檔案夾。
5. **運行 Zenith Engine。** 在該檔案夾中你會找到 `Zenith.exe` 檔案。雙擊它打開引擎。
6. **完成。** Zenith Engine 將打開，你可以開始創建。

> 若 Windows 在運行時顯示安全警告，選擇「更多資訊」→「仍要運行」。

## 最低要求

- **支持 Vulkan 1.3 的 GPU** (驅動需更新)。
- **Windows x64** (版本 0.9-beta)。

> 包是自包含的：無需額外運行時或外部依賴。









在討論 Lua 代碼或物理之前，先熟悉編輯器窗口很有幫助。

## 界面構成 (4 個面板 + 狀態欄)

GameDitor 將窗口固定分爲五個區域：頂部菜單欄、左側層級、右側組件/Inspector、中央 Viewport，以及僅位於 Viewport 下方的 Explorer。底部還有狀態欄。

- **菜單欄 (頂部)：** 應用命令 (檔案等)。
- **層級 (左側)：** 當前場景中活動實體的樹。可跟蹤父子關係、創建實體 (空、檔案夾、相機、UI 實體、立方體、球體、膠囊、平面、燈光) 並重命名或刪除。
- **Explorer (下方，Viewport 之下)：** 項目檔案夾的真實檔案瀏覽器 (`scenes/`、`assets/models/`、`textures/`、`audio/`、`scripts/`)，以及快速創建基本體 prefab (立方體、球體、膠囊、平面)。
- **組件 / Inspector (右側)：** 所選實體的可編輯屬性 (Transform、Mesh、Texture、Collider、Physics、Light、Camera、UI、Script)，帶完整撤銷/重做歷史 (`Ctrl+Z` / `Ctrl+Y`)。
- **Viewport (中央)：** 實時工作區，頂部有切換網格、碰撞與 UI 預覽的開關。

## Viewport 顯示開關

Viewport 頂部欄提供保存在 `game.zenproj` 中的可見性開關：

- **Collisions** — 顯示/隱藏碰撞體 gizmo。
- **UI** — 顯示/隱藏 UI 實體。
- **Logical entities** — 顯示/隱藏不可算繪 (僅邏輯) 的實體。
- **Lighting** — 切換場景光照。
- **Grid** — 顯示/隱藏工作網格。

## 集成控制檯

底部面板在 **Explorer** 與 **Console** 之間切換；進入 Play 模式 (F5) 時自動切換到 Console。Console 有兩個標籤頁：

- **Errors / Logs：** 帶過濾器 (All、Warnings、Errors、Info) 的卡片、搜索框、可展開的棧回溯，以及 **Open in editor** 按鈕，直接跳轉到 `.lua` 檔案中的問題行。
- **Terminal：** 真實的系統終端 (PowerShell / bash)，可直接訪問 `zenith` CLI 可執行檔案。

## Viewport 中的導航與操作

- **自由相機：** 在 Viewport 上按住 `Right-click` (不鬆開) 以捕獲相機。用按鍵移動與改變視角：
  - `W` / `S`：前進 / 後退。
  - `A` / `D`：左移 / 右移。
  - `Space`：上；`Ctrl` 或 `C`：下。
  - `Shift`：更快。
  - 按住右鍵時拖動鼠標旋轉相機。
- **交互式 gizmo：** 世界中的 3D 對象與屏幕上的 2D UI 實體上，gizmo 允許移動、旋轉與縮放。點擊 gizmo 以作用於對應對象。
- **Local / Global space：** Inspector 提供 Local/Global 切換，以在區域或世界空間中編輯子實體；3D gizmo 在相同空間工作。

## Play 模式與即時測試

- **F5 (Play)：** 在編輯器內即時啓動物理、音頻與 Lua 腳本。`F6` 暫停。
- **Esc (Stop)：** 停止 Play 並精確恢復按下 Play 前的場景。
- **Viewport 中的光標控制：** 當腳本調用 `input.set_cursor_locked(true)` 時，點擊 Viewport 內部捕獲光標並控制遊戲相機；按 `Esc` 釋放而不停止模擬。當遊戲不鎖定光標時，它保持自由以與 UI 交互，你仍可在遊戲運行時在 Viewport 內按住右鍵拖動，用自由相機檢視場景。
- **GPU 自動保存 (Edit 模式)：** 在 Edit 模式下，Viewport 在空閒時進入自動 GPU 節約，並在 Inspector、層級或 `zenith` CLI 發生任何更改時即時刷新。

## 集成 Lua 代碼編輯器

項目內的每個 `.lua` 檔案 (例如 `scripts/` 或 `assets/scripts/` 檔案夾) 都在中央區域 (Viewport 旁邊) 以獨立標籤頁打開。

- **代碼標籤頁：** 打開 `.lua` (在 Explorer 中雙擊，或通過層級菜單) 會顯示帶檔案名的標籤頁，若有未保存更改則帶點。標籤頁可通過關閉按鈕關閉。
- **嵌入式編輯器：** 文本用鍵盤編輯 (Tab 插入四個空格，Enter 保持塊縮進)，語法高亮爲 Lua 令牌 (函式、表、數字等) 着色。
- **保存：** `Ctrl+S` 將文檔保存到項目路徑，更新磁盤上的檔案。
- **與 Inspector 同步 (Lua → Inspector/Viewport)：** 在集成代碼編輯器中寫入的更改僅在保存檔案 (`Ctrl+S`) 時應用到 Inspector 與實體變換，避免輸入時的意外更改。
- **與 Inspector 同步 (Inspector/2D Gizmo → Lua)：** 在 Inspector 中修改變數或拖動 2D Gizmo 會更新 `.lua` 檔案並立即自動保存。
- **UI 變換：** 若 `.lua` 定義了 2D UI 實體的變換 (位置、大小、旋轉)，這些字面量會在 Viewport 或 Inspector 中更改變換時自動重寫。









Zenith Engine 的世界不是鬆散對象的集合：你看到的一切都是實體，而每個實體本質上是添加組件的空容器。

## 1. Single-Entity 原則 (ECS)

- 每個實體在場景中都從空開始：不存在單獨的「敵人」「燈光」或「UI 元素」類。差異在於它擁有的組件。
- 標識組件：`Transform` (區域位置、旋轉與縮放)、`MeshRenderer` (mesh + 材質算繪)、`Light` (directional、point、spot、area 光)、`Camera` (場景相機)、`UI` (2D 實體) 和 `Script` (Lua 邏輯)。任意實體都可以添加 `Collider` (碰撞形狀) 與 `Physics` (剛體動力學)。
- 沒有組件時，實體存在但不可見。

## 2. 父子層級與繼承

- 關係通過 `Parent`/`Children` 管理；在編輯器中通過拖拽實體或從層級面板創建層級來建立。
- 當子節點掛到父節點下，其變換在父節點的空間中解釋：子節點自動跟隨父節點的移動、旋轉與縮放。
- 層級拒絕循環與自掛載；`remove_parent` 斷開子節點，`despawn` 遞歸銷燬實體及其後代。
- 檔案夾 (空實體) 幫助組織大型場景並保持樹可讀。
- 實體名稱在場景內嚴格唯一：創建或重命名實體爲已有名稱會被拒絕。
- `Ctrl + D` 複製所選實體 (或檔案夾)，保持原始父級/檔案夾，並使用智能命名：`Plane` → `Plane 2` → `Plane 3`，`Player` → `Player (2)` → `Player (3)`。
- 右鍵檔案夾可直接在其內「重命名」和「創建 prefab」。

## 3. 三個座標空間

- **區域：** 實體自身的變換 (`Transform`)。
- **父子/全域：** 與父節點的組合 (`Global = parent × local`，按拓撲順序，必要時帶父節點逆修正)。
- 簡而言之：父節點的更改會傳播到跟隨它的子節點，因此層級將場景作爲一個整體移動。

## 4. 光照與場景相機

- 燈光有四種類型，可按實體選擇：**directional** (類似太陽的無限光，無衰減，區域空間 -Z 方向)、**point** (從其位置向所有方向發射，帶範圍)、**spot** (區域空間 -Z 周圍的錐體，帶度數的內角/外角加範圍) 和 **area** (區域 XY 平面邊長爲 `size` 的方形發射器，帶範圍)。每個燈光有顏色、強度和 `casts_shadow` 標誌。多個燈光可共存 (最多 8 盞)，其貢獻相加；動態陰影同時工作，但只有 **前 4 盞標記 `casts_shadow` 的燈光** 會投射 shadow map (其餘燈光無陰影)。
- 活動相機 (`Camera`) 定義遊戲開始時玩家看到的內容。
- **第一/第三人稱相機的實用提示：** 將 `Camera` (或空的 pivot 實體) 作爲玩家實體的 **直接子節點**。它會自動繼承玩家的位置與旋轉，從而無需跟隨腳本即可獲得第一/第三人稱相機。調整子節點的區域偏移 (例如眼睛高度 `0, 1.6, 0`) 來微調視圖。

## 5. 場景檔案 (.zen)

- 場景以可讀文本 (JSON) 保存在 `scenes/` 中，因此你可以用任何文本編輯器編輯檔案。
- 一個項目可以包含多個場景，每檔案一個。









組織好實體與層級之後，下一步是爲你的 3D 世界賦予視覺形態。

## 1. 內置基本體

- **Cube、Sphere、Capsule、Plane：** 由引擎從代碼生成的幾何形狀；非常適合幾秒內原型化關卡。
- 它們從「層級」面板創建並分配給 `MeshRenderer` 組件。

## 2. 3D 模型導入 (glTF / GLB)

- 將 `.glb` 或 `.gltf` 檔案放入 `assets/models/`。
- 將模型分配給實體的 `MeshRenderer` 組件。
- 一個模型可以包含多個基本體 (mesh)；全部都會在實體中實例化。
- glTF 約定：右手座標系、`Y` 向上、UV 原點在左上。

## 3. 紋理與 VRAM 管理 (Texture)

- 將圖片 (`.png`、`.jpg`) 應用到 mesh 的材質 (其 `Texture` 組件)。
- 嵌入在 `.glb` 中的紋理也會被加載。
- 紋理管理按內容 (哈希) 進行：如果 100 個對象共享同一紋理，它只會在 VRAM 中加載一次。
- **高級 UV 映射：** Inspector 提供按紋理的 UV 控制:
  - **映射模式：** `Repeat` 或 `Clamp`。
  - **Tiling (U/V)：** 每個軸上的重複次數。
  - **Offset (U/V)：** UV 座標的偏移。
  - **UV 旋轉：** 以度爲單位的旋轉。
- **自動 GPU 壓縮：** 導出時引擎將紋理壓縮爲原生 GPU 塊格式 — **BC1 用於不透明紋理 (VRAM 節省 8×)** 和 **BC3 用於帶透明的紋理 (VRAM 節省 4×)**。Mipmap 會被預生成，結果打包爲 `game.zpak` 內的 `.ztex`，因此 runtime 可直接加載到 VRAM，無需解壓且即時啓動。

## 4. 視覺優化

- 使用合理的紋理尺寸：mipmap 會根據尺寸自動生成 (每維度的 mip 級別)，從而保持高幀率。
- 複用相同的 mesh 和模型 (按內容鍵的加載會去重)。
- 帶陰影的動態燈光 (最多 8 盞燈，同時 4 盞投射陰影) 帶來深度感，而不會產生過高開銷。









一旦世界被實體、模型和紋理填充，下一步就是給它們重量、重力、實體感與接觸檢測。

## 1. Zenith Engine 中物理的工作方式

- 模擬以 **1/60 秒的固定步長** 推進，由 **Rapier 3D** 驅動，重力指向下 (9.81 m/s²)。
- 物理與碰撞體分爲兩個不同的組件：`Collider` (碰撞形狀) 和 `Physics` (剛體動力學)。
- `Collider` 定義形狀；`Physics` 組件定義它如何移動。

## 2. Collider 組件 (碰撞形狀)

- **快速解析形狀：** `Box` (單位立方體)、`Sphere` (單位球)、`Capsule` (直徑 0.5、高度 1.0)、`Mesh` (實體的 mesh、trimesh 或 convex hull) 和 `Plane` (有限 quad)。
- 真實尺寸來自單位形狀乘以 `Transform` 的縮放。
- **關鍵屬性：** `offset` (區域偏移)、`rotation`、`scale` (乘數)、`friction`、`restitution` (彈性) 和 `is_trigger` (不可見的檢測區域)。
- **Trigger：** 檢測重疊而不阻擋移動；適合檢查點、陷阱或目標。

## 3. Physics 組件 (剛體)

- **三種體類型：**
  - `Dynamic`：受重力和力的影響。
  - `Kinematic`：由代碼移動，推動其他物體但不受推動。
  - `Static`：不可動 (地板與牆壁)。
- **物理參數：** `mass` (最小 0.01)、`use_gravity`、`pushable` (若爲 false，`Dynamic` 不會被其他物體推動；僅通過重力或腳本移動) 和 `freeze_rotation` (按軸 X/Y/Z 鎖定，對防止膠囊角色側翻至關重要)。

## 4. Lua 中的接觸事件

- `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)` 和 `on_trigger_exit(other)`。
  - `other` 參數是包含另一實體 **名稱的字符串**，而非完整的實體對象。它沒有 `.name` 也沒有 `:send()`。若需訪問另一實體，請使用 `world.find(other)`。
- 施加力與衝量：`physics.set_velocity`、`physics.apply_impulse`、`physics.apply_force`、`physics.get_velocity`。









遊戲的聲音通過在事件發生時從 Lua 觸發聲音來構建：音樂、音效以及綁定到實體的空間 3D 聲音。

## 1. 按需音頻的哲學

- 在 Zenith Engine 中沒有雜亂層級的音頻實體：聲音是 `assets/audio/` (`.wav`、`.ogg`、`.mp3`) 中的資源，在事件發生時直接從 Lua 觸發。
- 引擎管理混音器、RAM 中的採樣緩存和監聽器；你無需在場景中放置「揚聲器」。採樣從磁盤讀取一次並複用，沒有輸出設備時引擎以靜默模式運行 (不 panic)。
- 監聽器跟隨場景的活動 `Camera` (位置與朝向)，沿相機右軸相距 0.18 m 的兩隻耳朵。

## 2. 2D 音頻 (音樂與全域音效)

- **一次性播放：** `audio.play(path, volume)` 用於按鈕、提示或無位置的音效。
- **循環背景音樂：** `audio.play_loop(path, volume)` 用於持續循環。
- `volume` 可選 (默認 1.0)，並被限制在 0..1。

## 3. 空間 3D 音頻 (位置與實體綁定)

- **距離衰減：** 線性，監聽器處音量 1，最大距離處 0 (默認 25 m)。
- **固定位置：** `audio.play_at(path, position, options)` 在世界座標觸發聲音。
- **綁定到實體：** `audio.play_on(path, entity, options)` (一次性) 和 `audio.loop_on(path, entity, options)` (循環)，適合引擎、火把或腳步聲。聲音會跟隨實體移動。
- `options` 是可選表，包含 `volume` (0..1) 和 `max_dist` (最大可聽距離)。

## 4. 按通道控制

- 每次播放傳回一個不透明的 `id` (在 Play 模式內有效)，用於控制通道。
- `audio.pause(id)`、`audio.resume(id)` (保持位置)、`audio.set_volume(id, volume)` 和 `audio.stop(id)`。
- `audio.stop_all()` 一次性停止所有通道。
- 在 Play 模式的全域暫停 (`F6`) 期間，音頻也會暫停，並在 play 恢復時恢復。









每個實體的 `Script` 組件都在獨立的虛擬機中執行自己的 Lua 5.4 代碼。這樣，一個 `.lua` 檔案不會意外與另一個衝突，且各自擁有自己的環境與狀態。

## 1. 執行架構

- 每個 `Script` 擁有 **自己的 Lua 5.4 虛擬機**：`.lua` 檔案之間零意外衝突。
- 腳本僅在 **Play 模式** (F5) 下運行：按 Esc (Stop) 會恢復場景並銷燬機器。

## 2. 執行流程 (生命週期)

- **`start()`：** Play 模式開始時調用一次。適合初始化狀態。
- **`update(dt)`：** 每幀調用一次。用於移動、輸入與遊戲邏輯。
- **`fixed_update(dt)`：** 每個固定物理步 (1/60 秒) 調用。用於物理與穩定移動。
- **事件：** `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)`、`on_trigger_exit(other)`、`on_message(message, data)`，以及 UI 事件 (`on_click` 等)。

## 3. Inspector 中的公開變數

- 腳本的公開變數 (頂部的數值、布爾與字符串字段) 會被自動檢測並顯示在 Inspector 中。
- 可以在不觸碰代碼的情況下從編輯器調節：例如 `velocidad = 5.0` 或 `activo = true`。
- 更改在 Play 模式期間實時應用，並記錄在撤銷/重做歷史中。

## 4. 控制實體自身

- 每個腳本都可以訪問 `entity` (其實體) 及其組件：`entity.position`、`entity.rotation`、`entity.scale`、`entity.collider`、`entity.light`、`entity.physics`。
- 還可以訪問 `physics`、`input`、`audio`、`world`、`time`、`log`、`game` 等命名空間。
- 變數與函式的完整目錄請參見 **變數參考** 與 **函式參考** 章節。









在許多遊戲引擎中，任何腳本都可以查找場景中的任意對象並無限制地修改其內部變數。起初看似方便，但在中大型項目中會導致靜默 bug、隱藏依賴和難以維護的代碼。Zenith Engine 從根上用基於最小權限原則的雙向安全模型解決：每個腳本都以完全隔離的黑盒啓動，只允許你明確授權的通信。

## 1. 雙鑰模型

要讓 Script A (發送方) 與 Script B (接收方) 交互，必須滿足兩個獨立條件：

1. **輸出權限 (`reach`，發送方)：** Script A 必須被授權在自身之外查看或行動。
2. **輸入權限 (`isolation`，接收方)：** Script B 必須按該操作所需的級別打開它的門。

若任一方未授予權限，操作會被安全地拒絕，不會破壞遊戲執行。

## 2. 輸入權限：`isolation(0..4)`

`isolation(level)` 函式通常在接收方腳本的 `start()` 內聲明，決定其他腳本能對它做什麼：

| 級別 | 名稱 | 對外部腳本允許的內容 | 推薦用途 |
|---|---|---|---|
| 0 (默認) | 密閉 | 無：沒人能讀取其變數、發送訊息或調用函式。 | 關鍵內部邏輯、玩家控制器、不得被改動的 UI 按鈕。 |
| 1 | 只讀 | 允許從外部讀取其公開變數 (`other.life`)，但阻止任何寫入。 | 只需查詢的傳感器、分數標記、狀態條。 |
| 2 | 訊息 | 允許讀取其變數，並通過 `on_message` 接收 `entity:send(message, data)` 的解耦命令。 | 對事件反應而不暴露內部變數的門、敵人、UI 面板或系統。 |
| 3 | 公開調用 | 允許上述全部，加上直接調用腳本的公開函式 (`other:activate()`)，同時阻止直接變數寫入。 | 音頻管理器、開關、具有受控方法 API 的系統。 |
| 4 | 開放 (讀/寫) | 完全訪問：變數的直接讀寫、訊息與函式調用。 | 調試工具、快速原型或完全可信的輔助組件。 |

> 若腳本未調用 `isolation(...)`，其默認級別始終爲 `0` (密閉)。

## 3. 輸出權限：`reach(0..2)`

`reach(level)` 函式在發送方腳本中聲明，定義它對場景其餘部分的可達範圍：

| 級別 | 名稱 | 對其他實體的行爲 | 推薦用途 |
|---|---|---|---|
| 0 (默認) | 本地 | 只能操作自身實體。任何訪問外部腳本的嘗試都會被拒絕。 | 自治腳本 (硬幣旋轉、移動平臺、視覺效果)。 |
| 1 | 尊重 | 可查找實體 (`world.find`)、讀取腳本、發送訊息、調用函式，始終尊重每個目標的 `isolation`。 | 絕大多數遊戲腳本 (玩家、武器、UI 按鈕、觸發器)。 |
| 2 | 主權 | 忽略目標腳本的 `isolation` 限制，完全訪問場景中的任意實體。 | 主遊戲控制器、過場或調試工具。 |

## 4. 兼容性表 (發送方 vs. 接收方)

此表顯示當帶 `reach` 的腳本根據對方的 `isolation` 嘗試與另一個腳本交互時會發生什麼：

| 發送方請求的動作 | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + 任意 `iso` |
|---|---|---|---|---|---|---|---|
| 獲取引用 (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 讀取公開變數 | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 發送訊息 (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| 調用公開函式 | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| 直接寫入變數 | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. 實踐示例

### 示例 A：通過函式的安全通信 (`isolation(3)` + `reach(1)`)

允許其他腳本停止它，但不讓任何人意外修改其內部音量的音樂管理器：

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

UI 按鈕以乾淨、受控的方式請求停止音樂：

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

### 示例 B：通過訊息的完全解耦 (`isolation(2)`)

當你不希望發送方甚至知道目標 `.lua` 檔案的名稱時，使用帶 `isolation(2)` 的 `send(message, data)`：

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

## 6. 最佳實踐

- 始終從 `isolation(0)` 和 `reach(0)` 開始：僅在真實交互需要時提高級別。
- 優先使用 `isolation(2)` 或 `isolation(3)` 而非 `isolation(4)`：暴露訊息或函式而非直接寫入 (`isolation(4)`)，可保證腳本自身驗證其內部狀態的任何更改。
- 將 `reach(2)` 保留給全域系統：僅在關卡管理器、過場或調試工具中使用。









在 Zenith Engine 中，使用者介面遵循與引擎其餘部分相同的哲學：沒有僵化的類型或預製的「按鈕」「生命條」「面板」小部件在底層隱藏魔法代碼。相反，界面通過結合 UI Entities (UI + Transform2D) 與 Lua 腳本構建，你在其中聲明其視覺外觀、響應式錨定以及點擊、按鍵或焦點時的行爲。

## 1. 如何創建第一個 UI 元素

1. 在層級面板中點擊創建實體並選擇 **UI Entity** (或向空實體添加 UI 與 Transform2D 組件)。
   - 注意：UI 實體嚴格爲 2D，不能與 Mesh、Collider 或 Physics 等 3D 組件混用。
2. 在 Inspector (或直接在 Viewport 拖動 2D Gizmo) 中調整其位置 (X, Y)、大小 (Width, Height) 與旋轉。
3. 附加一個帶 `.lua` 檔案的 Script 組件，在其中定義其視覺屬性與事件。

## 2. 完整示例：從零構建交互式按鈕

要讓一個矩形表現爲懸停變色、點擊執行動作的按鈕，只需在 Lua 中聲明其屬性與事件：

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

> 在事件處理函式內 (`on_hover_enter`、`on_click` 等) 使用 `ui.` 前綴 (`ui.background_color = ...`)。在腳本頭部 (函式外) 無前綴聲明 (`background_color = { ... }`)。

> 索引表 `{ r, g, b, a }` 與命名錶 `{ r = ..., g = ..., b = ..., a = ... }` 均有效；缺失的通道默認爲 `0` (或 `a` 爲 `1`)。

## 3. 存在感：Incidental (HUD) vs Diegetic (3D 世界)

在 UI 組件中你可以選擇界面如何、在哪裏存在：

- **Incidental (默認)：** 直接投影到屏幕的界面 (HUD、菜單、生命標記、庫存)。
  - 即使用 `F6` 暫停 3D 世界也保持活動與可交互。
  - 接收鼠標點擊具有最高優先級。
- **Diegetic：** 作爲 3D 世界內部真實平面投影的界面 (XY、XZ 或 ZY)，適合電腦屏幕、標牌、控制面板或物體上的指示器。
  - 可作爲 3D 實體的子節點，以跟隨其在世界中的位置。
  - 被牆壁與 3D 物體遮擋，通過 3D 射線檢測響應點擊，並在用 `F6` 暫停時與世界一起凍結。

## 4. 層、層級與裁剪 (`clip_children`)

- **層 (`layer`)：** 定義繪製與交互的宏觀順序 (1..∞)。`layer = 2` 的元素始終繪製在上層，並先於 `layer = 1` 的元素捕獲點擊。同層時，層級中更低的元素勝出。
- **容器與裁剪 (`clip_children = true`)：** 若將一個 UI 實體設爲另一個的子節點，並在父節點上啓用 `clip_children = true`，則超出父矩形的部分在視覺與點擊上都會被裁剪 (適合可滾動列表)。

## 5. 響應式設計 (`anchor` 與 `dock`) 與鍵盤

- **錨點 (`anchor`)：** 在分辨率變化時將元素固定到窗口或容器的相對點 (`"top_left"`、`"top_center"`、`"top_right"`、`"center"`、`"bottom_left"`、`"bottom_right"` 等)。
- **停靠 (`dock`)：** 自動將元素調整到某一邊 (`"top"`、`"bottom"`、`"left"`、`"right"`) 或填滿整個容器 (`"fill"`)。
- **鍵盤導航：** 啓用 `tab_stop = true` 並分配 `tab_index`，即可用 Tab / Shift+Tab 遍歷控件 (觸發 `on_focus()` 與 `on_blur()`)，用 Enter 或 Space 激活 (觸發 `on_click()`)。

## 6. Viewport 中的快捷控制

- **全域「Show UI」開關：** 在 Viewport 頂部欄中，編輯 3D 場景時可隱藏或顯示整個 UI 預覽。
- **單獨可見性 (Show in Viewport)：** 每個 UI 組件都有自己的複選框，可在編輯器中隱藏它而不影響遊戲中的外觀。









本章是 Zenith Engine 的 Lua 腳本可用函式與變數的完整目錄。每條目說明其作用並給出最小使用例。

## 生命週期

| 函式 | 說明 | 示例 |
|---|---|---|
| `start()` | Play 模式開始時調用一次。適合初始化狀態。 | `function start() isolation(2) end` |
| `on_hover_enter()` | 光標進入實體時 (UI)。 | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | 光標離開實體時 (UI)。 | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | 實體被按下時 (UI)。 | `function on_pressed() log.info("pressed") end` |
| `on_released()` | 實體被釋放時 (UI)。 | `function on_released() log.info("released") end` |
| `on_click()` | 實體被點擊時 (UI)。 | `function on_click() log.info("click") end` |
| `on_focus()` | 實體獲得焦點時 (UI)。 | `function on_focus() log.info("focus") end` |
| `on_blur()` | 實體失去焦點時 (UI)。 | `function on_blur() log.info("blur") end` |
| `update(dt)` | 每幀調用一次。用於移動、輸入與遊戲邏輯。 | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | 每個固定物理步 (1/60 秒) 調用。用於物理與穩定移動。 | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | 固體接觸開始時。 | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | 固體接觸結束時。 | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | 進入 trigger 時。 | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | 離開 trigger 時。 | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | 收到 `entity:send(message, data)` 時。 | `function on_message(message, data) if message == "open" then ... end end` |

## 安全

| 函式 | 說明 | 示例 |
|---|---|---|
| `isolation(0..4)` | 設置輸入級別：0 密閉 (默認)，4 開放。 | `isolation(2)` |
| `reach(0..2)` | 設置輸出級別：0 不交互，1 尊重目標的 isolation，2 忽略。 | `reach(1)` |

## 實體 (`entity`)

| 函式 / 屬性 | 說明 | 示例 |
|---|---|---|
| `entity.position` | 實體位置 (表 `{x, y, z}`)。 | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | 實體旋轉 (度數表 `{x, y, z}`)。 | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | 實體縮放 (表 `{x, y, z}`)。 | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | 獲取另一腳本的引用 (受 isolation/reach 約束)。 | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | 向另一實體發送解耦訊息。 | `entity:send("open", "Lever")` |

## 物理 (`physics`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `physics.set_velocity(x, y, z)` | 設置線速度。 | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | 傳回當前速度。 | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | 施加瞬時衝量。 | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | 施加持續力。 | `physics.apply_force(0, 0, 10)` |

## 音頻 (`audio`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `audio.play(path[, volume])` | 播放一次 (2D)。 | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | 循環 (2D)。 | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | 在固定世界位置播放 (3D)。 | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | 綁定到實體播放一次 (3D)。 | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | 綁定到實體循環 (3D)。 | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | 暫停通道 (保持位置)。 | `audio.pause(channel_id)` |
| `audio.resume(id)` | 恢復暫停的通道。 | `audio.resume(channel_id)` |
| `audio.stop(id)` | 停止通道。 | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | 實時改變音量 (0..1)。 | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | 停止所有通道。 | `audio.stop_all()` |

## 輸入 (`input`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `input.is_key_down(key)` | 鍵當前是否按下？有效鍵：單個字母/數字 (`"w"`、`"a"`、`"1"`)、`"space"`、`"shift"`、`"control"`/`"ctrl"`、`"up"`/`"arrowup"`、`"down"`/`"arrowdown"`、`"left"`/`"arrowleft"`、`"right"`/`"arrowright"`、`"enter"`/`"return"`、`"escape"`/`"esc"`、`"tab"`、`"backspace"`。 | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | 本幀是否按下該鍵？與 `is_key_down` 相同的有效鍵。 | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | 移動軸 (-1..1)。 | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | 自上一幀以來的鼠標位移。 | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | 鼠標按鈕是否按下？有效按鈕：`"left"` (默認)、`"right"`、`"middle"`。 | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | 將光標鎖定到窗口中心 (`true`，默認隱藏) 或釋放 (`false`)。適合軌道/FPS 相機。在編輯器中，用 F6 暫停或 Esc 停止會自動釋放光標。 | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | 光標當前被捕獲時傳回 `true`。 | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | 顯式顯示 (`true`) 或隱藏 (`false`) 系統指針。 | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | 系統指針可見時傳回 `true`。 | `local vis = input.is_cursor_visible()` |

## 世界 (`world`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `world.find(name)` | 按名稱查找實體；傳回實體或 `nil`。 | `local door = world.find("MainDoor")` |

## UI 聲明式變數 (在腳本頭部不帶 `ui.` 前綴聲明)

這些變數在 `.lua` 檔案的頂層 (函式外) **不帶** `ui.` 前綴聲明，例如 `background_color = { r = 0.14, ... }`。在函式內通過 `ui.` 前綴讀寫，例如 `ui.background_color`。它們與 Inspector 同步。

| 變數 (頭部) | 函式內訪問 | 說明 |
|---|---|---|
| `visible` | `ui.visible` | 顯示/隱藏元素。 |
| `enabled` | `ui.enabled` | 元素是否接收輸入。 |
| `position` | `ui.position` | 位置 `{ x, y }` (像素)。 |
| `size` | `ui.size` | 尺寸 `{ width, height }` (像素)。 |
| `rotation` | `ui.rotation` | 度數旋轉。 |
| `layer` | `ui.layer` | 繪製/交互順序 (1..∞)。 |
| `clip_children` | `ui.clip_children` | 裁剪子元素溢出。 |
| `background_color` | `ui.background_color` | 背景 RGBA `{ r, g, b, a }` 或 `{ r = ..., g = ..., b = ..., a = ... }`，0..1。 |
| `border_color` | `ui.border_color` | 邊框 RGBA。 |
| `border_width` | `ui.border_width` | 邊框厚度 (像素)。 |
| `corner_radius` | `ui.corner_radius` | 圓角半徑 (像素)。 |
| `text` | `ui.text` | 文本內容。 |
| `font_size` | `ui.font_size` | 字號 (像素)。 |
| `color` | `ui.color` | 文本顏色 RGBA。 |
| `alignment` | `ui.alignment` | 文本對齊 (`"center"`、`"left"`、`"right"`)。 |
| `anchor` | `ui.anchor` | 錨點名稱 (`"top_left"`、`"center"`、...) 或表 `{ x, y }`。 |
| `dock` | `ui.dock` | 停靠邊 (`"none"`、`"top"`、`"bottom"`、`"left"`、`"right"`、`"fill"`)。 |
| `tab_stop` | `ui.tab_stop` | 元素是否可通過 Tab 獲得焦點。 |
| `tab_index` | `ui.tab_index` | Tab 導航順序。 |
| `presence` | `ui.presence` | UI 元素的存在感 (`"Incidental"` HUD 或 `"Diegetic"` 3D 世界)。 |
| `text_key` | `ui.text_key` | 可本地化文本鍵。 |
| `texture` | `ui.texture` | 紋理路徑。 |
| `tint_color` | `ui.tint_color` | 着色 (r, g, b, a)。 |

> 在腳本頭部 (函式外) 無 `ui.` 前綴聲明：`background_color = { r = 0.14, ... }`。在事件處理函式內 (`on_hover_enter`、`on_click` 等) 用 `ui.` 前綴讀寫：`ui.background_color = { ... }`。從其他實體使用 `entity.ui.background_color`。

## Log (`log`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `log.info(text)` | 資訊訊息。 | `log.info("Hello")` |
| `log.warn(text)` | 警告。 | `log.warn("Caution")` |
| `log.error(text)` | 錯誤。 | `log.error("Failure")` |

## 遊戲 (`game`)

| 函式 | 說明 | 示例 |
|---|---|---|
| `game.quit()` | 請求編輯器停止 Play 模式。 | `game.quit()` |









本章是 Zenith Engine 的 Lua 腳本可讀寫變數與屬性的完整目錄。每條目說明其含義並給出最小使用例。

## 實體 (`entity`)

向量 (`position`、`rotation`、`scale`) 是 Lua 表 `{x, y, z}`；不存在全域 `Vec3` 類型。你可以賦值整個表或單獨修改各軸。

| 變數 / 屬性 | 說明 | 示例 |
|---|---|---|
| `entity.name` | 實體名稱 (讀/寫)。 | `entity.name = "Player"` |
| `entity.id` | 唯一標識符。 | `local id = entity.id` |
| `entity.position` | 位置 (讀/寫)。支持完整表 `{x, y, z}` 與按軸修改。 | `entity.position = { x = 0, y = 5, z = 0 }` 或 `entity.position.y = 5` |
| `entity.rotation` | 旋轉 (讀/寫)。支持完整表 `{x, y, z}` 與按軸修改。 | `entity.rotation = { x = 0, y = 90, z = 0 }` 或 `entity.rotation.y = 90` |
| `entity.scale` | 縮放 (讀/寫)。支持完整表 `{x, y, z}` 與按軸修改。 | `entity.scale = { x = 2, y = 2, z = 2 }` 或 `entity.scale.x = 2` |
| `entity.world_position` | 世界空間位置 (讀/寫)。支持完整表 `{x, y, z}` 與按軸修改。 | `entity.world_position = { x = 0, y = 5, z = 0 }` 或 `entity.world_position.y = 5` |
| `entity.world_rotation` | 世界空間旋轉 (度，讀/寫)。支持完整表 `{x, y, z}` 與按軸修改。 | `entity.world_rotation = { x = 0, y = 90, z = 0 }` 或 `entity.world_rotation.y = 90` |
| `entity.world_scale` | 世界空間縮放 (只讀)。 | `local s = entity.world_scale` |
| `entity.forward` | 歸一化的 forward 方向向量 (只讀)。 | `local f = entity.forward` |
| `entity.right` | 歸一化的 right 方向向量 (只讀)。 | `local r = entity.right` |
| `entity.up` | 歸一化的 up 方向向量 (只讀)。 | `local u = entity.up` |
| `entity.collider` | Collider 組件的子表 (讀/寫)。 | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | 碰撞形狀 (字符串)。有效值：`"box"`、`"sphere"`、`"capsule"`、`"mesh"`、`"plane"`。 | `entity.collider.shape = "box"` |
| `entity.collider.friction` | 摩擦係數 (數值)。 | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | 彈性 (0 = 無反彈，1 = 完美反彈)。 | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | 碰撞體是否爲 trigger (檢測重疊而不阻擋)。 | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | 相對於實體 Transform 的區域偏移 `{ x, y, z }`。 | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | 區域旋轉 `[x, y, z]` (度，Euler，YXZ 順序)。 | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | 區域縮放乘數 `{ x, y, z }`。 | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | 碰撞體周圍的空邊距 (米)。默認 0.01。 | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Light 組件的子表。暴露 `color`、`intensity` 與 `range` (range 適用於 point、spot、area 燈)。 | `entity.light.intensity = 2.0` |
| `entity.physics` | Physics 組件的子表。 | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | 體類型 (字符串)。有效值：`"dynamic"`、`"static"`、`"kinematic"`。 | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | 質量 (kg，最小 0.01)。 | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | 是否應用重力 (布爾)。 | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | 其他物體能否推動它 (布爾)。 | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | 按軸 `[x, y, z]` 鎖定旋轉 (布爾數組)。 | `entity.physics.freeze_rotation = { false, true, false }` |

## 時間 (`time`)

| 變數 / 屬性 | 說明 | 示例 |
|---|---|---|
| `time.delta` | 幀間隔 (秒)。 | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Play 模式開始以來的累計時間。 | `log.info(tostring(time.elapsed))` |

## 紋理 (`entity.texture`)

| 變數 / 屬性 | 說明 | 示例 |
|---|---|---|
| `entity.texture.wrap_mode` | 紋理映射模式 (字符串)。有效值：`"repeat"` 與 `"clamp"`。 | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV 平鋪 (x, y)。 | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV 偏移 (x, y)。 | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV 旋轉 (度，數值)。 | `entity.texture.uv_rotation = 45` |

`update(dt)` 中的動畫 UV 滾動：

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| 變數 / 屬性 | 說明 | 示例 |
|---|---|---|
| `entity.ui.presence` | UI 元素的存在感 (字符串)。有效值：`"Incidental"` (HUD) 與 `"Diegetic"` (3D 世界)。 | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | 顯示文本 (字符串)。 | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | 可本地化文本鍵 (字符串)。 | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | 紋理路徑 (字符串)。 | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | 文本對齊 (字符串)。 | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | 算繪層 (數值)。 | `entity.ui.layer = 2` |
| `entity.ui.visible` | 可見性 (布爾)。 | `entity.ui.visible = true` |
| `entity.ui.enabled` | 啓用 (布爾)。 | `entity.ui.enabled = false` |
| `entity.ui.background_color` | 背景色 (r, g, b, a)。 | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | 邊框色 (r, g, b, a)。 | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | 着色 (r, g, b, a)。 | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | 主色 (r, g, b, a)。 | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | 邊框寬度 (數值)。 | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | 圓角半徑 (數值)。 | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | 字號 (數值)。 | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| 變數 / 屬性 | 說明 | 示例 |
|---|---|---|
| `entity.transform2d.position` | 2D 位置 (x, y)。 | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D 尺寸 (x, y)。 | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | 度數旋轉 (數值)。 | `entity.transform2d.rotation = 45` |

> UI 聲明式變數 (`visible`、`background_color`、`text` 等) 在 UI 腳本頭部不帶 `entity.ui.` 前綴聲明，記錄在 **Lua 函式參考** 章節 (`## Variables declarativas de UI`)。









一旦遊戲在編輯器的 Play 模式下運行，將其轉爲用於分發的獨立可執行檔案只需幾秒。

## 1. 如何導出項目

1. 在視覺化編輯器 (`Zenith.exe`、GameDitor) 中打開項目。
2. 在頂部欄進入 **File → Export…**。
3. 選擇一個乾淨的目標檔案夾並確認導出。

**即時導出：** 若編輯器可執行檔案旁有 `gn-runtime.exe` (官方下載默認包含)，導出會複製預編譯的 runtime，並在不到一秒內打包你的場景與資源，無需在機器上安裝 Rust 或編譯器。

## 1.1 遊戲配置 (zen.config)

點擊編輯器中的 **齒輪圖標** 打開遊戲配置面板 (`zen.config`)：

- **可執行檔案名** (`.exe`)。
- **窗口標題**。
- **圖標** (`.ico`)。
- **窗口模式：** `Windowed`、`Maximized`、`BorderlessFullscreen` 或 `Fullscreen`。
- **分辨率** 與 **起始場景**。

## 1.2 導出嚮導

新的 **導出嚮導** 允許你：

- **選擇要包含在導出中的場景**。
- 選擇打包模式：
  - **二進制包** (`game.zpak`) — 默認，將所有內容打包爲單個二進制。
  - **開放檔案夾** — 保持 `scenes/` 與 `assets/` 爲鬆散檔案 (適合 mod)。

## 1.3 CLI 工具 `zenith`

隨編輯器提供命令行工具 (`zenith`) 用於腳本與自動化：

- `zenith create` — 創建新實體。
- `zenith move` — 移動實體。
- `zenith rotate` — 旋轉實體。
- `zenith scale` — 縮放實體。
- `zenith list` — 列出場景中的實體。
- `zenith inspect` — 檢查實體或組件。

## 2. 導出遊戲的結構

在目標檔案夾中生成乾淨的結構，可壓縮爲 `.zip` 並分享：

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

## 3. 分發與 Mod 支持

- **無外部依賴：** 最終使用者只需在任何 Vulkan 1.3 兼容 PC 上雙擊 `MyGame.exe` (無需額外安裝程序)。
- **自動紋理壓縮：** 紋理會被預壓縮爲 BC1 (不透明，VRAM 節省 8×) 或 BC3 (透明，VRAM 節省 4×)，並打包爲 `game.zpak` 內的 `.ztex`，因此導出的遊戲即時啓動並使用更少的顯存。
- **Mod 友好：** 在可執行檔案旁以標準檔案夾保留 `scenes/` 與 `assets/`，允許社區在你選擇允許時輕鬆修改關卡、紋理或 Lua 腳本。
- **窗口標題：** 導出時，可執行檔案的窗口標題會自動採用起始場景的名稱 (而不是開發項目的內部名稱)。
- **`gn-runtime` 中的原生交互：** 所有鼠標交互、2D/3D UI 與光標捕獲在導出的 runtime 中原生工作。