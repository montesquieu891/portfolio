import { en } from './en';
import { es } from './es';
import { shared } from './shared';
import { locales, type FeaturedProject, type Locale, type SiteContent } from './types';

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
