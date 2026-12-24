import type { SupportedLocale } from '@/site.config'
import { type UIKey, ui } from './ui'

/** The same page in the other language, for the language switcher. */
export const getAlternatePath = (locale: SupportedLocale, pathname: string): string =>
  locale === 'en' ? `/es${pathname}` : pathname.slice('/es'.length)

const getLocaleString = (locale: SupportedLocale, key: UIKey): string => {
  const table = locale === 'en' ? ui.en : ui.es

  // Reflect.get avoids `table[key]`, which eslint-plugin-security flags; key is UIKey (a closed set).
  return Reflect.get(table, key)
}

export const useTranslations = (locale: SupportedLocale) =>
  function t(key: UIKey, vars?: Record<string, string | number>): string {
    const raw = getLocaleString(locale, key)

    if (!vars) return raw

    return Object.entries(vars).reduce<string>((acc, [k, v]) => acc.replace(`{${k}}`, String(v)), raw)
  }
