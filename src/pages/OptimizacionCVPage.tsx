import { FaCheck, FaFaceSmile } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import { useTranslation } from 'react-i18next'
import { wa } from '../lib/whatsapp'

export default function OptimizacionCVPage() {
  const { t } = useTranslation()
  const data = {
    hero: { title: t('servicePages.optimizacionCV.hero.title'), subtitle: t('servicePages.optimizacionCV.hero.subtitle') },
    problem: { title: t('servicePages.optimizacionCV.problem.title'), stat: t('servicePages.optimizacionCV.problem.stat'), desc: t('servicePages.optimizacionCV.problem.desc') },
    solution: { title: t('servicePages.optimizacionCV.solution.title'), desc: t('servicePages.optimizacionCV.solution.desc') },
    includes: t('servicePages.optimizacionCV.includes', { returnObjects: true }) as { title: string; icon: string }[],
    pricing: { original: t('servicePages.optimizacionCV.pricing.original'), current: t('servicePages.optimizacionCV.pricing.current'), savings: t('servicePages.optimizacionCV.pricing.savings') },
    sectionTitles: {
      heroButton: t('servicePages.optimizacionCV.sectionTitles.heroButton'),
      includesTitle: t('servicePages.optimizacionCV.sectionTitles.includes'),
      specialOffer: t('servicePages.optimizacionCV.sectionTitles.pricingBadge'),
      pricingTitle: t('servicePages.optimizacionCV.sectionTitles.pricingTitle'),
      pricingDesc: t('servicePages.optimizacionCV.sectionTitles.pricingDesc'),
      guarantee: t('servicePages.optimizacionCV.sectionTitles.trustTitle'),
      confidential: t('servicePages.optimizacionCV.sectionTitles.trustConfidencial'),
      trustRevisiones: t('servicePages.optimizacionCV.sectionTitles.trustRevisiones'),
      trustSoporte: t('servicePages.optimizacionCV.sectionTitles.trustSoporte'),
      pricingButton: t('servicePages.optimizacionCV.sectionTitles.pricingButton'),
      problemFootnote: t('servicePages.optimizacionCV.sectionTitles.problemFootnote'),
      solutionFootnote: t('servicePages.optimizacionCV.sectionTitles.solutionFootnote'),
      processTitle: t('servicePages.optimizacionCV.sectionTitles.processTitle'),
      processStep1: t('servicePages.optimizacionCV.sectionTitles.processStep1'),
      processStep1Desc: t('servicePages.optimizacionCV.sectionTitles.processStep1Desc'),
      processStep2: t('servicePages.optimizacionCV.sectionTitles.processStep2'),
      processStep2Desc: t('servicePages.optimizacionCV.sectionTitles.processStep2Desc'),
      processStep3: t('servicePages.optimizacionCV.sectionTitles.processStep3'),
      processStep3Desc: t('servicePages.optimizacionCV.sectionTitles.processStep3Desc'),
      ctaTitle: t('servicePages.optimizacionCV.sectionTitles.ctaTitle'),
      ctaDesc: t('servicePages.optimizacionCV.sectionTitles.ctaDesc'),
      ctaButton: t('servicePages.optimizacionCV.sectionTitles.ctaButton'),
    },
  }
  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center px-6 md:px-12 pt-24 md:pt-28 pb-12 md:pb-14 overflow-hidden">
        {/* Gradient background */}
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
            <ContactButton label={data.sectionTitles.heroButton} href={wa('Hola, vine por el servicio de optimización de CV')} />
          </FadeIn>
        </div>
      </section>

      {/* Problem vs Solution: GitHub Split Diff Viewer */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div
              className="rounded-[22px] overflow-hidden"
              style={{ border: '1px solid var(--border-strong)', background: 'var(--bg)' }}
            >
              {/* Minimal GitHub Diff Header Bar */}
              <div
                className="flex items-center justify-between gap-3 px-5 py-3"
                style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <span aria-hidden="true" className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--danger)' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent2)' }} />
                </span>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span style={{ color: 'var(--danger)' }}>−</span>
                  <span style={{ color: 'var(--border-strong)' }}>/</span>
                  <span style={{ color: 'var(--accent2)' }}>+</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
                {/* Left: Problem (- diff lane) */}
                <div className="p-7 md:p-10" style={{ background: 'rgba(248,113,113,0.035)' }}>
                  <div className="flex items-center gap-2.5 mb-6">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-sm font-semibold"
                      style={{ background: 'rgba(248,113,113,0.14)', color: 'var(--danger)' }}
                    >
                      −
                    </span>
                    <h2
                      className="font-medium tracking-[-0.02em]"
                      style={{ fontSize: 'clamp(20px,2.4vw,26px)', color: 'var(--white)' }}
                    >
                      {data.problem.title}
                    </h2>
                  </div>

                  <div className="mb-6">
                    <div
                      className="text-5xl md:text-6xl font-light tabular-nums tracking-[-0.04em] mb-3"
                      style={{ color: 'var(--danger)' }}
                    >
                      {data.problem.stat}
                    </div>
                    <p
                      className="font-light text-[13.5px] md:text-[14.5px] leading-relaxed"
                      style={{ color: 'var(--text)' }}
                    >
                      {data.problem.desc}
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-[12px]"
                    style={{
                      background: 'rgba(248,113,113,0.08)',
                      borderLeft: '2px solid var(--danger)',
                    }}
                  >
                    <p className="font-light text-xs md:text-[13px]" style={{ color: 'var(--muted)' }}>
                      {data.sectionTitles.problemFootnote}
                    </p>
                  </div>
                </div>

                {/* Right: Solution (+ diff lane) */}
                <div className="p-7 md:p-10" style={{ background: 'var(--accent-soft)' }}>
                  <div className="flex items-center gap-2.5 mb-6">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-sm font-semibold"
                      style={{ background: 'var(--accent2-soft)', color: 'var(--accent2)' }}
                    >
                      +
                    </span>
                    <h2
                      className="font-medium tracking-[-0.02em] gradient-heading"
                      style={{ fontSize: 'clamp(20px,2.4vw,26px)' }}
                    >
                      {data.solution.title}
                    </h2>
                  </div>

                  <p
                    className="font-light text-[13.5px] md:text-[14.5px] leading-relaxed mb-6"
                    style={{ color: 'var(--text)' }}
                  >
                    {data.solution.desc}
                  </p>

                  <div
                    className="p-4 rounded-[12px]"
                    style={{
                      background: 'var(--bg)',
                      borderLeft: '2px solid var(--accent2)',
                    }}
                  >
                    <p className="font-light text-xs md:text-[13px] flex items-start gap-2" style={{ color: 'var(--accent2)' }}>
                      <FaCheck size={13} className="mt-0.5 shrink-0" />
                      <span>{data.sectionTitles.solutionFootnote}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.includesTitle}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.includes.map((item, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div
                  className="group p-6 md:p-8 rounded-[16px] h-full transition-all duration-300 hover:translate-y-[-4px]"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] mx-auto mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: 'var(--accent-soft)', color: 'var(--accent2)' }}><DataIcon icon={item.icon} size={24} /></div>
                  <h3
                    className="font-medium tracking-[-0.01em] tracking-tight uppercase text-sm md:text-base text-center"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.title}
                  </h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Card Section */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="max-w-2xl mx-auto">
          <FadeIn>
            <div
              className="p-8 md:p-12 rounded-[20px] relative overflow-hidden"
              style={{
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {/* Decorative blur */}
              <div
                className="pointer-events-none absolute top-0 right-0 w-[300px] h-[300px] rounded-full"
                style={{
                  background: 'var(--wash-top)',
                }}
              />

              <div className="relative z-10 text-center px-2">
                {/* Badge */}
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs tracking-widest uppercase mb-6"
                  style={{ background: '#FF6B6B20', color: '#FF6B6B' }}
                >
                  <FaFaceSmile size={14} /> {data.sectionTitles.specialOffer}
                </span>

                {/* Pricing */}
                <h2
                  className="font-light tracking-[-0.03em] mb-3 tracking-tight"
                  style={{ fontSize: 'clamp(24px,3.2vw,42px)', color: 'var(--white)' }}
                >
                  {data.sectionTitles.pricingTitle}
                </h2>

                <div className="mb-6">
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-2">
                    <span
                      className="font-medium tracking-[-0.01em] text-lg sm:text-xl line-through"
                      style={{ color: 'var(--muted)' }}
                    >
                      {data.pricing.original}
                    </span>
                    <span
                      className="font-light tracking-[-0.03em] text-4xl sm:text-5xl md:text-6xl"
                      style={{ color: 'var(--accent2)' }}
                    >
                      {data.pricing.current}
                    </span>
                  </div>
                  <span
                    className="inline-block font-mono text-xs sm:text-sm px-3 py-1 rounded-full"
                    style={{ background: '#FF6B6B20', color: '#FF6B6B' }}
                  >
                    {data.pricing.savings}
                  </span>
                </div>

                <p
                  className="font-light text-xs sm:text-sm leading-relaxed mb-8 max-w-md mx-auto"
                  style={{ color: 'var(--text)' }}
                >
                  {data.sectionTitles.pricingDesc}
                </p>

                <ContactButton label={data.sectionTitles.pricingButton} href={wa('Hola, vine por el servicio de optimización de CV')} />
              </div>
            </div>
          </FadeIn>

          {/* Trust badges */}
          <FadeIn delay={0.2}>
            <div className="mt-12 text-center space-y-4">
              <p
                className="font-light text-xs tracking-widest uppercase"
                style={{ color: 'var(--accent2)' }}
              >
                {data.sectionTitles.guarantee}
              </p>
              <div className="flex justify-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <FaCheck size={12} style={{ color: 'var(--accent)' }} />
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                    {data.sectionTitles.confidential}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheck size={12} style={{ color: 'var(--accent)' }} />
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
{data.sectionTitles.trustRevisiones}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCheck size={12} style={{ color: 'var(--accent)' }} />
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
{data.sectionTitles.trustSoporte}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
{data.sectionTitles.processTitle}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: data.sectionTitles.processStep1, desc: data.sectionTitles.processStep1Desc },
              { step: '2', title: data.sectionTitles.processStep2, desc: data.sectionTitles.processStep2Desc },
              { step: '3', title: data.sectionTitles.processStep3, desc: data.sectionTitles.processStep3Desc },
            ].map((proc, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div
                  className="p-8 rounded-[16px] text-center"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center font-medium tracking-[-0.01em] text-xl mb-4 mx-auto"
                    style={{
                      background: 'var(--white)',
                      color: 'var(--on-accent)',
                    }}
                  >
                    {proc.step}
                  </div>
                  <h3
                    className="font-medium tracking-[-0.01em] mb-2 tracking-tight uppercase text-sm"
                    style={{ color: 'var(--white)' }}
                  >
                    {proc.title}
                  </h3>
                  <p
                    className="font-light text-xs leading-relaxed"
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

      {/* CTA Section */}
      <section
        className="px-6 md:px-12 py-12 md:py-16 text-center"
        style={{
          background: 'var(--surface)',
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
          <ContactButton label={data.sectionTitles.ctaButton} href={wa('Hola, vine por el servicio de optimización de CV')} />
        </FadeIn>
      </section>
    </main>
  )
}
