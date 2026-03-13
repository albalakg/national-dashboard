import { createI18n } from 'vue-i18n'
import he from './locales/he.json'
import en from './locales/en.json'

export type MessageSchema = typeof he

export const i18n = createI18n<[MessageSchema], 'he' | 'en'>({
  legacy: false,
  locale: 'he',
  fallbackLocale: 'en',
  messages: {
    he,
    en,
  },
})

export function setLocale(locale: 'he' | 'en') {
  i18n.global.locale.value = locale
  document.documentElement.lang = locale
  document.documentElement.dir = locale === 'he' ? 'rtl' : 'ltr'
}

export function getLocale(): 'he' | 'en' {
  return i18n.global.locale.value
}
