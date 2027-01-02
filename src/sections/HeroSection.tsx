import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import { CornerCrosshairs, StatusDot } from '../components/LunetraUI'
import profileWebp230 from '../assets/juanpgd-230w.webp'
import profileWebp400 from '../assets/juanpgd-400w.webp'
import profileWebp440 from '../assets/juanpgd-440w.webp'
import profileFallback from '../assets/juanpgd-440w.jpg'

const RADIUS = '20px'
const HERO_VIDEO_DARK = '/videos/hero-rings.mp4'
const HERO_VIDEO_LIGHT = '/videos/hero-rings-light.mp4'

type NetworkInfo = { saveData?: boolean }
type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
  cancelIdleCallback?: (id: number) => void
}

export default function HeroSection() {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const heroVideoSrc = isLight ? HERO_VIDEO_LIGHT : HERO_VIDEO_DARK
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const attachedRef = useRef(false)
  const isInViewportRef = useRef(false)
  const heroVideoSrcRef = useRef(heroVideoSrc)
  heroVideoSrcRef.current = heroVideoSrc
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches)
    }
    motionPreference.addEventListener('change', onMotionPreferenceChange)
    return () => motionPreference.removeEventListener('change', onMotionPreferenceChange)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return

    const saveData = Boolean((navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData)
    let idleHandle: number | null = null
    let timeoutHandle: number | null = null

    const syncPlayback = () => {
      if (reducedMotion || saveData) {
        video.pause()
        if (video.readyState > 0) video.currentTime = 0
        return
      }
      if (!attachedRef.current) return
      if (isInViewportRef.current && document.visibilityState === 'visible' && video.paused) {
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === 'AbortError') return
        })
      } else {
        video.pause()
      }
    }

    const attachVideo = () => {
      if (reducedMotion || saveData || attachedRef.current) return
      attachedRef.current = true
      const nextSrc = heroVideoSrcRef.current
      video.dataset.src = nextSrc
      video.src = nextSrc
      video.load()
      syncPlayback()
    }

    if (!reducedMotion && !saveData && !attachedRef.current) {
      const w = window as IdleWindow
      if (typeof w.requestIdleCallback === 'function') {
        idleHandle = w.requestIdleCallback(attachVideo, { timeout: 1500 })
      } else {
        timeoutHandle = window.setTimeout(attachVideo, 1200)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewportRef.current = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.01 },
    )

    observer.observe(section)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      const w = window as IdleWindow
      if (idleHandle !== null && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleHandle)
      }
      if (timeoutHandle !== null) {
        window.clearTimeout(timeoutHandle)
      }
    }
  }, [reducedMotion])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !attachedRef.current) return
    const saveData = Boolean((navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData)
    if (reducedMotion || saveData) return
    if (video.dataset.src === heroVideoSrc) return

    const prevTime = video.readyState > 0 ? video.currentTime : 0
    video.dataset.src = heroVideoSrc
    video.src = heroVideoSrc

    const onLoadedMetadata = () => {
      if (prevTime > 0 && Number.isFinite(video.duration) && video.duration > 0) {
        video.currentTime = Math.min(prevTime, Math.max(0, video.duration - 0.05))
      }
      if (isInViewportRef.current && document.visibilityState === 'visible') {
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === 'AbortError') return
        })
      }
    }

    video.addEventListener('loadedmetadata', onLoadedMetadata, { once: true })
    video.load()
    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
    }
  }, [heroVideoSrc, reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate min-h-[100svh] flex flex-col justify-center overflow-x-clip"
      style={{ padding: 'clamp(88px, 10vw, 112px) clamp(16px, 5vw, 48px) 76px' }}
    >
      {/* Theme-aware Full HD Hero video (unchanged playback logic) */}
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-[-3] h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
      />
      {/* Architectural directional scrim blending into Lunetra pure-black / porcelain canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-2]"
        style={{
          background: isLight
            ? 'linear-gradient(90deg, rgba(246,248,251,0.72) 0%, rgba(246,248,251,0.30) 48%, rgba(246,248,251,0.0) 100%), linear-gradient(180deg, rgba(246,248,251,0.08) 0%, rgba(246,248,251,0.68) 100%)'
            : 'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.20) 100%), linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.88) 100%)',
        }}
      />
      {/* Subtle sapphire atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1]"
        style={{
          background: isLight
            ? 'radial-gradient(ellipse 65% 55% at 74% 38%, rgba(70,134,183,0.10) 0%, transparent 72%)'
            : 'radial-gradient(ellipse 65% 55% at 74% 38%, rgba(70,134,183,0.18) 0%, transparent 72%)',
        }}
      />
      <div aria-hidden="true" className="hero-canvas-grid pointer-events-none absolute inset-0 z-[-1]" />
      <div aria-hidden="true" className="lunetra-film-grain pointer-events-none absolute inset-0 z-[-1]" />

      <div className="hero-inner relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-12 xl:gap-16">
        {/* Portrait (top on mobile, right column on desktop) */}
        <div className="hero-portrait-container relative flex justify-center mt-2 mb-8 lg:order-2 lg:my-0 lg:justify-center">
          <div className="hero-portrait-wrapper relative">
            <CornerCrosshairs className="hidden sm:block" />
            <div
              className="hero-portrait-float relative"
              style={{
                borderRadius: RADIUS,
                overflow: 'hidden',
                border: isLight ? '1px solid rgba(15,29,48,0.12)' : '1px solid rgba(136,193,237,0.24)',
                boxShadow: isLight
                  ? '0 24px 64px -20px rgba(15,29,48,0.18), 0 0 0 1px rgba(255,255,255,0.6) inset'
                  : '0 28px 80px -24px rgba(0,0,0,0.85), 0 0 60px -20px rgba(70,134,183,0.34)',
                animation: reducedMotion ? 'none' : 'hero-float 8s ease-in-out infinite',
              }}
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${profileWebp230} 230w, ${profileWebp400} 400w, ${profileWebp440} 440w`}
                  sizes="(min-width: 1536px) 440px, (min-width: 1024px) 380px, (max-width: 319px) 128px, 220px"
                />
                <img
                  src={profileFallback}
                  alt={t('hero.alt')}
                  decoding="sync"
                  loading="eager"
                  fetchPriority="high"
                  width={440}
                  height={440}
                  style={{
                    display: 'block',
                    width: '100%',
                    height: 'auto',
                    filter: isLight
                      ? 'grayscale(10%) contrast(1.04)'
                      : 'grayscale(14%) contrast(1.06)',
                    ...(isLight
                      ? {}
                      : {
                          maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                        }),
                  }}
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background: isLight
                    ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(136,193,237,0.55), transparent)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Text content (Swiss neo-grotesque editorial hierarchy) */}
        <div className="hero-text-content relative z-20 lg:order-1 min-w-0">
          <div className="hero-available mb-6 sm:mb-8">
            <span
              className="lunetra-pill inline-flex items-center gap-2.5 px-3.5 py-1.5 text-[12px] font-normal tracking-[-0.01em]"
              style={{ color: 'var(--text)' }}
            >
              <StatusDot pulse={!reducedMotion} size={6} />
              <span>{t('hero.available')}</span>
            </span>
          </div>

          <div className="overflow-hidden mb-6 sm:mb-7" style={{ paddingBottom: '0.06em' }}>
            <h1
              className="tracking-[-0.04em]"
              style={{ lineHeight: 0.96 }}
            >
              <span className="hero-name-first block whitespace-nowrap font-light" style={{ color: 'var(--white)' }}>
                {t('hero.firstName')}
              </span>
              <span className="hero-name-second block whitespace-nowrap font-normal gradient-heading">
                {t('hero.middleName')}
              </span>
              <span className="hero-name-third block whitespace-nowrap font-light" style={{ color: 'var(--white)' }}>
                {t('hero.lastName')}
              </span>
              <span
                className="hero-name-fourth block whitespace-nowrap font-light"
                style={{ color: 'var(--text)', opacity: 0.78 }}
              >
                {t('hero.secondLastName')}
              </span>
            </h1>
          </div>

          <p
            className="hero-description font-light"
            style={{
              fontSize: 'clamp(14px, 1.35vw, 17px)',
              lineHeight: 1.68,
              color: 'var(--muted)',
              maxWidth: '48ch',
            }}
          >
            <strong style={{ color: 'var(--white)', fontWeight: 500 }}>{t('hero.devWeb')}</strong>
            {', '}
            <strong style={{ color: 'var(--white)', fontWeight: 500 }}>{t('hero.devApps')}</strong>
            {', '}
            <strong style={{ color: 'var(--white)', fontWeight: 500 }}>{t('hero.automation')}</strong>
            <strong style={{ color: 'var(--white)', fontWeight: 500 }}>{t('hero.connector')}</strong>
            <strong style={{ color: 'var(--white)', fontWeight: 500 }}>{t('hero.marketingDigital')}</strong>
            {'. '}
            {t('hero.tagline')}
          </p>
        </div>
      </div>

      {/* Minimal architectural scroll hairline */}
      <div
        aria-hidden="true"
        className="hidden min-[320px]:flex absolute inset-x-0 flex-col items-center gap-2 z-20"
        style={{ bottom: 'clamp(14px, 3vh, 28px)', color: 'var(--muted)' }}
      >
        <div
          className="w-px overflow-hidden relative"
          style={{ height: 'clamp(26px, 4.5vh, 48px)', background: 'var(--border)' }}
        >
          <span
            className="block w-full h-full"
            style={{
              background: 'linear-gradient(180deg, transparent, var(--accent2), transparent)',
              animation: reducedMotion ? 'none' : 'scrollLineSlide 2.2s ease-in-out infinite',
            }}
          />
        </div>
        <span className="text-[10px] font-light tracking-[0.14em] uppercase">
          {t('hero.scroll')}
        </span>
      </div>

      <style>{`
        @keyframes hero-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes scrollLineSlide {
          0% { transform: translateY(-100%); opacity: 0; }
          35% { opacity: 1; }
          65% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }

        .hero-portrait-wrapper { width: clamp(132px, 42vw, 232px); }
        .hero-name-first { font-size: clamp(40px, 11.6vw, 98px); }
        .hero-name-second { font-size: clamp(44px, 12.6vw, 108px); }
        .hero-name-third { font-size: clamp(27px, 7.6vw, 66px); }
        .hero-name-fourth { font-size: clamp(31px, 8.4vw, 74px); }

        @media (min-width: 1024px) {
          .hero-portrait-wrapper { width: clamp(276px, min(28vw, 45svh), 392px); }
          .hero-name-first { font-size: clamp(64px, min(6.2vw, 10.6svh), 102px); }
          .hero-name-second { font-size: clamp(68px, min(6.6vw, 11.2svh), 110px); }
          .hero-name-third { font-size: clamp(42px, min(4.0vw, 6.8svh), 66px); }
          .hero-name-fourth { font-size: clamp(46px, min(4.4vw, 7.4svh), 72px); }
        }

        @media (min-width: 2200px) {
          .hero-portrait-wrapper { width: 416px; }
        }

        @media (max-width: 319px) {
          .hero-portrait-wrapper { width: 112px; }
          .hero-name-first { font-size: clamp(26px, 12vw, 36px); }
          .hero-name-second { font-size: clamp(28px, 12.8vw, 38px); }
          .hero-name-third { font-size: clamp(18px, 8.2vw, 24px); }
          .hero-name-fourth { font-size: clamp(20px, 9.2vw, 28px); }
        }
      `}</style>
    </section>
  )
}
