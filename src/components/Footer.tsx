import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube,
  FaTelegram, FaPinterest, FaSnapchat, FaDiscord, FaWhatsapp,
  FaShareAlt, FaGithub,
} from 'react-icons/fa'
import { SiX, SiKick, SiThreads } from 'react-icons/si'
import { Link, useLocation } from 'react-router-dom'
import FadeIn from './FadeIn'
import { useTheme } from '../context/ThemeContext'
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

const SOCIAL_COLORS: Record<string, string> = {
  Facebook: '#1877F2',
  Instagram: '#E4405F',
  LinkedIn: '#0A66C2',
  X: 'var(--text)',
  TikTok: 'var(--text)',
  YouTube: '#FF0000',
  Telegram: '#26A5E4',
  Pinterest: '#BD081C',
  Snapchat: '#FFFC00',
  Kick: '#53FC18',
  Discord: '#5865F2',
  Threads: 'var(--text)',
  WhatsApp: '#25D366',
  GitHub: 'var(--text)',
}

const SOCIAL_BG: Record<string, string> = {
  Facebook: 'rgba(24,119,242,0.1)',
  Instagram: 'rgba(228,64,95,0.1)',
  LinkedIn: 'rgba(10,102,194,0.1)',
  X: 'rgba(139,151,176,0.12)',
  TikTok: 'rgba(139,151,176,0.12)',
  YouTube: 'rgba(255,0,0,0.1)',
  Telegram: 'rgba(38,165,228,0.1)',
  Pinterest: 'rgba(189,8,28,0.1)',
  Snapchat: 'rgba(255,252,0,0.15)',
  Kick: 'rgba(83,252,24,0.1)',
  Discord: 'rgba(88,101,242,0.1)',
  Threads: 'rgba(139,151,176,0.12)',
  WhatsApp: 'rgba(37,211,102,0.1)',
  GitHub: 'rgba(139,151,176,0.12)',
}

interface FooterProps {
  onShareClick?: () => void
  onCookieSettingsClick?: () => void
  onNavigateSection?: (id: string) => void
}

const NAV_SECTION_LINKS = [
  { key: 'about', id: 'about' },
  { key: 'services', id: 'servicios' },
  { key: 'skills', id: 'conocimientos' },
  { key: 'contact', id: 'contacto' },
]

