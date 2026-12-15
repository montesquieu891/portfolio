import { locales } from '../data/types';

/** "/es/archive/" -> "archive/" ; "/en" -> "" */
export function stripLocale(pathname: string): string {
  const pattern = new RegExp(`^/(${locales.join('|')})(?=/|$)/?`);
  return pathname.replace(pattern, '');
}
