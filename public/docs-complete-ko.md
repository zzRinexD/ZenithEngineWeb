Zenith Engine은 명확한 목표 — 엔진과 싸우지 않고 게임을 만들 수 있게 하는 것 — 를 가지고 Rust와 Vulkan으로 처음부터 구축된 오픈 소스, 경량, 고성능 3D 게임 엔진입니다. **MIT 라이선스**의 오픈 소스 소프트웨어: 개인 및 상업 프로젝트 모두 100% 무료, 로열티 없음.

Zenith Engine은 수십 년의 레거시 도구, 끝없는 메뉴, 불필요한 의존성의 기가바이트를 끌고 다니는 대신, 모든 부분이 명확한 목적을 가진 깨끗하고 직접적이며 예측 가능한 아키텍처에 베팅합니다.

## 핵심 기둥

- **씬과 컴포넌트 (캡슐화된 ECS):** 모든 것은 빈 엔티티로 시작하여 명시적 컴포넌트 (`Transform`, `MeshRenderer`, `Light`, `Camera`, `UI`, `Script`, `Collider`, `Physics`)를 통해 정체성을 얻습니다. 엔티티는 부모-자식 계층 (`Parent`/`Children`)을 가질 수 있으며, 이름은 씬 내에서 고유합니다. 엔진은 `hecs`를 내부적으로 래핑하며, 그 타입을 공개 API에 노출하지 않습니다.
- **Lua 5.4 스크립팅:** 스크립트도 컴포넌트입니다. 엔티티에 동작을 부여하려면 Script 컴포넌트를 추가하고 해당 `.lua` 파일을 가리키세요. 거기서 양방향 스크립트 격리 (`isolation`과 `reach`)를 갖춘 씬과 인터페이스 로직을 빠르고 안전하게 작성할 수 있습니다.
- **순수 Vulkan 1.3 렌더링:** 다이내믹 섀도 (최대 8개 라이트, 동시에 4개가 그림자 투사: directional, point, spot, area), glTF/GLB 모델, 통합 2D SDF 파이프라인을 갖춘 빠른 3D 그래픽스. bescheiden한 하드웨어에서도 부드럽게 실행되도록 최적화되어 있습니다.
- **플랫폼:** Windows x64 (버전 0.9-beta). Linux와 Android는 향후 버전에서 계획되어 있습니다.









## 설치

Zenith Engine은 바로 사용할 수 있는 패키지로 제공됩니다. 개발 도구를 설치하거나 무엇이든 컴파일할 필요가 없습니다: 다운로드하고, 압축 해제하고, 실행하기만 하면 됩니다. **MIT 라이선스**의 오픈 소스 소프트웨어 (개인 및 상업 프로젝트 모두 100% 무료, 로열티 없음).

### 단계별

