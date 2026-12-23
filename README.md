# ZenithEngineWeb

Web oficial de **Zenith Engine** (0.9-beta): landing, descargas y documentación.

Sitio estático construido con **Astro + Starlight**, desplegado en Vercel en
`https://zenith-engine.vercel.app`.

## Estado

- **Fase 1 (hecha):** esqueleto Astro + Starlight, tema oscuro propio inspirado
  en el icono (obsidiana, blanco de la «Z» y ejes del gizmo rojo/verde/azul),
  landing completa y página de documentación inicial.
- **i18n (hecho):** inglés como idioma principal en la raíz (`/`) y español en
  `/es/`, con selector de idioma en la landing (escritorio y menú móvil) y en
  la documentación. La selección de idioma se persiste en IndexedDB y se
  restaura al volver a entrar.
- **Fase 2 (pendiente):** sincronización de la documentación de GameNgine
  (`docs/*.md` + README) y troceado de `DECISIONES.md` en índice + páginas.
- **Fase 3 (pendiente):** página de descargas con `releases.json` (última
  versión destacada + historial).
- **Fase 4 (pendiente):** pulido, OG image propia, accesibilidad y 404.

## Comandos

```powershell
npm install        # instalar dependencias
npm run dev        # servidor de desarrollo (http://localhost:4321)
npm run build      # build estático en dist/
npm run preview    # previsualizar el build
```

## Estructura

```text
astro.config.mjs          # configuración de Astro + Starlight (sitio, sidebar, tema)
public/
  favicon.svg             # icono de la marca (la «Z» con ejes 3D; zenith.svg)
  favicon.ico             # favicon 16–256 px, regenerado desde favicon.svg
  fonts/                  # Inter Regular/SemiBold + OFL (copiadas de GameNgine)
  screenshots/            # capturas de la galería (editor GameDitor + renders reales de gn-app)
src/
  components/
    Icon.astro            # iconos de línea de la landing
    Logo.astro            # marca con wordmark
    landing/              # Nav, Hero, Stats, Features, CodeShowcase, Gallery, Cta, Footer
    starlight/            # ThemeProvider (tema oscuro fijo) y ThemeSelect vacío
  content/docs/docs/      # documentación en inglés (Starlight) — Fase 2 la genera desde GameNgine
  content/docs/es/docs/   # documentación en español
  data/
    site.ts               # enlaces externos, versión, descarga
    gallery.ts            # lista de capturas de la galería
  i18n/translations.ts    # idiomas y todos los textos de la landing (es + en)
  layouts/BaseLayout.astro # <head>, SEO, hreflang, nav y footer de la landing
  pages/index.astro       # landing en inglés (/)
  pages/es/index.astro    # landing en español (/es/)
  scripts/
    lang.js               # persistencia de idioma en IndexedDB y redirección
  styles/
    theme.css             # tokens + @font-face (compartido)
    landing.css           # estilos de la landing
    docs-theme.css        # tema de Starlight
```

## Dónde tocar

- **Enlaces, versión y descarga:** `src/data/site.ts`. La descarga apunta
  directamente a GitHub Releases:
  `https://github.com/zzRinexD/ZenithEngine/releases/download/v0.9.0-beta/ZenithEngine-0.9-beta-win64.zip`.
- **Textos e idiomas:** `src/i18n/translations.ts`. El diccionario `en` está
  tipado como `typeof es`, así que TypeScript avisa si falta una traducción. El
  selector de idioma está en `Nav.astro` (escritorio + móvil); en la
  documentación lo aporta Starlight (`locales` en `astro.config.mjs`). Para
  añadir un idioma: añádelo a `languages`, crea su diccionario, registra sus
  docs en `astro.config.mjs` y añade `src/pages/<código>/index.astro` y
  `src/content/docs/<código>/docs/index.mdx`.
- **Persistencia de idioma:** `src/scripts/lang.js` guarda la selección en
  IndexedDB (`zenith_lang`) y redirige al idioma guardado al cargar la página.
- **Galería:** `src/data/gallery.ts` + imágenes en `public/screenshots/`. Los
  textos de cada captura están en `translations.ts` (`gallery.items`). El grid
  se adapta a cualquier cantidad de capturas.
- **Colores, tipografía y motivos del logo:** `src/styles/theme.css` define los
  tokens (obsidiana `#08080a`, blanco y los ejes del gizmo: rojo `#ff3b5c` X,
  verde `#00e676` Y y azul `#2979ff` Z). La landing (`landing.css`) traduce el
  icono a interfaz: aros orbítales rojo/verde/azul alrededor del hero y del CTA,
  tres puntos de ejes en cejas, píldoras y chips, filos rojo→verde→azul en
  estadísticas, CTA y pie, tarjetas y checks de scripting coloreados por eje,
  botón primario blanco como la «Z» y esquinas squircle en el icono. La
  documentación (`docs-theme.css`) comparte la paleta y el acento azul del eje Z.
- **Documentación:** `astro.config.mjs` (sidebar e idiomas) y
  `src/content/docs/docs/` (inglés) / `src/content/docs/es/docs/` (español).

## Despliegue en Vercel

1. Importar el repositorio `ZenithEngineWeb` en Vercel (proyecto `zenith-engine`).
2. Framework preset: **Astro**. Build: `npm run build`. Output: `dist/`.
3. Sin variables de entorno: el sitio es 100 % estático y no llama a la API de
   GitHub en tiempo de ejecución.

## Créditos

- Tipografía **Inter** (SIL Open Font License 1.1, ver `public/fonts/OFL.txt`).
- Icono de marca: `zenith.svg` → `public/favicon.svg` y `zenith.ico` →
  `public/favicon.ico` (la «Z» blanca con los ejes 3D), usados como logo de la
  landing y de la documentación y como favicon. Para que se lea más grande a
  tamaño pequeño, el SVG está recortado al squircle (`viewBox="30 30 452 452"`)
  con el grupo interior escalado a 1,50×, y el ICO se regeneró desde ese SVG en
  siete tamaños (16, 24, 32, 48, 64, 128 y 256 px, entradas PNG).
- Capturas de la galería: `editor-gameditor.webp` es una captura real de
  GameDitor; el resto son renders reales de los tests golden de `gn-app` en
  [GameNgine](https://github.com/zzRinexD/ZenithEngine). La captura del editor
  se usa también en el hero.
