import * as common from './common'
import * as navbar from './navbar'
import * as home from './home'
import * as faculties from './faculties'
import * as staff from './staff'
import * as programs from './programs'
import * as admissions from './admissions'
import * as news from './news'
import * as events from './events'
import * as research from './research'
import * as testimonials from './testimonials'
import * as partners from './partners'
import * as careers from './careers'
import * as contact from './contact'
import * as footer from './footer'
import * as about from './about'

import { useAppStore } from '@/stores/app-store'

export const translations = {
  en: {
    ...common.en,
    ...navbar.en,
    ...home.en,
    ...faculties.en,
    ...staff.en,
    ...programs.en,
    ...admissions.en,
    ...news.en,
    ...events.en,
    ...research.en,
    ...testimonials.en,
    ...partners.en,
    ...careers.en,
    ...contact.en,
    ...footer.en,
    ...about.en,
  },
  ar: {
    ...common.ar,
    ...navbar.ar,
    ...home.ar,
    ...faculties.ar,
    ...staff.ar,
    ...programs.ar,
    ...admissions.ar,
    ...news.ar,
    ...events.ar,
    ...research.ar,
    ...testimonials.ar,
    ...partners.ar,
    ...careers.ar,
    ...contact.ar,
    ...footer.ar,
    ...about.ar,
  },
} as const

export type TranslationKey = keyof typeof translations.en

export function useTranslation() {
  const language = useAppStore((s) => s.language)

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key
  }

  return { t, language, isRtl: language === 'ar' }
}
