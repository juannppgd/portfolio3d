import { memo, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import {
  FaServer, FaCode, FaBullhorn, FaMobileAlt, FaNewspaper,
  FaLaptop, FaChartLine, FaRocket, FaAd, FaChartBar, FaGlobe, FaShieldAlt, FaHeartbeat,
} from 'react-icons/fa'
import FadeIn from '../components/FadeIn'

const ICONS: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  FaServer, FaCode, FaBullhorn, FaMobileAlt, FaNewspaper,
  FaLaptop, FaChartLine, FaRocket, FaAd, FaChartBar, FaGlobe, FaShieldAlt, FaHeartbeat,
}

const ScrollChar = memo(function ScrollChar({
  char,
  progress,
  start,
  end,
}: {
  char: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.14, 1])
  return (
    <motion.span style={{ opacity, color: 'var(--text)' }}>
      {char}
    </motion.span>
  )
})

function AnimatedBio({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.92', 'end 0.45'],
  })

  const chars = useMemo(() => text.split(''), [text])

  if (reducedMotion) {
    return (
      <p
        className="leading-relaxed mb-8 font-normal"
        style={{ fontSize: 'clamp(0.9rem,1.7vw,1.1rem)', color: 'var(--text)', maxWidth: '58ch' }}
      >
        {text}
      </p>
    )
  }

  const total = Math.max(chars.length, 1)

  return (
    <p
      ref={containerRef}
      aria-label={text}
      className="leading-relaxed mb-8 font-normal"
      style={{ fontSize: 'clamp(0.9rem,1.7vw,1.1rem)', maxWidth: '58ch' }}
    >
      {chars.map((char, i) => {
        const start = i / total
        const end = Math.min(1, start + 0.08)
        return (
          <ScrollChar
            key={`${i}-${char}`}
            char={char}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        )
      })}
    </p>
  )
}

export default function AboutSection() {
  const { t } = useTranslation()
  const headingLines = t('about.heading').split(/<br\s*\/?>/i)
  const text = t('about.text')

  const [showAllCerts, setShowAllCerts] = useState(false)
  const allCerts = t('certifications.categories', { returnObjects: true }) as { category: string; icon: string; items: string[] }[]
  const visibleCerts = showAllCerts ? allCerts : allCerts.slice(0, 3)

  const educationItems = t('education.items', { returnObjects: true }) as { title: string; statusKey: string; icon: string }[]
  const eduStatuses = t('education.statuses', { returnObjects: true }) as Record<string, string>

  return (
    <section
      id="about"
      className="px-4 min-[320px]:px-6 md:px-12 pt-14 md:pt-16 pb-16 md:pb-20 relative"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <FadeIn y={28}>
          <h2
            className="about-heading font-syne font-black uppercase leading-[0.95] tracking-tight gradient-heading-mono"
          >
            {headingLines.map((line, i) => (
              <span key={i} className="block whitespace-nowrap">
                {line.trim()}
              </span>
            ))}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={24} className="min-w-0">
          <span
            className="font-mono text-xs tracking-widest uppercase block mb-5"
            style={{ color: 'var(--accent2)' }}
          >
            {t('about.tag')}
          </span>

          <AnimatedBio text={text} />

          <div className="grid grid-cols-1 min-[300px]:grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-5 md:gap-x-3 lg:gap-x-6 mb-2">
            {[
              { num: '6+', label: t('about.statYears') },
              { num: '85+', label: t('about.statProjects') },
              { num: '100%', label: t('about.statCommitment') },
            ].map((s) => (
              <div key={s.label} className="min-w-0">
                <div
                  className="font-syne font-black leading-none tabular-nums whitespace-nowrap"
                  style={{ fontSize: 'clamp(22px,2.6vw,36px)', color: 'var(--white)' }}
                >
                  {s.num}
                </div>
                <div
                  className="font-mono text-[9.5px] lg:text-[10px] tracking-wide lg:tracking-widest uppercase mt-1.5 leading-snug"
                  style={{ color: 'var(--muted)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Formal Education & Certifications */}
      <div className="max-w-5xl mx-auto mt-10 md:mt-14 pt-10" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <FadeIn y={24}>
            <span className="font-mono text-xs tracking-widest uppercase block mb-6" style={{ color: 'var(--accent2)' }}>
              {t('about.educationTitle')}
            </span>
            <div className="space-y-5">
              {educationItems.map((item) => {
                const EduIcon = item.icon ? ICONS[item.icon] : null
                const statusText = eduStatuses[item.statusKey] || item.statusKey
                return (
                  <div key={item.title} className="pb-5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div
                      className="flex items-start gap-2.5 font-syne font-bold tracking-tight"
                      style={{ fontSize: 'clamp(14px,1.3vw,16px)', color: 'var(--white)' }}
                    >
                      {EduIcon && (
                        <span className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }}>
                          <EduIcon size={16} />
                        </span>
                      )}
                      <span>{item.title}</span>
                    </div>
                    <span
                      className="font-mono text-[11px] tracking-widest uppercase block mt-1 pl-6"
                      style={{ color: item.statusKey === 'enCurso' || item.statusKey === 'in-progress' ? 'var(--accent)' : 'var(--muted)' }}
                    >
                      {statusText}
                    </span>
                  </div>
                )
              })}
            </div>
          </FadeIn>

          <FadeIn y={24} delay={0.1}>
            <span className="font-mono text-xs tracking-widest uppercase block mb-6" style={{ color: 'var(--accent2)' }}>
              {t('about.certsTitle')}
            </span>
            <div className="space-y-5">
              {visibleCerts.map((group) => (
                <div key={group.category}>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest uppercase mb-2" style={{ color: 'var(--muted)' }}>
                    {(() => {
                      const CatIcon = group.icon ? ICONS[group.icon] : null
                      return CatIcon ? <CatIcon size={12} /> : null
                    })()}
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono text-[11px] tracking-wider px-3 py-1.5 rounded-full transition-colors duration-200"
                        style={{ border: '1px solid var(--border)', color: 'var(--text)' }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {allCerts.length > 3 && (
              <button
                type="button"
                onClick={() => setShowAllCerts(!showAllCerts)}
                className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase mt-6 transition-colors duration-200 hover:text-accent"
                style={{ color: 'var(--accent2)' }}
              >
                {showAllCerts ? t('about.showLess') : t('about.showMore')}
              </button>
            )}
          </FadeIn>
        </div>
      </div>

      <style>{`
        .about-heading {
          font-size: clamp(26px, 10.5vw, 52px);
          padding-right: 0.08em;
        }
        @media (min-width: 768px) {
          .about-heading {
            font-size: clamp(38px, 4.6vw, 66px);
          }
        }
        @media (min-width: 1024px) {
          .about-heading {
            font-size: clamp(50px, 4.8vw, 68px);
          }
        }
        @media (max-width: 319px) {
          .about-heading {
            font-size: clamp(24px, 11.5vw, 32px);
          }
        }
      `}</style>
    </section>
  )
}
