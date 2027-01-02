import { useState, useCallback, useRef, type Dispatch, type SetStateAction } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaYoutube,
  FaTelegram, FaPinterest, FaSnapchat, FaDiscord, FaWhatsapp,
  FaShareAlt, FaGithub,
} from 'react-icons/fa'
import { SiX, SiKick, SiThreads } from 'react-icons/si'
import { Link } from 'react-router-dom'
import { useDialogFocus } from '../hooks/useDialogFocus'
import { useTheme } from '../context/ThemeContext'
import FadeIn from '../components/FadeIn'
import { SOCIAL_LINKS_FULL } from '../data'
import { EMAILJS, CONTACT_EMAIL, SOCIAL } from '../lib/constants'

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

const validateEmail = (email: string) => {
  const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
  return re.test(email)
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}

interface ContactSectionProps {
  formData: ContactFormData
  setFormData: Dispatch<SetStateAction<ContactFormData>>
  privacyAccepted: boolean
  setPrivacyAccepted: Dispatch<SetStateAction<boolean>>
  onShareClick?: () => void
}

export default function ContactSection({
  formData,
  setFormData,
  privacyAccepted,
  setPrivacyAccepted,
  onShareClick,
}: ContactSectionProps) {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const iconColor = (c: string) => (isDark || !c.startsWith('#')) ? c : `color-mix(in srgb, ${c} 55%, #000000)`
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [consentError, setConsentError] = useState('')
  const consentRef = useRef<HTMLInputElement>(null)
  const modalRefC = useDialogFocus<HTMLDivElement>(showModal, () => setShowModal(false))

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => { const next = { ...prev }; delete next[name]; return next })
  }, [errors])

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return
    if (!privacyAccepted) {
      setConsentError(t('contact.errorConsent'))
      consentRef.current?.focus()
      consentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    const form = e.currentTarget as HTMLFormElement
    const honeypot = (form.querySelector<HTMLInputElement>('input[name="honeypot"]')?.value ?? '')
    if (honeypot) return

    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = t('contact.errorName')
    if (!formData.email.trim()) newErrors.email = t('contact.errorEmail')
    else if (!validateEmail(formData.email)) newErrors.email = t('contact.errorEmailInvalid')
    if (!formData.message.trim()) newErrors.message = t('contact.errorMessage')
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setSubmitError('')
    setIsSubmitting(true)

    try {
      const emailjs = await import('@emailjs/browser')

      await emailjs.send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_NOTIFICATION, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      }, EMAILJS.PUBLIC_KEY)

      await new Promise(resolve => window.setTimeout(resolve, 1000))

      try {
        await emailjs.send(EMAILJS.SERVICE_ID, EMAILJS.TEMPLATE_AUTO_REPLY, {
          to_email: formData.email,
          from_name: 'Juan Pablo',
          name: formData.name,
          message: formData.message,
        }, EMAILJS.PUBLIC_KEY)
      } catch (error) {
        console.error('Contact notification sent, but the auto-reply failed:', error)
      }

      setFormData({ name: '', email: '', message: '' })
      setShowModal(true)
      setTimeout(() => setShowModal(false), 6000)
    } catch (error) {
      console.error('Contact form notification failed:', error)
      setSubmitError(t('contact.errorSubmit', { email: CONTACT_EMAIL }))
    } finally {
      setIsSubmitting(false)
    }
  }, [formData, isSubmitting, privacyAccepted, setFormData, t])

  return (
    <>
      <section
        id="contacto"
        className="px-6 md:px-12 pt-14 md:pt-16 pb-14 md:pb-16 relative z-30"
        style={{
          background: 'var(--surface)',
          borderRadius: '40px 40px 0 0',
          marginTop: -40,
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="mb-10 lg:mb-12">
            <FadeIn>
              <h2
                className="font-syne font-black uppercase leading-none tracking-tight break-words"
                style={{ fontSize: 'clamp(24px,4.2vw,58px)', color: 'var(--white)', maxWidth: '90vw' }}
              >
                {t('contact.heading')}
                <span className="gradient-heading">{t('contact.headingHighlight')}</span>
              </h2>
            </FadeIn>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-12 items-start">

            <div className="space-y-7">
              <FadeIn y={15}>
                <span className="font-mono text-[11px] tracking-widest uppercase block mb-2" style={{ color: 'var(--accent2)' }}>
                  {t('contact.emailLabel')}
                </span>
                <p className="font-mono text-sm leading-relaxed mb-3.5 max-w-md" style={{ color: 'var(--muted)' }}>
                  {t('contact.emailDesc')}
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full font-syne font-bold text-xs sm:text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    color: 'var(--white)',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.9" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span className="break-all">{CONTACT_EMAIL}</span>
                </a>
              </FadeIn>

              <FadeIn y={15}>
                <div className="pt-7" style={{ borderTop: '1px solid var(--border)' }}>
                  <span className="font-mono text-[11px] tracking-widest uppercase block mb-2" style={{ color: 'var(--accent2)' }}>
                    {t('contact.socialLabel')}
                  </span>
                  <p className="font-mono text-sm leading-relaxed mb-4 max-w-md" style={{ color: 'var(--muted)' }}>
                    {t('contact.socialDesc')}
                  </p>
                  <span className="font-mono text-[10px] tracking-widest uppercase block mb-3" style={{ color: 'var(--text)' }}>
                    {t('contact.socialSubtext')}
                  </span>
                  <div className="grid grid-cols-3 min-[300px]:grid-cols-5 gap-2 min-[360px]:gap-3 w-fit">
                    {ALL_SOCIAL_LINKS.map((s) => {
                      const brandColor = SOCIAL_COLORS[s.name] || 'var(--accent)'
                      const brandBg = SOCIAL_BG[s.name] || 'rgba(79,127,255,0.08)'
                      const Ic = s.icon ? SOCIAL_ICONS[s.icon] : null
                      return (
                        <a
                          key={s.name}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t('footer.socialAriaLabel', { name: s.name })}
                          title={s.name}
                          className="group relative flex items-center justify-center w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                          style={{
                            border: '1px solid var(--border)',
                            background: 'var(--bg)',
                            overflow: 'hidden',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = brandColor
                            e.currentTarget.style.background = brandBg
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)'
                            e.currentTarget.style.background = 'var(--bg)'
                          }}
                        >
                          <div
                            className="flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-200 group-hover:scale-110"
                            style={{ color: iconColor(brandColor) }}
                          >
                            {Ic ? <Ic size={20} aria-hidden={true} role="presentation" /> : <span className="text-xs font-syne font-black uppercase">{s.name[0]}</span>}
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
                        className="group relative flex items-center justify-center w-11 h-11 min-[360px]:w-12 min-[360px]:h-12 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          border: '1px solid var(--border)',
                          background: 'var(--bg)',
                          overflow: 'hidden',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = 'var(--accent)'
                          e.currentTarget.style.background = 'rgba(79,127,255,0.1)'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'var(--border)'
                          e.currentTarget.style.background = 'var(--bg)'
                        }}
                      >
                        <div
                          className="flex items-center justify-center w-7 h-7 rounded-full transition-transform duration-200 group-hover:scale-110"
                          style={{ color: 'var(--accent)' }}
                        >
                          <FaShareAlt size={17} aria-hidden={true} />
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              </FadeIn>

              <FadeIn y={15}>
                <div className="pt-7" style={{ borderTop: '1px solid var(--border)' }}>
                  <span className="font-mono text-[11px] tracking-widest uppercase block mb-2" style={{ color: 'var(--accent2)' }}>
                    {t('contact.locationLabel')}
                  </span>
                  <p className="font-mono text-sm leading-relaxed max-w-md" style={{ color: 'var(--muted)' }}>
                    {t('contact.locationText')}
                  </p>
                </div>
              </FadeIn>
            </div>

            <div
              className="p-6 sm:p-7 md:p-8 rounded-3xl"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
              }}
            >
              <FadeIn y={15}>
                <h3 className="font-syne font-bold uppercase tracking-tight block mb-6" style={{ fontSize: 'clamp(17px,1.7vw,21px)', color: 'var(--white)' }}>
                  {t('contact.formTitle')}
                </h3>
              </FadeIn>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />

                <FadeIn y={10}>
                  <div>
                    <label htmlFor="contact-name" className="font-mono text-[11px] tracking-widest uppercase block mb-1.5" style={{ color: 'var(--muted)' }}>
                      {t('contact.formName')}
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder={t('contact.formNamePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl font-mono text-sm outline-none transition-colors duration-200 focus:border-[var(--accent)]"
                      style={{
                        border: errors.name ? '1px solid #EF4444' : '1px solid var(--border)',
                        background: 'var(--surface)',
                        color: 'var(--text)',
                      }}
                    />
                    {errors.name && (
                      <motion.p
                        id="contact-name-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[11px] mt-1.5"
                        style={{ color: '#EF4444' }}
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </div>
                </FadeIn>

                <FadeIn y={10} delay={0.05}>
                  <div>
                    <label htmlFor="contact-email" className="font-mono text-[11px] tracking-widest uppercase block mb-1.5" style={{ color: 'var(--muted)' }}>
                      {t('contact.formEmail')}
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder={t('contact.formEmailPlaceholder')}
                      className="w-full px-4 py-3 rounded-xl font-mono text-sm outline-none transition-colors duration-200 focus:border-[var(--accent)]"
                      style={{
                        border: errors.email ? '1px solid #EF4444' : '1px solid var(--border)',
                        background: 'var(--surface)',
                        color: 'var(--text)',
                      }}
                    />
                    {errors.email && (
                      <motion.p
                        id="contact-email-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[11px] mt-1.5"
                        style={{ color: '#EF4444' }}
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>
                </FadeIn>

                <FadeIn y={10} delay={0.1}>
                  <div>
                    <label htmlFor="contact-message" className="font-mono text-[11px] tracking-widest uppercase block mb-1.5" style={{ color: 'var(--muted)' }}>
                      {t('contact.formMessage')}
                    </label>
                    <textarea
                      name="message"
                      id="contact-message"
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      rows={5}
                      placeholder={t('contact.formMessagePlaceholder')}
                      className="w-full px-4 py-3 rounded-xl font-mono text-sm outline-none resize-none transition-colors duration-200 focus:border-[var(--accent)]"
                      style={{
                        border: errors.message ? '1px solid #EF4444' : '1px solid var(--border)',
                        background: 'var(--surface)',
                        color: 'var(--text)',
                      }}
                    />
                    {errors.message && (
                      <motion.p
                        id="contact-message-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-mono text-[11px] mt-1.5"
                        style={{ color: '#EF4444' }}
                      >
                        {errors.message}
                      </motion.p>
                    )}
                  </div>
                </FadeIn>

                {submitError && (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-xs text-center"
                    style={{ color: '#EF4444' }}
                  >
                    {submitError}
                  </motion.p>
                )}
                <label htmlFor="contact-privacy-consent" className="flex items-start gap-2.5 font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                  <input
                    ref={consentRef}
                    id="contact-privacy-consent"
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(event) => {
                      setPrivacyAccepted(event.target.checked)
                      setConsentError('')
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(consentError)}
                    aria-describedby={consentError ? 'contact-privacy-consent-error' : undefined}
                    className="privacy-checkbox mt-0.5"
                  />
                  <span>
                    {t('contact.privacyConsentPrefix')} <Link to="/privacidad" state={{ returnToContact: true }} className="font-bold underline decoration-[var(--accent)] decoration-2 underline-offset-2">{t('contact.privacyConsentLink')}</Link>
                    {t('contact.privacyConsentSuffix')}
                  </span>
                </label>
                {consentError && (
                  <motion.p
                    id="contact-privacy-consent-error"
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-[11px] -mt-2"
                    style={{ color: '#EF4444' }}
                  >
                    {consentError}
                  </motion.p>
                )}

                <FadeIn y={10} delay={0.15}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full font-syne font-bold text-xs tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                      color: 'var(--on-accent)',
                    }}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                        </svg>
                        {t('contact.formSubmitting')}
                      </span>
                    ) : (
                      t('contact.formSubmit')
                    )}
                  </motion.button>
                </FadeIn>
              </form>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('contact.modalTitle')}
            className="fixed inset-0 flex items-center justify-center z-[60] px-4"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              ref={modalRefC}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="max-w-md w-full p-8 rounded-3xl text-center outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--on-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-syne font-bold text-xl mb-2" style={{ color: 'var(--text)' }}>
                {t('contact.modalTitle')}
              </h3>
              <p className="font-mono text-sm leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
                {t('contact.modalDesc')}
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setShowModal(false)}
                className="px-6 py-3 rounded-full font-syne font-bold text-xs tracking-widest uppercase"
                style={{
                  background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                  color: 'var(--on-accent)',
                }}
              >
                {t('contact.modalClose')}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
