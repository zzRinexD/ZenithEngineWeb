import type { Translation } from '../translations';

export const ko: Translation = {
	size: '12.5 MB',
	skipLink: '본문으로 건너뛰기',
	meta: {
		title: 'Zenith Engine — Rust와 Vulkan으로 만든 3D 게임 엔진',
		description:
			'Zenith Engine은 Rust와 Vulkan으로 만든 경량 3D 게임 엔진으로, 실시간 에디터, 격리된 Lua 5.4 스크립팅, Rapier 물리 및 Windows 독립 실행 파일 내보내기를 제공합니다.',
		ogLocale: 'ko_KR',
	},
	nav: {
		home: 'Zenith Engine — 홈',
		mainLabel: '주 메뉴',
		features: '기능',
		scripting: '스크립팅',
		gallery: '갤러리',
		docs: '문서',
		download: '다운로드',
		downloadAria: 'Windows용 {v} 다운로드',
		githubAria: 'GitHub의 Zenith Engine',
		language: '언어',
		menuOpen: '내비게이션 메뉴 열기',
		menuLabel: '모바일 내비게이션',
		menuLanguage: '언어 선택',
	},
	hero: {
		pillVersion: '{v} 출시',
		pillPlatform: 'Windows x64',
		titleBefore: '게임을 만드세요, ',
		titleGrad: '엔진 구현과 씨름하지 말고',
		titleAfter: '.',
		lead: '아이디어에서 실행 파일까지: 실시간 에디터, Lua 스크립팅, 물리, 오디오를 빠른 Rust + Vulkan 엔진 하나에 담았습니다.',
		download: '{v} 다운로드',
		docs: '문서',
		metaAria: '요구 사항 및 기능',
		meta: ['Windows x64 · {size}', 'Vulkan 1.3 렌더링', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith Engine 에디터',
		shotAlt:
			'GameDitor 에디터의 실제 스크린샷: 씬 계층, 체커보드 평면과 두 큐브, 방향광 gizmo가 보이는 Viewport, 컴포넌트 패널과 탐색기.',
		chipLeft: 'PCF 그림자 · 32탭',
		chipRight: '실시간 Viewport · 3D gizmo',
	},
	stats: {
		aria: '숫자로 보는 Zenith Engine',
		items: [
			{ value: '15', label: '워크스페이스의 전문화된 crate' },
			{ value: '128', label: '문서화된 기술 결정' },
			{ value: '720+', label: '엔진 전반의 자동화 테스트' },
			{ value: '0', label: 'gn-rhi 외부의 unsafe' },
		],
	},
	features: {
		eyebrow: '기능',
		titleBefore: '엔진의 핵심을 모두, ',
		titleGrad: '군더더기 없이',
		lead: '모든 부품은 안전한 Rust로 작성되어 각자의 crate에 담겨 있습니다. 테스트로 검증되고 결정마다 문서화된 콤팩트한 엔진입니다.',
		items: [
			{
				title: '순수 Vulkan 1.3 렌더링',
				text: 'ash 기반 자체 RHI와 naga로 컴파일된 WGSL 셰이더. 32탭 PCF 그림자, 최대 8개 방향광, 콘텐츠 기반 리소스 캐시.',
			},
			{
				title: '비주얼 에디터 GameDitor',
				text: '계층, 실행 취소/다시 실행이 있는 Inspector, 3D gizmo가 있는 실시간 Viewport, 즉시 Play 모드, 내장 Lua 코드 에디터.',
			},
			{
				title: '격리된 Lua 5.4 스크립팅',
				text: '스크립트마다 하나의 Lua VM과 샌드박스 환경, 명시적 isolation 및 reach 권한, 충돌·트리거·UI 이벤트.',
			},
			{
				title: 'Rapier 기반 3D 물리',
				text: '변환 가능한 콜라이더, 동적 바디, 트리거, 완전한 접촉 이벤트: on_collision, on_trigger 및 종료 이벤트.',
			},
			{
				title: '2D 및 방향성 3D 오디오',
				text: 'rodio 재생, 오디오 채널, 루프, 일시정지와 재개, 채널별 볼륨, Lua에서의 위치 기반 사운드.',
			},
			{
				title: '게임 내보내기',
				text: '파일 → 내보내기… 씬과 에셋을 gn-runtime과 함께 Windows 독립 실행 파일로 패키징합니다. 에디터와 의존성 불필요.',
			},
		],
	},
	code: {
		eyebrow: '스크립팅',
		titleBefore: 'Lua로 게임 로직을, ',
		titleGrad: '간단하게',
		lead: '각 Script 컴포넌트는 고유한 환경을 가진 Lua 5.4 VM에서 실행됩니다. 다른 스크립트와 무엇을 공유할지는 여러분이 정합니다.',
		points: [
			{
				title: '스크립트 간 명시적 권한',
				text: 'isolation(0..4)는 다른 스크립트가 읽고 호출하고 쓸 수 있는 범위를, reach(0..2)는 내 스크립트가 닿을 수 있는 대상을 정합니다.',
			},
			{
				title: '엔진 이벤트',
				text: 'on_collision, on_trigger, on_message 및 마우스 콜백은 Play가 일시정지 중일 때도 엔티티 소유 스크립트에 전달됩니다.',
			},
			{
				title: '샌드박스 환경',
				text: 'io, os, package, debug가 없고, 호출당 명령 제한이 있으며, 오류는 망가진 인스턴스만 비활성화합니다.',
			},
			{
				title: '선언적 API',
				text: 'entity, physics, input, audio, world, time, log, game: 일반 테이블처럼 읽고 쓰는 속성.',
			},
		],
		filename: 'player.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Lua 스크립트 예시',
		sample: {
			header: '-- player.lua',
			commentIsolation: '-- 다른 스크립트가 내 데이터를 읽음',
			commentReach: '-- 나는 그들의 격리를 존중함',
			triggerParam: 'other',
			doorVar: 'door',
			target: 'Door',
			message: 'open',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: '갤러리',
		titleBefore: '에디터와 렌더러를, ',
		titleGrad: '그대로',
		lead: '작동 중인 GameDitor와 렌더러가 회귀 테스트에서 직접 생성한 스크린샷. 보이는 그대로가 Zenith Engine이 그리는 화면입니다.',
		items: {
			editor: {
				title: 'GameDitor, 에디터',
				caption:
					'씬 계층, gizmo가 있는 실시간 Viewport, 컴포넌트 패널, 파일 탐색기, Play 바가 한 창에 모두 담겨 있습니다.',
				alt: 'GameDitor 실제 스크린샷: 월드, 평면, 큐브 1, 큐브 2, 방향광, 카메라 계층; 체커보드 평면과 두 큐브, 광원 gizmo가 있는 Viewport, 컴포넌트 및 탐색기 패널.',
			},
			shadows: {
				title: '동적 그림자',
				caption:
					'서로 다른 높이의 두 큐브가 놓인 체커보드 평면 위의 32탭 PCF 그림자 맵.',
				alt: '체커보드 평면 위 두 큐브와 그리드에 드리운 그림자.',
			},
			'two-lights': {
				title: '다중 광원',
				caption:
					'자체 그림자를 가진 역광과 주 방향광을 같은 프레임에서 합성.',
				alt: '독립적인 그림자를 가진 두 방향광으로 비춰진 체커보드 씬.',
			},
			'scene-hierarchy': {
				title: '계층과 무한 그리드',
				caption:
					'각 픽셀 광선을 자르는 절차적 그리드 위의 부모·자식·손자 씬.',
				alt: '지평선까지 뻗은 그리드 위의 계층화된 큐브들.',
			},
			texture: {
				title: '텍스처와 밉맵',
				caption: 'sRGB 샘플링, 밉맵, VRAM 텍스처 캐시를 갖춘 텍스처 glTF 모델.',
				alt: '체커보드 패턴과 빨간 표시가 있는 텍스처 큐브의 원근 뷰.',
			},
		},
	},
	cta: {
		eyebrow: '지금 시작하세요',
		titleBefore: 'Zenith Engine을 사용해 보세요 ',
		titleGrad: '{v}',
		lead: 'Windows x64 패키지를 다운로드하고 GameDitor를 열어, gn-runtime으로 첫 게임을 독립 실행 파일로 내보내세요.',
		download: 'Windows용 다운로드',
		github: 'GitHub에서 보기',
		note: 'Vulkan 1.3 GPU 필요 · Windows x64 · {size} · 소스 코드는 GitHub에',
	},
	footer: {
		tagline: 'Rust와 Vulkan으로 게임을 만들고 배포하는 경량 3D 엔진.',
		version: 'v{v}',
		product: '제품',
		downloads: '다운로드',
		docs: '문서',
		roadmap: '로드맵',
		resources: '리소스',
		architecture: '아키텍처',
		decisions: '기술 결정',
		community: '커뮤니티',
		releases: '릴리스',
		conventions: '프로젝트 규칙',
		copyright: '© {year} Zenith Engine. Rust와 Vulkan으로 제작.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
