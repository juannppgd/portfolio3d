import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCheck, FaWandMagicSparkles, FaLayerGroup, FaList, FaXmark } from 'react-icons/fa6'
import { FaWhatsapp } from 'react-icons/fa'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import SpotlightCard from '../components/SpotlightCard'
import { CornerCrosshairs, PillArrow, StatusDot } from '../components/LunetraUI'
import { useTranslation } from 'react-i18next'
import { wa } from '../lib/whatsapp'

interface UseCaseItem {
  icon: string
  channel: string
  title: string
  desc: string
  bullets: string[]
  waMessage: string
}

export default function IaLocalPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const data = t('servicePages.iaLocal', { returnObjects: true }) as any
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [channelFilter, setChannelFilter] = useState<string | null>(null)

  const channels = useMemo(
    () => Array.from(new Set((data.useCases as UseCaseItem[]).map((u) => u.channel))),
    [data.useCases],
  )
  const filteredUseCases = useMemo(
    () => (channelFilter ? (data.useCases as UseCaseItem[]).filter((u) => u.channel === channelFilter) : (data.useCases as UseCaseItem[])),
    [data.useCases, channelFilter],
  )

  const processSteps = [
    { icon: 'comments', title: data.sectionTitles.howStep1, desc: data.sectionTitles.howStep1Desc },
    { icon: 'robot', title: data.sectionTitles.howStep2, desc: data.sectionTitles.howStep2Desc },
    { icon: 'plug', title: data.sectionTitles.howStep3, desc: data.sectionTitles.howStep3Desc },
    { icon: 'rocket', title: data.sectionTitles.howStep4, desc: data.sectionTitles.howStep4Desc },
  ]

  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center px-6 md:px-12 pt-24 md:pt-28 pb-10 md:pb-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'var(--wash-top)' }}
        />

        <div className="w-full max-w-5xl mx-auto text-center relative z-10">
          <FadeIn>
            <span
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[-0.01em] px-4 py-2 rounded-full mb-5"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent2)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <DataIcon icon="robot" size={14} />
              {data.hero.badge}
            </span>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1
              className="font-light tracking-[-0.035em] leading-tight tracking-tight text-balance gradient-heading mb-4 md:mb-6"
              style={{ fontSize: 'clamp(26px,4.2vw,52px)' }}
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

          <FadeIn delay={0.18}>
            <ContactButton
              label={data.sectionTitles.heroButton}
              href={wa(data.waMain || 'Hola, vine por el servicio de automatización con agentes de IA')}
            />
          </FadeIn>

          {Array.isArray(data.stats) && (
            <FadeIn delay={0.26}>
              <div
                className="grid grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto mt-10 md:mt-12 pt-6 gap-y-6 lg:gap-y-0 lg:divide-x divide-[var(--border)]"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {data.stats.map((s: { value: string; label: string }) => (
                  <div key={s.label} className="text-center px-4">
                    <div
                      className="font-light leading-none tabular-nums tracking-[-0.03em] gradient-heading"
                      style={{ fontSize: 'clamp(24px, 2.8vw, 36px)' }}
                    >
                      {s.value}
                    </div>
                    <div
                      className="text-[11px] md:text-[12px] font-light mt-2"
                      style={{ color: 'var(--muted)' }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      {/* 6 Specialized AI Agents */}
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
              className="font-light tracking-[-0.035em] text-center mb-4 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.useCases}
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p
              className="text-center font-light text-xs sm:text-sm mb-8 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.sectionTitles.useCasesSubtitle}
            </p>
          </FadeIn>

          {/* Interactive Channel Filter + GitHub Grid/Table View Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
            <div className="flex flex-wrap items-center gap-1.5">
              {channels.map((ch) => {
                const active = channelFilter === ch
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelFilter(active ? null : ch)}
                    aria-pressed={active}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors duration-200"
                    style={{
                      background: active ? 'var(--accent-soft)' : 'var(--bg)',
                      color: active ? 'var(--white)' : 'var(--muted)',
                      border: active ? '1px solid var(--border-strong)' : '1px solid var(--border)',
                    }}
                  >
                    {active && <StatusDot size={4} />}
                    <span>{ch}</span>
                  </button>
                )
              })}
              {channelFilter && (
                <button
                  type="button"
                  onClick={() => setChannelFilter(null)}
                  aria-label="Clear filter"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border transition-colors hover:border-[var(--accent2)] hover:text-[var(--white)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--muted)', background: 'var(--bg)' }}
                >
                  <FaXmark size={11} aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 rounded-full w-fit shrink-0"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors"
                style={{
                  background: viewMode === 'grid' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--accent2)' : 'var(--muted)',
                  border: viewMode === 'grid' ? '1px solid var(--border-strong)' : '1px solid transparent',
                }}
              >
                <FaLayerGroup size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                aria-pressed={viewMode === 'table'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full transition-colors"
                style={{
                  background: viewMode === 'table' ? 'var(--accent-soft)' : 'transparent',
                  color: viewMode === 'table' ? 'var(--accent2)' : 'var(--muted)',
                  border: viewMode === 'table' ? '1px solid var(--border-strong)' : '1px solid transparent',
                }}
              >
                <FaList size={13} aria-hidden="true" />
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredUseCases.map((useCase: UseCaseItem, i: number) => (
                <FadeIn key={useCase.title} delay={0.05 * i}>
                  <SpotlightCard
                    className="rounded-[20px] h-full"
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="group p-6 md:p-7 h-full flex flex-col">
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div
                          className="flex items-center justify-center w-11 h-11 rounded-[12px] shrink-0 transition-transform duration-300 group-hover:scale-105"
                          style={{
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--border)',
                            color: 'var(--accent2)',
                          }}
                        >
                          <DataIcon icon={useCase.icon} size={20} />
                        </div>
                        <span
                          className="lunetra-pill inline-flex items-center gap-1.5 text-[11px] font-normal px-2.5 py-1"
                          style={{ color: 'var(--text)' }}
                        >
                          <StatusDot size={4} />
                          {useCase.channel}
                        </span>
                      </div>

                      <h3
                        className="font-medium tracking-[-0.02em] mb-2.5 text-[15px] md:text-[16.5px]"
                        style={{ color: 'var(--white)' }}
                      >
                        {useCase.title}
                      </h3>
                      <p
                        className="font-light text-[13px] leading-relaxed mb-4"
                        style={{ color: 'var(--muted)' }}
                      >
                        {useCase.desc}
                      </p>

                      {Array.isArray(useCase.bullets) && (
                        <ul className="space-y-2 mb-6 flex-1 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                          {useCase.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-[12.5px] font-light"
                              style={{ color: 'var(--text)' }}
                            >
                              <FaCheck size={10} aria-hidden="true" style={{ color: 'var(--accent2)', marginTop: 4, flexShrink: 0 }} />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <a
                        href={wa(useCase.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto lunetra-btn-glass text-[12px] px-5 py-2.5"
                      >
                        <FaWhatsapp size={14} aria-hidden="true" />
                        {data.sectionTitles.useCaseCta}
                      </a>
                    </div>
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          ) : (
            /* GitHub-Style Specification Table */
            <div
              className="rounded-[18px] overflow-hidden"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
            >
              <div className="overflow-x-auto">
                <div className="min-w-[680px] divide-y divide-[var(--border)]">
                  {filteredUseCases.map((useCase: UseCaseItem) => (
                    <div
                      key={useCase.title}
                      className="gh-table-row grid grid-cols-[minmax(190px,1.1fr)_130px_minmax(210px,1.3fr)_auto] items-center gap-4 px-5 py-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                          style={{ background: 'var(--accent-soft)', color: 'var(--accent2)', border: '1px solid var(--border)' }}
                        >
                          <DataIcon icon={useCase.icon} size={15} />
                        </span>
                        <span className="font-medium text-[13.5px] leading-snug" style={{ color: 'var(--white)' }}>
                          {useCase.title}
                        </span>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 w-fit text-[10.5px] px-2.5 py-1 rounded-full whitespace-nowrap"
                        style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)' }}
                      >
                        <StatusDot size={4} />
                        {useCase.channel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {useCase.bullets.slice(0, 2).map((b) => (
                          <span
                            key={b}
                            className="font-mono text-[10.5px] px-2 py-0.5 rounded-md truncate max-w-[220px]"
                            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--muted)' }}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                      <a
                        href={wa(useCase.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="lunetra-btn-glass text-[11.5px] px-3.5 py-2 whitespace-nowrap"
                      >
                        <FaWhatsapp size={13} aria-hidden="true" />
                        <span>{data.sectionTitles.useCaseCta}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Strengths Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-8 md:mb-10 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.strengths}
            </h2>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div
              className="rounded-[20px] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 hairline-grid"
              style={{ border: '1px solid var(--border)' }}
            >
              {data.strengths.map((strength: { icon: string; title: string; desc: string }) => (
                <SpotlightCard
                  key={strength.title}
                  style={{ background: 'var(--surface)' }}
                >
                  <div className="group p-6 md:p-7 h-full flex flex-col">
                    <div
                      className="flex items-center justify-center w-10 h-10 rounded-[11px] mb-4 transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent2)',
                      }}
                    >
                      <DataIcon icon={strength.icon} size={18} />
                    </div>
                    <h3
                      className="font-medium tracking-[-0.015em] mb-2 text-[15px]"
                      style={{ color: 'var(--white)' }}
                    >
                      {strength.title}
                    </h3>
                    <p
                      className="font-light text-[13px] leading-relaxed"
                      style={{ color: 'var(--muted)' }}
                    >
                      {strength.desc}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* B2B / Pricing Section */}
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
              className="font-light tracking-[-0.035em] text-center mb-3 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.b2b.title}
            </h2>
          </FadeIn>

          <FadeIn delay={0.08}>
            <p
              className="text-center font-light text-sm mb-9 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.b2b.note}
            </p>
          </FadeIn>

          <FadeIn delay={0.14}>
            <div className="relative">
              <CornerCrosshairs className="hidden sm:block z-20" />
              <SpotlightCard
                className="rounded-[22px]"
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, var(--accent2), transparent)' }}
                />
                <div className="p-7 md:p-10 grid md:grid-cols-[minmax(0,1.25fr)_auto] gap-8 items-center">
                  <div>
                    <h3
                      className="font-medium tracking-[-0.01em] mb-5 text-[14px]"
                      style={{ color: 'var(--accent2)' }}
                    >
                      {data.sectionTitles.b2bSolutions}
                    </h3>
                    <ul className="space-y-3">
                      {data.b2b.features.map((feature: string) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 font-light text-[13.5px] leading-relaxed"
                          style={{ color: 'var(--text)' }}
                        >
                          <FaCheck size={11} aria-hidden="true" style={{ color: 'var(--accent2)', marginTop: 5, flexShrink: 0 }} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col md:items-end justify-center">
                    <a
                      href={wa(data.waQuote || 'Hola, vine por el servicio de automatización con agentes de IA (presupuesto)')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group lunetra-btn-primary text-[13px] pl-6 pr-3 py-3 whitespace-nowrap self-start md:self-auto"
                    >
                      <span>{data.sectionTitles.b2bButton}</span>
                      <PillArrow inverted />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-9 md:mb-11 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.howItWorks}
            </h2>
          </FadeIn>

          {/* Lunetra Connected Orbital Step Rail */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-7 left-[12.5%] right-[12.5%] border-t border-dashed"
              style={{ borderColor: 'var(--border-strong)' }}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((proc, i) => (
                <FadeIn key={proc.title} delay={0.08 * i}>
                  <div className="relative flex flex-col items-center text-center h-full px-3">
                    <div
                      className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center mb-5"
                      style={{
                        background: 'var(--surface)',
                        color: 'var(--accent2)',
                        border: '1px solid var(--border-strong)',
                        boxShadow: '0 0 28px -8px color-mix(in srgb, var(--accent2) 55%, transparent)',
                      }}
                    >
                      <DataIcon icon={proc.icon} size={18} />
                    </div>
                    <h3
                      className="font-medium tracking-[-0.02em] mb-2 text-[15px]"
                      style={{ color: 'var(--white)' }}
                    >
                      {proc.title}
                    </h3>
                    <p
                      className="font-light text-[13px] leading-relaxed"
                      style={{ color: 'var(--muted)' }}
                    >
                      {proc.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (Ultra-minimalist open hairline editorial layout) */}
      <section
        className="px-6 md:px-12 py-10 md:py-12"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] gap-6 lg:gap-12 items-start">
          <FadeIn>
            <h2
              className="font-light leading-[1.08] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(20px, 2.1vw, 28px)', color: 'var(--white)' }}
            >
              {data.sectionTitles.faq}
            </h2>
          </FadeIn>

          <div
            className="divide-y divide-[var(--border)]"
            style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
          >
            {data.faqs.map((faq: { q: string; a: string }, i: number) => {
              const isOpen = expandedFaq === i
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-ialocal-answer-${i}`}
                    className="py-3.5 w-full flex items-center justify-between gap-4 text-left bg-transparent border-none cursor-pointer transition-colors duration-200 hover:text-[var(--accent2)]"
                    style={{ color: 'var(--white)' }}
                  >
                    <span className="font-normal text-[13.5px] sm:text-[14px] leading-snug">
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-light text-lg leading-none shrink-0 transition-transform duration-300"
                      style={{
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        color: 'var(--accent2)',
                      }}
                    >
                      +
                    </span>
                  </button>

                  <div
                    id={`faq-ialocal-answer-${i}`}
                    role="region"
                    aria-hidden={!isOpen}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="font-light text-[13px] leading-relaxed pb-4" style={{ color: 'var(--muted)' }}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cross-link to AI Apps */}
      {data.appsBanner && (
        <section className="px-6 md:px-12 py-10 md:py-12">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <SpotlightCard
                className="rounded-[20px]"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="min-w-0">
                    <span
                      className="lunetra-pill inline-flex items-center gap-1.5 text-[11px] font-normal px-3 py-1 mb-3"
                      style={{ color: 'var(--text)' }}
                    >
                      <FaWandMagicSparkles size={11} aria-hidden="true" style={{ color: 'var(--accent2)' }} />
                      {data.appsBanner.badge}
                    </span>
                    <h2
                      className="font-medium tracking-[-0.02em] mb-1.5"
                      style={{ fontSize: 'clamp(17px,2vw,23px)', color: 'var(--white)' }}
                    >
                      {data.appsBanner.title}
                    </h2>
                    <p className="font-light text-[13px] sm:text-sm max-w-2xl" style={{ color: 'var(--muted)' }}>
                      {data.appsBanner.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/ia-apps')}
                    className="group lunetra-btn-glass shrink-0 text-[12.5px] pl-5 pr-3 py-2.5 whitespace-nowrap"
                  >
                    <span>{data.appsBanner.cta}</span>
                    <PillArrow />
                  </button>
                </div>
              </SpotlightCard>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section
        className="relative overflow-hidden px-6 md:px-12 py-12 md:py-16 text-center"
        style={{
          background: 'var(--bg)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full"
          style={{ background: 'var(--wash-top)' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] mb-4 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(22px,2.8vw,38px)' }}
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
            <ContactButton
              label={data.sectionTitles.ctaButton}
              href={wa(data.waMain || 'Hola, vine por el servicio de automatización con agentes de IA')}
            />
          </FadeIn>
        </div>
      </section>
    </main>
  )
}
