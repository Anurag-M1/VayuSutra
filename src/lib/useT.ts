'use client'
import { usePortal } from './store'
import { translations, type TranslationKey } from './i18n'

export function useT() {
  const lang = usePortal((s) => s.lang)
  return {
    lang,
    t: (key: TranslationKey) => translations[lang][key] ?? translations.en[key] ?? key,
  }
}
