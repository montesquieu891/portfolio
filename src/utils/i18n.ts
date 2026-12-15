import { getRelativeLocaleUrl } from 'astro:i18n';
import { locales, type Locale } from '../data/types';

/** "/es/archive/" -> "archive/" ; "/en" -> "" */
export function stripLocale(pathname: string): string {
  const pattern = new RegExp(`^/(${locales.join('|')})(?=/|$)/?`);
  return pathname.replace(pattern, '');
}

/** URL alternativa de la página actual en cada idioma (para el selector ES | EN y los hreflang). */
export type LocaleAlternates = Record<Locale, string>;

/**
 * Segmento de la ruta de casos de estudio en cada idioma.
 * Debe coincidir con las carpetas src/pages/es/proyectos/ y src/pages/en/projects/.
 */
const caseStudySegment: Record<Locale, string> = { es: 'proyectos', en: 'projects' };

export function caseStudyUrl(locale: Locale, slug: string): string {
  return getRelativeLocaleUrl(locale, `${caseStudySegment[locale]}/${slug}`);
}

/** El mismo caso de estudio en todos los idiomas: el slug es compartido. */
export function caseStudyAlternates(slug: string): LocaleAlternates {
  return Object.fromEntries(locales.map((l) => [l, caseStudyUrl(l, slug)])) as LocaleAlternates;
}
