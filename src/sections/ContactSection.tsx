import { useTranslation } from 'react-i18next'
import {
  FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube,
  FaTelegram, FaPinterest, FaSnapchat, FaDiscord, FaWhatsapp,
  FaShareAlt, FaGithub,
} from 'react-icons/fa'
import { SiX, SiKick, SiThreads } from 'react-icons/si'
import { useNavigate } from 'react-router-dom'
import FadeIn from '../components/FadeIn'
import AiChatWorkspace from '../components/AiChatWorkspace'
import { CornerCrosshairs, StatusDot } from '../components/LunetraUI'
import { SOCIAL_LINKS_FULL } from '../data'
import { CONTACT_EMAIL, SOCIAL } from '../lib/constants'

type IconComponent = React.ComponentType<{ className?: string; size?: number; 'aria-hidden'?: boolean; role?: string }>

const SOCIAL_ICONS: Record<string, IconComponent> = {
  FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube,
  FaTelegram, FaPinterest, FaSnapchat, FaDiscord, FaWhatsapp,
  SiX, SiKick, SiThreads, FaGithub,
}

const ALL_SOCIAL_LINKS = [
  ...SOCIAL_LINKS_FULL,
  { name: 'GitHub', url: SOCIAL.GITHUB, cat: 'Code', icon: 'FaGithub' },
]

interface ContactSectionProps {
  onShareClick?: () => void
}

export default function ContactSection({ onShareClick }: ContactSectionProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <section
      id="contacto"
      className="relative px-4 min-[320px]:px-6 md:px-12 py-12 md:py-16 z-30 overflow-x-clip"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{ background: 'var(--wash-top)' }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="mb-8 lg:mb-9">
          <FadeIn>
            <h2
              className="font-light leading-[1.06] tracking-[-0.04em] break-words"
              style={{ fontSize: 'clamp(26px, 3.2vw, 44px)', color: 'var(--white)', maxWidth: '92vw' }}
            >
              {t('contact.heading')}
              <span className="gradient-heading font-normal">{t('contact.headingHighlight')}</span>
            </h2>
          </FadeIn>
        </div>

        {/* Monolithic Split Command Sheet */}
        <FadeIn y={18}>
          <div className="relative">
            <CornerCrosshairs className="hidden sm:block z-20" />
            <div
              className="rounded-[24px] overflow-hidden grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]"
              style={{ border: '1px solid var(--border-strong)' }}
            >
              {/* Left Info Console */}
              <div
                className="p-6 sm:p-8 lg:p-10 space-y-8 flex flex-col justify-center"
                style={{ background: 'var(--surface)' }}
              >
                <div>
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium mb-2.5" style={{ color: 'var(--accent2)' }}>
                    <StatusDot size={5} />
                    {t('contact.emailLabel')}
                  </span>
                  <p className="font-light text-[13.5px] leading-relaxed mb-4 max-w-md" style={{ color: 'var(--muted)' }}>
                    {t('contact.emailDesc')}
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group lunetra-btn-glass text-[13px] px-5 py-3 max-w-full"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent2)" strokeWidth="1.75" aria-hidden="true" className="shrink-0">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span className="break-all">{CONTACT_EMAIL}</span>
                  </a>
                </div>

                <div className="pt-8" style={{ borderTop: '1px solid var(--border)' }}>
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium mb-2.5" style={{ color: 'var(--accent2)' }}>
                    <StatusDot size={5} />
                    {t('contact.socialLabel')}
                  </span>
                  <p className="font-light text-[13.5px] leading-relaxed mb-4 max-w-md" style={{ color: 'var(--muted)' }}>
                    {t('contact.socialDesc')}
                  </p>
                  <span className="text-[11.5px] font-medium block mb-3.5" style={{ color: 'var(--text)' }}>
                    {t('contact.socialSubtext')}
                  </span>
                  <div className="grid grid-cols-3 min-[300px]:grid-cols-5 gap-2 min-[360px]:gap-3 w-fit">
                    {ALL_SOCIAL_LINKS.map((s) => {
                      const Ic = s.icon ? SOCIAL_ICONS[s.icon] : null
                      return (
                        <a
                          key={s.name}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t('footer.socialAriaLabel', { name: s.name })}
                          title={s.name}
                          className="group relative flex items-center justify-center w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent2)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent2)]"
                          style={{
                            border: '1px solid var(--border)',
                            background: 'var(--bg)',
                            color: 'var(--text)',
                          }}
                        >
                          <div className="flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-200 group-hover:scale-110">
                            {Ic ? <Ic size={20} aria-hidden={true} role="presentation" /> : <span className="text-xs font-medium">{s.name[0]}</span>}
                          </div>
                        </a>
                      )
                    })}
                    {onShareClick && (
                      <button
                        type="button"
                        onClick={onShareClick}
                        aria-label={t('footer.shareAriaLabel')}
                        title={t('footer.shareLabel')}
                        className="group relative flex items-center justify-center w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 rounded-full transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent2)] hover:bg-[var(--accent2-soft)]"
                        style={{
                          border: '1px solid var(--border-strong)',
                          background: 'var(--accent-soft)',
                          color: 'var(--accent2)',
                        }}
                      >
                        <div className="flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-200 group-hover:scale-110">
                          <FaShareAlt size={17} aria-hidden={true} />
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right AI-First Console: Google Meet + Automatic Email Escalation */}
              <div
                className="relative p-5 sm:p-8 lg:p-9 flex flex-col min-w-0"
                style={{ background: 'var(--bg)' }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, var(--accent2), transparent)', opacity: 0.5 }}
                />

                <h3 className="font-medium tracking-[-0.02em] block mb-4" style={{ fontSize: 'clamp(19px, 1.8vw, 24px)', color: 'var(--white)' }}>
                  {t('contact.formTitle')}
                </h3>

                <div
                  className="h-[460px] sm:h-[500px] rounded-[16px] overflow-hidden"
                  style={{
                    border: '1px solid var(--border-strong)',
                    background: 'var(--surface)',
                  }}
                >
                  <AiChatWorkspace
                    variant="embedded"
                    customWelcome={t('contact.aiWelcome')}
                    customStarters={t('contact.aiStarters', { returnObjects: true }) as string[]}
                    onShare={onShareClick}
                    onNavigateToPage={(page) => navigate(`/${page}`)}
                  />
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
