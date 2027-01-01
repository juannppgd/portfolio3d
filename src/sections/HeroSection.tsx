import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import profileWebp230 from '../assets/juanpgd-230w.webp'
import profileWebp400 from '../assets/juanpgd-400w.webp'
import profileWebp440 from '../assets/juanpgd-440w.webp'
import profileFallback from '../assets/juanpgd-440w.jpg'

const anim = (delay: number, y = 26) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay, ease: [0.25, 0.1, 0.25, 1] as const },
})

const RADIUS = '22px'

export default function HeroSection() {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const reducedMotion = useReducedMotion()
  const floatRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let shouldReduceMotion = Boolean(reducedMotion) || motionPreference.matches
    let isInViewport = false

    const syncPlayback = () => {
      if (shouldReduceMotion) {
        video.pause()
        video.currentTime = 0
        return
      }
      if (isInViewport && document.visibilityState === 'visible' && video.paused) {
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === 'AbortError') return
        })
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.01 },
    )
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      shouldReduceMotion = event.matches
      syncPlayback()
    }

    observer.observe(section)
    document.addEventListener('visibilitychange', syncPlayback)
    motionPreference.addEventListener('change', onMotionPreferenceChange)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      motionPreference.removeEventListener('change', onMotionPreferenceChange)
    }
  }, [reducedMotion])

  const onEntranceDone = () => {
    if (reducedMotion || !floatRef.current) return
    floatRef.current.style.animation = 'hero-float 7s ease-in-out infinite'
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate min-h-[100svh] flex flex-col justify-center overflow-x-clip"
      style={{ padding: 'clamp(76px, 9vw, 96px) clamp(14px, 5vw, 48px) 76px' }}
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-[-2] h-full w-full object-cover"
        src="/videos/hero-rings.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedData={(event) => {
          if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            event.currentTarget.pause()
            event.currentTarget.currentTime = 0
          }
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1]"
        style={{
          background: isLight
            ? 'linear-gradient(90deg, rgba(244,246,250,0.72) 0%, rgba(244,246,250,0.48) 50%, rgba(244,246,250,0.22) 100%), linear-gradient(180deg, rgba(244,246,250,0.12) 0%, rgba(244,246,250,0.58) 100%)'
            : 'linear-gradient(90deg, rgba(8,10,15,0.78) 0%, rgba(8,10,15,0.52) 50%, rgba(8,10,15,0.22) 100%), linear-gradient(180deg, rgba(8,10,15,0.16) 0%, rgba(8,10,15,0.78) 100%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-10%] left-1/2 -translate-x-1/2 w-[min(900px,100vw)] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(79,127,255,0.08) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(220px, 45vw, 560px)',
          height: 'clamp(220px, 45vw, 560px)',
          background: isLight
            ? 'radial-gradient(circle, rgba(79,127,255,0.10) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(79,127,255,0.20) 0%, transparent 70%)',
          animation: reducedMotion ? 'none' : 'glowPulse 6s ease-in-out infinite',
        }}
      />

      <div className="hero-inner relative z-10 w-full max-w-[1440px] mx-auto flex flex-col lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(300px,0.78fr)] lg:items-center lg:gap-12 xl:gap-20">
        {/* Portrait (top on mobile, right column on desktop) */}
        <div className="hero-portrait-container relative flex justify-center mt-4 mb-8 lg:order-2 lg:my-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full"
            style={{
              inset: '-18%',
              background: isLight
                ? 'radial-gradient(ellipse at 55% 40%, rgba(79,127,255,0.18) 0%, transparent 65%)'
                : 'radial-gradient(ellipse at 55% 40%, rgba(79,127,255,0.14) 0%, transparent 65%)',
              opacity: isLight ? 0.5 : 0.7,
            }}
          />

          <motion.div
            className="hero-portrait-wrapper relative"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            onAnimationComplete={onEntranceDone}
          >
            <div
              ref={floatRef}
              className="hero-portrait-float"
              style={{
                borderRadius: RADIUS,
                overflow: 'hidden',
                boxShadow: isLight
                  ? '0 8px 36px rgba(0,0,0,0.12), 0 0 56px rgba(79,127,255,0.08)'
                  : '0 10px 56px rgba(79,127,255,0.16), 0 0 100px rgba(0,229,195,0.05)',
              }}
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${profileWebp230} 230w, ${profileWebp400} 400w, ${profileWebp440} 440w`}
                  sizes="(min-width: 1536px) 460px, (min-width: 1024px) 380px, (max-width: 319px) 128px, 220px"
                />
                <img
                  src={profileFallback}
                  alt={t('hero.alt')}
                  decoding="async"
                  loading="eager"
                  width={440}
                  height={440}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    filter: 'grayscale(8%) contrast(1.05)',
                    maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
                    border: isLight ? '1px solid rgba(0,0,0,0.06)' : 'none',
                  }}
                />
              </picture>
            </div>
          </motion.div>
        </div>

        {/* Text content */}
        <div className="hero-text-content relative z-20 lg:order-1 min-w-0">
          <motion.div
            className="hero-available flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono uppercase mb-4 sm:mb-6"
            style={{
              color: 'var(--accent2)',
              fontSize: 'clamp(10px, 1.05vw, 12px)',
              letterSpacing: '0.14em',
            }}
            {...anim(0)}
          >
            <span
              aria-hidden="true"
              className="h-px shrink-0 hidden min-[260px]:block"
              style={{ width: 'clamp(20px, 2.8vw, 38px)', background: 'var(--accent2)' }}
            />
            <span>{t('hero.available')}</span>
            <span aria-hidden="true" style={{ color: 'var(--muted)' }}>·</span>
            <span style={{ color: 'var(--text)' }}>{t('hero.locationMeta')}</span>
          </motion.div>

          <div className="overflow-hidden mb-5 sm:mb-7" style={{ paddingBottom: '0.06em' }}>
            <motion.h1
              className="font-syne font-black uppercase tracking-tight"
              style={{ lineHeight: 0.92 }}
              initial={{ opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <span className="hero-name-first block whitespace-nowrap" style={{ color: 'var(--white)' }}>
                {t('hero.firstName')}
              </span>
              <span className="hero-name-second block whitespace-nowrap gradient-heading">
                {t('hero.middleName')}
              </span>
              <span className="hero-name-third block whitespace-nowrap" style={{ color: 'var(--white)' }}>
                {t('hero.lastName')}
              </span>
              <span className="hero-name-fourth block whitespace-nowrap" style={{ color: 'var(--white)' }}>
                {t('hero.secondLastName')}
              </span>
            </motion.h1>
          </div>

          <motion.p
            className="hero-description font-mono font-light"
            style={{
              fontSize: 'clamp(12px, 1.35vw, 16px)',
              lineHeight: 1.75,
              color: 'var(--muted)',
              maxWidth: '50ch',
            }}
            {...anim(0.28, 18)}
          >
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>{t('hero.devWeb')}</strong>
            {', '}
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>{t('hero.devApps')}</strong>
            {', '}
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>{t('hero.automation')}</strong>
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>{t('hero.connector')}</strong>
            <strong style={{ color: 'var(--text)', fontWeight: 700 }}>{t('hero.marketingDigital')}</strong>
            {'. '}
            {t('hero.tagline')}
          </motion.p>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        aria-hidden="true"
        className="hidden min-[320px]:flex absolute inset-x-0 flex-col items-center gap-2 z-20"
        style={{ bottom: 'clamp(14px, 3vh, 28px)', color: 'var(--muted)' }}
        {...anim(0.95)}
      >
        <div
          className="w-px"
          style={{
            height: 'clamp(24px, 4.5vh, 46px)',
            background: 'linear-gradient(180deg, var(--muted), transparent)',
            animation: reducedMotion ? 'none' : 'scrollLine 2s 1.4s infinite',
          }}
        />
        <span className="font-mono uppercase" style={{ fontSize: '9px', letterSpacing: '0.18em' }}>
          {t('hero.scroll')}
        </span>
      </motion.div>

      <style>{`
        @keyframes hero-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(0.4deg); }
          66% { transform: translateY(-5px) rotate(-0.2deg); }
        }
        @keyframes hero-float-mobile {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.2; transform: translate(-50%, -50%) scale(0.96); }
          50% { opacity: 0.45; transform: translate(-50%, -50%) scale(1.08); }
        }

        .hero-portrait-wrapper { width: clamp(132px, 42vw, 230px); }
        .hero-name-first { font-size: clamp(36px, 11vw, 96px); }
        .hero-name-second { font-size: clamp(39px, 11.8vw, 104px); }
        .hero-name-third { font-size: clamp(23px, 6.8vw, 62px); }
        .hero-name-fourth { font-size: clamp(27px, 7.6vw, 70px); }

        @media (max-width: 1023px) {
          .hero-portrait-float { animation-name: hero-float-mobile !important; }
        }

        @media (min-width: 1024px) {
          .hero-portrait-wrapper { width: clamp(300px, 31vw, 440px); }
          .hero-name-first { font-size: clamp(72px, 6.6vw, 118px); }
          .hero-name-second { font-size: clamp(76px, 7vw, 126px); }
          .hero-name-third { font-size: clamp(46px, 4.1vw, 74px); }
          .hero-name-fourth { font-size: clamp(52px, 4.6vw, 84px); }
        }

        @media (min-width: 1024px) and (max-height: 780px) {
          .hero-name-first { font-size: clamp(60px, 5.4vw, 84px); }
          .hero-name-second { font-size: clamp(64px, 5.7vw, 88px); }
          .hero-name-third { font-size: clamp(38px, 3.2vw, 52px); }
          .hero-name-fourth { font-size: clamp(44px, 3.8vw, 58px); }
          .hero-portrait-wrapper { width: clamp(260px, 26vw, 350px); }
        }

        @media (min-width: 2200px) {
          .hero-inner { max-width: 1620px; }
          .hero-portrait-wrapper { width: 480px; }
        }

        @media (max-width: 319px) {
          .hero-portrait-wrapper { width: 112px; }
          .hero-name-first { font-size: clamp(24px, 11.5vw, 34px); }
          .hero-name-second { font-size: clamp(26px, 12vw, 36px); }
          .hero-name-third { font-size: clamp(16px, 7.5vw, 22px); }
          .hero-name-fourth { font-size: clamp(19px, 8.8vw, 26px); }
        }
      `}</style>
    </section>
  )
}
