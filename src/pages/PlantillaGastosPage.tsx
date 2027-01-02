import { useState, useMemo } from 'react'
import { FaCheck, FaChevronDown } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import { CornerCrosshairs } from '../components/LunetraUI'
import { useTranslation } from 'react-i18next'
import { wa } from '../lib/whatsapp'

export default function PlantillaGastosPage() {
  const { t } = useTranslation()
  const data = t('servicePages.plantillaGastos', { returnObjects: true }) as any
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [activeCat, setActiveCat] = useState<number>(0)

  const categories = (data.mockData?.categories ?? []) as { name: string; emoji: string; amount: number; status: string }[]
  const totalAmount = useMemo(() => categories.reduce((sum, c) => sum + c.amount, 0) || 1, [categories])
  const donutSegments = useMemo(() => {
    const r = 68
    const circ = 2 * Math.PI * r
    const shades = ['#88C1ED', '#4686B7', '#6BA6D6', '#2E6FA3', '#B8DAF4', '#315A7C']
    let offset = 0
    return categories.map((cat, idx) => {
      const share = cat.amount / totalAmount
      const dash = share * circ
      const seg = { ...cat, idx, share, dash, offset, color: shades[idx % shades.length] }
      offset += dash
      return seg
    })
  }, [categories, totalAmount])
  const focusedSeg = donutSegments[activeCat] ?? donutSegments[0]

  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[55vh] md:min-h-[68vh] flex items-center px-6 md:px-12 pt-24 md:pt-28 pb-12 md:pb-14 overflow-hidden">
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'var(--wash-top)' }}
        />

        <div className="max-w-5xl mx-auto text-center relative z-10 w-full">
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

          {/* Pricing Card */}
          <FadeIn delay={0.2}>
            <div
              className="inline-block p-6 sm:p-8 md:p-10 rounded-[20px] mb-8 w-full sm:w-auto"
              style={{
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-8 mb-6 w-full">
                <div className="p-4 md:p-6 rounded-[16px]" style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-strong)' }}>
                  <p
                    className="font-light text-xs tracking-widest uppercase mb-2"
                    style={{ color: 'var(--accent2)' }}
                  >
                    {data.sectionTitles.pricingColombia}
                  </p>
                  <p
                    className="font-light tracking-[-0.03em] text-3xl md:text-4xl"
                    style={{ color: 'var(--white)' }}
                  >
                    {data.pricing.colombia}
                  </p>
                </div>
                <div className="p-4 md:p-6 rounded-[16px]" style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-strong)' }}>
                  <p
                    className="font-light text-xs tracking-widest uppercase mb-2"
                    style={{ color: 'var(--accent2)' }}
                  >
                    {data.sectionTitles.pricingInternational}
                  </p>
                  <p
                    className="font-light tracking-[-0.03em] text-3xl md:text-4xl"
                    style={{ color: 'var(--white)' }}
                  >
                    {data.pricing.international}
                  </p>
                </div>
              </div>

              <ContactButton label={data.sectionTitles.heroButton} href={wa('Hola, quiero la plantilla de control de gastos')} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-10 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.features}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.features.map((feature: { title: string; icon: string }, i: number) => (
              <FadeIn key={i} delay={0.08 * i}>
                <div
                  className="group p-6 rounded-[16px] text-center h-full flex flex-col items-center justify-center"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-[14px] mx-auto mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: 'var(--accent-soft)', color: 'var(--accent2)' }}><DataIcon icon={feature.icon} size={22} /></div>
                  <h3
                    className="font-medium tracking-[-0.015em] text-sm md:text-[15px]"
                    style={{ color: 'var(--white)' }}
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
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.previewTitle}
            </h2>
          </FadeIn>

          {/* Interactive Lunetra Financial Dashboard Window */}
          <FadeIn delay={0.1}>
            <div
              className="relative mb-12 rounded-[22px] overflow-hidden"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <CornerCrosshairs className="hidden sm:block z-20" />
              <div
                className="flex items-center justify-between gap-3 px-5 py-3.5"
                style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span aria-hidden="true" className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent2)' }} />
                  </span>
                  <h3 className="font-medium text-[13px] truncate flex items-center gap-2" style={{ color: 'var(--white)' }}>
                    <DataIcon icon="calendar" size={14} /> {data.sectionTitles.previewMonthly}
                  </h3>
                </div>
                <span className="font-mono text-[11px] tabular-nums shrink-0" style={{ color: 'var(--accent2)' }}>
                  ${totalAmount.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
                {/* Left: Interactive SVG Donut Chart */}
                <div className="p-6 flex flex-col items-center justify-center">
                  <div className="relative w-48 h-48">
                    <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" role="img" aria-label={data.sectionTitles.previewMonthly}>
                      <circle cx="90" cy="90" r="68" fill="none" stroke="var(--surface-2)" strokeWidth="18" />
                      {donutSegments.map((seg) => {
                        const isActive = seg.idx === activeCat
                        return (
                          <circle
                            key={seg.name}
                            cx="90"
                            cy="90"
                            r="68"
                            fill="none"
                            stroke={seg.color}
                            strokeWidth={isActive ? 22 : 16}
                            strokeDasharray={`${Math.max(seg.dash - 3, 2)} ${2 * Math.PI * 68}`}
                            strokeDashoffset={-seg.offset}
                            strokeLinecap="round"
                            opacity={isActive ? 1 : 0.45}
                            className="cursor-pointer transition-all duration-300"
                            onMouseEnter={() => setActiveCat(seg.idx)}
                            onClick={() => setActiveCat(seg.idx)}
                          />
                        )
                      })}
                    </svg>
                    {focusedSeg && (
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                        <span className="text-[11px] font-light truncate max-w-full" style={{ color: 'var(--muted)' }}>
                          {focusedSeg.name}
                        </span>
                        <span className="font-light text-2xl tabular-nums tracking-[-0.03em]" style={{ color: 'var(--white)' }}>
                          {Math.round(focusedSeg.share * 100)}%
                        </span>
                        <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--accent2)' }}>
                          ${focusedSeg.amount.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: GitHub/Fintech Ledger Table */}
                <div className="divide-y divide-[var(--border)]">
                  {donutSegments.map((seg) => {
                    const isActive = seg.idx === activeCat
                    return (
                      <button
                        key={seg.name}
                        type="button"
                        onMouseEnter={() => setActiveCat(seg.idx)}
                        onClick={() => setActiveCat(seg.idx)}
                        className="gh-table-row w-full text-left flex items-center gap-3 sm:gap-4 px-5 py-3.5 transition-colors"
                        style={{ background: isActive ? 'var(--accent-soft)' : 'transparent' }}
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ background: seg.color }}
                        />
                        <span className="shrink-0" style={{ color: 'var(--accent2)' }}>
                          <DataIcon icon={seg.emoji} size={15} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-medium text-[13px] truncate" style={{ color: 'var(--white)' }}>
                              {seg.name}
                            </span>
                            <span className="font-mono text-[12px] tabular-nums shrink-0" style={{ color: 'var(--white)' }}>
                              ${seg.amount.toLocaleString()}
                            </span>
                          </div>
                          <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: 'var(--surface-2)' }}>
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${Math.round(seg.share * 100)}%`, background: seg.color }}
                            />
                          </div>
                        </div>
                        <span className="shrink-0" style={{ color: seg.status === 'circleCheck' ? 'var(--accent2)' : '#FF6B6B' }}>
                          <DataIcon icon={seg.status} size={16} />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Weekly Progress */}
          <FadeIn delay={0.2}>
            <div className="mb-12">
              <h3
                className="font-medium tracking-[-0.015em] mb-6 tracking-tight"
                style={{ fontSize: 'clamp(18px,2vw,24px)', color: 'var(--accent)' }}
              >
                <DataIcon icon="chart" size={20} style={{ marginRight: 8 }} /> {data.sectionTitles.previewWeekly}
              </h3>
              <div className="space-y-3">
                {data.mockData.weekly.map((day: { day: string; percent: number }, i: number) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-light text-sm" style={{ color: 'var(--text)' }}>
                        {day.day}
                      </p>
                      <p className="font-medium tracking-[-0.01em] text-sm" style={{ color: 'var(--accent)' }}>
                        {day.percent}%
                      </p>
                    </div>
                    <div
                      className="h-2 rounded-full"
                      style={{
                        background: 'var(--border)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        className="h-full transition-all duration-1000"
                        style={{
                          width: `${day.percent}%`,
                          background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Distribution */}
          <FadeIn delay={0.3}>
            <div>
              <h3
                className="font-medium tracking-[-0.015em] mb-6 tracking-tight"
                style={{ fontSize: 'clamp(18px,2vw,24px)', color: 'var(--accent)' }}
              >
                <DataIcon icon="scale" size={20} style={{ marginRight: 8 }} /> {data.sectionTitles.previewDistribution}
              </h3>
              <div className="space-y-3">
                {data.mockData.distribution.map((dist: { category: string; percent: number; color: string }, i: number) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-light text-sm" style={{ color: 'var(--text)' }}>
                        {dist.category}
                      </p>
                    </div>
                    <div
                      className="h-3 rounded-full"
                      style={{
                        background: 'var(--border)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        className="h-full"
                        style={{
                          width: `${dist.percent}%`,
                          background: dist.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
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
                    className="font-medium tracking-[-0.01em] mb-3 tracking-tight text-sm"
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

      {/* Payment & Warranty */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h3
              className="font-light tracking-[-0.035em] text-center mb-8 tracking-tight"
              style={{ fontSize: 'clamp(20px,3vw,32px)', color: 'var(--white)' }}
            >
              {data.sectionTitles.paymentMethods}
            </h3>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {data.paymentMethods.map((method: string, i: number) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full font-mono text-xs font-bold tracking-tight uppercase"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--accent)',
                    color: 'var(--accent)',
                  }}
                >
                  {method}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div
              className="p-8 md:p-10 rounded-[16px] text-center"
              style={{
                background: 'var(--accent-soft)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <p
                className="font-light tracking-[-0.03em] text-lg md:text-2xl mb-2"
                style={{ color: 'var(--accent2)' }}
              >
                <FaCheck size={20} style={{ marginRight: 10, verticalAlign: 'middle' }} /> {data.warranty}
              </p>
              <p
                className="font-light text-sm"
                style={{ color: 'var(--muted)' }}
              >
                {data.sectionTitles.warrantyDesc}
              </p>
            </div>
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
                    aria-controls={`faq-gastos-answer-${i}`}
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
                      id={`faq-gastos-answer-${i}`}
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
          <ContactButton label={data.sectionTitles.ctaButton} href={wa('Hola, quiero la plantilla de control de gastos')} />
        </FadeIn>
      </section>
    </main>
  )
}
