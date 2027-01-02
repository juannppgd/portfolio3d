import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useConsent } from '../context/ConsentContext'

export default function CookieBanner() {
  const { t } = useTranslation()
  const { consent, settingsOpen, saveConsent, openSettings, closeSettings } = useConsent()
  const [analyticsDraft, setAnalyticsDraft] = useState(false)
  const visible = consent === null || settingsOpen

  useEffect(() => {
    if (settingsOpen) setAnalyticsDraft(consent?.analytics ?? false)
  }, [consent?.analytics, settingsOpen])

  if (!visible) return null

  return (
    <aside
      aria-label={t('cookieBanner.ariaLabel')}
      className="fixed bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 z-[80] mx-auto max-w-3xl max-h-[82dvh] overflow-y-auto rounded-[20px] p-5 sm:p-6 shadow-2xl"
      style={{
        background: 'var(--glass)',
        border: '1px solid var(--border-strong)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <h2 className="font-medium text-base sm:text-lg tracking-[-0.02em] mb-2" style={{ color: 'var(--white)' }}>
        {settingsOpen ? t('cookieBanner.settingsTitle') : t('cookieBanner.title')}
      </h2>
      <p className="font-light text-xs sm:text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
        {t('cookieBanner.description')}{' '}
        <Link className="underline underline-offset-2 font-normal" style={{ color: 'var(--accent2)' }} to="/politica-de-cookies">
          {t('cookieBanner.policyLink')}
        </Link>.
      </p>

      {settingsOpen && (
        <fieldset className="mb-4 space-y-3">
          <legend className="font-medium text-sm mb-2" style={{ color: 'var(--white)' }}>
            {t('cookieBanner.categoriesLegend')}
          </legend>
          <label className="flex items-start gap-2.5 text-xs sm:text-sm font-light" style={{ color: 'var(--text)' }}>
            <input
              type="checkbox"
              checked
              disabled
              className="privacy-checkbox mt-0.5"
              aria-label={t('cookieBanner.necessaryAria')}
            />
            <span>
              <strong className="font-medium">{t('cookieBanner.necessaryTitle')}</strong>: {t('cookieBanner.necessaryDesc')}
            </span>
          </label>
          <label className="flex items-start gap-2.5 text-xs sm:text-sm font-light" style={{ color: 'var(--text)' }}>
            <input
              type="checkbox"
              checked={analyticsDraft}
              onChange={(event) => setAnalyticsDraft(event.target.checked)}
              className="privacy-checkbox mt-0.5"
            />
            <span>
              <strong className="font-medium">{t('cookieBanner.analyticsTitle')}</strong>: {t('cookieBanner.analyticsDesc')}
            </span>
          </label>
        </fieldset>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" className="consent-button flex-1 min-[420px]:flex-none" onClick={() => saveConsent(true)}>
          {t('cookieBanner.acceptAll')}
        </button>
        <button type="button" className="consent-button consent-button-secondary flex-1 min-[420px]:flex-none" onClick={() => saveConsent(false)}>
          {t('cookieBanner.rejectNonEssential')}
        </button>
        {settingsOpen ? (
          <>
            <button type="button" className="consent-button consent-button-secondary flex-1 min-[420px]:flex-none" onClick={() => saveConsent(analyticsDraft)}>
              {t('cookieBanner.savePreferences')}
            </button>
            <button type="button" className="consent-button consent-button-secondary flex-1 min-[420px]:flex-none" onClick={closeSettings}>
              {t('cookieBanner.close')}
            </button>
          </>
        ) : (
          <button type="button" className="consent-button consent-button-secondary flex-1 min-[420px]:flex-none" onClick={openSettings}>
            {t('cookieBanner.configure')}
          </button>
        )}
      </div>
    </aside>
  )
}
