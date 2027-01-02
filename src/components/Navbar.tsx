import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from '../i18n/LanguageToggle'
import { BrandMark, PillArrow } from './LunetraUI'
import { useTheme } from '../context/ThemeContext'
import { useActiveSection } from '../hooks/useActiveSection'

type Page =
  | 'home'
  | 'apoyo-academico'
  | 'clases-programacion'
  | 'ventas-online'
  | 'optimizacion-cv'
  | 'plantilla-gastos'
  | 'plantilla-habitos'
  | 'ia-local'
  | 'ia-apps'
  | 'privacidad'
  | 'politica-de-cookies'
  | 'terminos-y-condiciones'
  | 'reembolsos'

interface NavbarProps {
  currentPage: Page
  onNavigateSection?: (id: string) => void
}

const linkKeys = [
  { key: 'about', href: '#about', id: 'about' },
  { key: 'services', href: '#servicios', id: 'servicios' },
  { key: 'skills', href: '#conocimientos', id: 'conocimientos' },
  { key: 'faq', href: '#faq', id: 'faq' },
  { key: 'contact', href: '#contacto', id: 'contacto' },
]

export default function Navbar({ currentPage, onNavigateSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const { theme } = useTheme()
  const isHome = currentPage === 'home'
  const activeSection = useActiveSection(isHome)
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()
  const isDark = theme === 'dark'

  useEffect(() => {
    document.documentElement.lang = i18n.language?.startsWith('en') ? 'en' : 'es'
  }, [i18n.language])

  useEffect(() => {
    if (!menuOpen) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    if (onNavigateSection) {
      onNavigateSection(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const goHome = () => {
    setMenuOpen(false)
    navigate('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCTA = () => {
    scrollTo('contacto')
  }

  const barBase = 'block h-px w-5 rounded-full transition-all duration-300'
  const barStyle = { background: 'var(--white)' }

  return (
    <>
      <motion.nav
        role="navigation"
        aria-label={t('nav.ariaLabel')}
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div
          className="h-16 flex items-center justify-between gap-2 px-4 min-[320px]:px-6 md:px-10"
          style={{
            background: isDark ? 'rgba(0, 0, 0, 0.72)' : 'rgba(246, 248, 251, 0.82)',
            borderBottom: '1px solid var(--border)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
          }}
        >
          <button
            type="button"
            onClick={goHome}
            className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.02em] shrink-0 transition-opacity duration-200 hover:opacity-75"
            style={{ color: 'var(--white)' }}
          >
            <BrandMark size={18} className="shrink-0" />
            <span>juannppgd</span>
          </button>

          {isHome && (
            <div className="hidden min-[990px]:flex items-center gap-1">
              {linkKeys.map((l) => {
                const isActive = activeSection === l.id
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(l.id)
                    }}
                    className="relative text-[13px] font-normal tracking-[-0.01em] px-3.5 py-2 transition-colors duration-200 rounded-full hover:text-[var(--white)]"
                    style={{ color: isActive ? 'var(--white)' : 'var(--muted)' }}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {t('nav.' + l.key)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        aria-hidden="true"
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{
                          background: 'var(--accent2)',
                          boxShadow: '0 0 8px var(--accent2)',
                        }}
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                  </a>
                )
              })}
            </div>
          )}

          {!isHome && (
            <button
              type="button"
              onClick={goHome}
              className="flex items-center gap-1.5 text-[13px] font-normal tracking-[-0.01em] px-3 py-2 transition-colors duration-200 hover:text-[var(--white)] shrink-0"
              style={{ color: 'var(--muted)' }}
              aria-label={t('nav.backHome')}
            >
              <span className="min-[380px]:hidden" aria-hidden="true">←</span>
              <span className="hidden min-[380px]:inline">{t('nav.back')}</span>
            </button>
          )}

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen((o) => !o)}
              className="min-[990px]:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 rounded-full border transition-colors"
              style={{ borderColor: 'var(--border)', background: 'var(--glass-pill)' }}
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span
                className={barBase}
                style={{
                  ...barStyle,
                  transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className={barBase}
                style={{
                  ...barStyle,
                  opacity: menuOpen ? 0 : 1,
                  transform: menuOpen ? 'scaleX(0)' : 'none',
                }}
              />
              <span
                className={barBase}
                style={{
                  ...barStyle,
                  transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
                }}
              />
            </button>

            <LanguageToggle />
            <ThemeToggle />

            <button
              type="button"
              onClick={handleCTA}
              className="group lunetra-btn-primary text-[12.5px] pl-4 pr-2 py-1.5 max-[420px]:hidden"
            >
              <span>{t('nav.ctaHome')}</span>
              <PillArrow inverted />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              role="menu"
              aria-label={t('nav.ariaMobile')}
              className="min-[990px]:hidden max-h-[80dvh] overflow-y-auto"
              style={{
                background: isDark ? 'rgba(4, 9, 16, 0.96)' : 'rgba(246, 248, 251, 0.98)',
                borderBottom: '1px solid var(--border)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <ul className="flex flex-col px-5 py-3 divide-y divide-[var(--border)]">
                {isHome ? (
                  linkKeys.map((l, i) => {
                    const isActive = activeSection === l.id
                    return (
                      <motion.li
                        key={l.href}
                        role="menuitem"
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.035, duration: 0.18 }}
                      >
                        <a
                          href={l.href}
                          onClick={(e) => {
                            e.preventDefault()
                            scrollTo(l.id)
                          }}
                          className="flex items-center justify-between text-[15px] font-light tracking-[-0.01em] py-3.5 transition-colors duration-200 w-full"
                          style={{ color: isActive ? 'var(--white)' : 'var(--muted)' }}
                          aria-current={isActive ? 'location' : undefined}
                        >
                          <span>{t('nav.' + l.key)}</span>
                          {isActive && (
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)' }}
                            />
                          )}
                        </a>
                      </motion.li>
                    )
                  })
                ) : (
                  <motion.li
                    role="menuitem"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <button
                      type="button"
                      onClick={goHome}
                      className="text-[15px] font-normal py-3.5 text-left w-full"
                      style={{ color: 'var(--accent2)' }}
                    >
                      {t('nav.backHome')}
                    </button>
                  </motion.li>
                )}

                <li role="menuitem" className="pt-4 pb-2 border-t-0 min-[421px]:hidden">
                  <button
                    type="button"
                    onClick={handleCTA}
                    className="group lunetra-btn-primary w-full text-[13px] px-5 py-3"
                  >
                    <span>{t('nav.ctaHome')}</span>
                    <PillArrow inverted />
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            aria-hidden="true"
            className="fixed inset-0 z-40 min-[990px]:hidden bg-black/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
