// Translation registry — EN is the source of truth, ZH must match the shape.
// Both locales satisfy the full Translations interface (no optional fallback).

import { en } from './en';
import { zh } from './zh';
import type { Translations } from './types';

export const translations: Record<'en' | 'zh', Translations> = {
  en,
  zh,
};

export type Locale = keyof typeof translations;
export type { Translations };

/** Get the translations object for a locale, defaulting to EN. */
export function getTranslations(locale: string): Translations {
  return (translations as Record<string, Translations>)[locale] ?? translations.en;
}

/**
 * Resolve a URL prefix for a locale.
 * EN → '' (root), ZH → '/zh'.
 */
export function localePrefix(locale: string): string {
  return locale === 'en' ? '' : `/${locale}`;
}

/**
 * Return the canonical BCP 47 tag for a site locale (`lang`, `hreflang`, JSON-LD).
 */
export function localeBcp47(locale: Locale): string {
  return locale === 'zh' ? 'zh-CN' : 'en';
}

/**
 * Normalize an absolute route pathname so it always ends with a trailing slash,
 * matching `trailingSlash: 'always'` in `astro.config.mjs`.
 */
export function withTrailingSlash(pathname: string): string {
  const withLead = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

/**
 * Swap the locale prefix on an absolute path.
 * Used by the language switcher and hreflang metadata to keep canonical
 * trailing slashes consistent across both locales.
 */
export function swapLocalePrefix(pathname: string, targetLocale: string): string {
  const trimmed = pathname.replace(/^\/(en|zh)(?=\/|$)/, '');
  const prefix = localePrefix(targetLocale);
  if (trimmed === '' || trimmed === '/') {
    return prefix === '' ? '/' : `${prefix}/`;
  }
  return withTrailingSlash(`${prefix}${trimmed}`);
}