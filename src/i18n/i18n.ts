import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './es.json'
import en from './en.json'
import { AI_CHAT_ENDPOINT } from '../lib/constants'

type SupportedLang = 'es' | 'en'

const HISPANIC_TIMEZONE_PREFIXES = [
  'America/Argentina/',
  'America/Mexico_City',
  'America/Monterrey',
  'America/Cancun',
  'America/Merida',
  'America/Chihuahua',
  'America/Mazatlan',
  'America/Hermosillo',
  'America/Tijuana',
  'America/Bogota',
  'America/Lima',
  'America/Santiago',
  'America/Punta_Arenas',
  'America/Buenos_Aires',
  'America/Caracas',
  'America/Guayaquil',
  'America/La_Paz',
  'America/Asuncion',
  'America/Montevideo',
  'America/Panama',
  'America/Costa_Rica',
  'America/Guatemala',
  'America/Tegucigalpa',
  'America/Managua',
  'America/El_Salvador',
  'America/Santo_Domingo',
  'America/Havana',
  'America/Puerto_Rico',
  'Europe/Madrid',
  'Atlantic/Canary',
  'Africa/Ceuta',
  'Africa/Malabo',
]

function normalizeLang(value: string | null | undefined): SupportedLang | null {
  if (!value) return null
  const lower = value.toLowerCase()
  if (lower.startsWith('es')) return 'es'
  if (lower.startsWith('en')) return 'en'
  return null
}

function getQueryLang(): SupportedLang | null {
  if (typeof window === 'undefined') return null
  try {
    const params = new URLSearchParams(window.location.search)
    return normalizeLang(params.get('lang'))
  } catch {
    return null
  }
}

function getManualLang(): SupportedLang | null {
  if (typeof window === 'undefined') return null
  try {
    if (localStorage.getItem('langManual') !== '1') return null
    return normalizeLang(localStorage.getItem('i18nextLng'))
  } catch {
    return null
  }
}

function guessLangFromLocaleAndTimezone(): SupportedLang {
  if (typeof window === 'undefined') return 'es'
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    if (HISPANIC_TIMEZONE_PREFIXES.some((prefix) => tz === prefix || tz.startsWith(prefix))) {
      return 'es'
    }
  } catch {
    // Ignore Intl errors
  }
  const navLang = navigator.language?.toLowerCase() || ''
  return navLang.startsWith('es') ? 'es' : 'en'
}

const syncHtmlLang = (lng: string) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng?.startsWith('en') ? 'en' : 'es'
  }
}

const initialLang: SupportedLang =
  getQueryLang() ?? getManualLang() ?? guessLangFromLocaleAndTimezone()

i18n
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    lng: initialLang,
    fallbackLng: 'es',
    supportedLngs: ['es', 'en'],
    nonExplicitSupportedLngs: true,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  })

syncHtmlLang(i18n.language)
i18n.on('languageChanged', syncHtmlLang)

// Async Cloudflare edge GeoIP verification (country -> es/en) if user has no URL override or manual choice
if (typeof window !== 'undefined' && !getQueryLang() && !getManualLang() && AI_CHAT_ENDPOINT) {
  let cached: SupportedLang | null = null
  try {
    cached = normalizeLang(sessionStorage.getItem('geoLang'))
  } catch {
    cached = null
  }

  if (cached) {
    if (cached !== i18n.language) void i18n.changeLanguage(cached)
  } else {
    const geoUrl = `${AI_CHAT_ENDPOINT.replace(/\/+$/, '')}/geo`
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 2500)
    fetch(geoUrl, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { lang?: string } | null) => {
        const detected = normalizeLang(data?.lang)
        if (!detected) return
        try {
          sessionStorage.setItem('geoLang', detected)
        } catch {
          // Ignore storage errors
        }
        if (!getQueryLang() && !getManualLang() && detected !== i18n.language) {
          void i18n.changeLanguage(detected)
        }
      })
      .catch(() => {
        // Keep instant timezone/locale detection silently
      })
      .finally(() => {
        window.clearTimeout(timer)
      })
  }
}

export default i18n
