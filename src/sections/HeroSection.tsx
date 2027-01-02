import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'
import profileWebp230 from '../assets/juanpgd-230w.webp'
import profileWebp400 from '../assets/juanpgd-400w.webp'
import profileWebp440 from '../assets/juanpgd-440w.webp'
import profileFallback from '../assets/juanpgd-440w.jpg'

const RADIUS = '22px'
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
      style={{ padding: 'clamp(76px, 9vw, 96px) clamp(14px, 5vw, 48px) 76px' }}
    >
      <video
        ref={videoRef}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 z-[-2] h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[-1]"
        style={{
          background: isLight
            ? 'linear-gradient(90deg, rgba(244,246,250,0.62) 0%, rgba(244,246,250,0.24) 48%, rgba(244,246,250,0.0) 100%), linear-gradient(180deg, rgba(244,246,250,0.0) 0%, rgba(244,246,250,0.58) 100%)'
            : 'linear-gradient(90deg, rgba(8,10,15,0.78) 0%, rgba(8,10,15,0.52) 50%, rgba(8,10,15,0.22) 100%), linear-gradient(180deg, rgba(8,10,15,0.16) 0%, rgba(8,10,15,0.78) 100%)',
        }}
      />
      <div aria-hidden="true" className="hero-canvas-grid pointer-events-none absolute inset-0 z-[-1]" />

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

      <div className="hero-inner relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-10 xl:gap-14">
        {/* Portrait (top on mobile, right column on desktop) */}
        <div className="hero-portrait-container relative flex justify-center mt-4 mb-8 lg:order-2 lg:my-0 lg:justify-center">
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

          <div className="hero-portrait-wrapper relative">
            <div
              className="hero-portrait-float"
              style={{
                borderRadius: RADIUS,
                overflow: 'hidden',
                boxShadow: isLight
                  ? '0 8px 36px rgba(0,0,0,0.12), 0 0 56px rgba(79,127,255,0.08)'
                  : '0 10px 56px rgba(79,127,255,0.16), 0 0 100px rgba(0,229,195,0.05)',
                animation: reducedMotion ? 'none' : 'hero-float 7s ease-in-out infinite',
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
                  decoding="sync"
                  loading="eager"
                  fetchPriority="high"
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
          </div>
        </div>

        {/* Text content */}
        <div className="hero-text-content relative z-20 lg:order-1 min-w-0">
          <div
            className="hero-available flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono uppercase mb-4 sm:mb-6"
            style={{
              color: 'var(--accent2)',
              fontSize: 'clamp(10px, 1.05vw, 12px)',
              letterSpacing: '0.14em',
            }}
          >
            <span
              aria-hidden="true"
              className="h-px shrink-0 hidden min-[260px]:block"
              style={{ width: 'clamp(20px, 2.8vw, 38px)', background: 'var(--accent2)' }}
            />
            <span>{t('hero.available')}</span>
          </div>

          <div className="overflow-hidden mb-5 sm:mb-7" style={{ paddingBottom: '0.06em' }}>
            <h1
              className="font-syne font-black uppercase tracking-tight"
              style={{ lineHeight: 0.92 }}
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
            </h1>
          </div>

          <p
            className="hero-description font-mono font-light"
            style={{
              fontSize: 'clamp(12px, 1.35vw, 16px)',
              lineHeight: 1.75,
              color: 'var(--muted)',
              maxWidth: '50ch',
            }}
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
          </p>
        </div>
      </div>

      {/* Scroll hint (GPU-composited transform animation) */}
      <div
        aria-hidden="true"
        className="hidden min-[320px]:flex absolute inset-x-0 flex-col items-center gap-2 z-20"
        style={{ bottom: 'clamp(14px, 3vh, 28px)', color: 'var(--muted)' }}
      >
        <div
          className="w-px overflow-hidden relative"
          style={{ height: 'clamp(24px, 4.5vh, 46px)' }}
        >
          <span
            className="block w-full h-full"
            style={{
              background: 'linear-gradient(180deg, var(--muted), transparent)',
              animation: reducedMotion ? 'none' : 'scrollLineSlide 2s ease-in-out infinite',
            }}
          />
        </div>
        <span className="font-mono uppercase" style={{ fontSize: '9px', letterSpacing: '0.18em' }}>
          {t('hero.scroll')}
        </span>
      </div>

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
        @keyframes scrollLineSlide {
          0% { transform: translateY(-100%); opacity: 0; }
          35% { opacity: 1; }
          65% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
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
          .hero-portrait-wrapper { width: clamp(270px, min(28vw, 44svh), 390px); }
          .hero-name-first { font-size: clamp(58px, min(5.4vw, 9.6svh), 92px); }
          .hero-name-second { font-size: clamp(62px, min(5.8vw, 10.2svh), 98px); }
          .hero-name-third { font-size: clamp(36px, min(3.4vw, 6.0svh), 58px); }
          .hero-name-fourth { font-size: clamp(42px, min(3.9vw, 6.8svh), 66px); }
        }

        @media (min-width: 2200px) {
          .hero-portrait-wrapper { width: 410px; }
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
