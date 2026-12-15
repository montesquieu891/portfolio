/** Esquema de contenido del portafolio. Todo campo nuevo se agrega acá primero. */

import type { ImageMetadata } from 'astro';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Datos que no dependen del idioma. */
export interface SharedData {
  name: string;
  email: string;
  links: {
    linkedin: string;
    github: string;
  };
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  url?: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

/** Tuplas con largo acotado: el tipo hace cumplir los rangos de CLAUDE.md. */
export type ThreeOrFour<T> = [T, T, T] | [T, T, T, T];
export type TwoToFour<T> = [T, T] | [T, T, T] | [T, T, T, T];

/** 3 o 4 bullets técnicos, ni más ni menos. */
export type TechBullets = ThreeOrFour<string>;

/** Al menos uno de los dos links es obligatorio. */
export type ProjectLinks = { demo: string; github?: string } | { demo?: string; github: string };

interface ProjectBase {
  slug: string;
  title: string;
  /** Una línea para el Archivo. */
  summary: string;
  /** Tags de tecnologías (Archivo). */
  stack: string[];
  links: ProjectLinks;
  /** Premio o reconocimiento, se muestra como badge. */
  award?: string;
}

// ── Caso de estudio ─────────────────────────────────────────────
// Bloques modulares: cada proyecto incluye solo los que le suman.
// `verdict` y `limits` son obligatorios; el resto, opcional.

/** Memo ejecutivo: qué se preguntaba y qué se concluyó (TL;DR en 20 segundos). */
export interface CaseStudyVerdict {
  question: string;
  answer: string;
}

export interface CaseStudyKpi {
  label: string;
  value: string;
  note?: string;
}

/** Criterio por sobre stack: qué se eligió, qué se descartó y por qué. */
export interface CaseStudyDecision {
  choice: string;
  alternative: string;
  reason: string;
}

/** Cómo se evitó el autoengaño (ideal para ML/Research). */
export interface CaseStudyRigorItem {
  title: string;
  detail: string;
}

/** Paso de un flujo ordenado (ideal para Producto/Ingeniería). `step` es la etiqueta corta del paso. */
export interface CaseStudyStep {
  step: string;
  title: string;
  detail: string;
}

export interface CaseStudy {
  verdict: CaseStudyVerdict;
  kpis?: ThreeOrFour<CaseStudyKpi>;
  decisions?: CaseStudyDecision[];
  rigor?: CaseStudyRigorItem[];
  pipeline?: CaseStudyStep[];
  /** Límites reales: supuestos, dónde deja de convenir o qué falta para operar en vivo. */
  limits: TwoToFour<string>;
}

/** Proyecto estrella: aparece en la home (3-4 en total) y en el Archivo. */
export interface FeaturedProject extends ProjectBase {
  featured: true;
  /** Línea 1: problema de negocio. */
  problem: string;
  /** Línea 2: impacto. */
  impact: string;
  /** Preview 16:9 importada desde src/assets/projects/ (Astro la optimiza). `null` muestra un placeholder. */
  image: { src: ImageMetadata; alt: string } | null;
  tech: TechBullets;
  /** Página interna en /es/proyectos/[slug] y /en/projects/[slug]. El `slug` debe ser igual en ambos idiomas. */
  caseStudy?: CaseStudy;
}

/** Proyecto que solo aparece en el Archivo. */
export interface ArchivedProject extends ProjectBase {
  featured: false;
}

export type Project = FeaturedProject | ArchivedProject;

export type SectionId = 'about' | 'experience' | 'projects';

export interface UiStrings {
  nav: Record<SectionId, string>;
  sectionTitles: Record<SectionId, string>;
  sectionsNavLabel: string;
  languageLabel: string;
  links: {
    linkedin: string;
    github: string;
    cv: string;
    email: string;
  };
  copyEmail: string;
  copied: string;
  copyFailed: string;
  viewDemo: string;
  viewCode: string;
  viewArchive: string;
  backHome: string;
  archiveTitle: string;
  archiveIntro: string;
  imagePlaceholder: string;
  caseStudy: {
    /** Rótulo de la página ("Caso de estudio"). */
    eyebrow: string;
    viewCaseStudy: string;
    backToProjects: string;
    verdictTitle: string;
    questionLabel: string;
    answerLabel: string;
    kpisTitle: string;
    decisionsTitle: string;
    choiceLabel: string;
    alternativeLabel: string;
    reasonLabel: string;
    rigorTitle: string;
    pipelineTitle: string;
    limitsTitle: string;
    nextCase: string;
  };
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  headline: string;
  tagline: string;
  /** Ruta al CV en PDF dentro de /public. */
  cvUrl: string;
  /** Párrafos de "Sobre mí". */
  about: string[];
  experience: Experience[];
  /** Todos los proyectos, en orden. Los `featured: true` (3-4) van a la home. */
  projects: Project[];
  ui: UiStrings;
}
