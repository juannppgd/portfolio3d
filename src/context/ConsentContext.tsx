import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const CONSENT_KEY = 'site-cookie-consent'
const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000

export interface CookieConsent {
  analytics: boolean
  updatedAt: number
}

interface ConsentContextValue {
  consent: CookieConsent | null
  analyticsReady: boolean
  settingsOpen: boolean
  saveConsent: (analytics: boolean) => void
  openSettings: () => void
  closeSettings: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

function readConsent(): CookieConsent | null {
  try {
    const saved = localStorage.getItem(CONSENT_KEY)
    if (!saved) return null
    const parsed: unknown = JSON.parse(saved)
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('analytics' in parsed) ||
      typeof parsed.analytics !== 'boolean' ||
      !('updatedAt' in parsed) ||
      typeof parsed.updatedAt !== 'number'
    ) return null

    if (Date.now() - parsed.updatedAt > CONSENT_MAX_AGE) {
      localStorage.removeItem(CONSENT_KEY)
      return null
    }
    return { analytics: parsed.analytics, updatedAt: parsed.updatedAt }
  } catch (error) {
    console.error('No se pudo leer la preferencia de cookies.', error)
    return null
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsent | null>(readConsent)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [analyticsReady, setAnalyticsReady] = useState(false)

  useEffect(() => {
    if (!consent?.analytics) return

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-DY35DM1SRJ'
    script.dataset.analyticsConsent = 'true'
    script.onerror = () => console.error('No se pudo cargar Google Analytics tras obtener el consentimiento.')

    window.dataLayer = window.dataLayer || []
    window.gtag = (...args: unknown[]) => window.dataLayer.push(args)
    window.gtag('js', new Date())
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    window.gtag('config', 'G-DY35DM1SRJ', { anonymize_ip: true, send_page_view: false })
    document.head.appendChild(script)
    setAnalyticsReady(true)

    return () => {
      window.gtag('consent', 'update', { analytics_storage: 'denied' })
      script.remove()
      setAnalyticsReady(false)
      window.gtag = () => undefined
      window.dataLayer = []
      const analyticsCookies = document.cookie.split(';').map((cookie) => cookie.trim().split('=')[0])
        .filter((name) => name === '_ga' || name.startsWith('_ga_'))
      for (const name of analyticsCookies) {
        document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}; SameSite=Lax`
      }
    }
  }, [consent?.analytics])

  const saveConsent = useCallback((analytics: boolean) => {
    const next = { analytics, updatedAt: Date.now() }
    setConsent(next)
    setSettingsOpen(false)
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next))
    } catch (error) {
      console.error('No se pudo guardar la preferencia de cookies.', error)
    }
  }, [])

  const value = useMemo(() => ({
    consent,
    analyticsReady,
    settingsOpen,
    saveConsent,
    openSettings: () => setSettingsOpen(true),
    closeSettings: () => setSettingsOpen(false),
  }), [consent, analyticsReady, settingsOpen, saveConsent])

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
  const context = useContext(ConsentContext)
  if (!context) throw new Error('useConsent debe usarse dentro de ConsentProvider')
  return context
}
