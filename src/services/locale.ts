import { useTranslation } from 'react-i18next'
import { usePreferences } from './preferences'
import type { Localized } from '../types'
import { localizedContentKey } from './catalog-i18n'
export function useLocale() {
  const { language } = usePreferences()
  const { t } = useTranslation()
  return {
    language,
    t,
    txt: (ru: string, en: string) => (language === 'ru' ? ru : en),
    pick: (value: Localized) => {
      const key = localizedContentKey(value)
      return key ? t(key, { ns: 'catalog', lng: language }) : value[language]
    },
    date: (value: string) =>
      new Intl.DateTimeFormat(language === 'ru' ? 'ru-RU' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(new Date(value + 'T12:00:00Z')),
  }
}
