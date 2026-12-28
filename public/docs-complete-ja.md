Zenith Engine は、明確な目標 — エンジンと戦わずにゲームを作れるようにする — をもって Rust と Vulkan でゼロから構築された、オープンソースの軽量・高性能 3D ゲームエンジンです。**MIT ライセンス**のオープンソースソフトウェア: 個人・商用プロジェクトとも 100% 無料、ロイヤリティなし。

何十年もの継承されたツール、終わりのないメニュー、不要な依存のギガバイトを引きずる代わりに、Zenith Engine はすべての部品が明確な目的を持つ、クリーンで直接的、予測可能なアーキテクチャに賭けています。

## コアピラー

- **シーンとコンポーネント (カプセル化された ECS):** すべては空のエンティティとして始まり、明示的なコンポーネント (`Transform`、`MeshRenderer`、`Light`、`Camera`、`UI`、`Script`、`Collider`、`Physics`) を通じてアイデンティティを得ます。エンティティは親子階層 (`Parent`/`Children`) を持つことができ、名前はシーン内で一意です。エンジンは `hecs` を内部でラップし、その型を公開 API に露出しません。
- **Lua 5.4 スクリプティング:** スクリプトもコンポーネントです。エンティティに振る舞いを与えるには、Script コンポーネントを追加し、対応する `.lua` ファイルを指します。そこから、双方向スクリプト隔離 (`isolation` と `reach`) を備えた、シーンとインターフェースのロジックを迅速かつ安全に書けます。
- **純粋な Vulkan 1.3 レンダリング:** ダイナミックシャドウ (最大 8 ライト、同時に 4 つが影を落とす: directional、point、spot、area)、glTF/GLB モデル、統合 2D SDF パイプラインを備えた高速 3D グラフィックス。控えめなハードウェアでも滑らかに動くよう最適化されています。
- **プラットフォーム:** Windows x64 (バージョン 0.9-beta)。Linux と Android は将来のバージョンで予定されています。









## インストール

Zenith Engine はすぐ使えるパッケージとして提供されます。開発ツールをインストールしたりコンパイルしたりする必要はありません: ダウンロードして、展開して、実行するだけです。**MIT ライセンス**のオープンソースソフトウェア (個人・商用プロジェクトとも 100% 無料、ロイヤリティなし)。

### ステップバイステップ

