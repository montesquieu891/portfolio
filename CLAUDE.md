# CLAUDE.md — Portafolio personal

Reglas estrictas para cualquier sesión que trabaje en este repo. Si una tarea choca con estas reglas, frená y preguntá antes de romperlas.

@AGENTS.md

## Stack

- **Astro** (salida estática) + **TypeScript estricto** (`astro/tsconfigs/strict`) + **Tailwind CSS v4** (vía `@tailwindcss/vite`).
- Pensado para deploy en **Vercel** (estático, sin adapter mientras no haga falta SSR).
- Antes de dar algo por terminado: `npm run check` (tipos) y `npm run build` sin errores.

## Contenido desacoplado

- **Todo** el contenido (bio, experiencia, proyectos, textos de UI) vive en `src/data/`, separado por idioma:
  - `src/data/es.ts` y `src/data/en.ts` → contenido traducible, tipado con `SiteContent`.
  - `src/data/shared.ts` → datos que no dependen del idioma (nombre, email, URLs de redes).
  - `src/data/types.ts` → esquema. Cualquier campo nuevo se agrega acá primero.
  - `src/data/index.ts` → `getContent(locale)` y la lista de `locales`.
- **Nunca** hardcodear texto visible en los componentes. Los componentes reciben datos por props.
- Ambos idiomas deben tener siempre la misma estructura (el tipo lo obliga).

## i18n

- Enrutamiento nativo de Astro: `/es/` y `/en/` (`prefixDefaultLocale: true`), `/` redirige a `/es/`.
- Páginas en `src/pages/[lang]/` con `getStaticPaths` sobre `locales`.
- Casos de estudio con ruta traducida: `src/pages/es/proyectos/[slug].astro` y `src/pages/en/projects/[slug].astro` (`getStaticPaths` con `caseStudyStaticPaths(locale)`). Ambas renderizan `src/components/case-study/CaseStudyView.astro`.
  - Las URLs se arman solo con `caseStudyUrl(locale, slug)` de `src/utils/i18n.ts`, que guarda el segmento de cada idioma (`proyectos` / `projects`). Si se renombra una carpeta, se actualiza ahí.
  - El `slug` es el mismo en ambos idiomas; el build falla si hay slugs repetidos o si los casos de estudio no coinciden entre idiomas.
- Selector simple `ES | EN` que lleva a la misma ruta en el otro idioma (`getRelativeLocaleUrl`). Cuando la ruta cambia según el idioma, la página pasa `alternates` (`caseStudyAlternates(slug)`) a `BaseLayout` (hreflang) y a `LanguageSwitcher`.

## Layout

- Desktop: **split-screen de 2 columnas** (inspirado en brittanychiang.com).
  - **Izquierda fija (`sticky`)**: nombre, titular, navegación interna por anclas (con estado activo), selector ES/EN y accesos directos: LinkedIn, GitHub, CV en PDF y Email con botón para copiar al portapapeles.
  - **Derecha scrolleable**: Sobre mí → Experiencia → 3-4 Proyectos Estrella → enlace a Archivo.
- Mobile: una sola columna apilada, mismo orden.

## Tema

- **Un solo modo fijo.** NO implementar toggle claro/oscuro ni `prefers-color-scheme`.
- Colores definidos como tokens en `@theme` dentro de `src/styles/global.css`; los componentes usan esos tokens, no colores sueltos.
- Paleta "Obsidiana & Ámbar": `surface` #0C0C0E, `raised` #16161A, `ink` #F4F4F5, `muted` #A1A1AA, `accent` #F59E0B (único acento: links activos, tags, línea activa del nav, bordes en hover).
- Tipografía (Fonts API nativa de Astro, self-hosted, en `astro.config.mjs`): **Inter** (`font-sans`) para cuerpo y títulos; **JetBrains Mono** (`font-mono`) para fechas, tags, selector ES/EN y etiquetas técnicas.
- Íconos: SVG inline en `src/components/Icon.astro` (nada de librerías de íconos).

## Animaciones

- **Solo CSS puro acelerado por GPU**: `transform`/`translate`/`scale`, `opacity` y un gradiente radial que sigue al cursor.
  - Única excepción acordada: las líneas del menú lateral animan `width` (`w-8` → `w-16`), porque así el texto se desliza junto con la línea.
