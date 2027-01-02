import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import FadeIn from './FadeIn'
import { BrandMark } from './LunetraUI'

interface FooterProps {
  onCookieSettingsClick?: () => void
  onNavigateSection?: (id: string) => void
}

const NAV_SECTION_LINKS = [
  { key: 'about', id: 'about' },
  { key: 'services', id: 'servicios' },
  { key: 'skills', id: 'conocimientos' },
  { key: 'contact', id: 'contacto' },
]

export default function Footer({ onCookieSettingsClick, onNavigateSection }: FooterProps) {
  const { t } = useTranslation()
  const paymentMethods = t('footer.paymentMethods', { returnObjects: true }) as string[]

  return (
    <footer
      id="footer"
      className="px-4 min-[320px]:px-6 md:px-12 md:pr-24 2xl:pr-12 pt-10 pb-24 md:pb-8 relative z-30 overflow-x-clip"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="w-full max-w-6xl mx-auto min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-6 lg:gap-12 lg:items-center mb-7 min-w-0">
          <FadeIn y={10} className="min-w-0">
            <span
              className="inline-flex items-center gap-2 text-sm font-medium tracking-[-0.02em] mb-2"
              style={{ color: 'var(--white)' }}
            >
              <BrandMark size={16} />
              <span>juannppgd</span>
            </span>
            <p className="font-light leading-relaxed text-[13px] sm:text-sm max-w-lg break-words" style={{ color: 'var(--muted)' }}>
              {t('footer.credit')}
              <strong className="font-medium" style={{ color: 'var(--white)' }}>{t('footer.creditName')}</strong>
              {t('footer.creditDesc')}
            </p>
          </FadeIn>

          <div className="min-w-0 lg:text-right">
            <FadeIn y={10} className="min-w-0">
              <span className="text-[11px] font-medium tracking-wide block mb-2" style={{ color: 'var(--muted)' }}>
                {t('footer.paymentLabel')}
              </span>
              <div className="flex flex-wrap items-center lg:justify-end gap-x-2 gap-y-1 mb-3.5 text-[12px] font-light leading-relaxed" style={{ color: 'var(--text)' }}>
                {paymentMethods.map((m, i) => (
                  <span key={m} className="inline-flex items-center gap-2">
                    {i > 0 && (
                      <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>
                        ·
                      </span>
                    )}
                    <span>{m}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap lg:justify-end items-center gap-x-3 gap-y-1.5">
                {NAV_SECTION_LINKS.map((item, i) => (
                  <span key={item.key} className="inline-flex items-center gap-3">
                    {i > 0 && <span aria-hidden="true" style={{ color: 'var(--border-strong)' }}>·</span>}
                    <a
                      href={`/#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        if (onNavigateSection) {
                          onNavigateSection(item.id)
                        } else {
                          document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
                        }
                      }}
                      className="text-[12.5px] font-normal tracking-[-0.01em] transition-colors duration-200 hover:text-[var(--white)]"
                      style={{ color: 'var(--muted)' }}
                    >
                      {t('nav.' + item.key)}
                    </a>
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-5 min-w-0"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <span className="text-[12px] font-light text-center md:text-left break-words" style={{ color: 'var(--muted)' }}>
            {t('footer.copyright')}
          </span>

          <nav aria-label={t('footer.legalAriaLabel')} className="flex flex-wrap justify-center md:justify-end gap-x-4 gap-y-1.5 min-w-0">
            <Link to="/privacidad" className="text-[12px] font-light transition-colors duration-200 hover:text-[var(--white)] hover:underline underline-offset-4" style={{ color: 'var(--muted)' }}>
              {t('footer.privacy')}
            </Link>
            <Link to="/politica-de-cookies" className="text-[12px] font-light transition-colors duration-200 hover:text-[var(--white)] hover:underline underline-offset-4" style={{ color: 'var(--muted)' }}>
              {t('footer.cookies')}
            </Link>
            <Link to="/terminos-y-condiciones" className="text-[12px] font-light transition-colors duration-200 hover:text-[var(--white)] hover:underline underline-offset-4" style={{ color: 'var(--muted)' }}>
              {t('footer.terms')}
            </Link>
            <Link to="/reembolsos" className="text-[12px] font-light transition-colors duration-200 hover:text-[var(--white)] hover:underline underline-offset-4" style={{ color: 'var(--muted)' }}>
              {t('footer.refunds')}
            </Link>
            <button
              type="button"
              onClick={onCookieSettingsClick}
              className="text-[12px] font-light transition-colors duration-200 hover:text-[var(--white)] hover:underline underline-offset-4"
              style={{ color: 'var(--muted)' }}
            >
              {t('footer.manageCookies')}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  )
}
