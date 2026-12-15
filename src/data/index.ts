import { en } from './en';
import { es } from './es';
import { shared } from './shared';
import { locales, type CaseStudy, type FeaturedProject, type Locale, type SiteContent } from './types';

const content: Record<Locale, SiteContent> = { es, en };

export { locales, shared };
export type { Locale };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function getContent(locale: Locale): SiteContent {
  return content[locale];
}

export function getFeaturedProjects(site: SiteContent): FeaturedProject[] {
  return site.projects.filter((p): p is FeaturedProject => p.featured);
}

export type CaseStudyProject = FeaturedProject & { caseStudy: CaseStudy };

/** Proyectos estrella que tienen página de caso de estudio, en el orden de la home. */
export function getCaseStudyProjects(site: SiteContent): CaseStudyProject[] {
  return getFeaturedProjects(site).filter((p): p is CaseStudyProject => p.caseStudy !== undefined);
}

/** getStaticPaths de src/pages/{es/proyectos,en/projects}/[slug].astro. */
export function caseStudyStaticPaths(locale: Locale) {
  return getCaseStudyProjects(content[locale]).map((project) => ({ params: { slug: project.slug } }));
}

/** getStaticPaths compartido para las páginas bajo src/pages/[lang]/. */
export function localeStaticPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

// Regla de CLAUDE.md: 3-4 proyectos estrella. Falla el build si no se cumple.
for (const locale of locales) {
  const count = getFeaturedProjects(content[locale]).length;
  if (count < 3 || count > 4) {
    throw new Error(`[data/${locale}] Debe haber 3-4 proyectos con featured: true (hay ${count}).`);
  }
}

// Slugs únicos por idioma, y los mismos casos de estudio en todos los idiomas
// (el selector ES | EN lleva al mismo slug en el otro idioma).
const caseStudySlugs = locales.map((locale) => {
  const slugs = content[locale].projects.map((p) => p.slug);
  const repeated = slugs.filter((slug, i) => slugs.indexOf(slug) !== i);
  if (repeated.length > 0) {
    throw new Error(`[data/${locale}] Slugs repetidos: ${repeated.join(', ')}.`);
  }
  return getCaseStudyProjects(content[locale])
    .map((p) => p.slug)
    .join(',');
});
if (new Set(caseStudySlugs).size > 1) {
  throw new Error(`[data] Los casos de estudio deben ser los mismos en todos los idiomas: ${caseStudySlugs.join(' | ')}.`);
}