- **Prohibido** instalar librerías de animación (Framer Motion, GSAP, Motion One, AOS, etc.).
- Hover en tarjetas de proyecto: `scale-[1.02]` con transición suave.
- Efecto foco en listas (`InteractiveCard.astro`, lista con `group/list`), solo en desktop (`lg:`): la tarjeta en hover/foco se destaca (fondo `raised`, borde ámbar sutil, brillo superior `shadow-card-glow`, `scale-[1.02]`, título en ámbar) y las demás de la misma lista bajan a `opacity-50`.
- Flecha ↗ (`CardArrow.astro`) junto al título de toda tarjeta que tenga link; se desplaza arriba-derecha en hover de la tarjeta. Una experiencia sin `url` no lleva flecha.
- Spotlight del cursor: overlay `fixed inset-0 z-30 pointer-events-none` con `radial-gradient(600px at var(--x) var(--y), --color-glow, transparent 80%)` (ámbar al 9%). El script solo actualiza `--x`/`--y` dentro de `requestAnimationFrame`. Oculto con `pointer: coarse` y `prefers-reduced-motion`.
- Respetar `prefers-reduced-motion` (`motion-reduce:`).
- El único JS permitido para efectos es mínimo y vanilla (p. ej. actualizar variables CSS con la posición del cursor).

## Qué NO incluir

- Barras o porcentajes de skills.
- Formularios de contacto.
- Iframes embebidos.

## Proyectos

- Una sola lista `projects` por idioma. `featured: true` → home (**3-4**, el build falla si no se cumple); todos aparecen en `/[lang]/archive` con resumen, stack y links.
- `links` exige al menos `demo` o `github`. `award` opcional se muestra como badge ámbar con trofeo (home, Archivo y caso de estudio).
- Links: los externos (`Ver demo ↗`, `Código en GitHub ↗`) llevan la flecha diagonal ↗; los internos (caso de estudio, siguiente caso) llevan →.

### Estructura de cada Proyecto Estrella

1. Imagen preview **16:9** (`aspect-video`) con link externo a la demo (si no hay demo, al repo).
2. **2 líneas**: problema de negocio + impacto (campos `problem` e `impact`).
3. **3-4 bullet points técnicos** de stack/arquitectura (tupla tipada de 3 o 4 strings).
4. Link a **GitHub** (y a la demo) cuando existan.
5. Con caso de estudio, el **título** y el link `Ver caso de estudio →` llevan a la página interna; la imagen sigue llevando a la demo (o al repo). Sin caso de estudio, el título lleva a la demo con ↗.

### Casos de estudio (`caseStudy`)

Campo opcional de `FeaturedProject` (tipos en `src/data/types.ts`). Enfoque editorial: criterio, rigor y límites reales, lectura de ~2 minutos. No es una ficha técnica.

- **Bloques** (cada proyecto incluye solo los que le suman):
  - `verdict` (**obligatorio**): `{ question, answer }`, memo ejecutivo de 20 segundos.
  - `kpis` (opcional): 3 o 4 `{ label, value, note? }` (`ThreeOrFour<CaseStudyKpi>`).
  - `decisions` (opcional): `{ choice, alternative, reason }`, qué se eligió, qué se descartó y por qué.
  - `rigor` (opcional, ML/Research): `{ title, detail }`, cómo se evitó el autoengaño.
  - `pipeline` (opcional, Producto/Ingeniería): pasos `{ step, title, detail }`; el número se agrega solo.
  - `limits` (**obligatorio**): 2 a 4 bullets (`TwoToFour<string>`).
- **Datos reales:** métricas tomadas de los READMEs y la documentación de cada repo. Nada inventado; si falta un dato, se señala para revisión.
- **Rótulos** de la vista en `ui.caseStudy` (`es.ts` / `en.ts`).
- **Diseño:** una columna `max-w-3xl mx-auto px-6 py-12`, con fondo y spotlight del layout base. Orden:
  1. Barra superior: `← Volver a proyectos` (a `/[lang]/#projects`) y selector ES | EN.
  2. Encabezado: rótulo, título, badge de premio, problema, links externos e imagen 16:9.
  3. Veredicto: borde izquierdo ámbar, fondo `raised`.
  4. KPIs en `font-mono`.
  5. `decisions`, `rigor` y `pipeline`, solo si están.
  6. Límites reales.
  7. Siguiente caso, circular en el orden de la home.