1. **パッケージをダウンロード。** [zenithengine.vercel.app](https://zenithengine.vercel.app) (または GitHub のリリースページ) にアクセスし、**ダウンロード** ボタンをクリックします。必要なものがすべて入った `.zip` ファイルがダウンロードされます。
2. **ファイルを見つける。** `.zip` が保存されたフォルダ (通常はダウンロードフォルダ) を開きます。
3. **内容を展開。** `.zip` ファイルを右クリックし、展開オプション (例: 「ここに展開」または「展開先...」) を選びます。パッケージ内容を含む新しいフォルダが作成されます。
4. **新しいフォルダを開く。** 展開時に作成されたフォルダに入ります。
5. **Zenith Engine を実行。** そのフォルダ内に `Zenith.exe` ファイルがあります。ダブルクリックしてエンジンを開きます。
6. **完了。** Zenith Engine が開き、作成を始められます。

> 実行時に Windows がセキュリティ警告を表示した場合は、「詳細情報」→「実行」を選んでください。

## 最小要件

- **Vulkan 1.3 互換 GPU** (最新ドライバ)。
- **Windows x64** (バージョン 0.9-beta)。

> パッケージは自己完結型です: 追加のランタイムや外部依存は不要です。









Lua コードや物理の話に入る前に、エディタウィンドウ内でオリエンテーションを取っておく価値があります。インターフェースがどう構成されているか、カメラをどう動かすか、各パーツが何をするかをここに示し、迷わず作業できるようにします。

## インターフェースの構成 (4 パネル + ステータスバー)

GameDitor はウィンドウを固定で 5 つのゾーンに分けます: 上部のメニューバー、左の階層、右のコンポーネント/Inspector、中央の Viewport、Viewport の下だけの Explorer。下部にはステータスバーもあります。

- **メニューバー (上):** アプリケーションコマンド (ファイルなど)。
- **階層 (左):** 現在のシーンのアクティブなエンティティのツリー。親子関係の追跡、エンティティの作成 (空、フォルダ、カメラ、UI エンティティ、Cube、Sphere、Capsule、Plane、Light)、リネームや削除ができます。
- **Explorer (下、Viewport の下):** プロジェクトフォルダの実ファイルブラウザ (`scenes/`、`assets/models/`、`textures/`、`audio/`、`scripts/`) と、プリミティブ prefab (Cube、Sphere、Capsule、Plane) のクイック作成。
- **コンポーネント / Inspector (右):** 選択したエンティティの編集可能プロパティ (Transform、Mesh、Texture、Collider、Physics、Light、Camera、UI、Script)。完全な Undo/Redo 履歴 (`Ctrl+Z` / `Ctrl+Y`) 付き。
- **Viewport (中央):** グリッド、衝突、UI プレビューを切り替える上部トグル付きのライブ作業領域。

## Viewport 表示トグル

Viewport の上部バーには `game.zenproj` に永続化される表示スイッチがあります:

- **Collisions** — コライダーギズモの表示/非表示。
- **UI** — UI エンティティの表示/非表示。
- **Logical entities** — 非レンダリング (ロジックのみ) エンティティの表示/非表示。
- **Lighting** — シーン照明の切り替え。
- **Grid** — 作業グリッドの表示/非表示。

## 統合コンソール

下部パネルは **Explorer** と **Console** を切り替えます; Play モード (F5) に入ると自動的に Console に切り替わります。Console には 2 つのタブがあります:

- **Errors / Logs:** フィルタ (All、Warnings、Errors、Info) 付きカード、検索ボックス、展開可能なスタックトレースバック、`.lua` ファイルの問題行へ直接ジャンプする **Open in editor** ボタン。
- **Terminal:** `zenith` CLI 実行ファイルに直接アクセスできる本物のシステムターミナル (PowerShell / bash)。

## Viewport でのナビゲーションと操作

- **フリーカメラ:** Viewport 上で `Right-click` を押し続け (放さない) てカメラをキャプチャします。キーで移動と視点変更ができます:
  - `W` / `S`: 前進 / 後退。
  - `A` / `D`: 左 / 右に移動。
  - `Space`: 上; `Ctrl` または `C`: 下。
  - `Shift`: 高速。
  - 右ボタンを押したままマウスでドラッグしてカメラを回転。
- **インタラクティブギズモ:** ワールド内の 3D オブジェクトと画面上の 2D UI エンティティで、ギズモにより移動、回転、スケールができます。ギズモをクリックして対応オブジェクトに作用します。
- **Local / Global space:** Inspector は子エンティティをローカルまたはワールド空間で編集する Local/Global トグルを提供します; 3D ギズモは同じ空間で動作します。

## Play モードと即時テスト

- **F5 (Play):** エディタ内で物理、オーディオ、Lua スクリプトを即座に開始します。`F6` で一時停止。
- **Esc (Stop):** Play を停止し、Play を押す前とまったく同じ状態にシーンを復元します。
- **Viewport のカーソル制御:** スクリプトが `input.set_cursor_locked(true)` を呼ぶと、Viewport 内をクリックしてカーソルをキャプチャしゲームカメラを制御できます; `Esc` でシミュレーションを止めずに解放できます。ゲームがカーソルをロックしない場合、UI とやり取りできるよう自由なままになり、ゲーム実行中も Viewport 内で右ドラッグを保持してフリーカメラでシーンを検査できます。
- **GPU 自動保存 (Edit モード):** Edit モードでは、Viewport はアイドル時に自動 GPU 節約に入り、Inspector、階層、`zenith` CLI での変更時に即座にリフレッシュします。

## 統合 Lua コードエディタ

プロジェクト内の各 `.lua` ファイル (例: `scripts/` または `assets/scripts/` フォルダ) は、Viewport の隣の中央領域に独自のタブで開きます。

- **コードタブ:** `.lua` を開く (Explorer でダブルクリック、または階層メニュー経由) と、ファイル名と未保存変更がある場合のドット付きタブが表示されます。タブは閉じるボタンで閉じます。
- **埋め込みエディタ:** テキストはキーボードで編集 (Tab は 4 スペースを挿入、Enter はブロックのインデントを保持)、構文ハイライトが Lua トークン (関数、テーブル、数値など) を色付けします。
- **保存:** `Ctrl+S` でドキュメントをプロジェクトパスに保存し、ディスク上のファイルが更新されます。
- **Inspector との同期 (Lua → Inspector/Viewport):** 統合コードエディタで書いた変更は、ファイル保存 (`Ctrl+S`) 時にのみ Inspector とエンティティのトランスフォームに適用され、入力中の誤変更を防ぎます。
- **Inspector との同期 (Inspector/2D ギズモ → Lua):** Inspector での変数変更や 2D ギズモのドラッグは、`.lua` ファイルを更新し即座に自動保存します。
- **UI トランスフォーム:** `.lua` が 2D UI エンティティのトランスフォーム (位置、サイズ、回転) を定義している場合、Viewport や Inspector でトランスフォームを変更するとそれらのリテラルが自動的に書き換えられます。









Zenith Engine の世界はバラバラなオブジェクトの集合ではありません: 見えるものはすべてエンティティであり、各エンティティは本質的にコンポーネントを追加する空のコンテナです。

## 1. Single-Entity 原則 (ECS)

- すべてのエンティティはシーン内で空の状態から始まります: 「敵」「ライト」「UI 要素」といった別クラスは存在しません。違いは持っているコンポーネントにあります。
- 識別コンポーネント: `Transform` (ローカル位置、回転、スケール)、`MeshRenderer` (mesh + マテリアルのレンダリング)、`Light` (directional、point、spot、area ライト)、`Camera` (シーンカメラ)、`UI` (2D エンティティ)、`Script` (Lua ロジック)。任意のエンティティに `Collider` (衝突形状) と `Physics` (剛体ダイナミクス) を追加できます。
- コンポーネントがないと、エンティティは存在しますが何も見えません。

## 2. 親子階層と継承

- 関係は `Parent`/`Children` で管理されます; エディタではエンティティをドラッグするか、階層パネルから階層を作成して作ります。
- 子が親に親子付けされると、そのトランスフォームは親の空間で解釈されます: 子は親の移動、回転、スケールに自動的に追従します。
- 階層はサイクルと自己親子付けを拒否します; `remove_parent` は子を切り離し、`despawn` はエンティティとその子孫を再帰的に破棄します。
- フォルダ (空のエンティティ) は大きなシーンの整理とツリーの可読性維持に役立ちます。
- エンティティ名はシーン内で厳密に一意です: 既存の名前でエンティティを作成またはリネームすることは拒否されます。
- `Ctrl + D` は元の親/フォルダを保って選択したエンティティ (またはフォルダ) を複製し、スマートな命名を行います: `Plane` → `Plane 2` → `Plane 3`、`Player` → `Player (2)` → `Player (3)`。
- フォルダを右クリックすると、その中で直接「名前変更」と「Prefab 作成」ができます。

## 3. 3 つの座標空間

- **ローカル:** エンティティ自身のトランスフォーム (`Transform`)。
- **親/グローバル:** 親との合成 (`Global = parent × local`、トポロジカル順、必要に応じて親の逆補正)。
- 要するに: 親の変更はそれに従う子に伝播するため、階層はシーンを一つの塊として動かします。

## 4. 照明とシーンカメラ

- ライトはエンティティごとに選択可能な 4 種類: **directional** (太陽のような無限光、減衰なし、ローカル空間で -Z 方向)、**point** (位置から全方向に放射、範囲あり)、**spot** (ローカル空間で -Z 周りのコーン、度単位の内角/外角 + 範囲)、**area** (ローカル XY 平面の辺 `size` の正方形エミッタ、範囲あり)。各ライトは色、強度、`casts_shadow` フラグを持ちます。複数のライトが共存でき (最大 8)、その寄与は加算されます; ダイナミックシャドウは同時に機能しますが、**`casts_shadow` が付いた最初の 4 ライト** だけが shadow map を落とします (残りは影なしで照射)。
- アクティブなカメラ (`Camera`) はゲーム開始時にプレイヤーが見るものを定義します。
- **一人称/三人称カメラの実用ヒント:** `Camera` (または空の pivot エンティティ) をプレイヤーエンティティの **直接の子** として配置してください。プレイヤーの位置と回転を自動的に継承し、追従スクリプトなしで一人称/三人称カメラが得られます。子のローカルオフセット (例: 目の高さ `0, 1.6, 0`) を調整して視点を微調整してください。

## 5. シーンファイル (.zen)

- シーンは `scenes/` 内に読みやすいテキスト (JSON) として保存されるため、任意のテキストエディタでファイルを編集できます。
- 1 つのプロジェクトに複数のシーンを含めることができ、ファイルごとに 1 シーンです。









エンティティと階層を整理した後、次のステップは 3D 世界に視覚的な形を与えることです。

## 1. 組み込みプリミティブ

- **Cube、Sphere、Capsule、Plane:** コードからエンジンが生成する幾何形状; レベルを数秒でプロトタイプするのに最適です。
- これらは「階層」から作成され、`MeshRenderer` コンポーネントに割り当てられます。

## 2. 3D モデルのインポート (glTF / GLB)

- `.glb` または `.gltf` ファイルを `assets/models/` に配置します。
- モデルをエンティティの `MeshRenderer` コンポーネントに割り当てます。
- モデルは複数のプリミティブ (mesh) を含むことができます; すべてがエンティティ内でインスタンス化されます。
- glTF の慣例: 右手系、`Y` 上向き、UV 原点は左上。

## 3. テクスチャと VRAM 管理 (Texture)

- 画像 (`.png`、`.jpg`) を mesh のマテリアル (その `Texture` コンポーネント) に適用します。
- `.glb` に埋め込まれたテクスチャも読み込まれます。
- テクスチャ管理は内容 (ハッシュ) ベースです: 100 個のオブジェクトが同じテクスチャを共有する場合、VRAM には一度だけ読み込まれます。
- **高度な UV マッピング:** Inspector はテクスチャごとの UV コントロールを公開します:
  - **マッピングモード:** `Repeat` または `Clamp`。
  - **Tiling (U/V):** 各軸の繰り返し回数。
  - **Offset (U/V):** UV 座標の変位。
  - **UV 回転:** 度単位の回転。
- **自動 GPU 圧縮:** エクスポート時にエンジンはテクスチャをネイティブ GPU ブロック形式に圧縮します — **不透明テクスチャは BC1 (VRAM 8× 節約)**、**透明テクスチャは BC3 (VRAM 4× 節約)**。Mipmap は事前生成され、結果は `game.zpak` 内に `.ztex` としてパックされるため、runtime は展開なしで VRAM に直接読み込み、即座に起動します。

## 4. 視覚的最適化

- 妥当なテクスチャサイズを使用してください: mipmap はサイズから自動生成され (次元ごとの mip レベル)、FPS を高く保ちます。
- 同一の mesh とモデルを再利用してください (内容キーによる読み込みが重複を排除します)。
- シャドウ付きダイナミックライト (最大 8 ライト、同時に 4 つが影を落とす) で、過度なコストなしに奥行きを出します。









世界がエンティティ、モデル、テクスチャで埋まったら、次のステップはそれらに重さ、重力、剛性、接触検出を与えることです。

## 1. Zenith Engine での物理の仕組み

- シミュレーションは **1/60 秒の固定ステップ**で進行し、**Rapier 3D** に駆動され、重力は下向き (9.81 m/s²) です。
- 物理とコライダーは 2 つの異なるコンポーネントに分かれます: `Collider` (衝突形状) と `Physics` (剛体のダイナミクス)。
- `Collider` が形状を定義し、`Physics` コンポーネントがその動き方を定義します。

## 2. Collider コンポーネント (衝突形状)

- **高速な解析形状:** `Box` (単位立方体)、`Sphere` (単位球)、`Capsule` (直径 0.5、高さ 1.0)、`Mesh` (エンティティの mesh、trimesh または convex hull)、`Plane` (有限 quad)。
- 実際のサイズは、単位形状に `Transform` のスケールを掛けたものになります。
- **主要プロパティ:** `offset` (ローカル変位)、`rotation`、`scale` (乗数)、`friction`、`restitution` (反発)、`is_trigger` (不可視の検出ゾーン)。
- **Trigger:** 移動をブロックせず重なりを検出; チェックポイント、罠、ゴールに最適です。

## 3. Physics コンポーネント (剛体)

- **3 つのボディタイプ:**
  - `Dynamic`: 重力と力の影響を受ける。
  - `Kinematic`: コードで動かされ、他を押すが押されない。
  - `Static`: 不動 (床と壁)。
- **物理パラメータ:** `mass` (最小 0.01)、`use_gravity`、`pushable` (false の場合、`Dynamic` は他に押されない; 重力またはスクリプトでのみ動く)、`freeze_rotation` (軸 X/Y/Z ごとのロック、カプセルキャラクターが横倒れしないようにするのに不可欠)。

## 4. Lua での接触イベント

- `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)`、`on_trigger_exit(other)`。
  - `other` 引数は他のエンティティの **名前を含む文字列** であり、完全なエンティティオブジェクトではありません。`.name` も `:send()` も持ちません。他のエンティティにアクセスする必要がある場合は `world.find(other)` を使ってください。
- 力とインパルスを適用: `physics.set_velocity`、`physics.apply_impulse`、`physics.apply_force`、`physics.get_velocity`。









ゲームのサウンドは、イベント発生時に Lua からサウンドをトリガーすることで構築されます: 音楽、効果音、エンティティに紐づく空間 3D サウンドです。

## 1. オンデマンドオーディオの哲学

- Zenith Engine には階層を散らかすオーディオエンティティはありません: サウンドは `assets/audio/` (`.wav`、`.ogg`、`.mp3`) のリソースで、イベント発生時に Lua から直接トリガーされます。
- エンジンはミキサー、RAM 内のサンプルキャッシュ、リスナーを管理します; シーンに「スピーカー」を配置する必要はありません。サンプルはディスクから一度だけ読み込まれて再利用され、出力デバイスがない場合はエンジンはサイレントモードで動作します (panic なし)。
- リスナーはシーンのアクティブな `Camera` (位置と向き) に追従し、カメラの右軸に沿って 0.18 m 離れた 2 つの耳を持ちます。

## 2. 2D オーディオ (音楽とグローバル効果音)

- **ワンショット再生:** ボタン、警告、位置のない効果音用の `audio.play(path, volume)`。
- **ループする BGM:** 連続ループ用の `audio.play_loop(path, volume)`。
- `volume` はオプション (デフォルト 1.0) で、0..1 にクランプされます。

## 3. 空間 3D オーディオ (位置ベース、エンティティ紐づけ)

- **距離減衰:** 線形で、リスナーで音量 1、最大距離で 0 (デフォルト 25 m)。
- **固定位置:** `audio.play_at(path, position, options)` がワールド座標でサウンドを発火します。
- **エンティティ紐づけ:** `audio.play_on(path, entity, options)` (ワンショット) と `audio.loop_on(path, entity, options)` (ループ)。エンジン、たいまつ、足音に最適。サウンドはエンティティの移動に追従します。
- `options` は `volume` (0..1) と `max_dist` (最大可聴距離) を持つオプションのテーブルです。

## 4. チャンネルごとの制御

- 各再生は不透明な `id` (Play モード内で有効) を返し、チャンネル制御に使います。
- `audio.pause(id)`、`audio.resume(id)` (位置を保持)、`audio.set_volume(id, volume)`、`audio.stop(id)`。
- `audio.stop_all()` ですべてのチャンネルを一度に停止します。
- Play モードのグローバル一時停止 (`F6`) 中もオーディオは一時停止し、play 再開時に再開します。









エンティティの各 `Script` コンポーネントは、独立した仮想マシンで独自の Lua 5.4 コードを実行します。こうすることで、ある `.lua` ファイルが別のファイルと偶発的に衝突することはなく、それぞれ独自の環境と状態を持ちます。

## 1. 実行アーキテクチャ

- 各 `Script` は **独自の Lua 5.4 仮想マシン** を持ちます: `.lua` ファイル間の偶発的な衝突はゼロです。
- スクリプトは **Play モード** (F5) でのみ実行されます: Esc (Stop) を押すとシーンが復元され、マシンが破棄されます。

## 2. 実行フロー (ライフサイクル)

- **`start()`**: Play モード開始時に一度だけ呼ばれます。状態の初期化に最適です。
- **`update(dt)`**: フレームごとに一度呼ばれます。移動、入力、ゲームロジックに使います。
- **`fixed_update(dt)`**: 物理の固定ステップ (1/60 秒) ごとに呼ばれます。物理と安定した動きに使います。
- **イベント:** `on_collision(other)`、`on_collision_exit(other)`、`on_trigger(other)`、`on_trigger_exit(other)`、`on_message(message, data)`、さらに UI イベント (`on_click` など)。

## 3. Inspector の公開変数

- スクリプトの公開変数 (トップレベルの数値、ブール、文字列フィールド) は自動検出され、Inspector に表示されます。
- コードに触れずにエディタから調整できます: 例 `velocidad = 5.0` や `activo = true`。
- 変更は Play モード中にライブで適用され、Undo/Redo 履歴に記録されます。

## 4. エンティティ自身の制御

- 各スクリプトは `entity` (自身のエンティティ) とそのコンポーネントにアクセスできます: `entity.position`、`entity.rotation`、`entity.scale`、`entity.collider`、`entity.light`、`entity.physics`。
- `physics`、`input`、`audio`、`world`、`time`、`log`、`game` などの名前空間にもアクセスできます。
- 変数と関数の完全なカタログは **変数リファレンス** と **関数リファレンス** の章を参照してください。









多くのゲームエンジンでは、どのスクリプトもシーン内の任意のオブジェクトを見つけ、その内部変数を無制限に変更できます。最初は便利に見えますが、中〜大規模プロジェクトでは静かなバグ、隠れた依存、保守困難なコードを引き起こします。Zenith Engine は最小権限の原則に基づく双方向セキュリティモデルで根本から解決します: すべてのスクリプトは完全に隔離されたブラックボックスとして開始し、明示的に認可した通信のみを許可します。

## 1. ダブルキー モデル

Script A (送信側) が Script B (受信側) と相互作用するには、2 つの独立した条件が満たされる必要があります:

1. **出力権限 (`reach`、送信側):** Script A が自分自身の外を見て/作用することを認可されている必要があります。
2. **入力権限 (`isolation`、受信側):** Script B がその操作に必要なレベルでドアを開ける必要があります。

どちらか一方が権限を付与しない場合、操作は安全に拒否され、ゲームの実行は壊れません。

## 2. 入力権限: `isolation(0..4)`

`isolation(level)` 関数は通常、受信側スクリプトの `start()` 内で宣言され、他のスクリプトがそれに対して何をできるかを決定します:

| レベル | 名前 | 外部スクリプトに許可すること | 推奨用途 |
|---|---|---|---|
| 0 (デフォルト) | ハーメティック | 何も許可しない: 誰もその変数を読めず、メッセージを送れず、関数を呼べない。 | 重要な内部ロジック、プレイヤーコントローラー、変更してはいけない UI ボタン。 |
| 1 | 読み取り専用 | 外部から公開変数を読むことを許可 (`other.life`) するが、書き込みはすべてブロック。 | 他のスクリプトが照会するだけのセンサー、スコアマーカー、ステータスバー。 |
| 2 | メッセージング | 変数の読み取りと、`on_message` で `entity:send(message, data)` を介した非結合命令の受信を許可。 | イベントに反応するが内部変数を公開しない扉、敵、UI パネル、システム。 |
| 3 | 公開呼び出し | 上記すべてに加え、スクリプトの公開関数を直接呼び出すことを許可 (`other:activate()`)、ただし直接の変数書き込みはブロック。 | オーディオマネージャー、スイッチ、制御されたメソッド API を持つシステム。 |
| 4 | オープン (読み書き) | フルアクセス: 変数の直接読み書き、メッセージング、関数呼び出し。 | デバッグツール、高速プロトタイピング、完全に信頼できる補助コンポーネント。 |

> スクリプトが `isolation(...)` を呼ばない場合、そのデフォルトレベルは常に `0` (ハーメティック) です。

## 3. 出力権限: `reach(0..2)`

`reach(level)` 関数は送信側スクリプトで宣言され、シーンの残りに対する到達範囲を定義します:

| レベル | 名前 | 他のエンティティへの振る舞い | 推奨用途 |
|---|---|---|---|
| 0 (デフォルト) | ローカル | 自身のエンティティのみ操作可能。外部スクリプトへのアクセス試行は拒否。 | 自律スクリプト (コイン回転、動くプラットフォーム、視覚効果)。 |
| 1 | リスペクトフル | エンティティを検索 (`world.find`)、スクリプトを読み、メッセージを送り、関数を呼び出せる (各宛先の `isolation` を常に尊重)。 | ほとんどのゲームスクリプト (プレイヤー、武器、UI ボタン、トリガー)。 |
| 2 | ソブリン | 宛先スクリプトの `isolation` 制限を無視し、シーン内の任意のエンティティにフルアクセス。 | マスターゲームコントローラー、カットシーン、デバッグツール。 |

## 4. 互換性テーブル (送信側 vs. 受信側)

このテーブルは、`reach` を持つスクリプトが相手の `isolation` に応じて別のスクリプトと相互作用しようとしたときに何が起こるかを示します:

| 送信側が要求するアクション | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + 任意の `iso` |
|---|---|---|---|---|---|---|---|
| 参照を取得 (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 公開変数を読む | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| メッセージを送る (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| 公開関数を呼ぶ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| 変数を直接書く | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. 実践例

### 例 A: 関数による安全な通信 (`isolation(3)` + `reach(1)`)

他のスクリプトに止めさせたいが、誰も内部ボリュームを誤って変更できない音楽マネージャー:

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

UI ボタンがクリーンで制御された方法で音楽停止を要求します:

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

### 例 B: メッセージによる完全な非結合 (`isolation(2)`)

送信側が宛先の `.lua` ファイル名さえ知りたくない場合、`isolation(2)` で `send(message, data)` を使います:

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

## 6. ベストプラクティス

- 常に `isolation(0)` と `reach(0)` から始めてください: 実際の相互作用が必要な場合のみレベルを上げます。
- `isolation(4)` より `isolation(2)` または `isolation(3)` を優先してください: 直接書き込み (`isolation(4)`) ではなくメッセージや関数を公開することで、内部状態の変更をスクリプト自身が検証することを保証します。
- `reach(2)` はグローバルシステムのために予約してください: レベルマネージャー、カットシーン、デバッグツールでのみ使用します。









Zenith Engine では、ユーザーインターフェースはエンジンの他の部分と同じ哲学に従います: 「ボタン」「体力バー」「パネル」といった、魔法のようなコードを内部に隠した堅い型や既製ウィジェットはありません。代わりに、UI Entities (UI + Transform2D) と、ビジュアルの外観、レスポンシブなアンカー、クリック/キー/フォーカス時の挙動を宣言する Lua スクリプトを組み合わせてインターフェースを構築します。

## 1. 最初の UI 要素の作り方

1. 階層パネルでエンティティを作成をクリックし、**UI Entity** を選択します (または空のエンティティに UI と Transform2D コンポーネントを追加します)。
   - 注: UI エンティティは厳密に 2D であり、Mesh、Collider、Physics などの 3D コンポーネントと混在できません。
2. Inspector (または Viewport で 2D Gizmo を直接ドラッグ) で位置 (X, Y)、サイズ (Width, Height)、回転を調整します。
3. ビジュアルプロパティとイベントを定義する `.lua` ファイルを持つ Script コンポーネントをアタッチします。

## 2. 完全な例: ゼロからインタラクティブなボタンを構築

ホバーで色が変わり、クリックでアクションを実行する矩形を作るには、Lua でプロパティとイベントを宣言するだけです:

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

> イベントハンドラ内 (`on_hover_enter`、`on_click` など) では `ui.` プレフィックスを使ってください (`ui.background_color = ...`)。スクリプトのヘッダ (関数外) ではプレフィックスなしで宣言します (`background_color = { ... }`)。

> インデックス付きテーブル `{ r, g, b, a }` と名前付きテーブル `{ r = ..., g = ..., b = ..., a = ... }` の両方が有効です; 欠けているチャンネルはデフォルト `0` (または `a` は `1`) になります。

## 3. プレゼンス: Incidental (HUD) vs Diegetic (3D 世界)

UI コンポーネントでは、インターフェースがどのようにどこに存在するかを選べます:

- **Incidental (デフォルト):** 画面に直接投影されるインターフェース (HUD、メニュー、ライフマーカー、インベントリ)。
  - `F6` で 3D 世界を一時停止してもアクティブでインタラクティブなままです。
  - マウスクリックの受信に最高優先度を持ちます。
- **Diegetic:** 3D 世界内部の実際の平面として投影されるインターフェース (XY、XZ、ZY)。コンピュータ画面、看板、制御パネル、オブジェクト上のインジケータに最適です。
  - 3D エンティティの子にして、世界での位置に追従できます。
  - 壁や 3D オブジェクトで遮蔽され、3D レイキャスティングでクリックに応答し、`F6` で一時停止すると世界と一緒に凍結します。

## 4. レイヤー、階層、クリッピング (`clip_children`)

- **レイヤー (`layer`):** 描画とインタラクションのマクロ順序 (1..∞) を定義します。`layer = 2` の要素は常に上に描画され、`layer = 1` の要素より先にクリックをキャプチャします。同じレイヤーでは、階層で下にある方が勝ちます。
- **コンテナとクリッピング (`clip_children = true`):** UI エンティティを別の子にし、親で `clip_children = true` を有効にすると、親の矩形からはみ出すものは視覚的にもクリック的にもクリップされます (スクロール可能なリストに最適)。

## 5. レスポンシブデザイン (`anchor` と `dock`) とキーボード

- **アンカー (`anchor`):** 解像度が変わっても要素をウィンドウ/コンテナの相対ポイントに固定 (`"top_left"`、`"top_center"`、`"top_right"`、`"center"`、`"bottom_left"`、`"bottom_right"` など)。
- **ドッキング (`dock`):** 要素を自動的に端に合わせる (`"top"`、`"bottom"`、`"left"`、`"right"`) か、コンテナ全体を埋める (`"fill"`)。
- **キーボードナビゲーション:** `tab_stop = true` を有効にし、`tab_index` を割り当てて Tab / Shift+Tab でコントロールを巡回 (`on_focus()` と `on_blur()` を発火)、Enter または Space でアクティブ化 (`on_click()` を発火) します。

## 6. Viewport のクイックコントロール

- **グローバル「Show UI」トグル:** Viewport の上部バーで、3D シーン編集中に UI 全体のプレビューを非表示/表示できます。
- **個別表示 (Show in Viewport):** 各 UI コンポーネントに独自のチェックボックスがあり、ゲーム中の見た目に影響せずエディタで非表示にできます。









この章は Zenith Engine の Lua スクリプトから利用できる関数と変数の完全カタログです。各エントリはそれが何をするかと最小限の使用例を示します。

## ライフサイクル

| 関数 | 説明 | 例 |
|---|---|---|
| `start()` | Play モード開始時に一度だけ呼ばれます。状態の初期化に最適です。 | `function start() isolation(2) end` |
| `on_hover_enter()` | カーソルがエンティティに入るとき (UI)。 | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | カーソルがエンティティから出るとき (UI)。 | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | エンティティが押されたとき (UI)。 | `function on_pressed() log.info("pressed") end` |
| `on_released()` | エンティティが離されたとき (UI)。 | `function on_released() log.info("released") end` |
| `on_click()` | エンティティがクリックされたとき (UI)。 | `function on_click() log.info("click") end` |
| `on_focus()` | エンティティがフォーカスを得たとき (UI)。 | `function on_focus() log.info("focus") end` |
| `on_blur()` | エンティティがフォーカスを失ったとき (UI)。 | `function on_blur() log.info("blur") end` |
| `update(dt)` | フレームごとに一度呼ばれます。移動、入力、ゲームロジックに使います。 | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | 物理の固定ステップ (1/60 秒) ごとに呼ばれます。物理と安定した動きに使います。 | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | 固体接触が始まったとき。 | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | 固体接触が終わったとき。 | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | トリガーに入ったとき。 | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | トリガーを出たとき。 | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | `entity:send(message, data)` を受信したとき。 | `function on_message(message, data) if message == "open" then ... end end` |

## セキュリティ

| 関数 | 説明 | 例 |
|---|---|---|
| `isolation(0..4)` | 入力レベルを設定: 0 ハーメティック (デフォルト)、4 オープン。 | `isolation(2)` |
| `reach(0..2)` | 出力レベルを設定: 0 は相互作用しない、1 は宛先の isolation を尊重、2 は無視。 | `reach(1)` |

## エンティティ (`entity`)

| 関数 / プロパティ | 説明 | 例 |
|---|---|---|
| `entity.position` | エンティティの位置 (テーブル `{x, y, z}`)。 | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | エンティティの回転 (度単位のテーブル `{x, y, z}`)。 | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | エンティティのスケール (テーブル `{x, y, z}`)。 | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | 他のスクリプトへの参照を取得 (isolation/reach に従う)。 | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | 他のエンティティに非結合メッセージを送信。 | `entity:send("open", "Lever")` |

## 物理 (`physics`)

| 関数 | 説明 | 例 |
|---|---|---|
| `physics.set_velocity(x, y, z)` | 線形速度を設定。 | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | 現在の速度を返す。 | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | 即時インパルスを適用。 | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | 継続的な力を適用。 | `physics.apply_force(0, 0, 10)` |

## オーディオ (`audio`)

| 関数 | 説明 | 例 |
|---|---|---|
| `audio.play(path[, volume])` | 一度再生 (2D)。 | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | ループ (2D)。 | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | 固定ワールド位置で再生 (3D)。 | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | エンティティに紐づけて一度再生 (3D)。 | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | エンティティに紐づけてループ (3D)。 | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | チャンネルを一時停止 (位置を保持)。 | `audio.pause(channel_id)` |
| `audio.resume(id)` | 一時停止したチャンネルを再開。 | `audio.resume(channel_id)` |
| `audio.stop(id)` | チャンネルを停止。 | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | ライブで音量を変更 (0..1)。 | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | すべてのチャンネルを停止。 | `audio.stop_all()` |

## 入力 (`input`)

| 関数 | 説明 | 例 |
|---|---|---|
| `input.is_key_down(key)` | キーが今押されているか? 有効なキー: 単一の文字/数字 (`"w"`、`"a"`、`"1"`)、`"space"`、`"shift"`、`"control"`/`"ctrl"`、`"up"`/`"arrowup"`、`"down"`/`"arrowdown"`、`"left"`/`"arrowleft"`、`"right"`/`"arrowright"`、`"enter"`/`"return"`、`"escape"`/`"esc"`、`"tab"`、`"backspace"`。 | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | このフレームでキーが押されたか? `is_key_down` と同じ有効キー。 | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | 移動軸 (-1..1)。 | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | 前フレームからのマウス移動量。 | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | マウスボタンが押されているか? 有効なボタン: `"left"` (デフォルト)、`"right"`、`"middle"`。 | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | カーソルをウィンドウ中央にロック (`true`、デフォルト非表示) または解放 (`false`)。オービタル/FPS カメラに最適。エディタでは F6 で一時停止または Esc で停止するとカーソルは自動解放されます。 | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | カーソルが現在キャプチャされている場合 `true` を返す。 | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | システムポインタを明示的に表示 (`true`) または非表示 (`false`)。 | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | システムポインタが表示されている場合 `true` を返す。 | `local vis = input.is_cursor_visible()` |

## ワールド (`world`)

| 関数 | 説明 | 例 |
|---|---|---|
| `world.find(name)` | 名前でエンティティを検索; エンティティまたは `nil` を返す。 | `local door = world.find("MainDoor")` |

## UI 宣言的変数 (スクリプトヘッダで `ui.` プレフィックスなしで宣言)

これらの変数は `.lua` ファイルのトップレベル (関数外) で **`ui.` プレフィックスなし**で宣言されます。例: `background_color = { r = 0.14, ... }`。関数内では `ui.` プレフィックスで読み書きされます。例: `ui.background_color`。Inspector と同期されます。

| 変数 (ヘッダ) | 関数内でのアクセス | 説明 |
|---|---|---|
| `visible` | `ui.visible` | 要素の表示/非表示。 |
| `enabled` | `ui.enabled` | 要素が入力を受け取るか。 |
| `position` | `ui.position` | ピクセル単位の位置 `{ x, y }`。 |
| `size` | `ui.size` | ピクセル単位のサイズ `{ width, height }`。 |
| `rotation` | `ui.rotation` | 度単位の回転。 |
| `layer` | `ui.layer` | 描画/インタラクション順序 (1..∞)。 |
| `clip_children` | `ui.clip_children` | 子要素のはみ出しをクリップ。 |
| `background_color` | `ui.background_color` | 背景 RGBA `{ r, g, b, a }` または `{ r = ..., g = ..., b = ..., a = ... }`、0..1。 |
| `border_color` | `ui.border_color` | 枠 RGBA。 |
| `border_width` | `ui.border_width` | 枠の太さ (ピクセル)。 |
| `corner_radius` | `ui.corner_radius` | 角の丸み半径 (ピクセル)。 |
| `text` | `ui.text` | テキスト内容。 |
| `font_size` | `ui.font_size` | フォントサイズ (ピクセル)。 |
| `color` | `ui.color` | テキスト色 RGBA。 |
| `alignment` | `ui.alignment` | テキスト配置 (`"center"`、`"left"`、`"right"`)。 |
| `anchor` | `ui.anchor` | アンカーポイント名 (`"top_left"`、`"center"`、...) またはテーブル `{ x, y }`。 |
| `dock` | `ui.dock` | ドッキング辺 (`"none"`、`"top"`、`"bottom"`、`"left"`、`"right"`、`"fill"`)。 |
| `tab_stop` | `ui.tab_stop` | Tab でフォーカスを受け取れるか。 |
| `tab_index` | `ui.tab_index` | Tab ナビゲーション順序。 |
| `presence` | `ui.presence` | UI 要素のプレゼンス (`"Incidental"` HUD または `"Diegetic"` 3D 世界)。 |
| `text_key` | `ui.text_key` | ローカライズ可能なテキストキー。 |
| `texture` | `ui.texture` | テクスチャパス。 |
| `tint_color` | `ui.tint_color` | ティント色 (r, g, b, a)。 |

> スクリプトヘッダ (関数外) では `ui.` プレフィックスなしで宣言: `background_color = { r = 0.14, ... }`。イベントハンドラ内 (`on_hover_enter`、`on_click` など) では `ui.` プレフィックスで読み書き: `ui.background_color = { ... }`。他のエンティティからは `entity.ui.background_color` を使います。

## Log (`log`)

| 関数 | 説明 | 例 |
|---|---|---|
| `log.info(text)` | 情報メッセージ。 | `log.info("Hello")` |
| `log.warn(text)` | 警告。 | `log.warn("Caution")` |
| `log.error(text)` | エラー。 | `log.error("Failure")` |

## ゲーム (`game`)

| 関数 | 説明 | 例 |
|---|---|---|
| `game.quit()` | エディタに Play モード停止を要求。 | `game.quit()` |









この章は Zenith Engine の Lua スクリプトから読み書きできる変数とプロパティの完全カタログです。各エントリはそれが何であるかと最小限の使用例を示します。

## エンティティ (`entity`)

ベクトル (`position`、`rotation`、`scale`) は Lua テーブル `{x, y, z}` です; グローバルな `Vec3` 型はありません。テーブル全体を代入するか、各軸を個別に変更できます。

| 変数 / プロパティ | 説明 | 例 |
|---|---|---|
| `entity.name` | エンティティ名 (読み書き)。 | `entity.name = "Player"` |
| `entity.id` | 一意の識別子。 | `local id = entity.id` |
| `entity.position` | 位置 (読み書き)。完全なテーブル `{x, y, z}` と軸ごとの変更をサポート。 | `entity.position = { x = 0, y = 5, z = 0 }` または `entity.position.y = 5` |
| `entity.rotation` | 回転 (読み書き)。完全なテーブル `{x, y, z}` と軸ごとの変更をサポート。 | `entity.rotation = { x = 0, y = 90, z = 0 }` または `entity.rotation.y = 90` |
| `entity.scale` | スケール (読み書き)。完全なテーブル `{x, y, z}` と軸ごとの変更をサポート。 | `entity.scale = { x = 2, y = 2, z = 2 }` または `entity.scale.x = 2` |
| `entity.world_position` | ワールド空間の位置 (読み書き)。完全なテーブル `{x, y, z}` と軸ごとの変更をサポート。 | `entity.world_position = { x = 0, y = 5, z = 0 }` または `entity.world_position.y = 5` |
| `entity.world_rotation` | ワールド空間の回転 (度、読み書き)。完全なテーブル `{x, y, z}` と軸ごとの変更をサポート。 | `entity.world_rotation = { x = 0, y = 90, z = 0 }` または `entity.world_rotation.y = 90` |
| `entity.world_scale` | ワールド空間のスケール (読み取り専用)。 | `local s = entity.world_scale` |
| `entity.forward` | 正規化された forward 方向ベクトル (読み取り専用)。 | `local f = entity.forward` |
| `entity.right` | 正規化された right 方向ベクトル (読み取り専用)。 | `local r = entity.right` |
| `entity.up` | 正規化された up 方向ベクトル (読み取り専用)。 | `local u = entity.up` |
| `entity.collider` | Collider コンポーネントのサブテーブル (読み書き)。 | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | 衝突形状 (文字列)。有効な値: `"box"`、`"sphere"`、`"capsule"`、`"mesh"`、`"plane"`。 | `entity.collider.shape = "box"` |
| `entity.collider.friction` | 摩擦係数 (数値)。 | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | 反発 (0 = 反発なし、1 = 完全反発)。 | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | コライダーがトリガーか (重なりをブロックせずに検出)。 | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | エンティティの Transform に対するローカルオフセット `{ x, y, z }`。 | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | ローカル回転 `[x, y, z]` (度、Euler、YXZ 順)。 | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | ローカルスケール乗数 `{ x, y, z }`。 | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | コライダー周囲の空マージン (メートル)。デフォルト 0.01。 | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Light コンポーネントのサブテーブル。`color`、`intensity`、`range` を公開 (range は point、spot、area ライトに適用)。 | `entity.light.intensity = 2.0` |
| `entity.physics` | Physics コンポーネントのサブテーブル。 | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | ボディタイプ (文字列)。有効な値: `"dynamic"`、`"static"`、`"kinematic"`。 | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | 質量 (kg、最小 0.01)。 | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | 重力が適用されるか (ブール)。 | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | 他のボディがこれを押せるか (ブール)。 | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | 軸ごとの回転ロック `[x, y, z]` (ブール配列)。 | `entity.physics.freeze_rotation = { false, true, false }` |

## 時間 (`time`)

| 変数 / プロパティ | 説明 | 例 |
|---|---|---|
| `time.delta` | フレームのデルタ (秒)。 | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Play モード開始からの累積時間。 | `log.info(tostring(time.elapsed))` |

## テクスチャ (`entity.texture`)

| 変数 / プロパティ | 説明 | 例 |
|---|---|---|
| `entity.texture.wrap_mode` | テクスチャマッピングモード (文字列)。有効な値: `"repeat"` と `"clamp"`。 | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV タイリング (x, y)。 | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV オフセット (x, y)。 | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV 回転 (度、数値)。 | `entity.texture.uv_rotation = 45` |

`update(dt)` でのアニメーション UV スクロール:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| 変数 / プロパティ | 説明 | 例 |
|---|---|---|
| `entity.ui.presence` | UI 要素のプレゼンス (文字列)。有効な値: `"Incidental"` (HUD) と `"Diegetic"` (3D 世界)。 | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | 表示テキスト (文字列)。 | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | ローカライズ可能なテキストキー (文字列)。 | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | テクスチャパス (文字列)。 | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | テキスト配置 (文字列)。 | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | レンダーレイヤー (数値)。 | `entity.ui.layer = 2` |
| `entity.ui.visible` | 可視性 (ブール)。 | `entity.ui.visible = true` |
| `entity.ui.enabled` | 有効 (ブール)。 | `entity.ui.enabled = false` |
| `entity.ui.background_color` | 背景色 (r, g, b, a)。 | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | 枠色 (r, g, b, a)。 | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | ティント色 (r, g, b, a)。 | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | メイン色 (r, g, b, a)。 | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | 枠の太さ (数値)。 | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | 角の丸み半径 (数値)。 | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | フォントサイズ (数値)。 | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| 変数 / プロパティ | 説明 | 例 |
|---|---|---|
| `entity.transform2d.position` | 2D 位置 (x, y)。 | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D サイズ (x, y)。 | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | 度単位の回転 (数値)。 | `entity.transform2d.rotation = 45` |

> UI 宣言的変数 (`visible`、`background_color`、`text` など) は UI スクリプトのヘッダで `entity.ui.` プレフィックスなしに宣言され、**Lua 関数リファレンス** 章 (`## Variables declarativas de UI`) で文書化されています。









エディタの Play モードでゲームが動いたら、配布用のスタンドアロン実行ファイルに変えるのは数秒で済みます。

## 1. プロジェクトのエクスポート方法

1. ビジュアルエディタ (`Zenith.exe`、GameDitor) でプロジェクトを開きます。
2. 上部バーから **File → Export…** に進みます。
3. クリーンな宛先フォルダを選び、エクスポートを確認します。

**インスタントエクスポート:** エディタの実行ファイルの隣に `gn-runtime.exe` がある場合 (公式ダウンロードにデフォルトで含まれます)、エクスポートはプリコンパイル済み runtime をコピーし、シーンとアセットを 1 秒未満でパッケージ化します。マシンに Rust やコンパイラをインストールする必要はありません。

## 1.1 ゲーム設定 (zen.config)

エディタの **歯車アイコン** をクリックしてゲーム設定パネル (`zen.config`) を開きます:

- **実行ファイル名** (`.exe`)。
- **ウィンドウタイトル**。
- **アイコン** (`.ico`)。
- **ウィンドウモード:** `Windowed`、`Maximized`、`BorderlessFullscreen`、`Fullscreen`。
- **解像度** と **開始シーン**。

## 1.2 エクスポートウィザード

新しい **エクスポートウィザード** では:

- エクスポートに含める **シーンを選択** できます。
- パッケージングモードを選べます:
  - **バイナリパッケージ** (`game.zpak`) — デフォルト、すべてを 1 つのバイナリにパック。
  - **オープンフォルダ** — `scenes/` と `assets/` をルーズファイルのまま保持 (mod に便利)。

## 1.3 CLI ツール `zenith`

スクリプティングと自動化用のコマンドラインツール (`zenith`) がエディタに同梱されています:

- `zenith create` — 新しいエンティティを作成。
- `zenith move` — エンティティを移動。
- `zenith rotate` — エンティティを回転。
- `zenith scale` — エンティティをスケール。
- `zenith list` — シーン内のエンティティを一覧。
- `zenith inspect` — エンティティまたはコンポーネントを検査。

## 2. エクスポートされたゲームの構造

宛先フォルダに、`.zip` に圧縮して共有できるクリーンな構造が生成されます:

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

## 3. 配布と Mod サポート

- **外部依存なし:** エンドユーザーは Vulkan 1.3 互換 PC で `MyGame.exe` をダブルクリックするだけで済みます (追加インストーラ不要)。
- **自動テクスチャ圧縮:** テクスチャは BC1 (不透明、VRAM 8× 節約) または BC3 (透明、VRAM 4× 節約) に事前圧縮され、`game.zpak` 内に `.ztex` としてパックされるため、エクスポートされたゲームは即座に起動し、ビデオメモリを大幅に節約します。
- **Mod フレンドリー:** 実行ファイルの隣に標準フォルダとして `scenes/` と `assets/` を保持することで、許可すればコミュニティがレベル、テクスチャ、Lua スクリプトを簡単に改変できます。
- **ウィンドウタイトル:** エクスポート時、実行ファイルのウィンドウタイトルは自動的に開始シーンの名前になります (開発プロジェクトの内部名の代わりに)。
- **`gn-runtime` のネイティブ相互作用:** すべてのマウス相互作用、2D/3D UI、カーソルキャプチャがエクスポートされた runtime でネイティブに動作します。