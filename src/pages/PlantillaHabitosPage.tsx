import { useState, useMemo } from 'react'
import { FaCheck, FaChevronDown } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import { CornerCrosshairs } from '../components/LunetraUI'
import { useTranslation } from 'react-i18next'
import { wa } from '../lib/whatsapp'

const HEATMAP_LEVELS = [
  'var(--surface-2)',
  'rgba(70,134,183,0.32)',
  'rgba(70,134,183,0.62)',
  'rgba(136,193,237,0.82)',
  'var(--accent2)',
]

// Deterministic 26x7 GitHub-style activity pattern
const HEATMAP_CELLS = Array.from({ length: 26 * 7 }, (_, i) => {
  const wave = Math.sin(i * 0.41) * 1.4 + Math.cos(i * 0.17) * 1.2 + ((i * 7) % 5) * 0.45
  if (wave < 0.2) return 0
  if (wave < 1.1) return 1
  if (wave < 2.0) return 2
  if (wave < 2.8) return 3
  return 4
})

export default function PlantillaHabitosPage() {
  const { t } = useTranslation()
  const data = t('servicePages.plantillaHabitos', { returnObjects: true }) as any
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const initialHabits = useMemo(
    () => (data.mockData?.habits ?? []).map((h: { progress: boolean[] }) => [...h.progress]),
    [data.mockData?.habits],
  )
  const [habitStates, setHabitStates] = useState<boolean[][]>(initialHabits)

  const toggleDay = (habitIdx: number, dayIdx: number) => {
    setHabitStates((prev) =>
      prev.map((row, r) => (r === habitIdx ? row.map((val, c) => (c === dayIdx ? !val : val)) : row)),
    )
  }

  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center px-6 md:px-12 pt-24 md:pt-28 pb-12 md:pb-14 overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'var(--wash-top)' }}
        />

        <div className="w-full max-w-5xl mx-auto text-center relative z-10">
          <FadeIn>
            <h1
              className="font-light tracking-[-0.035em] leading-tight tracking-tight break-words gradient-heading mb-4 md:mb-6"
              style={{ fontSize: 'clamp(28px,4.2vw,54px)' }}
            >
              {data.hero.title}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p
              className="font-light text-sm md:text-base leading-relaxed mb-8 md:mb-10 max-w-3xl mx-auto px-2"
              style={{ color: 'var(--muted)' }}
            >
              {data.hero.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ContactButton label={data.sectionTitles.heroButton} href={wa('Hola, quiero la plantilla de rastreo de hábitos')} />
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-10 md:mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.features}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-6">
            {data.features.map((feature: { title: string; icon: string }, i: number) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div
                  className="group p-4 sm:p-6 md:p-8 rounded-[16px] text-center h-full"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] mx-auto mb-2 md:mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: 'var(--accent-soft)', color: 'var(--accent2)' }}><DataIcon icon={feature.icon} size={24} /></div>
                  <h3
                    className="font-medium tracking-[-0.01em] tracking-tight uppercase text-[11px] sm:text-sm md:text-base leading-tight"
                    style={{ color: 'var(--accent)' }}
                  >
                    {feature.title}
                  </h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.previewTitle}
            </h2>
          </FadeIn>

          {/* Monthly Habits */}
          <FadeIn delay={0.1}>
            <div className="mb-12">
              <h3
                className="font-medium tracking-[-0.015em] mb-6 tracking-tight"
                style={{ fontSize: 'clamp(18px,2vw,24px)', color: 'var(--accent)' }}
              >
                <DataIcon icon="calendar" size={20} style={{ marginRight: 8 }} /> {data.sectionTitles.previewMonthly}
              </h3>
              {/* Live Interactive Habit Matrix */}
              <div
                className="rounded-[20px] overflow-hidden divide-y divide-[var(--border)]"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              >
                {data.mockData.habits.map((habit: { name: string; emoji: string; progress: boolean[] }, i: number) => {
                  const row = habitStates[i] ?? habit.progress
                  const doneCount = row.filter(Boolean).length
                  const pct = Math.round((doneCount / Math.max(row.length, 1)) * 100)
                  return (
                    <div key={i} className="gh-table-row p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-medium text-[15px] flex items-center gap-2.5 mb-1.5" style={{ color: 'var(--white)' }}>
                          <span style={{ color: 'var(--accent2)' }}><DataIcon icon={habit.emoji} size={17} /></span>
                          <span>{habit.name}</span>
                        </p>
                        <div className="flex items-center gap-2.5">
                          <div className="w-28 h-1 rounded-full overflow-hidden" style={{ background: 'var(--surface-2)' }}>
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${pct}%`, background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }}
                            />
                          </div>
                          <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--accent2)' }}>
                            {pct}%
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5 sm:gap-2 shrink-0">
                        {row.map((completed: boolean, dayIdx: number) => (
                          <button
                            key={dayIdx}
                            type="button"
                            onClick={() => toggleDay(i, dayIdx)}
                            aria-pressed={completed}
                            aria-label={`${habit.name} ${dayIdx + 1}`}
                            className="aspect-square w-8 sm:w-9 rounded-[9px] flex items-center justify-center font-mono text-[10.5px] transition-all duration-200 hover:scale-105 active:scale-95"
                            style={{
                              background: completed ? 'var(--accent2)' : 'var(--bg)',
                              border: completed ? '1px solid var(--accent2)' : '1px solid var(--border)',
                              color: completed ? 'var(--on-accent)' : 'var(--muted)',
                              boxShadow: completed ? '0 0 12px -4px var(--accent2)' : 'none',
                            }}
                          >
                            {completed ? <FaCheck size={10} /> : dayIdx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </FadeIn>

          {/* Yearly Metrics + GitHub Contribution Heatmap */}
          <FadeIn delay={0.2}>
            <div
              className="relative rounded-[22px] overflow-hidden"
              style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
            >
              <CornerCrosshairs className="hidden sm:block z-20" />
              <div
                className="flex items-center justify-between gap-3 px-5 py-3.5"
                style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}
              >
                <h3 className="font-medium text-[13px] flex items-center gap-2" style={{ color: 'var(--white)' }}>
                  <DataIcon icon="chart" size={14} /> {data.sectionTitles.previewYearlyTitle}
                </h3>
                <span aria-hidden="true" className="inline-flex items-center gap-1">
                  {HEATMAP_LEVELS.map((lv, idx) => (
                    <span key={idx} className="w-2.5 h-2.5 rounded-[3px]" style={{ background: lv }} />
                  ))}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                {/* GitHub-style Sapphire-Ice Contribution Heatmap */}
                <div aria-hidden="true" className="overflow-x-auto pb-2 mb-6">
                  <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[440px]">
                    {HEATMAP_CELLS.map((lvl, idx) => (
                      <span
                        key={idx}
                        className="w-3.5 h-3.5 rounded-[3px] transition-transform duration-150 hover:scale-125"
                        style={{ background: HEATMAP_LEVELS[lvl] }}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 min-[290px]:grid-cols-3 divide-y min-[290px]:divide-y-0 min-[290px]:divide-x divide-[var(--border)] pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                  <div className="py-3 min-[290px]:py-0 text-center px-3">
                    <p className="font-light tabular-nums tracking-[-0.03em] text-2xl sm:text-3xl mb-1" style={{ color: 'var(--accent2)' }}>
                      {data.mockData.yearlyMetrics.currentStreak}
                    </p>
                    <p className="text-[11px] font-light" style={{ color: 'var(--muted)' }}>
                      {data.sectionTitles.metricStreak}
                    </p>
                  </div>
                  <div className="py-3 min-[290px]:py-0 text-center px-3">
                    <p className="font-light tabular-nums tracking-[-0.03em] text-2xl sm:text-3xl mb-1" style={{ color: 'var(--white)' }}>
                      {data.mockData.yearlyMetrics.bestMonth}%
                    </p>
                    <p className="text-[11px] font-light" style={{ color: 'var(--muted)' }}>
                      {data.sectionTitles.metricBestMonth}
                    </p>
                  </div>
                  <div className="py-3 min-[290px]:py-0 text-center px-3">
                    <p className="font-light tabular-nums tracking-[-0.03em] text-2xl sm:text-3xl mb-1" style={{ color: 'var(--white)' }}>
                      {data.mockData.yearlyMetrics.totalHabits}
                    </p>
                    <p className="text-[11px] font-light" style={{ color: 'var(--muted)' }}>
                      {data.sectionTitles.metricTotal}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Science Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.science}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.science.map((item: { title: string; desc: string }, i: number) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div
                  className="p-6 md:p-8 rounded-[16px]"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <h3
                    className="font-medium tracking-[-0.01em] mb-3 tracking-tight text-sm uppercase"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-light text-xs md:text-sm leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] mb-12 tracking-tight break-words"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)', color: 'var(--white)' }}
            >
              {data.sectionTitles.pricingTitle}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex items-center justify-center gap-6 mb-8">
              <span
                className="font-medium tracking-[-0.01em] text-2xl line-through"
                style={{ color: 'var(--muted)' }}
              >
                {data.price.original}
              </span>
              <span
                className="font-light tracking-[-0.03em] text-4xl md:text-5xl"
                style={{ color: 'var(--accent2)' }}
              >
                {data.price.current}
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p
              className="font-light text-sm mb-8"
              style={{ color: 'var(--muted)' }}
            >
              {data.sectionTitles.pricingDesc}
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ContactButton label={data.sectionTitles.pricingButton} href={wa('Hola, quiero la plantilla de rastreo de hábitos')} />
          </FadeIn>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)', color: 'var(--white)' }}
            >
              {data.sectionTitles.faq}
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {data.faqs.map((faq: { q: string; a: string }, i: number) => (
              <FadeIn key={i} delay={0.05 * i}>
                <div
                  className="p-6 rounded-[16px] transition-all duration-300"
                  style={{
                    background: expandedFaq === i ? 'var(--surface)' : 'var(--bg)',
                    border: expandedFaq === i ? '1px solid var(--accent)' : '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    aria-expanded={expandedFaq === i}
                    aria-controls={`faq-habitos-answer-${i}`}
                    className="w-full text-left cursor-pointer bg-transparent border-none p-0 flex items-center justify-between gap-4"
                    style={{ color: 'inherit' }}
                  >
                    <span
                      className="font-medium tracking-[-0.01em] text-sm md:text-base tracking-tight"
                      style={{ color: 'var(--white)' }}
                    >
                      {faq.q}
                    </span>
                    <FaChevronDown
                      aria-hidden="true"
                      className="transition-transform duration-300 shrink-0"
                      size={18}
                      style={{
                        transform: expandedFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                        color: 'var(--accent)',
                      }}
                    />
                  </button>

                  {expandedFaq === i && (
                    <div
                      id={`faq-habitos-answer-${i}`}
                      role="region"
                      className="font-mono text-sm leading-relaxed mt-4"
                      style={{ color: 'var(--muted)' }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="px-6 md:px-12 py-12 md:py-16 text-center"
        style={{
          background: 'var(--accent-soft)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <FadeIn>
          <h2
            className="font-light tracking-[-0.035em] mb-6 tracking-tight break-words"
            style={{ fontSize: 'clamp(22px,2.8vw,38px)', color: 'var(--white)' }}
          >
            {data.sectionTitles.ctaTitle}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p
            className="font-light text-sm mb-8 max-w-2xl mx-auto"
            style={{ color: 'var(--muted)' }}
          >
            {data.sectionTitles.ctaDesc}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <ContactButton label={data.sectionTitles.ctaButton} href={wa('Hola, quiero la plantilla de rastreo de hábitos')} />
        </FadeIn>
      </section>
    </main>
  )
}
