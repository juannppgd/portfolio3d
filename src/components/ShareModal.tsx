import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaFacebook, FaWhatsapp, FaTelegram } from 'react-icons/fa'
import { SITE_URL } from '../lib/constants'
import { useDialogFocus } from '../hooks/useDialogFocus'
import { CornerCrosshairs } from './LunetraUI'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ShareModal({ isOpen, onClose }: ShareModalProps) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const modalRef = useDialogFocus<HTMLDivElement>(isOpen, onClose)

  const url = SITE_URL + '/'
  const title = 'Juan Pablo Portfolio'

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = url
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={t('footer.shareAriaLabel')}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: 'rgba(0,0,0,0.68)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-sm p-6 md:p-8 rounded-[20px] outline-none"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <CornerCrosshairs />

            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--white)]"
              style={{ color: 'var(--muted)' }}
              aria-label={t('shareModal.ariaClose')}
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="text-center mb-6">
              <div
                className="w-11 h-11 rounded-[12px] flex items-center justify-center mx-auto mb-4"
                style={{
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--accent2)',
                }}
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="5" r="3" />
                  <circle cx="6" cy="12" r="3" />
                  <circle cx="18" cy="19" r="3" />
                  <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                  <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                </svg>
              </div>
              <h3 className="font-light text-2xl tracking-[-0.03em] mb-1" style={{ color: 'var(--white)' }}>
                {t('shareModal.heading')}
                <span className="gradient-heading font-normal">{t('shareModal.headingHighlight')}</span>
              </h3>
              <p className="text-xs font-light" style={{ color: 'var(--muted)' }}>
                {t('shareModal.subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={shareLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex flex-col items-center gap-2 p-4 rounded-[16px] border transition-colors duration-200 hover:border-[var(--accent2)] hover:bg-[var(--accent-soft)]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg)',
                }}
              >
                <FaFacebook aria-hidden="true" size={22} style={{ color: 'var(--accent2)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
                  Facebook
                </span>
              </a>

              <a
                href={shareLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex flex-col items-center gap-2 p-4 rounded-[16px] border transition-colors duration-200 hover:border-[var(--accent2)] hover:bg-[var(--accent-soft)]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg)',
                }}
              >
                <FaWhatsapp aria-hidden="true" size={22} style={{ color: 'var(--accent2)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
                  WhatsApp
                </span>
              </a>

              <a
                href={shareLinks.telegram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex flex-col items-center gap-2 p-4 rounded-[16px] border transition-colors duration-200 hover:border-[var(--accent2)] hover:bg-[var(--accent-soft)]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg)',
                }}
              >
                <FaTelegram aria-hidden="true" size={22} style={{ color: 'var(--accent2)' }} />
                <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
                  Telegram
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="flex flex-col items-center gap-2 p-4 rounded-[16px] border transition-colors duration-200 hover:border-[var(--accent2)] hover:bg-[var(--accent-soft)]"
                style={{
                  borderColor: copied ? 'var(--accent2)' : 'var(--border)',
                  background: copied ? 'var(--accent2-soft)' : 'var(--bg)',
                }}
              >
                {copied ? (
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent2)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent2)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                )}
                <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
                  {copied ? t('shareModal.copied') : t('shareModal.copyLink')}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lunetra-btn-primary w-full mt-4 px-6 py-3 text-[13px]"
            >
              {t('shareModal.close')}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
