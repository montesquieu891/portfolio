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
- Selector simple `ES | EN` que lleva a la misma ruta en el otro idioma (`getRelativeLocaleUrl`).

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
- `links` exige al menos `demo` o `github`. `award` opcional se muestra como badge ámbar con trofeo (home y Archivo).

### Estructura de cada Proyecto Estrella

1. Imagen preview **16:9** (`aspect-video`) con link externo a la demo (si no hay demo, al repo).
2. **2 líneas**: problema de negocio + impacto (campos `problem` e `impact`).
3. **3-4 bullet points técnicos** de stack/arquitectura (tupla tipada de 3 o 4 strings).
4. Link a **GitHub** (y a la demo) cuando existan.