export default function Footer({ onShareClick, onCookieSettingsClick, onNavigateSection }: FooterProps) {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const { pathname } = useLocation()
  const isLegalPage = ['/privacidad', '/politica-de-cookies', '/terminos-y-condiciones', '/reembolsos'].includes(pathname)
  const isDark = theme === 'dark'
  const iconColor = (c: string) => (isDark || !c.startsWith('#')) ? c : `color-mix(in srgb, ${c} 55%, #000000)`

  return (
    <footer
      id="footer"
      className="px-4 min-[320px]:px-6 md:px-12 pt-12 pb-8 relative z-30"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {!isLegalPage && (
          <div className="text-center mb-10">
            <FadeIn y={15}>
              <h2
                className="font-syne font-black uppercase leading-none tracking-tight mb-4 break-words"
                style={{ fontSize: 'clamp(20px,4.5vw,40px)', color: 'var(--white)', maxWidth: '90vw', margin: '0 auto' }}
              >
                {t('footer.heading')}
                <span className="gradient-heading">{t('footer.headingHighlight')}</span>
              </h2>
              <p className="font-mono text-xs sm:text-sm leading-relaxed mb-8 max-w-lg mx-auto" style={{ color: 'var(--muted)' }}>
                {t('footer.subtitle')}
              </p>
            </FadeIn>

            <div className="grid grid-cols-1 min-[240px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 max-w-2xl mx-auto">
              {ALL_SOCIAL_LINKS.map((s, i) => {
                const brandColor = SOCIAL_COLORS[s.name] || 'var(--accent)'
                const brandBg = SOCIAL_BG[s.name] || 'rgba(79,127,255,0.08)'
                return (
                  <motion.a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('footer.socialAriaLabel', { name: s.name })}
                    className="group relative flex flex-col items-center gap-1.5 p-3 sm:p-3.5 rounded-2xl transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1"
                    style={{
                      border: '1px solid var(--border)',
                      background: 'transparent',
                      overflow: 'hidden',
                    }}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.025, 0.3), ease: [0.25, 0.1, 0.25, 1] }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = brandColor
                      e.currentTarget.style.background = brandBg
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'transparent'
                    }}
                  >
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-300 group-hover:scale-110"
                      style={{ background: brandBg, color: iconColor(brandColor) }}
                    >
                      {(() => {
                        const Ic = s.icon ? SOCIAL_ICONS[s.icon] : null
                        return Ic ? <Ic size={18} aria-hidden={true} role="presentation" /> : <span className="text-xs font-syne font-black uppercase">{s.name[0]}</span>
                      })()}
                    </div>
                    <span className="font-syne font-bold text-[11px] sm:text-xs uppercase tracking-tight" style={{ color: 'var(--white)' }}>
                      {s.name}
                    </span>
                  </motion.a>
                )
              })}

              <motion.button
                type="button"
                onClick={onShareClick}
                aria-label={t('footer.shareAriaLabel')}
                className="group relative flex flex-col items-center gap-1.5 p-3 sm:p-3.5 rounded-2xl transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1"
                style={{
                  border: '1px solid var(--border)',
                  background: 'transparent',
                  overflow: 'hidden',
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.background = 'rgba(79,127,255,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <div
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-transform duration-300 group-hover:scale-110"
                  style={{ background: 'rgba(79,127,255,0.1)', color: 'var(--accent)' }}
                >
                  <FaShareAlt size={18} aria-hidden={true} />
                </div>
                <span className="font-syne font-bold text-[11px] sm:text-xs uppercase tracking-tight" style={{ color: 'var(--white)' }}>
                  {t('footer.shareLabel')}
                </span>
              </motion.button>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-8">
          <FadeIn y={15}>
            <p className="font-mono font-light leading-relaxed text-xs sm:text-sm" style={{ color: 'var(--muted)' }}>
              {t('footer.credit')}
              <strong className="font-syne font-bold" style={{ color: 'var(--text)' }}>{t('footer.creditName')}</strong>
              {t('footer.creditDesc')}
            </p>
          </FadeIn>

          <div>
            <FadeIn y={15}>
              <span className="font-mono text-[10px] tracking-widest uppercase block mb-2" style={{ color: 'var(--muted)' }}>
                {t('footer.paymentLabel')}
              </span>
              <div className="flex flex-wrap gap-2">
                {(t('footer.paymentMethods', { returnObjects: true }) as string[]).map((m) => (
                  <span
                    key={m}
                    className="font-mono text-[10px] tracking-widest px-2.5 py-0.5 rounded-full"
                    style={{ background: 'var(--surface)', color: 'var(--accent)', border: '1px solid var(--border)' }}
                  >
                    {m}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-2 mt-4">
                {NAV_SECTION_LINKS.map((item, i) => (
                  <a
                    key={item.key}
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      if (onNavigateSection) {
                        onNavigateSection(item.id)
                      } else {
                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                    className="font-mono text-[10px] tracking-widest uppercase transition-colors duration-200 hover:text-accent"
                    style={{ color: 'var(--muted)' }}
                  >
                    {i > 0 && <span className="mr-3" style={{ color: 'var(--border)' }}>/</span>}
                    {t('nav.' + item.key)}
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <span className="font-mono text-[11px] sm:text-xs tracking-wider text-center sm:text-left" style={{ color: 'var(--muted)' }}>
            {t('footer.copyright')}
          </span>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-[11px] sm:text-xs tracking-wider transition-colors duration-200 hover:text-accent break-all"
              style={{ color: 'var(--muted)' }}
            >
              {CONTACT_EMAIL}
            </a>
            <nav aria-label={t('footer.legalAriaLabel')} className="flex flex-wrap justify-center gap-x-3 sm:gap-x-4 gap-y-2">
              <Link to="/privacidad" className="font-mono text-[11px] sm:text-xs underline underline-offset-2" style={{ color: 'var(--muted)' }}>
                {t('footer.privacy')}
              </Link>
              <Link to="/politica-de-cookies" className="font-mono text-[11px] sm:text-xs underline underline-offset-2" style={{ color: 'var(--muted)' }}>
                {t('footer.cookies')}
              </Link>
              <Link to="/terminos-y-condiciones" className="font-mono text-[11px] sm:text-xs underline underline-offset-2" style={{ color: 'var(--muted)' }}>
                {t('footer.terms')}
              </Link>
              <Link to="/reembolsos" className="font-mono text-[11px] sm:text-xs underline underline-offset-2" style={{ color: 'var(--muted)' }}>
                {t('footer.refunds')}
              </Link>
              <button
                type="button"
                onClick={onCookieSettingsClick}
                className="font-mono text-[11px] sm:text-xs underline underline-offset-2"
                style={{ color: 'var(--muted)' }}
              >
                {t('footer.manageCookies')}
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
