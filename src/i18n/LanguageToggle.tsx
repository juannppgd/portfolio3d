import { useTranslation } from 'react-i18next'

export default function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const current = i18n.language?.startsWith('en') ? 'en' : 'es'

  const toggle = () => {
    const next = current === 'es' ? 'en' : 'es'
    i18n.changeLanguage(next)
    document.documentElement.lang = next === 'en' ? 'en' : 'es'
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--muted)] text-xs font-bold font-syne uppercase tracking-wider transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
      aria-label={t('languageToggle.ariaLabel')}
      title={t('languageToggle.title')}
    >
      {current === 'es' ? 'EN' : 'ES'}
    </button>
  )
}
