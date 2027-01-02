import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'es'

  const toggle = () => {
    const next = current === 'es' ? 'en' : 'es'
    try {
      localStorage.setItem('langManual', '1')
      localStorage.setItem('i18nextLng', next)
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
    i18n.changeLanguage(next)
    document.documentElement.lang = next === 'en' ? 'en' : 'es'
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex items-center justify-center w-9 h-9 rounded-full border text-[11px] font-medium tracking-wider transition-colors duration-200 hover:border-[var(--accent2)] hover:text-[var(--white)]"
      style={{
        borderColor: 'var(--border)',
        background: 'var(--glass-pill)',
        color: 'var(--muted)',
      }}
      aria-label={t('languageToggle.ariaLabel')}
      title={t('languageToggle.title')}
    >
      {current === 'es' ? 'EN' : 'ES'}
    </button>
  )
}
