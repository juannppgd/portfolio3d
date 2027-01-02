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
import FadeIn from '../components/FadeIn'
import { CornerCrosshairs, PillArrow, StatusDot } from '../components/LunetraUI'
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

                {/* Right Form Console (EmailJS 100% preserved) */}
                <div
                  className="relative p-6 sm:p-8 lg:p-10"
                  style={{ background: 'var(--bg)' }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 inset-x-10 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent2), transparent)', opacity: 0.5 }}
                  />

                  <h3 className="font-medium tracking-[-0.02em] block mb-6" style={{ fontSize: 'clamp(19px, 1.8vw, 24px)', color: 'var(--white)' }}>
                    {t('contact.formTitle')}
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />

                    <div>
                      <label htmlFor="contact-name" className="text-[12px] font-medium block mb-1.5" style={{ color: 'var(--text)' }}>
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
                        className="w-full px-4 py-3 rounded-[12px] text-[13.5px] font-light outline-none transition-colors duration-200 focus:border-[var(--accent2)]"
                        style={{
                          border: errors.name ? '1px solid #EF4444' : '1px solid var(--border)',
                          background: 'var(--surface)',
                          color: 'var(--white)',
                        }}
                      />
                      {errors.name && (
                        <motion.p
                          id="contact-name-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[11.5px] mt-1.5"
                          style={{ color: 'var(--danger)' }}
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-[12px] font-medium block mb-1.5" style={{ color: 'var(--text)' }}>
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
                        className="w-full px-4 py-3 rounded-[12px] text-[13.5px] font-light outline-none transition-colors duration-200 focus:border-[var(--accent2)]"
                        style={{
                          border: errors.email ? '1px solid #EF4444' : '1px solid var(--border)',
                          background: 'var(--surface)',
                          color: 'var(--white)',
                        }}
                      />
                      {errors.email && (
                        <motion.p
                          id="contact-email-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[11.5px] mt-1.5"
                          style={{ color: 'var(--danger)' }}
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="text-[12px] font-medium block mb-1.5" style={{ color: 'var(--text)' }}>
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
                        className="w-full px-4 py-3 rounded-[12px] text-[13.5px] font-light outline-none resize-none transition-colors duration-200 focus:border-[var(--accent2)]"
                        style={{
                          border: errors.message ? '1px solid #EF4444' : '1px solid var(--border)',
                          background: 'var(--surface)',
                          color: 'var(--white)',
                        }}
                      />
                      {errors.message && (
                        <motion.p
                          id="contact-message-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[11.5px] mt-1.5"
                          style={{ color: 'var(--danger)' }}
                        >
                          {errors.message}
                        </motion.p>
                      )}
                    </div>

                    {submitError && (
                      <motion.p
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-center"
                        style={{ color: 'var(--danger)' }}
                      >
                        {submitError}
                      </motion.p>
                    )}

                    <label htmlFor="contact-privacy-consent" className="flex items-start gap-2.5 text-[12.5px] font-light leading-relaxed" style={{ color: 'var(--muted)' }}>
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
                        {t('contact.privacyConsentPrefix')} <Link to="/privacidad" state={{ returnToContact: true }} className="font-medium underline decoration-[var(--accent2)] decoration-1 underline-offset-2" style={{ color: 'var(--white)' }}>{t('contact.privacyConsentLink')}</Link>
                        {t('contact.privacyConsentSuffix')}
                      </span>
                    </label>
                    {consentError && (
                      <motion.p
                        id="contact-privacy-consent-error"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[11.5px] -mt-2"
                        style={{ color: 'var(--danger)' }}
                      >
                        {consentError}
                      </motion.p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group lunetra-btn-primary w-full text-[13.5px] px-6 py-3.5 disabled:opacity-50 disabled:pointer-events-none"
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
                        <>
                          <span>{t('contact.formSubmit')}</span>
                          <PillArrow inverted />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </FadeIn>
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
            style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(8px)' }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              ref={modalRefC}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative max-w-md w-full p-8 rounded-[20px] text-center outline-none"
              style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <CornerCrosshairs />
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                style={{
                  background: 'var(--accent2-soft)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--accent2)',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-medium text-xl tracking-[-0.02em] mb-2" style={{ color: 'var(--white)' }}>
                {t('contact.modalTitle')}
              </h3>
              <p className="text-[13.5px] font-light leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
                {t('contact.modalDesc')}
              </p>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="lunetra-btn-primary px-7 py-3 text-[13px]"
              >
                {t('contact.modalClose')}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
