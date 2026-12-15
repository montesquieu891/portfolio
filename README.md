# Juan Andrés Fernández — Portafolio

Portafolio personal de Data Science, finanzas cuantitativas y Machine Learning.

**Sitio:** https://juan-andres-fernandez.vercel.app

## Stack

- [Astro](https://astro.build) (sitio estático) + TypeScript estricto
- Tailwind CSS v4
- Deploy en Vercel

Animaciones solo con CSS (sin librerías), contenido bilingüe (`/es/` y `/en/`) y respeto por `prefers-reduced-motion`.

## Estructura

```
src/
├── data/          # Todo el contenido, separado por idioma (es.ts, en.ts) y tipado en types.ts
├── components/    # Componentes de UI (sin texto hardcodeado)
├── layouts/       # Layout base: fuentes, meta y spotlight del cursor
├── pages/[lang]/  # Home y Archivo por idioma
└── styles/        # Tokens de diseño (paleta Obsidiana & Ámbar)
```

Para editar textos, experiencia o proyectos, se modifica solo `src/data/`.

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:4321
npm run check   # chequeo de tipos
npm run build   # build de producción en dist/
```