1. **패키지 다운로드.** [zenithengine.vercel.app](https://zenithengine.vercel.app) (또는 GitHub releases 페이지)에 접속하여 **다운로드** 버튼을 클릭합니다. 필요한 모든 것이 들어 있는 `.zip` 파일이 다운로드됩니다.
2. **파일 찾기.** `.zip`이 저장된 폴더 (보통 다운로드 폴더)를 엽니다.
3. **내용 압축 해제.** `.zip` 파일을 우클릭하고 압축 해제 옵션 (예: "여기에 압축 풀기" 또는 "압축 풀기...")을 선택합니다. 패키지 내용을 포함한 새 폴더가 생성됩니다.
4. **새 폴더 열기.** 압축 해제 시 생성된 폴더에 들어갑니다.
5. **Zenith Engine 실행.** 그 폴더 안에 `Zenith.exe` 파일이 있습니다. 더블클릭하여 엔진을 엽니다.
6. **완료.** Zenith Engine이 열리고 만들기를 시작할 수 있습니다.

> 실행 시 Windows가 보안 경고를 표시하면 "자세한 정보" → "그래도 실행"을 선택하세요.

## 최소 요구 사항

- **Vulkan 1.3 호환 GPU** (최신 드라이버).
- **Windows x64** (버전 0.9-beta).

> 패키지는 자체 완결형입니다: 추가 런타임이나 외부 의존성이 필요하지 않습니다.









Lua 코드나 물리 이야기 전에, 에디터 창 내에서 오리엔테이션을 잡는 것이 가치 있습니다. 인터페이스가 어떻게 구성되어 있는지, 카메라를 어떻게 움직이는지, 각 부분이 무엇을 하는지 여기에 보여주어, 길을 잃지 않고 작업할 수 있게 합니다.

## 인터페이스 구성 (4개 패널 + 상태 바)

GameDitor는 윈도우를 고정으로 5개 구역으로 나눕니다: 상단 메뉴 바, 왼쪽 계층, 오른쪽 컴포넌트/Inspector, 중앙 Viewport, Viewport 아래에만 있는 Explorer. 하단에는 상태 바도 있습니다.

- **메뉴 바 (상단):** 애플리케이션 명령 (파일 등).
- **계층 (왼쪽):** 현재 씬의 활성 엔티티 트리. 부모-자식 관계 추적, 엔티티 생성 (빈, 폴더, 카메라, UI 엔티티, Cube, Sphere, Capsule, Plane, Light), 이름 변경 또는 삭제.
- **Explorer (하단, Viewport 아래):** 프로젝트 폴더의 실제 파일 브라우저 (`scenes/`, `assets/models/`, `textures/`, `audio/`, `scripts/`), 그리고 프리미티브 prefab (Cube, Sphere, Capsule, Plane) 빠른 생성.
- **컴포넌트 / Inspector (오른쪽):** 선택한 엔티티의 편집 가능한 속성 (Transform, Mesh, Texture, Collider, Physics, Light, Camera, UI, Script). 완전한 Undo/Redo 히스토리 (`Ctrl+Z` / `Ctrl+Y`).
- **Viewport (중앙):** 그리드, 충돌, UI 미리보기를 전환하는 상단 토글이 있는 라이브 작업 영역.

## Viewport 표시 토글

Viewport 상단 바는 `game.zenproj`에 저장되는 가시성 스위치를 제공합니다:

- **Collisions** — 콜라이더 기즈모 표시/숨김.
- **UI** — UI 엔티티 표시/숨김.
- **Logical entities** — 렌더링되지 않는 (로직만) 엔티티 표시/숨김.
- **Lighting** — 씬 조명 토글.
- **Grid** — 작업 그리드 표시/숨김.

## 통합 콘솔

하단 패널은 **Explorer**와 **Console**을 전환합니다; Play 모드 (F5)에 들어가면 자동으로 Console로 전환됩니다. Console에는 2개의 탭이 있습니다:

- **Errors / Logs:** 필터 (All, Warnings, Errors, Info)가 있는 카드, 검색 상자, 확장 가능한 스택 트레이스백, `.lua` 파일의 문제 라인으로 직접 점프하는 **Open in editor** 버튼.
- **Terminal:** `zenith` CLI 실행 파일에 직접 접근할 수 있는 실제 시스템 터미널 (PowerShell / bash).

## Viewport에서의 내비게이션과 조작

- **자유 카메라:** Viewport 위에서 `Right-click`을 누른 채 (놓지 않고) 카메라를 캡처합니다. 키로 이동과 시점 변경이 가능합니다:
  - `W` / `S`: 전진 / 후진.
  - `A` / `D`: 좌 / 우 이동.
  - `Space`: 위; `Ctrl` 또는 `C`: 아래.
  - `Shift`: 빠르게.
  - 오른쪽 버튼을 누른 채 마우스로 드래그하여 카메라 회전.
- **인터랙티브 기즈모:** 월드의 3D 객체와 화면의 2D UI 엔티티에서, 기즈모로 이동, 회전, 스케일이 가능합니다. 기즈모를 클릭하여 해당 객체에 작용합니다.
- **Local / Global space:** Inspector는 자식 엔티티를 로컬 또는 월드 공간에서 편집하는 Local/Global 토글을 제공합니다; 3D 기즈모는 같은 공간에서 작동합니다.

## Play 모드와 즉시 테스트

- **F5 (Play):** 에디터 내에서 물리, 오디오, Lua 스크립트를 즉시 시작합니다. `F6`으로 일시 정지.
- **Esc (Stop):** Play를 중지하고 Play를 누르기 전과 정확히 같은 상태로 씬을 복원합니다.
- **Viewport의 커서 제어:** 스크립트가 `input.set_cursor_locked(true)`를 호출하면, Viewport 내부를 클릭하여 커서를 캡처하고 게임 카메라를 제어할 수 있습니다; `Esc`로 시뮬레이션을 중지하지 않고 해제할 수 있습니다. 게임이 커서를 잠그지 않으면, UI와 상호작용할 수 있도록 자유롭게 유지되며, 게임 실행 중에도 Viewport 내에서 오른쪽 드래그를 유지하여 자유 카메라로 씬을 검사할 수 있습니다.
- **GPU 자동 저장 (Edit 모드):** Edit 모드에서 Viewport는 유휴 시 자동 GPU 절약 모드로 들어가고, Inspector, 계층, `zenith` CLI에서 변경이 발생할 때마다 즉시 새로고침합니다.

## 통합 Lua 코드 에디터

프로젝트의 각 `.lua` 파일 (예: `scripts/` 또는 `assets/scripts/` 폴더)은 Viewport 옆 중앙 영역에 자체 탭으로 열립니다.

- **코드 탭:** `.lua` 열기 (Explorer에서 더블클릭, 또는 계층 메뉴를 통해)는 파일 이름과 미저장 변경이 있으면 점이 있는 탭을 표시합니다. 탭은 닫기 버튼으로 닫힙니다.
- **임베디드 에디터:** 텍스트는 키보드로 편집 (Tab은 4스페이스 삽입, Enter는 블록 들여쓰기 유지), 구문 하이라이팅이 Lua 토큰 (함수, 테이블, 숫자 등)을 색칠합니다.
- **저장:** `Ctrl+S`로 문서를 프로젝트 경로에 저장하여, 디스크의 파일이 업데이트됩니다.
- **Inspector와 동기화 (Lua → Inspector/Viewport):** 통합 코드 에디터에서 작성한 변경은 파일 저장 (`Ctrl+S`) 시에만 Inspector와 엔티티 트랜스폼에 적용되어, 입력 중 실수 변경을 방지합니다.
- **Inspector와 동기화 (Inspector/2D Gizmo → Lua):** Inspector에서 변수 변경이나 2D Gizmo 드래그는 `.lua` 파일을 업데이트하고 즉시 자동 저장합니다.
- **UI 트랜스폼:** `.lua`가 2D UI 엔티티의 트랜스폼 (위치, 크기, 회전)을 정의하면, Viewport나 Inspector에서 트랜스폼이 변경될 때 그 리터럴이 자동으로 다시 작성됩니다.









Zenith Engine의 세계는 흩어진 객체의 집합이 아닙니다: 보이는 모든 것은 엔티티이며, 각 엔티티는 본질적으로 컴포넌트를 추가하는 빈 컨테이너입니다.

## 1. Single-Entity 원칙 (ECS)

- 모든 엔티티는 씬에서 빈 상태로 시작합니다: "적", "라이트", "UI 요소" 같은 별도의 클래스는 없습니다. 차이는 보유한 컴포넌트에 있습니다.
- 식별 컴포넌트: `Transform` (로컬 위치, 회전, 스케일), `MeshRenderer` (mesh + 머티리얼 렌더링), `Light` (directional, point, spot, area 라이트), `Camera` (씬 카메라), `UI` (2D 엔티티), `Script` (Lua 로직). 어떤 엔티티에도 `Collider` (충돌 형태)와 `Physics` (강체 동역학)를 추가할 수 있습니다.
- 컴포넌트가 없으면 엔티티는 존재하지만 보이지 않습니다.

## 2. 부모-자식 계층과 상속

- 관계는 `Parent`/`Children`으로 관리됩니다; 에디터에서는 엔티티를 드래그하거나 계층 패널에서 계층을 만들어 생성합니다.
- 자식이 부모에 부모 지정되면, 그 트랜스폼은 부모의 공간에서 해석됩니다: 자식은 부모의 이동, 회전, 스케일을 자동으로 따릅니다.
- 계층은 사이클과 자기 부모 지정을 거부합니다; `remove_parent`는 자식을 분리하고, `despawn`은 엔티티와 그 자손을 재귀적으로 파괴합니다.
- 폴더 (빈 엔티티)는 큰 씬을 정리하고 트리를 읽기 쉽게 유지하는 데 도움이 됩니다.
- 엔티티 이름은 씬 내에서 엄격히 고유합니다: 기존 이름으로 엔티티를 생성하거나 이름 변경하는 것은 거부됩니다.
- `Ctrl + D`는 원래 부모/폴더를 유지하며 선택한 엔티티 (또는 폴더)를 복제하고, 스마트한 이름 지정을 합니다: `Plane` → `Plane 2` → `Plane 3`, `Player` → `Player (2)` → `Player (3)`.
- 폴더를 우클릭하면 그 안에서 직접 "이름 변경"과 "Prefab 생성"을 제공합니다.

## 3. 세 가지 좌표 공간

- **로컬:** 엔티티自身的 변환 (`Transform`).
- **부모/글로벌:** 부모와의 합성 (`Global = parent × local`, 토폴로지 순서, 필요 시 부모 역보정).
- 요약: 부모의 변경은 그것을 따르는 자식에게 전파되므로, 계층은 씬을 하나의 덩어리로 움직입니다.

## 4. 조명과 씬 카메라

- 라이트는 엔티티별로 선택 가능한 4가지 종류: **directional** (태양 같은 무한광, 감쇠 없음, 로컬 공간에서 -Z 방향), **point** (위치에서 모든 방향으로 방사, 범위 있음), **spot** (로컬 공간에서 -Z 주위의 콘, 도 단위 내각/외각 + 범위), **area** (로컬 XY 평면의 변 `size` 정사각형 이미터, 범위 있음). 각 라이트는 색, 강도, `casts_shadow` 플래그를 가집니다. 여러 라이트가 공존할 수 있고 (최대 8개), 그 기여는 합산됩니다; 동적 그림자는 동시에 작동하지만, **`casts_shadow`가 표시된 처음 4개 라이트**만 shadow map을 투사합니다 (나머지는 그림자 없이 조명).
- 활성 카메라 (`Camera`)는 게임 시작 시 플레이어가 보는 것을 정의합니다.
- **1인칭/3인칭 카메라 실용 팁:** `Camera` (또는 빈 pivot 엔티티)를 플레이어 엔티티의 **직접 자식**으로 배치하세요. 플레이어의 위치와 회전을 자동으로 상속하여, 추적 스크립트 없이 1인칭/3인칭 카메라를 얻을 수 있습니다. 자식의 로컬 오프셋 (예: 눈 높이 `0, 1.6, 0`)을 조정하여 뷰를 미세 조정하세요.

## 5. 씬 파일 (.zen)

- 씬은 `scenes/` 내에 읽기 쉬운 텍스트 (JSON)로 저장되므로, 어떤 텍스트 에디터로도 파일을 편집할 수 있습니다.
- 한 프로젝트에 여러 씬을 포함할 수 있으며, 파일당 하나입니다.









엔티티와 계층을 정리한 뒤, 다음 단계는 3D 세계에 시각적 형태를 부여하는 것입니다.

## 1. 내장 기본 도형

- **Cube, Sphere, Capsule, Plane:** 코드에서 엔진이 생성하는 기하학적 형태; 레벨을 몇 초 만에 프로토타입하기에 이상적입니다.
- 이들은 계층 패널에서 생성되어 `MeshRenderer` 컴포넌트에 할당됩니다.

## 2. 3D 모델 임포트 (glTF / GLB)

- `.glb` 또는 `.gltf` 파일을 `assets/models/`에 배치합니다.
- 모델을 엔티티의 `MeshRenderer` 컴포넌트에 할당합니다.
- 모델은 여러 프리미티브 (mesh)를 포함할 수 있으며, 모두 엔티티 내에서 인스턴스화됩니다.
- glTF 규약: 오른손 좌표계, `Y` 위쪽, UV 원점은 왼쪽 위.

## 3. 텍스처와 VRAM 관리 (Texture)

- 이미지 (`.png`, `.jpg`)를 mesh의 머티리얼 (그 `Texture` 컴포넌트)에 적용합니다.
- `.glb`에 내장된 텍스처도 로드됩니다.
- 텍스처 관리는 내용 (해시) 기반입니다: 100개의 객체가 같은 텍스처를 공유하면 VRAM에 한 번만 로드됩니다.
- **고급 UV 매핑:** Inspector는 텍스처별 UV 컨트롤을 제공합니다:
  - **매핑 모드:** `Repeat` 또는 `Clamp`.
  - **Tiling (U/V):** 각 축의 반복 횟수.
  - **Offset (U/V):** UV 좌표의 변위.
  - **UV 회전:** 도 단위 회전.
- **자동 GPU 압축:** 내보내기 시 엔진은 텍스처를 네이티브 GPU 블록 형식으로 압축합니다 — **불투명 텍스처는 BC1 (VRAM 8× 절약)**, **투명 텍스처는 BC3 (VRAM 4× 절약)**.Mipmap이 미리 생성되고 결과는 `game.zpak` 내 `.ztex`로 패킹되므로, runtime은 압축 해제 없이 VRAM에 직접 로드하고 즉시 시작합니다.

## 4. 시각적 최적화

- 합리적인 텍스처 크기를 사용하세요: mipmap은 크기에서 자동 생성되며 (차원당 mip 레벨), FPS를 높게 유지합니다.
- 동일한 mesh와 모델을 재사용하세요 (내용 키 기반 로딩이 중복을 제거합니다).
- 그림자付き 동적 조명 (최대 8개 라이트, 동시에 4개가 그림자 투사)으로 과도한 비용 없이 깊이감을 줍니다.









세계가 엔티티, 모델, 텍스처로 채워지면, 다음 단계는 그것들에 무게, 중력, 강성, 접촉 감지를 부여하는 것입니다.

## 1. Zenith Engine에서 물리가 작동하는 방식

- 시뮬레이션은 **1/60초 고정 스텝**으로 진행되며, **Rapier 3D**에 의해 구동되고, 중력은 아래 방향 (9.81 m/s²)입니다.
- 물리와 콜라이더는 두 개의 서로 다른 컴포넌트로 나뉩니다: `Collider` (충돌 형태)와 `Physics` (강체 동역학).
- `Collider`가 형태를 정의하고, `Physics` 컴포넌트가 그것이 어떻게 움직이는지를 정의합니다.

## 2. Collider 컴포넌트 (충돌 형태)

- **빠른 해석 형태:** `Box` (단위 큐브), `Sphere` (단위 구), `Capsule` (지름 0.5, 높이 1.0), `Mesh` (엔티티의 mesh, trimesh 또는 convex hull), `Plane` (유한 quad).
- 실제 크기는 단위 형태에 `Transform`의 스케일을 곱한 것입니다.
- **핵심 속성:** `offset` (로컬 변위), `rotation`, `scale` (승수), `friction`, `restitution` (반발), `is_trigger` (보이지 않는 감지 영역).
- **Trigger:** 이동을 차단하지 않고 겹침을 감지합니다; 체크포인트, 함정, 목표에 이상적입니다.

## 3. Physics 컴포넌트 (강체)

- **세 가지 바디 타입:**
  - `Dynamic`: 중력과 힘의 영향을 받음.
  - `Kinematic`: 코드로 움직이며, 다른 것을 밀지만 밀리지 않음.
  - `Static`: 움직이지 않음 (바닥과 벽).
- **물리 파라미터:** `mass` (최소 0.01), `use_gravity`, `pushable` (false면, `Dynamic`은 다른 것에 의해 밀리지 않으며, 중력이나 스크립트로만 움직임), `freeze_rotation` (축 X/Y/Z별 잠금, 캡슐 캐릭터가 옆으로 쓰러지지 않게 하는 데 필수).

## 4. Lua에서의 접촉 이벤트

- `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`.
  - `other` 인수는 다른 엔티티의 **이름을 담은 문자열**이며, 완전한 엔티티 객체가 아닙니다. `.name`이나 `:send()`를 갖지 않습니다. 다른 엔티티에 접근해야 하면 `world.find(other)`를 사용하세요.
- 힘과 임펄스 적용: `physics.set_velocity`, `physics.apply_impulse`, `physics.apply_force`, `physics.get_velocity`.









게임의 사운드는 이벤트 발생 시 Lua에서 사운드를 트리거하여 구축됩니다: 음악, 효과음, 엔티티에 묶인 공간 3D 사운드.

## 1. 온디맨드 오디오 철학

- Zenith Engine에는 계층을 어지럽히는 오디오 엔티티가 없습니다: 사운드는 `assets/audio/` (`.wav`, `.ogg`, `.mp3`)의 리소스로, 이벤트 발생 시 Lua에서 직접 트리거됩니다.
- 엔진은 믹서, RAM 내 샘플 캐시, 리스너를 관리합니다; 씬에 "스피커"를 배치할 필요가 없습니다. 샘플은 디스크에서 한 번 읽혀 재사용되고, 출력 장치가 없으면 엔진은 사이런트 모드로 동작합니다 (panic 없음).
- 리스너는 씬의 활성 `Camera` (위치와 방향)를 따르며, 카메라의 오른쪽 축을 따라 0.18 m 떨어진 두 귀를 가집니다.

## 2. 2D 오디오 (음악과 글로벌 효과음)

- **원샷 재생:** 버튼, 알림, 위치 없는 효과음용 `audio.play(path, volume)`.
- **루프 배경 음악:** 연속 루프용 `audio.play_loop(path, volume)`.
- `volume`은 선택 (기본 1.0)이며, 0..1로 클램프됩니다.

## 3. 공간 3D 오디오 (위치 기반, 엔티티 묶음)

- **거리 감쇠:** 선형으로, 리스너에서 음량 1, 최대 거리에서 0 (기본 25 m).
- **고정 위치:** `audio.play_at(path, position, options)`가 월드 좌표에서 사운드를 발화합니다.
- **엔티티 묶음:** `audio.play_on(path, entity, options)` (원샷)과 `audio.loop_on(path, entity, options)` (루프). 엔진, 횃불, 발걸음에 이상적입니다. 사운드는 엔티티 이동에 따라 따라갑니다.
- `options`는 `volume` (0..1)과 `max_dist` (최대 가청 거리)를 가진 선택 테이블입니다.

## 4. 채널별 제어

- 각 재생은 채널 제어에 사용되는 불투명한 `id` (Play 모드 내 유효)를 반환합니다.
- `audio.pause(id)`, `audio.resume(id)` (위치 유지), `audio.set_volume(id, volume)`, `audio.stop(id)`.
- `audio.stop_all()`로 모든 채널을 한 번에 정지합니다.
- Play 모드의 글로벌 일시 정지 (`F6`) 동안 오디오도 일시 정지되며, play 재개 시 재개됩니다.









엔티티의 각 `Script` 컴포넌트는 독립된 가상 머신에서 자체 Lua 5.4 코드를 실행합니다. 이렇게 하면 한 `.lua` 파일이 다른 파일과 우발적으로 충돌하지 않고, 각자 자체 환경과 상태를 갖습니다.

## 1. 실행 아키텍처

- 각 `Script`는 **자체 Lua 5.4 가상 머신**을 가집니다: `.lua` 파일 간 우발적 충돌은 0입니다.
- 스크립트는 **Play 모드** (F5)에서만 실행됩니다: Esc (Stop)를 누르면 씬이 복원되고 머신이 파괴됩니다.

## 2. 실행 흐름 (라이프사이클)

- **`start()`:** Play 모드 시작 시 한 번 호출됩니다. 상태 초기화에 이상적입니다.
- **`update(dt)`:** 프레임마다 한 번 호출됩니다. 이동, 입력, 게임 로직에 사용합니다.
- **`fixed_update(dt)`:** 고정 물리 스텝 (1/60초)마다 호출됩니다. 물리와 안정적인 이동에 사용합니다.
- **이벤트:** `on_collision(other)`, `on_collision_exit(other)`, `on_trigger(other)`, `on_trigger_exit(other)`, `on_message(message, data)`, 그리고 UI 이벤트 (`on_click` 등).

## 3. Inspector의 공개 변수

- 스크립트의 공개 변수 (상단의 숫자, 불리언, 문자열 필드)는 자동 감지되어 Inspector에 표시됩니다.
- 코드를 건드리지 않고 에디터에서 조정할 수 있습니다: 예 `velocidad = 5.0` 또는 `activo = true`.
- 변경은 Play 모드 중 라이브로 적용되며 Undo/Redo 히스토리에 기록됩니다.

## 4. 엔티티 자체 제어

- 각 스크립트는 `entity` (자신의 엔티티)와 그 컴포넌트에 접근할 수 있습니다: `entity.position`, `entity.rotation`, `entity.scale`, `entity.collider`, `entity.light`, `entity.physics`.
- `physics`, `input`, `audio`, `world`, `time`, `log`, `game` 같은 네임스페이스에도 접근할 수 있습니다.
- 변수와 함수의 전체 카탈로그는 **변수 레퍼런스**와 **함수 레퍼런스** 장을 참고하세요.









많은 게임 엔진에서 어떤 스크립트든 씬의 임의 객체를 찾아 그 내부 변수를 무제한으로 수정할 수 있습니다. 처음에는 편해 보이지만, 중대형 프로젝트에서 조용한 버그, 숨겨진 의존성, 유지보수 어려운 코드를 유발합니다. Zenith Engine은 최소 권한 원칙에 기반한 양방향 보안 모델로 근본에서 해결합니다: 모든 스크립트는 완전히 격리된 블랙박스로 시작하며, 명시적으로 인가한 통신만 허용합니다.

## 1. 이중 키 모델

Script A (송신자)가 Script B (수신자)와 상호작용하려면 두 개의 독립 조건이 충족되어야 합니다:

1. **출력 권한 (`reach`, 송신자):** Script A가 자신 밖을 보거나 행동할 권한이 있어야 합니다.
2. **입력 권한 (`isolation`, 수신자):** Script B가 해당 작업에 필요한 수준으로 문을 열어야 합니다.

어느 한쪽이 권한을 부여하지 않으면, 작업은 안전하게 거부되며 게임 실행이 깨지지 않습니다.

## 2. 입력 권한: `isolation(0..4)`

`isolation(level)` 함수는 일반적으로 수신자 스크립트의 `start()` 내에서 선언되며, 다른 스크립트가 그것으로 무엇을 할 수 있는지 결정합니다:

| 레벨 | 이름 | 외부 스크립트에 허용하는 것 | 권장 용도 |
|---|---|---|---|
| 0 (기본) | 밀폐 | 아무것도 허용하지 않음: 누구도 그 변수를 읽거나, 메시지를 보내거나, 함수를 호출할 수 없음. | 중요한 내부 로직, 플레이어 컨트롤러, 변경되어서는 안 되는 UI 버튼. |
| 1 | 읽기 전용 | 외부에서 공개 변수를 읽는 것을 허용 (`other.life`), 하지만 모든 쓰기는 차단. | 다른 스크립트가 조회만 하는 센서, 점수 마커, 상태 바. |
| 2 | 메시징 | 변수 읽기와 `on_message`에서 `entity:send(message, data)`를 통한 분리된 명령 수신을 허용. | 내부 변수를 노출하지 않고 이벤트에 반응하는 문, 적, UI 패널, 시스템. |
| 3 | 공개 호출 | 위 모든 것에 더해 스크립트의 공개 함수를 직접 호출 허용 (`other:activate()`), 단 직접 변수 쓰기는 차단. | 오디오 매니저, 스위치, 제어된 메서드 API를 가진 시스템. |
| 4 | 개방 (읽기/쓰기) | 전체 접근: 변수 직접 읽기/쓰기, 메시징, 함수 호출. | 디버그 도구, 빠른 프로토타이핑, 완전히 신뢰할 수 있는 보조 컴포넌트. |

> 스크립트가 `isolation(...)`을 호출하지 않으면, 그 기본 레벨은 항상 `0` (밀폐)입니다.

## 3. 출력 권한: `reach(0..2)`

`reach(level)` 함수는 송신자 스크립트에서 선언되며, 씬의 나머지에 대한 도달 범위를 정의합니다:

| 레벨 | 이름 | 다른 엔티티에 대한 동작 | 권장 용도 |
|---|---|---|---|
| 0 (기본) | 로컬 | 자신의 엔티티에서만 작동. 외부 스크립트 접근 시도는 거부. | 자율 스크립트 (코인 회전, 움직이는 플랫폼, 시각 효과). |
| 1 | 리스펙트풀 | 엔티티 검색 (`world.find`), 스크립트 읽기, 메시지 전송, 함수 호출 가능 (각 대상의 `isolation`을 항상 존중). | 대부분의 게임 스크립트 (플레이어, 무기, UI 버튼, 트리거). |
| 2 | 소버린 | 대상 스크립트의 `isolation` 제한을 무시하고, 씬의 어떤 엔티티에도 전체 접근. | 마스터 게임 컨트롤러, 컷씬, 디버그 도구. |

## 4. 호환성 테이블 (송신자 vs. 수신자)

이 테이블은 `reach`를 가진 스크립트가 상대의 `isolation`에 따라 다른 스크립트와 상호작용하려 할 때 무엇이 일어나는지 보여줍니다:

| 송신자가 요청한 액션 | `reach(0)` | `reach(1)` + `iso(0)` | `reach(1)` + `iso(1)` | `reach(1)` + `iso(2)` | `reach(1)` + `iso(3)` | `reach(1)` + `iso(4)` | `reach(2)` + 임의 `iso` |
|---|---|---|---|---|---|---|---|
| 참조 얻기 (`get_script`) | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 공개 변수 읽기 | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ |
| 메시지 전송 (`send`) | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ |
| 공개 함수 호출 | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ |
| 변수 직접 쓰기 | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ✅ |

## 5. 실전 예시

### 예시 A: 함수를 통한 안전한 통신 (`isolation(3)` + `reach(1)`)

다른 스크립트가 중지시킬 수 있지만, 누구도 내부 볼륨을 실수로 변경할 수 없는 음악 매니저:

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

UI 버튼이 깨끗하고 제어된 방식으로 음악 중지를 요청합니다:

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

### 예시 B: 메시지를 통한 완전한 디커플링 (`isolation(2)`)

송신자가 대상의 `.lua` 파일 이름조차 알 필요가 없을 때, `isolation(2)`와 함께 `send(message, data)`를 사용합니다:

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

## 6. 베스트 프랙티스

- 항상 `isolation(0)`과 `reach(0)`으로 시작하세요: 실제 상호작용이 필요할 때만 레벨을 올리세요.
- `isolation(4)`보다 `isolation(2)` 또는 `isolation(3)`을 우선하세요: 직접 쓰기 (`isolation(4)`) 대신 메시지나 함수를 노출하면, 내부 상태의 모든 변경을 스크립트 자체가 검증함을 보장합니다.
- `reach(2)`는 글로벌 시스템을 위해 예약하세요: 레벨 매니저, 컷씬, 디버그 도구에서만 사용하세요.









Zenith Engine에서 사용자 인터페이스는 엔진 나머지와 같은 철학을 따릅니다: 내부에 마법 같은 코드를 숨긴 딱딱한 타입이나 "버튼", "체력 바", "패널" 같은 프리팹 위젯은 없습니다. 대신 UI Entities (UI + Transform2D)와 비주얼 외관, 반응형 앵커, 클릭/키/포커스 시 동작을 선언하는 Lua 스크립트를 조합해 인터페이스를 구축합니다.

## 1. 첫 UI 요소 만드는 법

1. 계층 패널에서 엔티티 생성을 클릭하고 **UI Entity**를 선택합니다 (또는 빈 엔티티에 UI와 Transform2D 컴포넌트를 추가합니다).
   - 참고: UI 엔티티는 엄격히 2D이며, Mesh, Collider, Physics 같은 3D 컴포넌트와 섞을 수 없습니다.
2. Inspector (또는 Viewport에서 2D Gizmo를 직접 드래그)에서 위치 (X, Y), 크기 (Width, Height), 회전을 조정합니다.
3. 비주얼 속성과 이벤트를 정의하는 `.lua` 파일을 가진 Script 컴포넌트를 부착합니다.

## 2. 완전한 예시: 처음부터 인터랙티브 버튼 만들기

호버 시 색이 바뀌고 클릭 시 액션을 실행하는 사각형을 만들려면, Lua에서 속성과 이벤트를 선언하기만 하면 됩니다:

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

> 이벤트 핸들러 내 (`on_hover_enter`, `on_click` 등)에서는 `ui.` 접두사를 사용하세요 (`ui.background_color = ...`). 스크립트 헤더 (함수 밖)에서는 접두사 없이 선언합니다 (`background_color = { ... }`).

> 인덱스 테이블 `{ r, g, b, a }`와 이름 테이블 `{ r = ..., g = ..., b = ..., a = ... }` 둘 다 유효합니다; 누락된 채널은 기본 `0` (또는 `a`는 `1`)입니다.

## 3. 프레즌스: Incidental (HUD) vs Diegetic (3D 세계)

UI 컴포넌트에서 인터페이스가 어떻게 어디에 존재할지 선택할 수 있습니다:

- **Incidental (기본):** 화면에 직접 투사되는 인터페이스 (HUD, 메뉴, 생명 마커, 인벤토리).
  - `F6`으로 3D 세계를 일시 정지해도 활성 및 인터랙티브 상태를 유지합니다.
  - 마우스 클릭 수신에 최고 우선순위를 가집니다.
- **Diegetic:** 3D 세계 내부의 실제 평면으로 투사되는 인터페이스 (XY, XZ, ZY). 컴퓨터 화면, 표지판, 제어 패널, 객체上の 지시기에 이상적입니다.
  - 3D 엔티티의 자식이 되어 세계에서의 위치를 따라갈 수 있습니다.
  - 벽과 3D 객체에 의해 가려지고, 3D 레이캐스팅으로 클릭에 응답하며, `F6`으로 일시 정지하면 세계와 함께 정지합니다.

## 4. 레이어, 계층, 클리핑 (`clip_children`)

- **레이어 (`layer`):** 그리기와 상호작용의 매크로 순서 (1..∞)를 정의합니다. `layer = 2`인 요소는 항상 위에 그려지고 `layer = 1`인 요소보다 먼저 클릭을 캡처합니다. 같은 레이어에서는 계층에서 더 낮은 것이 승리합니다.
- **컨테이너와 클리핑 (`clip_children = true`):** UI 엔티티를 다른 자식으로 만들고 부모에서 `clip_children = true`를 활성화하면, 부모 사각형을 벗어나는 모든 것이 시각적으로도 클릭으로도 클리핑됩니다 (스크롤 가능한 리스트에 이상적).

## 5. 반응형 디자인 (`anchor`와 `dock`)과 키보드

- **앵커 (`anchor`):** 해상도가 바뀌어도 요소를 윈도우/컨테이너의 상대 포인트에 고정합니다 (`"top_left"`, `"top_center"`, `"top_right"`, `"center"`, `"bottom_left"`, `"bottom_right"` 등).
- **도킹 (`dock`):** 요소를 자동으로 가장자리에 맞춥니다 (`"top"`, `"bottom"`, `"left"`, `"right"`) 또는 컨테이너 전체를 채웁니다 (`"fill"`).
- **키보드 내비게이션:** `tab_stop = true`를 활성화하고 `tab_index`를 할당하여 Tab / Shift+Tab으로 컨트롤을 순회 (`on_focus()`와 `on_blur()` 발화)하고, Enter 또는 Space로 활성화 (`on_click()` 발화)합니다.

## 6. Viewport의 빠른 컨트롤

- **글로벌 "Show UI" 토글:** Viewport 상단 바에서 3D 씬 편집 중 전체 UI 미리보기를 숨기거나 표시할 수 있습니다.
- **개별 가시성 (Show in Viewport):** 각 UI 컴포넌트는 에디터에서 게임 중 외관에 영향 없이 숨길 수 있는 자체 체크박스를 가집니다.









이 장은 Zenith Engine의 Lua 스크립트에서 사용할 수 있는 함수와 변수의 완전한 카탈로그입니다. 각 항목은 그것이 무엇을 하는지와 최소 사용 예를 보여줍니다.

## 라이프사이클

| 함수 | 설명 | 예 |
|---|---|---|
| `start()` | Play 모드 시작 시 한 번 호출됩니다. 상태 초기화에 이상적입니다. | `function start() isolation(2) end` |
| `on_hover_enter()` | 커서가 엔티티에 들어올 때 (UI). | `function on_hover_enter() log.info("hover enter") end` |
| `on_hover_exit()` | 커서가 엔티티에서 나올 때 (UI). | `function on_hover_exit() log.info("hover exit") end` |
| `on_pressed()` | 엔티티가 눌렸을 때 (UI). | `function on_pressed() log.info("pressed") end` |
| `on_released()` | 엔티티가 놓였을 때 (UI). | `function on_released() log.info("released") end` |
| `on_click()` | 엔티티가 클릭되었을 때 (UI). | `function on_click() log.info("click") end` |
| `on_focus()` | 엔티티가 포커스를 얻었을 때 (UI). | `function on_focus() log.info("focus") end` |
| `on_blur()` | 엔티티가 포커스를 잃었을 때 (UI). | `function on_blur() log.info("blur") end` |
| `update(dt)` | 프레임마다 한 번 호출됩니다. 이동, 입력, 게임 로직에 사용합니다. | `function update(dt) entity.position.x = entity.position.x + 5 * dt end` |
| `fixed_update(dt)` | 고정 물리 스텝 (1/60초)마다 호출됩니다. 물리와 안정적인 이동에 사용합니다. | `function fixed_update(dt) physics.apply_force(0, 0, 10) end` |
| `on_collision(other)` | 고체 접촉이 시작될 때. | `function on_collision(other) log.info("hit") end` |
| `on_collision_exit(other)` | 고체 접촉이 끝날 때. | `function on_collision_exit(other) log.info("left") end` |
| `on_trigger(other)` | 트리거에 들어갈 때. | `function on_trigger(other) log.info("trigger") end` |
| `on_trigger_exit(other)` | 트리거에서 나올 때. | `function on_trigger_exit(other) log.info("left trigger") end` |
| `on_message(message, data)` | `entity:send(message, data)`를 수신할 때. | `function on_message(message, data) if message == "open" then ... end end` |

## 보안

| 함수 | 설명 | 예 |
|---|---|---|
| `isolation(0..4)` | 입력 레벨 설정: 0 밀폐 (기본), 4 개방. | `isolation(2)` |
| `reach(0..2)` | 출력 레벨 설정: 0은 상호작용 안 함, 1은 대상의 isolation 존중, 2는 무시. | `reach(1)` |

## 엔티티 (`entity`)

| 함수 / 속성 | 설명 | 예 |
|---|---|---|
| `entity.position` | 엔티티 위치 (테이블 `{x, y, z}`). | `entity.position = { x = 0, y = 5, z = 0 }` |
| `entity.rotation` | 엔티티 회전 (도 단위 테이블 `{x, y, z}`). | `entity.rotation = { x = 0, y = 90, z = 0 }` |
| `entity.scale` | 엔티티 스케일 (테이블 `{x, y, z}`). | `entity.scale = { x = 2, y = 2, z = 2 }` |
| `entity:get_script(path)` | 다른 스크립트에 대한 참조 획득 (isolation/reach 적용). | `local s = entity:get_script("player.lua")` |
| `entity:send(message, data)` | 다른 엔티티에 디커플된 메시지 전송. | `entity:send("open", "Lever")` |

## 물리 (`physics`)

| 함수 | 설명 | 예 |
|---|---|---|
| `physics.set_velocity(x, y, z)` | 선형 속도 설정. | `physics.set_velocity(0, 5, 0)` |
| `physics.get_velocity()` | 현재 속도 반환. | `local v = physics.get_velocity()` |
| `physics.apply_impulse(x, y, z)` | 즉시 임펄스 적용. | `physics.apply_impulse(0, 10, 0)` |
| `physics.apply_force(x, y, z)` | 지속적인 힘 적용. | `physics.apply_force(0, 0, 10)` |

## 오디오 (`audio`)

| 함수 | 설명 | 예 |
|---|---|---|
| `audio.play(path[, volume])` | 한 번 재생 (2D). | `audio.play("assets/audio/click.wav", 0.5)` |
| `audio.play_loop(path[, volume])` | 루프 (2D). | `audio.play_loop("assets/audio/theme.ogg", 0.8)` |
| `audio.play_at(path, position[, options])` | 고정 월드 위치에서 재생 (3D). | `audio.play_at("assets/audio/explosion.wav", pos, { volume = 1.0, max_dist = 30 })` |
| `audio.play_on(path, entity[, options])` | 엔티티에 묶여 한 번 재생 (3D). | `audio.play_on("assets/audio/paso.wav", entity)` |
| `audio.loop_on(path, entity[, options])` | 엔티티에 묶여 루프 (3D). | `audio.loop_on("assets/audio/motor.ogg", entity, { volume = 0.6 })` |
| `audio.pause(id)` | 채널 일시 정지 (위치 유지). | `audio.pause(channel_id)` |
| `audio.resume(id)` | 일시 정지된 채널 재개. | `audio.resume(channel_id)` |
| `audio.stop(id)` | 채널 정지. | `audio.stop(channel_id)` |
| `audio.set_volume(id, volume)` | 라이브로 볼륨 변경 (0..1). | `audio.set_volume(channel_id, 0.3)` |
| `audio.stop_all()` | 모든 채널 정지. | `audio.stop_all()` |

## 입력 (`input`)

| 함수 | 설명 | 예 |
|---|---|---|
| `input.is_key_down(key)` | 키가 지금 눌려 있는가? 유효한 키: 단일 문자/숫자 (`"w"`, `"a"`, `"1"`), `"space"`, `"shift"`, `"control"`/`"ctrl"`, `"up"`/`"arrowup"`, `"down"`/`"arrowdown"`, `"left"`/`"arrowleft"`, `"right"`/`"arrowright"`, `"enter"`/`"return"`, `"escape"`/`"esc"`, `"tab"`, `"backspace"`. | `if input.is_key_down("space") then ... end` |
| `input.is_key_just_pressed(key)` | 이번 프레임에 키가 눌렸는가? `is_key_down`과 동일한 유효 키. | `if input.is_key_just_pressed("e") then ... end` |
| `input.get_axis("horizontal" \| "vertical")` | 이동 축 (-1..1). | `local h = input.get_axis("horizontal")` |
| `input.mouse_delta()` | 지난 프레임 이후 마우스 이동량. | `local d = input.mouse_delta()` |
| `input.is_mouse_button_down(button)` | 마우스 버튼이 눌려 있는가? 유효한 버튼: `"left"` (기본), `"right"`, `"middle"`. | `if input.is_mouse_button_down("left") then ... end` |
| `input.set_cursor_locked(locked)` | 커서를 윈도우 중앙에 잠금 (`true`, 기본 숨김) 또는 해제 (`false`). 오비탈/FPS 카메라에 이상적. 에디터에서는 F6으로 일시 정지 또는 Esc로 중지 시 커서가 자동 해제됩니다. | `input.set_cursor_locked(true)` |
| `input.is_cursor_locked()` | 커서가 현재 캡처되어 있으면 `true` 반환. | `if input.is_cursor_locked() then ... end` |
| `input.set_cursor_visible(visible)` | 시스템 포인터를 명시적으로 표시 (`true`) 또는 숨김 (`false`). | `input.set_cursor_visible(false)` |
| `input.is_cursor_visible()` | 시스템 포인터가 보이면 `true` 반환. | `local vis = input.is_cursor_visible()` |

## 월드 (`world`)

| 함수 | 설명 | 예 |
|---|---|---|
| `world.find(name)` | 이름으로 엔티티 찾기; 엔티티 또는 `nil` 반환. | `local door = world.find("MainDoor")` |

## UI 선언적 변수 (스크립트 헤더에서 `ui.` 접두사 없이 선언)

이 변수들은 `.lua` 파일의 최상위 (함수 밖)에서 **`ui.` 접두사 없이** 선언됩니다. 예: `background_color = { r = 0.14, ... }`. 함수 내에서는 `ui.` 접두사로 읽기/쓰기합니다. 예: `ui.background_color`. Inspector와 동기화됩니다.

| 변수 (헤더) | 함수 내 접근 | 설명 |
|---|---|---|
| `visible` | `ui.visible` | 요소 표시/숨김. |
| `enabled` | `ui.enabled` | 요소가 입력을 받는지. |
| `position` | `ui.position` | 픽셀 단위 위치 `{ x, y }`. |
| `size` | `ui.size` | 픽셀 단위 크기 `{ width, height }`. |
| `rotation` | `ui.rotation` | 도 단위 회전. |
| `layer` | `ui.layer` | 그리기/상호작용 순서 (1..∞). |
| `clip_children` | `ui.clip_children` | 자식 요소의 overflow 클리핑. |
| `background_color` | `ui.background_color` | 배경 RGBA `{ r, g, b, a }` 또는 `{ r = ..., g = ..., b = ..., a = ... }`, 0..1. |
| `border_color` | `ui.border_color` | 테두리 RGBA. |
| `border_width` | `ui.border_width` | 테두리 두께 (픽셀). |
| `corner_radius` | `ui.corner_radius` | 모서리 둥글기 반경 (픽셀). |
| `text` | `ui.text` | 텍스트 내용. |
| `font_size` | `ui.font_size` | 폰트 크기 (픽셀). |
| `color` | `ui.color` | 텍스트 색 RGBA. |
| `alignment` | `ui.alignment` | 텍스트 정렬 (`"center"`, `"left"`, `"right"`). |
| `anchor` | `ui.anchor` | 앵커 포인트 이름 (`"top_left"`, `"center"`, ...) 또는 테이블 `{ x, y }`. |
| `dock` | `ui.dock` | 도킹 엣지 (`"none"`, `"top"`, `"bottom"`, `"left"`, `"right"`, `"fill"`). |
| `tab_stop` | `ui.tab_stop` | Tab으로 포커스를 받을 수 있는지. |
| `tab_index` | `ui.tab_index` | Tab 내비게이션 순서. |
| `presence` | `ui.presence` | UI 요소의 프레즌스 (`"Incidental"` HUD 또는 `"Diegetic"` 3D 세계). |
| `text_key` | `ui.text_key` | 로컬라이즈 가능한 텍스트 키. |
| `texture` | `ui.texture` | 텍스처 경로. |
| `tint_color` | `ui.tint_color` | 틴트 색 (r, g, b, a). |

> 스크립트 헤더 (함수 밖)에서는 `ui.` 접두사 없이 선언: `background_color = { r = 0.14, ... }`. 이벤트 핸들러 내 (`on_hover_enter`, `on_click` 등)에서는 `ui.` 접두사로 읽기/쓰기: `ui.background_color = { ... }`. 다른 엔티티에서는 `entity.ui.background_color`를 사용합니다.

## Log (`log`)

| 함수 | 설명 | 예 |
|---|---|---|
| `log.info(text)` | 정보 메시지. | `log.info("Hello")` |
| `log.warn(text)` | 경고. | `log.warn("Caution")` |
| `log.error(text)` | 오류. | `log.error("Failure")` |

## 게임 (`game`)

| 함수 | 설명 | 예 |
|---|---|---|
| `game.quit()` | 에디터에 Play 모드 중지를 요청. | `game.quit()` |









이 장은 Zenith Engine의 Lua 스크립트에서 읽고 쓸 수 있는 변수와 속성의 완전한 카탈로그입니다. 각 항목은 그것이 무엇인지와 최소 사용 예를 보여줍니다.

## 엔티티 (`entity`)

벡터 (`position`, `rotation`, `scale`)는 Lua 테이블 `{x, y, z}`입니다; 전역 `Vec3` 타입은 없습니다. 테이블 전체를 할당하거나 각 축을 개별적으로 변경할 수 있습니다.

| 변수 / 속성 | 설명 | 예 |
|---|---|---|
| `entity.name` | 엔티티 이름 (읽기/쓰기). | `entity.name = "Player"` |
| `entity.id` | 고유 식별자. | `local id = entity.id` |
| `entity.position` | 위치 (읽기/쓰기). 완전한 테이블 `{x, y, z}`와 축별 변경을 지원. | `entity.position = { x = 0, y = 5, z = 0 }` 또는 `entity.position.y = 5` |
| `entity.rotation` | 회전 (읽기/쓰기). 완전한 테이블 `{x, y, z}`와 축별 변경을 지원. | `entity.rotation = { x = 0, y = 90, z = 0 }` 또는 `entity.rotation.y = 90` |
| `entity.scale` | 스케일 (읽기/쓰기). 완전한 테이블 `{x, y, z}`와 축별 변경을 지원. | `entity.scale = { x = 2, y = 2, z = 2 }` 또는 `entity.scale.x = 2` |
| `entity.world_position` | 월드 공간 위치 (읽기/쓰기). 완전한 테이블 `{x, y, z}`와 축별 변경을 지원. | `entity.world_position = { x = 0, y = 5, z = 0 }` 또는 `entity.world_position.y = 5` |
| `entity.world_rotation` | 월드 공간 회전 (도, 읽기/쓰기). 완전한 테이블 `{x, y, z}`와 축별 변경을 지원. | `entity.world_rotation = { x = 0, y = 90, z = 0 }` 또는 `entity.world_rotation.y = 90` |
| `entity.world_scale` | 월드 공간 스케일 (읽기 전용). | `local s = entity.world_scale` |
| `entity.forward` | 정규화된 forward 방향 벡터 (읽기 전용). | `local f = entity.forward` |
| `entity.right` | 정규화된 right 방향 벡터 (읽기 전용). | `local r = entity.right` |
| `entity.up` | 정규화된 up 방향 벡터 (읽기 전용). | `local u = entity.up` |
| `entity.collider` | Collider 컴포넌트의 서브테이블 (읽기/쓰기). | `entity.collider.is_trigger = true` |
| `entity.collider.shape` | 충돌 형태 (문자열). 유효한 값: `"box"`, `"sphere"`, `"capsule"`, `"mesh"`, `"plane"`. | `entity.collider.shape = "box"` |
| `entity.collider.friction` | 마찰 계수 (숫자). | `entity.collider.friction = 0.5` |
| `entity.collider.restitution` | 반발 (0 = 반발 없음, 1 = 완벽한 반발). | `entity.collider.restitution = 0.3` |
| `entity.collider.is_trigger` | 콜라이더가 트리거인지 (블로킹 없이 겹침 감지). | `entity.collider.is_trigger = true` |
| `entity.collider.offset` | 엔티티 Transform에 대한 로컬 오프셋 `{ x, y, z }`. | `entity.collider.offset.x = 1.0` |
| `entity.collider.rotation` | 로컬 회전 `[x, y, z]` (도, Euler, YXZ 순서). | `entity.collider.rotation = { 0, 45, 0 }` |
| `entity.collider.scale` | 로컬 스케일 승수 `{ x, y, z }`. | `entity.collider.scale = { 2, 2, 2 }` |
| `entity.collider.contact_offset` | 콜라이더 주위의 빈 여백 (미터). 기본 0.01. | `entity.collider.contact_offset = 0.1` |
| `entity.light` | Light 컴포넌트의 서브테이블. `color`, `intensity`, `range` 노출 (range는 point, spot, area 라이트에 적용). | `entity.light.intensity = 2.0` |
| `entity.physics` | Physics 컴포넌트의 서브테이블. | `entity.physics.mass = 5.0` |
| `entity.physics.body_type` | 바디 타입 (문자열). 유효한 값: `"dynamic"`, `"static"`, `"kinematic"`. | `entity.physics.body_type = "dynamic"` |
| `entity.physics.mass` | 질량 (kg, 최소 0.01). | `entity.physics.mass = 5.0` |
| `entity.physics.use_gravity` | 중력이 적용되는지 (불리언). | `entity.physics.use_gravity = true` |
| `entity.physics.pushable` | 다른 바디가 이를 밀 수 있는지 (불리언). | `entity.physics.pushable = false` |
| `entity.physics.freeze_rotation` | 축별 회전 잠금 `[x, y, z]` (불리언 배열). | `entity.physics.freeze_rotation = { false, true, false }` |

## 시간 (`time`)

| 변수 / 속성 | 설명 | 예 |
|---|---|---|
| `time.delta` | 프레임 델타 (초). | `entity.position.x = entity.position.x + 5 * time.delta` |
| `time.elapsed` | Play 모드 시작 이후 누적 시간. | `log.info(tostring(time.elapsed))` |

## 텍스처 (`entity.texture`)

| 변수 / 속성 | 설명 | 예 |
|---|---|---|
| `entity.texture.wrap_mode` | 텍스처 매핑 모드 (문자열). 유효한 값: `"repeat"`와 `"clamp"`. | `entity.texture.wrap_mode = "repeat"` |
| `entity.texture.uv_tiling` | UV 타일링 (x, y). | `entity.texture.uv_tiling.x = 2.0` |
| `entity.texture.uv_offset` | UV 오프셋 (x, y). | `entity.texture.uv_offset.x = 0.5` |
| `entity.texture.uv_rotation` | UV 회전 (도, 숫자). | `entity.texture.uv_rotation = 45` |

`update(dt)`에서의 애니메이션 UV 스크롤:

```lua
function update(dt)
    entity.texture.uv_offset.x = entity.texture.uv_offset.x + 0.5 * dt
end
```

## UI 2D (`entity.ui`)

| 변수 / 속성 | 설명 | 예 |
|---|---|---|
| `entity.ui.presence` | UI 요소의 프레즌스 (문자열). 유효한 값: `"Incidental"` (HUD)와 `"Diegetic"` (3D 세계). | `entity.ui.presence = "Incidental"` |
| `entity.ui.text` | 표시 텍스트 (문자열). | `entity.ui.text = "Hello"` |
| `entity.ui.text_key` | 로컬라이즈 가능한 텍스트 키 (문자열). | `entity.ui.text_key = "menu.start"` |
| `entity.ui.texture` | 텍스처 경로 (문자열). | `entity.ui.texture = "assets/ui/button.png"` |
| `entity.ui.alignment` | 텍스트 정렬 (문자열). | `entity.ui.alignment = "center"` |
| `entity.ui.layer` | 렌더 레이어 (숫자). | `entity.ui.layer = 2` |
| `entity.ui.visible` | 가시성 (불리언). | `entity.ui.visible = true` |
| `entity.ui.enabled` | 활성화 (불리언). | `entity.ui.enabled = false` |
| `entity.ui.background_color` | 배경색 (r, g, b, a). | `entity.ui.background_color.r = 1.0` |
| `entity.ui.border_color` | 테두리 색 (r, g, b, a). | `entity.ui.border_color.a = 0.5` |
| `entity.ui.tint_color` | 틴트 색 (r, g, b, a). | `entity.ui.tint_color.g = 0.8` |
| `entity.ui.color` | 메인 색 (r, g, b, a). | `entity.ui.color.b = 1.0` |
| `entity.ui.border_width` | 테두리 너비 (숫자). | `entity.ui.border_width = 2.0` |
| `entity.ui.corner_radius` | 모서리 반경 (숫자). | `entity.ui.corner_radius = 4.0` |
| `entity.ui.font_size` | 폰트 크기 (숫자). | `entity.ui.font_size = 16.0` |

## Transform 2D (`entity.transform2d`)

| 변수 / 속성 | 설명 | 예 |
|---|---|---|
| `entity.transform2d.position` | 2D 위치 (x, y). | `entity.transform2d.position.x = 100` |
| `entity.transform2d.size` | 2D 크기 (x, y). | `entity.transform2d.size.y = 40` |
| `entity.transform2d.rotation` | 도 단위 회전 (숫자). | `entity.transform2d.rotation = 45` |

> UI 선언적 변수 (`visible`, `background_color`, `text` 등)는 UI 스크립트 헤더에서 `entity.ui.` 접두사 없이 선언되며, **Lua 함수 레퍼런스** 장 (`## Variables declarativas de UI`)에서 문서화됩니다.









게임이 에디터의 Play 모드에서 작동하면, 배포용 독립 실행 파일로 바꾸는 데 몇 초밖에 걸리지 않습니다.

## 1. 프로젝트 내보내기 방법

1. 비주얼 에디터 (`Zenith.exe`, GameDitor)에서 프로젝트를 엽니다.
2. 상단 바에서 **File → Export…**로 이동합니다.
3. 깨끗한 대상 폴더를 선택하고 내보내기를 확인합니다.

**인스턴트 내보내기:** 에디터 실행 파일 옆에 `gn-runtime.exe`가 있으면 (공식 다운로드에 기본 포함), 내보내기는 사전 컴파일된 runtime을 복사하고 씬과 에셋을 1초 미만으로 패키징합니다. 머신에 Rust나 컴파일러를 설치할 필요가 없습니다.

## 1.1 게임 설정 (zen.config)

에디터의 **기어 아이콘**을 클릭하여 게임 설정 패널 (`zen.config`)을 엽니다:

- **실행 파일 이름** (`.exe`).
- **윈도우 제목**.
- **아이콘** (`.ico`).
- **윈도우 모드:** `Windowed`, `Maximized`, `BorderlessFullscreen`, `Fullscreen`.
- **해상도**와 **시작 씬**.

## 1.2 내보내기 마법사

새 **내보내기 마법사**로 다음을 할 수 있습니다:

- 내보내기에 포함할 **씬 선택**.
- 패키징 모드 선택:
  - **바이너리 패키지** (`game.zpak`) — 기본, 모든 것을 단일 바이너리로 패킹.
  - **열린 폴더** — `scenes/`와 `assets/`를 느슨한 파일로 유지 (mod에 유용).

## 1.3 CLI 도구 `zenith`

스크립팅과 자동화를 위한 명령줄 도구 (`zenith`)가 에디터에 함께 제공됩니다:

- `zenith create` — 새 엔티티 생성.
- `zenith move` — 엔티티 이동.
- `zenith rotate` — 엔티티 회전.
- `zenith scale` — 엔티티 스케일.
- `zenith list` — 씬의 엔티티 목록.
- `zenith inspect` — 엔티티 또는 컴포넌트 검사.

## 2. 내보낸 게임의 구조

대상 폴더에 `.zip`으로 압축하여 공유할 수 있는 깨끗한 구조가 생성됩니다:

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

## 3. 배포와 Mod 지원

- **외부 의존성 없음:** 최종 사용자는 Vulkan 1.3 호환 PC에서 `MyGame.exe`를 더블클릭하기만 하면 됩니다 (추가 설치 프로그램 불필요).
- **자동 텍스처 압축:** 텍스처는 BC1 (불투명, VRAM 8× 절약) 또는 BC3 (투명, VRAM 4× 절약)으로 사전 압축되어 `game.zpak` 내 `.ztex`로 패킹되므로, 내보낸 게임이 즉시 시작하고 비디오 메모리를 훨씬 적게 사용합니다.
- **Mod 친화적:** 실행 파일 옆에 표준 폴더로 `scenes/`와 `assets/`를 유지하면, 허용 시 커뮤니티가 레벨, 텍스처, Lua 스크립트를 쉽게 수정할 수 있습니다.
- **윈도우 제목:** 내보내기 시, 실행 파일의 윈도우 제목은 자동으로 시작 씬의 이름을 취합니다 (개발 프로젝트의 내부 이름 대신).
- **`gn-runtime`의 네이티브 상호작용:** 모든 마우스 상호작용, 2D/3D UI, 커서 캡처가 내보낸 runtime에서 네이티브로 작동합니다.