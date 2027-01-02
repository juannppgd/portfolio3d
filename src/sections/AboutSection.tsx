import { memo, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import {
  FaServer, FaCode, FaBullhorn, FaMobileAlt, FaNewspaper,
  FaLaptop, FaChartLine, FaRocket, FaAd, FaChartBar, FaGlobe, FaShieldAlt, FaHeartbeat,
  FaBriefcase, FaGraduationCap, FaAward,
} from 'react-icons/fa'
import FadeIn from '../components/FadeIn'
import SpotlightCard from '../components/SpotlightCard'
import { StatusDot } from '../components/LunetraUI'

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
  const opacity = useTransform(progress, [start, end], [0.18, 1])
  return (
    <motion.span style={{ opacity, color: 'var(--white)' }}>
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
        className="leading-[1.62] mb-9 font-light tracking-[-0.015em]"
        style={{ fontSize: 'clamp(1rem, 1.75vw, 1.24rem)', color: 'var(--white)', maxWidth: '54ch' }}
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
      className="leading-[1.62] mb-9 font-light tracking-[-0.015em]"
      style={{ fontSize: 'clamp(1rem, 1.75vw, 1.24rem)', maxWidth: '54ch' }}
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

  const tabsMeta: { id: AboutTab; label: string; icon: typeof FaBriefcase }[] = [
    { id: 'experience', label: t('about.tabs.experience'), icon: FaBriefcase },
    { id: 'education', label: t('about.tabs.education'), icon: FaGraduationCap },
    { id: 'certifications', label: t('about.tabs.certifications'), icon: FaAward },
  ]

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
      className="relative px-4 min-[320px]:px-6 md:px-12 py-12 md:py-16 overflow-x-clip"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{ background: 'var(--wash-top)' }}
      />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] gap-10 md:gap-14 items-center">
        <FadeIn y={24}>
          <h2 className="about-heading font-light leading-[0.98] tracking-[-0.04em] gradient-heading-mono">
            {headingLines.map((line, i) => (
              <span key={i} className="block whitespace-nowrap">
                {line.trim()}
              </span>
            ))}
          </h2>
        </FadeIn>

        <FadeIn delay={0.08} y={20} className="min-w-0">
          <div className="mb-5">
            <span
              className="lunetra-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-[11.5px] font-normal tracking-[-0.01em]"
              style={{ color: 'var(--text)' }}
            >
              <StatusDot size={5} />
              <span>{t('about.tag')}</span>
            </span>
          </div>

          <AnimatedBio text={text} />

          {/* Lunetra Light-weight tabular metrics separated by 1px vertical hairlines */}
          <div
            className="grid grid-cols-1 min-[300px]:grid-cols-3 pt-6 divide-y min-[300px]:divide-y-0 min-[300px]:divide-x divide-[var(--border)]"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            {[
              { num: '6+', label: t('about.statYears') },
              { num: '85+', label: t('about.statProjects') },
              { num: '100%', label: t('about.statCommitment') },
            ].map((s, idx) => (
              <div
                key={s.label}
                className={`min-w-0 py-3 min-[300px]:py-0 ${idx === 0 ? 'min-[300px]:pr-4 lg:pr-6' : idx === 1 ? 'min-[300px]:px-4 lg:px-6' : 'min-[300px]:pl-4 lg:pl-6'}`}
              >
                <div
                  className="font-light leading-none tabular-nums tracking-[-0.03em] whitespace-nowrap"
                  style={{ fontSize: 'clamp(28px, 3vw, 44px)', color: 'var(--white)' }}
                >
                  {s.num}
                </div>
                <div
                  className="text-[11px] lg:text-[12px] font-light mt-2 leading-snug"
                  style={{ color: 'var(--muted)' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Swiss Open-Canvas Underline Tab Rail (no outer rounded box!) */}
      <div className="relative max-w-6xl mx-auto mt-12">
        <FadeIn y={16}>
          <div
            role="tablist"
            aria-label={t('about.tabs.ariaLabel')}
            className="grid grid-cols-3 sm:flex sm:items-center gap-0 sm:gap-8 mb-8"
            style={{ borderBottom: '1px solid var(--border)' }}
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
                  className="relative flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 pb-3.5 pt-2 px-1 sm:px-0 text-center sm:text-left font-medium text-[9.5px] min-[390px]:text-[10.5px] sm:text-[13.5px] tracking-[-0.01em] transition-colors duration-200 sm:whitespace-nowrap"
                  style={{ color: isSelected ? 'var(--white)' : 'var(--muted)' }}
                >
                  <TabIcon
                    size={13}
                    aria-hidden="true"
                    style={{ color: isSelected ? 'var(--accent2)' : 'var(--muted)', flexShrink: 0 }}
                  />
                  <span>{tab.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="about-underline"
                      aria-hidden="true"
                      className="absolute bottom-[-1px] left-0 right-0 h-[2px]"
                      style={{
                        background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
                        boxShadow: '0 0 12px color-mix(in srgb, var(--accent2) 60%, transparent)',
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            {/* Tab 1: Experience: Timeline Dossier with oversized index & vertical rail */}
            {activeTab === 'experience' && (
              <motion.div
                key="experience"
                id="about-panel-experience"
                role="tabpanel"
                aria-labelledby="about-tab-experience"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="grid md:grid-cols-2 gap-6"
              >
                {experienceItems.map((item, idx) => {
                  const ExpIcon = item.icon ? ICONS[item.icon] : FaBriefcase
                  return (
                    <SpotlightCard
                      key={item.role}
                      className="rounded-[20px] h-full"
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div className="relative p-6 sm:p-8 h-full flex flex-col">
                        {/* Vertical sapphire accent rail */}
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-7 bottom-7 w-[2px] rounded-full"
                          style={{
                            background: idx === 0
                              ? 'linear-gradient(180deg, var(--accent2), transparent)'
                              : 'linear-gradient(180deg, var(--accent), transparent)',
                          }}
                        />

                        <div className="flex items-center gap-3 flex-wrap mb-6">
                          <span
                            className="inline-flex items-center justify-center w-9 h-9 rounded-[10px]"
                            style={{
                              background: 'var(--accent-soft)',
                              border: '1px solid var(--border)',
                              color: 'var(--accent2)',
                            }}
                          >
                            {ExpIcon && <ExpIcon size={15} />}
                          </span>
                          <span
                            className="lunetra-pill inline-flex items-center gap-2 text-[11px] font-normal px-3 py-1"
                            style={{ color: 'var(--text)' }}
                          >
                            <StatusDot size={5} />
                            {item.sector}
                          </span>
                        </div>

                        <h3
                          className="font-medium tracking-[-0.025em] mb-3"
                          style={{ fontSize: 'clamp(17px, 1.55vw, 21px)', color: 'var(--white)' }}
                        >
                          {item.role}
                        </h3>
                        <p
                          className="font-light text-[13.5px] leading-[1.68]"
                          style={{ color: 'var(--muted)' }}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </SpotlightCard>
                  )
                })}
              </motion.div>
            )}

            {/* Tab 2: Education: GitHub / Linear Structured Ledger Table */}
            {activeTab === 'education' && (
              <motion.div
                key="education"
                id="about-panel-education"
                role="tabpanel"
                aria-labelledby="about-tab-education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="rounded-[18px] overflow-hidden"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="divide-y divide-[var(--border)]">
                  {educationItems.map((item) => {
                    const EduIcon = item.icon ? ICONS[item.icon] : null
                    const statusText = eduStatuses[item.statusKey] || item.statusKey
                    const isCertified = item.statusKey === 'cert2025' || item.statusKey === 'cert2024' || item.statusKey === 'completed'
                    const isInProgress = item.statusKey === 'enCurso' || item.statusKey === 'in-progress'

                    return (
                      <div
                        key={item.title}
                        className="gh-table-row flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 px-5 sm:px-6 py-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0 flex-1">
                          {EduIcon && (
                            <div
                              className="flex items-center justify-center w-9 h-9 rounded-[10px] shrink-0"
                              style={{
                                background: isCertified ? 'var(--accent2-soft)' : 'var(--accent-soft)',
                                color: isCertified ? 'var(--accent2)' : isInProgress ? 'var(--accent)' : 'var(--muted)',
                                border: '1px solid var(--border)',
                              }}
                            >
                              <EduIcon size={14} />
                            </div>
                          )}
                          <span
                            className="font-medium tracking-[-0.015em] text-[14px] sm:text-[15px] leading-snug"
                            style={{ color: 'var(--white)' }}
                          >
                            {item.title}
                          </span>
                        </div>

                        <span
                          className="inline-flex items-center gap-1.5 w-fit shrink-0 whitespace-nowrap text-[11px] font-normal px-3 py-1 rounded-full sm:ml-auto"
                          style={{
                            background: isCertified ? 'var(--accent2-soft)' : 'var(--bg)',
                            color: isCertified ? 'var(--accent2)' : isInProgress ? 'var(--white)' : 'var(--muted)',
                            border: isCertified ? '1px solid var(--border-strong)' : '1px solid var(--border)',
                          }}
                        >
                          {isCertified && <StatusDot size={4} />}
                          {statusText}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Certifications: Open Swiss Directory Ledger */}
            {activeTab === 'certifications' && (
              <motion.div
                key="certifications"
                id="about-panel-certifications"
                role="tabpanel"
                aria-labelledby="about-tab-certifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <div className="divide-y divide-[var(--border)]" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                  {visibleCerts.map((group) => {
                    const CatIcon = group.icon ? ICONS[group.icon] : null
                    return (
                      <div
                        key={group.category}
                        className="gh-table-row flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-4 px-2 sm:px-3"
                      >
                        <div className="sm:w-48 shrink-0 flex items-center gap-2.5">
                          <span
                            className="flex items-center gap-2 text-[12.5px] font-medium"
                            style={{ color: 'var(--accent2)' }}
                          >
                            {CatIcon && <CatIcon size={12} />}
                            {group.category}
                          </span>
                        </div>
                        <div className="flex-1 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="text-[12px] font-light px-3 py-1 rounded-full"
                              style={{
                                background: 'var(--surface)',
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
                    className="lunetra-btn-glass mt-6 text-[12.5px] px-5 py-2.5"
                  >
                    {showAllCerts ? t('about.showLessCerts') : t('about.showMoreCerts')}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </FadeIn>
      </div>

      <style>{`
        .about-heading {
          font-size: clamp(32px, 9.5vw, 44px);
          padding-right: 0.08em;
        }
        @media (min-width: 768px) {
          .about-heading {
            font-size: clamp(38px, 4.2vw, 54px);
          }
        }
        @media (max-width: 319px) {
          .about-heading {
            font-size: clamp(28px, 12vw, 36px);
          }
        }
      `}</style>
    </section>
  )
}
