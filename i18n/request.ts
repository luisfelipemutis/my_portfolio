import { getRequestConfig } from 'next-intl/server'
import en from '../messages/en.json'
import es from '../messages/es.json'
import { routing } from './routing'

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale
  const locale =
    routing.locales.find((supportedLocale) => supportedLocale === requestedLocale) ??
    routing.defaultLocale

  return {
    locale,
    messages: locale === 'en' ? en : es,
  }
})
