# ZenithEngineWeb

Web oficial de **Zenith Engine** (0.9-beta): landing, descargas y documentación.

Sitio estático construido con **Astro + Starlight**, desplegado en Vercel en
`https://zenith-engine.vercel.app`.

## Estado

- **Fase 1 (hecha):** esqueleto Astro + Starlight, tema oscuro propio (Inter +
  azul eléctrico/cian), landing completa y página de documentación inicial.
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
  favicon.svg             # marca (cubo isométrico azul→cian)
  fonts/                  # Inter Regular/SemiBold + OFL (copiadas de GameNgine)
  screenshots/            # capturas de la galería (editor GameDitor + renders reales de gn-app)
src/
  components/
    Icon.astro            # iconos de línea de la landing
    Logo.astro            # marca con wordmark
    landing/              # Nav, Hero, Stats, Features, CodeShowcase, Gallery, Cta, Footer
    starlight/            # ThemeProvider (tema oscuro fijo) y ThemeSelect vacío
  content/docs/docs/      # documentación (Starlight) — Fase 2 la genera desde GameNgine
  data/
    site.ts               # enlaces externos, versión, descarga
    gallery.ts            # lista de capturas de la galería
  pages/index.astro       # landing
  styles/
    theme.css             # tokens + @font-face (compartido)
    landing.css           # estilos de la landing
    docs-theme.css        # tema de Starlight
```

## Dónde tocar

- **Enlaces, versión y descarga:** `src/data/site.ts`. La descarga apunta
  directamente a GitHub Releases:
  `https://github.com/zzRinexD/ZenithEngine/releases/download/v0.9.0-beta/ZenithEngine-0.9-beta-win64.zip`.
- **Galería:** `src/data/gallery.ts` + imágenes en `public/screenshots/`. El grid
  se adapta a cualquier cantidad de capturas.
- **Colores y tipografía:** `src/styles/theme.css` (tokens) y
  `src/components/landing/*` (contenido).
- **Documentación:** `astro.config.mjs` (sidebar) y `src/content/docs/docs/`.

## Despliegue en Vercel

1. Importar el repositorio `ZenithEngineWeb` en Vercel (proyecto `zenith-engine`).
2. Framework preset: **Astro**. Build: `npm run build`. Output: `dist/`.
3. Sin variables de entorno: el sitio es 100 % estático y no llama a la API de
   GitHub en tiempo de ejecución.

## Créditos

- Tipografía **Inter** (SIL Open Font License 1.1, ver `public/fonts/OFL.txt`).
- Capturas de la galería: `editor-gameditor.webp` es una captura real de
  GameDitor; el resto son renders reales de los tests golden de `gn-app` en
  [GameNgine](https://github.com/zzRinexD/ZenithEngine). La captura del editor
  se usa también en el hero.
