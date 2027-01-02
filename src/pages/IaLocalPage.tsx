import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCheck, FaChevronDown, FaWandMagicSparkles } from 'react-icons/fa6'
import { FaWhatsapp } from 'react-icons/fa'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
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

  const processSteps = [
    { step: '01', title: data.sectionTitles.howStep1, desc: data.sectionTitles.howStep1Desc },
    { step: '02', title: data.sectionTitles.howStep2, desc: data.sectionTitles.howStep2Desc },
    { step: '03', title: data.sectionTitles.howStep3, desc: data.sectionTitles.howStep3Desc },
    { step: '04', title: data.sectionTitles.howStep4, desc: data.sectionTitles.howStep4Desc },
  ]

  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center px-6 md:px-12 pt-28 md:pt-32 pb-14 md:pb-18 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(ellipse,rgba(16,185,129,0.09) 0%,transparent 70%)' }}
        />

        <div className="w-full max-w-5xl mx-auto text-center relative z-10">
          <FadeIn>
            <span
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase px-4 py-2 rounded-full mb-5"
              style={{
                background: 'rgba(16,185,129,0.14)',
                color: 'var(--emerald)',
                border: '1px solid rgba(16,185,129,0.28)',
              }}
            >
              <DataIcon icon="robot" size={14} />
              {data.hero.badge}
            </span>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1
              className="font-syne font-black uppercase leading-tight tracking-tight text-balance gradient-heading mb-4 md:mb-6"
              style={{ fontSize: 'clamp(22px,4.5vw,58px)' }}
            >
              {data.hero.title}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p
              className="font-mono text-sm md:text-base leading-relaxed mb-8 md:mb-10 max-w-3xl mx-auto px-2"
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
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 mt-10 md:mt-12">
                {data.stats.map((s: { value: string; label: string }, i: number) => (
                  <div key={s.label} className="flex items-center gap-6">
                    {i > 0 && <span aria-hidden="true" className="hidden sm:block h-10 w-px" style={{ background: 'var(--border)' }} />}
                    <div className="text-center">
                      <div
                        className="font-syne font-black gradient-heading"
                        style={{ fontSize: 'clamp(22px,2.8vw,34px)' }}
                      >
                        {s.value}
                      </div>
                      <div
                        className="font-mono text-[10px] md:text-xs tracking-widest uppercase mt-1"
                        style={{ color: 'var(--muted)' }}
                      >
                        {s.label}
                      </div>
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
        className="px-6 md:px-12 py-16 md:py-22"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase text-center mb-4 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(26px,4vw,52px)' }}
            >
              {data.sectionTitles.useCases}
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p
              className="text-center font-mono text-xs sm:text-sm mb-12 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.sectionTitles.useCasesSubtitle}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.useCases.map((useCase: UseCaseItem, i: number) => (
              <FadeIn key={useCase.title} delay={0.06 * i}>
                <div
                  className="group interactive-card p-6 md:p-7 rounded-2xl h-full flex flex-col"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className="flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: 'rgba(16,185,129,0.12)',
                        color: 'var(--emerald)',
                      }}
                    >
                      <DataIcon icon={useCase.icon} size={20} />
                    </div>
                    <span
                      className="font-mono text-[10px] tracking-widest uppercase px-2.5 py-1 rounded-full"
                      style={{
                        background: 'rgba(6,182,212,0.1)',
                        color: 'var(--accent2)',
                        border: '1px solid rgba(6,182,212,0.24)',
                      }}
                    >
                      {useCase.channel}
                    </span>
                  </div>

                  <h3
                    className="font-syne font-bold mb-2.5 tracking-tight uppercase text-sm md:text-base"
                    style={{ color: 'var(--white)' }}
                  >
                    {useCase.title}
                  </h3>
                  <p
                    className="font-mono text-xs sm:text-sm leading-relaxed mb-4"
                    style={{ color: 'var(--muted)' }}
                  >
                    {useCase.desc}
                  </p>

                  {Array.isArray(useCase.bullets) && (
                    <ul className="space-y-2 mb-6 flex-1">
                      {useCase.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 font-mono text-xs"
                          style={{ color: 'var(--text)' }}
                        >
                          <FaCheck size={10} aria-hidden="true" style={{ color: 'var(--emerald)', marginTop: 4, flexShrink: 0 }} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <a
                    href={wa(useCase.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center justify-center gap-2 font-syne font-bold text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: 'rgba(16,185,129,0.12)',
                      color: 'var(--emerald)',
                      border: '1px solid rgba(16,185,129,0.34)',
                    }}
                  >
                    <FaWhatsapp size={14} aria-hidden="true" />
                    {data.sectionTitles.useCaseCta}
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths Section */}
      <section className="px-6 md:px-12 py-16 md:py-22">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase text-center mb-12 md:mb-14 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(26px,4vw,52px)' }}
            >
              {data.sectionTitles.strengths}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.strengths.map((strength: { icon: string; title: string; desc: string }, i: number) => (
              <FadeIn key={strength.title} delay={0.07 * i}>
                <div
                  className="group interactive-card p-6 md:p-7 rounded-2xl h-full"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: 'rgba(16,185,129,0.12)', color: 'var(--emerald)' }}
                  >
                    <DataIcon icon={strength.icon} size={22} />
                  </div>
                  <h3
                    className="font-syne font-bold mb-2 tracking-tight uppercase text-sm md:text-base text-center"
                    style={{ color: 'var(--accent)' }}
                  >
                    {strength.title}
                  </h3>
                  <p
                    className="font-mono text-xs md:text-sm leading-relaxed text-center"
                    style={{ color: 'var(--muted)' }}
                  >
                    {strength.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* B2B / Pricing Section */}
      <section
        className="px-6 md:px-12 py-16 md:py-22"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase text-center mb-4 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(26px,4vw,52px)' }}
            >
              {data.b2b.title}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p
              className="text-center font-mono text-sm mb-10 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.b2b.note}
            </p>
          </FadeIn>

          <FadeIn delay={0.18}>
            <div
              className="p-7 md:p-11 rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(6,182,212,0.08) 100%)',
                border: '1.5px solid rgba(16,185,129,0.55)',
              }}
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3
                    className="font-syne font-bold mb-5 tracking-tight uppercase"
                    style={{ fontSize: 'clamp(16px,1.5vw,20px)', color: 'var(--emerald)' }}
                  >
                    {data.sectionTitles.b2bSolutions}
                  </h3>
                  <ul className="space-y-3">
                    {data.b2b.features.map((feature: string) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 font-mono text-sm"
                        style={{ color: 'var(--text)' }}
                      >
                        <FaCheck size={12} aria-hidden="true" style={{ color: 'var(--emerald)', marginTop: 4, flexShrink: 0 }} />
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
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-syne font-bold text-xs sm:text-sm tracking-widest uppercase transition-transform duration-200 hover:-translate-y-1 self-start md:self-auto"
                    style={{
                      background: 'linear-gradient(135deg,#10B981,#06B6D4)',
                      color: '#0A0D14',
                      boxShadow: '0 0 36px rgba(16,185,129,0.25)',
                    }}
                  >
                    {data.sectionTitles.b2bButton}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 md:px-12 py-16 md:py-22">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase text-center mb-12 md:mb-14 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(26px,4vw,52px)' }}
            >
              {data.sectionTitles.howItWorks}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((proc, i) => (
              <FadeIn key={proc.step} delay={0.08 * i}>
                <div
                  className="interactive-card p-6 md:p-7 rounded-2xl h-full flex flex-col"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-syne font-black text-base mb-4 mx-auto"
                    style={{
                      background: 'linear-gradient(135deg,#10B981,#06B6D4)',
                      color: '#0A0D14',
                    }}
                  >
                    {proc.step}
                  </div>
                  <h3
                    className="font-syne font-bold text-center mb-2 tracking-tight uppercase text-sm"
                    style={{ color: 'var(--white)' }}
                  >
                    {proc.title}
                  </h3>
                  <p
                    className="font-mono text-xs text-center leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {proc.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        className="px-6 md:px-12 py-16 md:py-22"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase text-center mb-12 md:mb-14 tracking-tight break-words"
              style={{ fontSize: 'clamp(26px,4vw,52px)', color: 'var(--white)' }}
            >
              {data.sectionTitles.faq}
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {data.faqs.map((faq: { q: string; a: string }, i: number) => (
              <FadeIn key={faq.q} delay={0.04 * i}>
                <div
                  className="p-6 rounded-2xl transition-all duration-300"
                  style={{
                    background: expandedFaq === i ? 'var(--bg)' : 'transparent',
                    border: expandedFaq === i ? '1px solid var(--accent)' : '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    aria-expanded={expandedFaq === i}
                    aria-controls={`faq-ialocal-answer-${i}`}
                    className="w-full text-left cursor-pointer bg-transparent border-none p-0 flex items-center justify-between gap-4"
                    style={{ color: 'inherit' }}
                  >
                    <span
                      className="font-syne font-bold text-sm md:text-base tracking-tight"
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
                      id={`faq-ialocal-answer-${i}`}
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

      {/* Cross-link to AI Apps */}
      {data.appsBanner && (
        <section className="px-6 md:px-12 py-12 md:py-14">
          <div className="max-w-5xl mx-auto">
            <FadeIn>
              <div
                className="interactive-card p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                style={{
                  background: 'linear-gradient(135deg, rgba(168,85,247,0.08) 0%, rgba(236,72,153,0.06) 100%)',
                  border: '1px solid rgba(168,85,247,0.32)',
                }}
              >
                <div className="min-w-0">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full mb-3"
                    style={{
                      background: 'rgba(168,85,247,0.14)',
                      color: 'var(--purple)',
                      border: '1px solid rgba(168,85,247,0.28)',
                    }}
                  >
                    <FaWandMagicSparkles size={11} aria-hidden="true" />
                    {data.appsBanner.badge}
                  </span>
                  <h2
                    className="font-syne font-bold uppercase tracking-tight mb-1.5"
                    style={{ fontSize: 'clamp(17px,2vw,24px)', color: 'var(--white)' }}
                  >
                    {data.appsBanner.title}
                  </h2>
                  <p className="font-mono text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--muted)' }}>
                    {data.appsBanner.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/ia-apps')}
                  className="shrink-0 inline-flex items-center gap-2 font-syne font-bold text-xs tracking-widest uppercase px-6 py-3 rounded-full transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg,#A855F7,#EC4899)',
                    color: '#0A0D14',
                  }}
                >
                  {data.appsBanner.cta}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </button>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section
        className="px-6 md:px-12 py-16 md:py-22 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(6,182,212,0.05) 100%)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <FadeIn>
          <h2
            className="font-syne font-black uppercase mb-6 tracking-tight break-words"
            style={{ fontSize: 'clamp(24px,3.5vw,48px)', color: 'var(--white)' }}
          >
            {data.sectionTitles.ctaTitle}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p
            className="font-mono text-sm mb-8 max-w-2xl mx-auto"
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
      </section>
    </main>
  )
}
