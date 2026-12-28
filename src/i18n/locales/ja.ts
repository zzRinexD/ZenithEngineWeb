import type { Translation } from '../translations';

export const ja: Translation = {
	size: '12.5 MB',
	skipLink: 'コンテンツへスキップ',
	meta: {
		title: 'Zenith Engine — Rust と Vulkan の 3D ゲームエンジン',
		description:
			'Zenith Engine は Rust と Vulkan で作られた軽量な 3D ゲームエンジン。リアルタイムエディター、隔離された Lua 5.4 スクリプト、Rapier 物理、Windows 向け単体実行ファイルへのエクスポートを備えます。',
		ogLocale: 'ja_JP',
	},
	nav: {
		home: 'Zenith Engine — ホーム',
		mainLabel: 'メイン',
		features: '機能',
		scripting: 'スクリプト',
		gallery: 'ギャラリー',
		docs: 'ドキュメント',
		download: 'ダウンロード',
		downloadAria: '{v} を Windows 用にダウンロード',
		githubAria: 'GitHub の Zenith Engine',
		language: '言語',
		menuOpen: 'ナビゲーションメニューを開く',
		menuLabel: 'モバイルナビゲーション',
		menuLanguage: '言語を選択',
	},
	hero: {
		pillVersion: '{v} が利用可能になりました',
		pillPlatform: 'Windows x64',
		titleBefore: 'ゲームを作ろう。',
		titleGrad: 'エンジン実装に悩まされない',
		titleAfter: '。',
		lead: 'アイデアから実行ファイルまで。リアルタイムエディター、Lua スクリプト、物理、オーディオを、Rust と Vulkan の高速なエンジンひとつに。',
		download: '{v} をダウンロード',
		docs: 'ドキュメント',
		metaAria: '要件と機能',
		meta: ['Windows x64 · {size}', 'Vulkan 1.3 レンダリング', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Zenith Engine エディター',
		shotAlt:
			'GameDitor エディターの実際のスクリーンショット：シーン階層、チェッカーボード平面と 2 つのキューブ、平行光源のギズモを表示する Viewport、コンポーネントパネルとエクスプローラー。',
		chipLeft: 'PCF シャドウ · 32 タップ',
		chipRight: 'リアルタイム Viewport · 3D ギズモ',
	},
	stats: {
		aria: 'Zenith Engine の数字',
		items: [
			{ value: '15', label: 'ワークスペース内の専門クレート' },
			{ value: '128', label: '文書化された技術的決定' },
			{ value: '720+', label: 'エンジン全体の自動テスト' },
			{ value: '0', label: 'gn-rhi 以外の unsafe' },
		],
	},
	features: {
		eyebrow: '機能',
		titleBefore: 'エンジンの要点をすべて、',
		titleGrad: '無駄なく',
		lead: 'すべての部品は安全な Rust で書かれ、独自のクレートに収まっています。テストで測られ、決定ごとに文書化されたコンパクトなエンジンです。',
		items: [
			{
				title: '純粋な Vulkan 1.3 レンダリング',
				text: 'ash 上の独自 RHI と、naga でコンパイルされる WGSL シェーダー。32 タップ PCF シャドウ、最大 8 つの平行光源、コンテンツ単位のリソースキャッシュ。',
			},
			{
				title: 'ビジュアルエディター GameDitor',
				text: '階層、元に戻す・やり直し付き Inspector、3D ギズモ付きリアルタイム Viewport、即時 Play モード、内蔵 Lua コードエディター。',
			},
			{
				title: '隔離された Lua 5.4 スクリプト',
				text: 'スクリプトごとに 1 つの Lua VM とサンドボックス環境、明示的な isolation と reach 権限、衝突・トリガー・UI イベント。',
			},
			{
				title: 'Rapier による 3D 物理',
				text: '変換可能なコライダー、動的ボディ、トリガー、完全な接触イベント：on_collision、on_trigger とその終了イベント。',
			},
			{
				title: '2D と指向性 3D オーディオ',
				text: 'rodio による再生、オーディオチャンネル、ループ、一時停止と再開、チャンネルごとの音量、Lua からの位置付きサウンド。',
			},
			{
				title: 'ゲームを書き出そう',
				text: 'ファイル → エクスポート… で、シーンとアセットを gn-runtime と一緒に Windows 向け単体実行ファイルにまとめます。エディターも依存関係も不要。',
			},
		],
	},
	code: {
		eyebrow: 'スクリプト',
		titleBefore: 'Lua でゲームロジックを、',
		titleGrad: '気軽に',
		lead: '各 Script コンポーネントは独自の環境を持つ Lua 5.4 VM で動作します。他のスクリプトと何を共有するかはあなたが決めます。',
		points: [
			{
				title: 'スクリプト間の明示的な権限',
				text: 'isolation(0..4) が他のスクリプトの読み取り・呼び出し・書き込みを決め、reach(0..2) がこのスクリプトの到達範囲を決めます。',
			},
			{
				title: 'エンジンイベント',
				text: 'on_collision、on_trigger、on_message、マウスコールバックは、Play が一時停止中でもエンティティの所有者スクリプトに届きます。',
			},
			{
				title: 'サンドボックス環境',
				text: 'io、os、package、debug はなく、呼び出しごとの命令数制限と、壊れたインスタンスだけを無効化するエラー処理。',
			},
			{
				title: '宣言的 API',
				text: 'entity、physics、input、audio、world、time、log、game：通常のテーブルのように読み書きできるプロパティ。',
			},
		],
		filename: 'player.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Lua スクリプトの例',
		sample: {
			header: '-- player.lua',
			commentIsolation: '-- 他のスクリプトが自分のデータを読む',
			commentReach: '-- 相手の隔離を尊重する',
			triggerParam: 'other',
			doorVar: 'door',
			target: 'Door',
			message: 'open',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'ギャラリー',
		titleBefore: 'エディターとレンダラーを、',
		titleGrad: 'そのまま',
		lead: 'GameDitor の動作と、レンダラー自身の回帰テストで生成されたスクリーンショット。見えているものが Zenith Engine の描画そのものです。',
		items: {
			editor: {
				title: 'GameDitor、エディター',
				caption:
					'シーン階層、ギズモ付きリアルタイム Viewport、コンポーネントパネル、ファイルエクスプローラー、Play バーが 1 つのウィンドウに。',
				alt: 'GameDitor の実際のスクリーンショット：ワールド、平面、キューブ 1、キューブ 2、平行光源、カメラの階層。チェッカーボード平面、2 つのキューブ、光源ギズモの Viewport、コンポーネントとエクスプローラーのパネル。',
			},
			shadows: {
				title: '動的シャドウ',
				caption:
					'高さの異なる 2 つのキューブを置いたチェッカーボード平面上の 32 タップ PCF シャドウマップ。',
				alt: 'チェッカーボード平面に置かれた 2 つのキューブと、グリッドに落ちる影。',
			},
			'two-lights': {
				title: '複数光源',
				caption:
					'メインの平行光源と、独自の影を持つ逆光を同じフレームで合成。',
				alt: '独立した影を持つ 2 つの平行光源に照らされたチェッカーボードシーン。',
			},
			'scene-hierarchy': {
				title: '階層と無限グリッド',
				caption:
					'各ピクセルのレイを切断するプロシージャルグリッド上の親・子・孫シーン。',
				alt: '地平線まで広がるグリッド上の階層化されたキューブ。',
			},
			texture: {
				title: 'テクスチャとミップマップ',
				caption:
					'sRGB サンプリング、ミップマップ、VRAM テクスチャキャッシュを備えたテクスチャ付き glTF モデル。',
				alt: 'チェッカーパターンと赤いマークの付いたテクスチャ付きキューブを透視表示。',
			},
		},
	},
	cta: {
		eyebrow: '今すぐ始める',
		titleBefore: 'Zenith Engine を試す ',
		titleGrad: '{v}',
		lead: 'Windows x64 パッケージをダウンロードし、GameDitor を開いて、gn-runtime で最初のゲームを単体実行ファイルにエクスポートしましょう。',
		download: 'Windows 用にダウンロード',
		github: 'GitHub で見る',
		note: 'Vulkan 1.3 対応 GPU が必要 · Windows x64 · {size} · ソースコードは GitHub に',
	},
	footer: {
		tagline: 'Rust と Vulkan でゲームを作って配布するための軽量な 3D エンジン。',
		version: 'v{v}',
		product: '製品',
		downloads: 'ダウンロード',
		docs: 'ドキュメント',
		roadmap: 'ロードマップ',
		resources: 'リソース',
		architecture: 'アーキテクチャ',
		decisions: '技術的決定',
		community: 'コミュニティ',
		releases: 'リリース',
		conventions: 'プロジェクト規約',
		copyright: '© {year} Zenith Engine. Rust と Vulkan で構築。',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
