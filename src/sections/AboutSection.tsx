import { memo, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import {
  FaServer, FaCode, FaBullhorn, FaMobileAlt, FaNewspaper,
  FaLaptop, FaChartLine, FaRocket, FaAd, FaChartBar, FaGlobe, FaShieldAlt, FaHeartbeat,
  FaBriefcase, FaGraduationCap, FaAward,
} from 'react-icons/fa'
import FadeIn from '../components/FadeIn'

const ICONS: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  FaServer, FaCode, FaBullhorn, FaMobileAlt, FaNewspaper,
  FaLaptop, FaChartLine, FaRocket, FaAd, FaChartBar, FaGlobe, FaShieldAlt, FaHeartbeat,
}

type AboutTab = 'experience' | 'education' | 'certifications'
const TAB_ORDER: AboutTab[] = ['experience', 'education', 'certifications']

interface ExperienceItem {
  sector: string
  role: string
  icon: string
  summary: string
  highlights: string[]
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
        className="leading-relaxed mb-7 font-normal"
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
      className="leading-relaxed mb-7 font-normal"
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

  const [activeTab, setActiveTab] = useState<AboutTab>('experience')
  const [showAllCerts, setShowAllCerts] = useState(false)

  const experienceItems = t('experience.items', { returnObjects: true }) as ExperienceItem[]
  const allCerts = t('certifications.categories', { returnObjects: true }) as { category: string; icon: string; items: string[] }[]
  const visibleCerts = showAllCerts ? allCerts : allCerts.slice(0, 4)

  const educationItems = t('education.items', { returnObjects: true }) as { title: string; statusKey: string; icon: string }[]
  const eduStatuses = t('education.statuses', { returnObjects: true }) as Record<string, string>

  const tabsMeta: { id: AboutTab; label: string; icon: typeof FaBriefcase; dot: string; activeBg: string; activeBorder: string }[] = [
    {
      id: 'experience',
      label: t('about.tabs.experience'),
      icon: FaBriefcase,
      dot: 'var(--accent2)',
      activeBg: 'linear-gradient(135deg, rgba(0,229,195,0.2), rgba(79,127,255,0.12))',
      activeBorder: 'rgba(0,229,195,0.48)',
    },
    {
      id: 'education',
      label: t('about.tabs.education'),
      icon: FaGraduationCap,
      dot: 'var(--accent)',
      activeBg: 'linear-gradient(135deg, rgba(79,127,255,0.22), rgba(0,229,195,0.12))',
      activeBorder: 'rgba(79,127,255,0.5)',
    },
    {
      id: 'certifications',
      label: t('about.tabs.certifications'),
      icon: FaAward,
      dot: 'var(--purple)',
      activeBg: 'linear-gradient(135deg, rgba(168,85,247,0.22), rgba(236,72,153,0.14))',
      activeBorder: 'rgba(168,85,247,0.5)',
    },
  ]

  const currentTabMeta = tabsMeta.find((tab) => tab.id === activeTab) ?? tabsMeta[0]

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIndex = e.key === 'ArrowRight'
      ? (currentIndex + 1) % TAB_ORDER.length
      : (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length
    const nextTab = TAB_ORDER[nextIndex]
    setActiveTab(nextTab)
    document.getElementById(`about-tab-${nextTab}`)?.focus()
  }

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
            className="font-mono text-xs tracking-widest uppercase block mb-4"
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

      {/* Compact Tabbed Showcase: Experience, Education & Certifications */}
      <div className="max-w-5xl mx-auto mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
        <FadeIn y={18}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 mb-4">
            <span
              className="inline-flex items-center gap-2 font-syne font-bold text-xs sm:text-sm tracking-widest uppercase"
              style={{ color: 'var(--white)' }}
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
              />
              {activeTab === 'experience'
                ? t('about.tabs.experience')
                : activeTab === 'education'
                  ? t('about.tabs.education')
                  : t('about.tabs.certifications')}
            </span>

