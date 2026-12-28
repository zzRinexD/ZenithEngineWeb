import type { Translation } from '../translations';

export const pl: Translation = {
	size: '12,5 MB',
	skipLink: 'Przejdź do treści',
	meta: {
		title: 'Zenith Engine — Silnik 3D w Rust i Vulkan',
		description:
			'Zenith Engine to lekki silnik gier 3D w Rust i Vulkan z edytorem w czasie rzeczywistym, odizolowanym skryptowaniem Lua 5.4, fizyką Rapier i eksportem do samodzielnego pliku EXE na Windows.',
		ogLocale: 'pl_PL',
	},
	nav: {
		home: 'Zenith Engine — Strona główna',
		mainLabel: 'Główna',
		features: 'Funkcje',
		scripting: 'Skrypty',
		gallery: 'Galeria',
		docs: 'Dokumentacja',
		download: 'Pobierz',
		downloadAria: 'Pobierz {v} dla Windows',
		githubAria: 'Zenith Engine na GitHub',
		language: 'Język',
		menuOpen: 'Otwórz menu nawigacji',
		menuLabel: 'Nawigacja mobilna',
		menuLanguage: 'Wybierz język',
	},
	hero: {
		pillVersion: '{v} jest już dostępna',
		pillPlatform: 'Windows x64',
		titleBefore: 'Twórz gry, ',
		titleGrad: 'nie walcz z silnikiem',
		titleAfter: '.',
		lead: 'Od pomysłu do pliku EXE: edytor w czasie rzeczywistym, skrypty Lua, fizyka i audio — wszystko w jednym szybkim silniku w Rust i Vulkan.',
		download: 'Pobierz {v}',
		docs: 'Dokumentacja',
		metaAria: 'Wymagania i funkcje',
		meta: ['Windows x64 · {size}', 'Renderowanie Vulkan 1.3', 'Rust · edition 2024'],
		windowTitle: 'GameDitor — Edytor Zenith Engine',
		shotAlt:
			'Rzeczywisty zrzut edytora GameDitor: hierarchia sceny, Viewport z szachownicą, dwa sześciany i gizmo światła kierunkowego, panel komponentów i Eksplorator.',
		chipLeft: 'Cienie PCF · 32 próbki',
		chipRight: 'Viewport w czasie rzeczywistym · gizmo 3D',
	},
	stats: {
		aria: 'Zenith Engine w liczbach',
		items: [
			{ value: '15', label: 'wyspecjalizowanych crate’ów w workspace' },
			{ value: '128', label: 'udokumentowanych decyzji technicznych' },
			{ value: '720+', label: 'testów automatycznych w silniku' },
			{ value: '0', label: 'unsafe poza gn-rhi' },
		],
	},
	features: {
		eyebrow: 'Funkcje',
		titleBefore: 'Wszystko, co najważniejsze w silniku, ',
		titleGrad: 'bez zbędnych dodatków',
		lead: 'Każdy element napisany jest w bezpiecznym Rust i mieszka we własnym crate. Kompaktowy silnik, mierzony testami i udokumentowany decyzja po decyzji.',
		items: [
			{
				title: 'Czyste renderowanie Vulkan 1.3',
				text: 'Własne RHI na ash z shaderami WGSL kompilowanymi przez naga. Cienie PCF na 32 próbki, do 8 świateł kierunkowych i cache zasobów według zawartości.',
			},
			{
				title: 'Wizualny edytor GameDitor',
				text: 'Hierarchia, Inspektor z cofaniem i ponawianiem, Viewport w czasie rzeczywistym z gizmo 3D, natychmiastowy tryb Play i wbudowany edytor kodu Lua.',
			},
			{
				title: 'Odizolowane skrypty Lua 5.4',
				text: 'Jedna maszyna Lua na skrypt z piaskownicą, jawnymi uprawnieniami isolation i reach oraz zdarzeniami kolizji, triggerów i UI.',
			},
			{
				title: 'Fizyka 3D z Rapier',
				text: 'Przekształcalne collidery, ciała dynamiczne, triggery i pełne zdarzenia kontaktu: on_collision, on_trigger i ich zakończenia.',
			},
			{
				title: 'Audio 2D i kierunkowe 3D',
				text: 'Odtwarzanie przez rodio, kanały audio, pętle, pauza i wznawianie, głośność na kanał i dźwięk pozycjonowany z Lua.',
			},
			{
				title: 'Wyeksportuj swoją grę',
				text: 'Plik → Eksportuj… pakuje scenę i zasoby razem z gn-runtime w samodzielny plik EXE dla Windows, bez edytora ani zależności.',
			},
		],
	},
	code: {
		eyebrow: 'Skrypty',
		titleBefore: 'Logika gry w Lua, ',
		titleGrad: 'bez ceregieli',
		lead: 'Każdy komponent Script działa we własnej maszynie Lua 5.4 z własnym środowiskiem. Ty decydujesz, co udostępnia innym.',
		points: [
			{
				title: 'Jawne uprawnienia między skryptami',
				text: 'isolation(0..4) decyduje, co inne skrypty mogą czytać, wywoływać lub zapisywać; reach(0..2) decyduje, do kogo może dotrzeć twój skrypt.',
			},
			{
				title: 'Zdarzenia silnika',
				text: 'on_collision, on_trigger, on_message i callbacki myszy trafiają do skryptu właściciela encji, także gdy Play jest wstrzymane.',
			},
			{
				title: 'Środowisko w piaskownicy',
				text: 'Bez io, os, package i debug, z limitem instrukcji na wywołanie i błędami, które wyłączają tylko zepsutą instancję.',
			},
			{
				title: 'Deklaratywne API',
				text: 'entity, physics, input, audio, world, time, log i game: właściwości czytane i zapisywane jak zwykłe tabele.',
			},
		],
		filename: 'gracz.lua',
		langLabel: 'Lua 5.4',
		codeAria: 'Przykładowy skrypt Lua',
		sample: {
			header: '-- gracz.lua',
			commentIsolation: '-- inne skrypty czytają moje dane',
			commentReach: '-- szanuję ich izolację',
			triggerParam: 'inny',
			doorVar: 'drzwi',
			target: 'Drzwi',
			message: 'otworz',
			file: 'portal.ogg',
		},
	},
	gallery: {
		eyebrow: 'Galeria',
		titleBefore: 'Edytor i renderer, ',
		titleGrad: 'bez poprawek',
		lead: 'GameDitor w akcji i zrzuty wygenerowane przez sam renderer podczas testów regresyjnych. To, co widzisz, jest dokładnie tym, co rysuje Zenith Engine.',
		items: {
			editor: {
				title: 'GameDitor, edytor',
				caption:
					'Hierarchia sceny, Viewport w czasie rzeczywistym z gizmo, panel komponentów, Eksplorator plików i pasek Play — wszystko w jednym oknie.',
				alt: 'Rzeczywisty zrzut GameDitor: hierarchia z Świat, Płaszczyzna, Sześcian 1, Sześcian 2, Światło kierunkowe i Kamera; Viewport z szachownicą, dwoma sześcianami i gizmo światła oraz panele komponentów i Eksploratora.',
			},
			shadows: {
				title: 'Dynamiczne cienie',
				caption:
					'Mapa cieni PCF na 32 próbki na szachownicy z dwoma sześcianami na różnych wysokościach.',
				alt: 'Szachownica z dwoma sześcianami i ich cieniami rzucanymi na siatkę.',
			},
			'two-lights': {
				title: 'Wiele świateł',
				caption:
					'Główne światło kierunkowe i światło kontrowe z własnym cieniem, sumowane w tej samej klatce.',
				alt: 'Scena na szachownicy oświetlona dwoma światłami kierunkowymi z niezależnymi cieniami.',
			},
			'scene-hierarchy': {
				title: 'Hierarchia i nieskończona siatka',
				caption:
					'Scena rodzic, dziecko i wnuk na proceduralnej siatce tnącej promień każdego piksela.',
				alt: 'Sześciany w hierarchii na siatce sięgającej po horyzont.',
			},
			texture: {
				title: 'Tekstury i mipmapy',
				caption:
					'Teksturowany model glTF z próbkowaniem sRGB, mipmapami i cache tekstur w VRAM.',
				alt: 'Teksturowany sześcian we wzór szachownicy z czerwonymi znakami w perspektywie.',
			},
		},
	},
	cta: {
		eyebrow: 'Zacznij dziś',
		titleBefore: 'Wypróbuj Zenith Engine ',
		titleGrad: '{v}',
		lead: 'Pobierz pakiet dla Windows x64, otwórz GameDitor i wyeksportuj pierwszą grę z gn-runtime do samodzielnego pliku EXE.',
		download: 'Pobierz dla Windows',
		github: 'Zobacz na GitHub',
		note: 'Wymaga GPU z Vulkan 1.3 · Windows x64 · {size} · Kod źródłowy na GitHub',
	},
	footer: {
		tagline: 'Lekki silnik 3D do tworzenia i wydawania gier w Rust i Vulkan.',
		version: 'v{v}',
		product: 'Produkt',
		downloads: 'Pobieranie',
		docs: 'Dokumentacja',
		roadmap: 'Plan rozwoju',
		resources: 'Zasoby',
		architecture: 'Architektura',
		decisions: 'Decyzje techniczne',
		community: 'Społeczność',
		releases: 'Wydania',
		conventions: 'Konwencje projektu',
		copyright: '© {year} Zenith Engine. Zbudowane z Rust i Vulkan.',
		stack: 'GameDitor · GameNgine · Lua 5.4',
	},
};