            <div
              role="tablist"
              aria-label={t('about.tabs.ariaLabel')}
              className="grid grid-cols-3 gap-1 p-1 rounded-2xl w-full sm:inline-flex sm:w-fit sm:gap-1.5 sm:p-1.5 sm:rounded-full"
              style={{
                background: 'var(--surface)',
                border: '1px solid rgba(79,127,255,0.28)',
              }}
            >
              {tabsMeta.map((tab, idx) => {
                const isSelected = activeTab === tab.id
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    id={`about-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`about-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center leading-tight min-w-0 font-syne font-bold text-[8px] min-[390px]:text-[8.5px] min-[430px]:text-[9.5px] sm:text-[11px] tracking-[-0.01em] sm:tracking-wider uppercase px-1 sm:px-3.5 py-2 rounded-xl sm:rounded-full transition-all duration-200 hover:opacity-100 sm:whitespace-nowrap"
                    style={{
                      background: isSelected ? tab.activeBg : 'transparent',
                      color: isSelected ? 'var(--white)' : 'var(--text)',
                      opacity: isSelected ? 1 : 0.82,
                      border: isSelected ? `1px solid ${tab.activeBorder}` : '1px solid transparent',
                    }}
                  >
                    <TabIcon size={12} aria-hidden="true" style={{ color: tab.dot, flexShrink: 0 }} />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="relative p-5 sm:p-6 overflow-hidden"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 24,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px transition-all duration-300"
              style={{ background: `linear-gradient(90deg, transparent, ${currentTabMeta.dot}, transparent)` }}
            />

            {/* Tab 1: Experience */}
            {activeTab === 'experience' && (
              <div
                id="about-panel-experience"
                role="tabpanel"
                aria-labelledby="about-tab-experience"
                className="about-tab-panel grid md:grid-cols-2 gap-4"
              >
                {experienceItems.map((item, idx) => {
                  const ExpIcon = item.icon ? ICONS[item.icon] : FaBriefcase
                  const accent = idx === 0 ? 'var(--accent2)' : 'var(--accent)'
                  const accentBg = idx === 0 ? 'rgba(0,229,195,0.12)' : 'rgba(79,127,255,0.12)'
                  return (
                    <div
                      key={item.role}
                      className="group interactive-card p-5 rounded-2xl h-full flex flex-col"
                      style={{
                        background: 'var(--bg)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                        <div
                          className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                          style={{ background: accentBg, color: accent }}
                        >
                          {ExpIcon && <ExpIcon size={18} />}
                        </div>
                        <span
                          className="font-mono text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full"
                          style={{
                            background: accentBg,
                            color: accent,
                            border: `1px solid ${idx === 0 ? 'rgba(0,229,195,0.24)' : 'rgba(79,127,255,0.24)'}`,
                          }}
                        >
                          {item.sector}
                        </span>
                      </div>

                      <h3
                        className="font-syne font-bold tracking-tight mb-2"
                        style={{ fontSize: 'clamp(14px,1.35vw,17px)', color: 'var(--white)' }}
                      >
                        {item.role}
                      </h3>
                      <p
                        className="font-mono font-light text-xs leading-relaxed mb-4 flex-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] tracking-wider px-2.5 py-1 rounded-full"
                            style={{
                              border: '1px solid var(--border)',
                              color: 'var(--text)',
                              background: 'var(--surface)',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Tab 2: Education */}
            {activeTab === 'education' && (
              <div
                id="about-panel-education"
                role="tabpanel"
                aria-labelledby="about-tab-education"
                className="about-tab-panel grid sm:grid-cols-2 gap-3.5"
              >
                {educationItems.map((item, idx) => {
                  const EduIcon = item.icon ? ICONS[item.icon] : null
                  const statusText = eduStatuses[item.statusKey] || item.statusKey
                  const isCertified = item.statusKey === 'cert2025' || item.statusKey === 'cert2024' || item.statusKey === 'completed'
                  const isInProgress = item.statusKey === 'enCurso' || item.statusKey === 'in-progress'
                  const isLastOdd = educationItems.length % 2 === 1 && idx === educationItems.length - 1

                  const iconColor = isCertified ? 'var(--emerald)' : isInProgress ? 'var(--accent)' : 'var(--muted)'
                  const iconBg = isCertified ? 'rgba(16,185,129,0.14)' : isInProgress ? 'rgba(79,127,255,0.14)' : 'rgba(139,151,176,0.12)'
                  const badgeBorder = isCertified ? '1px solid rgba(16,185,129,0.32)' : isInProgress ? '1px solid rgba(79,127,255,0.28)' : '1px solid transparent'

                  return (
                    <div
                      key={item.title}
                      className={`interactive-card p-3.5 sm:p-4 rounded-2xl flex items-center gap-3 ${isLastOdd ? 'sm:col-span-2' : ''}`}
                      style={{
                        background: 'var(--bg)',
                        border: isCertified ? '1px solid rgba(16,185,129,0.28)' : '1px solid var(--border)',
                      }}
                    >
                      {EduIcon && (
                        <div
                          className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0"
                          style={{ background: iconBg, color: iconColor }}
                        >
                          <EduIcon size={15} />
                        </div>
                      )}
                      <div className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3">
                        <div
                          className="font-syne font-bold tracking-tight text-xs sm:text-[13.5px] leading-snug"
                          style={{ color: 'var(--white)' }}
                        >
                          {item.title}
                        </div>
                        <span
                          className="inline-block w-fit shrink-0 whitespace-nowrap font-mono text-[9.5px] tracking-widest uppercase px-2.5 py-0.5 rounded-full"
                          style={{
                            background: iconBg,
                            color: iconColor,
                            border: badgeBorder,
                          }}
                        >
                          {statusText}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Tab 3: Certifications (gap-free horizontal row list) */}
            {activeTab === 'certifications' && (
              <div
                id="about-panel-certifications"
                role="tabpanel"
                aria-labelledby="about-tab-certifications"
                className="about-tab-panel"
              >
                <div className="divide-y divide-[var(--border)]">
                  {visibleCerts.map((group) => {
                    const CatIcon = group.icon ? ICONS[group.icon] : null
                    return (
                      <div
                        key={group.category}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 py-3 first:pt-0 last:pb-0"
                      >
                        <span
                          className="sm:w-36 shrink-0 flex items-center gap-2 font-mono text-[10.5px] tracking-widest uppercase"
                          style={{ color: 'var(--accent2)' }}
                        >
                          {CatIcon && <CatIcon size={12} />}
                          {group.category}
                        </span>
                        <div className="flex-1 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="font-mono text-[11px] tracking-wide px-2.5 py-1 rounded-full"
                              style={{
                                background: 'var(--bg)',
                                border: '1px solid var(--border)',
                                color: 'var(--text)',
                              }}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>

                {allCerts.length > 4 && (
                  <button
                    type="button"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                    className="mt-5 inline-flex items-center gap-2 font-syne font-bold text-[10px] sm:text-[11px] tracking-widest uppercase px-4 py-2 rounded-full transition-colors duration-200 border border-[var(--accent2)] text-[var(--accent2)] bg-transparent hover:bg-[var(--accent2)] hover:text-[#0A0D14]"
                  >
                    {showAllCerts ? t('about.showLessCerts') : t('about.showMoreCerts')}
                  </button>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </div>

      <style>{`
        @keyframes aboutTabFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .about-tab-panel {
          animation: aboutTabFade 0.24s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-tab-panel { animation: none; }
        }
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
