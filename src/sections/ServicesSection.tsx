import { useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FaGraduationCap, FaLaptopCode, FaStore, FaFileAlt,
  FaLaptop, FaChartLine, FaTag,
  FaWallet, FaCalendarCheck, FaBrain, FaCheck, FaChevronRight,
} from 'react-icons/fa'
import { FaWandMagicSparkles } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import DataIcon from '../components/DataIcon'
import SpotlightCard from '../components/SpotlightCard'
import { CornerCrosshairs, PillArrow, StatusDot } from '../components/LunetraUI'
import { useTheme } from '../context/ThemeContext'

type Page = 'apoyo-academico' | 'clases-programacion' | 'ventas-online' | 'optimizacion-cv' | 'plantilla-gastos' | 'plantilla-habitos' | 'ia-local' | 'ia-apps'
type MoreTab = 'apps' | 'additional' | 'templates'

const servicePageMap: (Page | null)[] = [
  'apoyo-academico',
  'clases-programacion',
  'ventas-online',
  'optimizacion-cv',
]

const templatePageMap: (Page | null)[] = [
  'plantilla-gastos',
  'plantilla-habitos',
]

const TAB_ORDER: MoreTab[] = ['apps', 'additional', 'templates']

export default function ServicesSection() {
  const { t } = useTranslation()
  const { theme } = useTheme()
  const isLight = theme === 'light'
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<MoreTab>('apps')

  const mainServices = t('data.mainServices', { returnObjects: true }) as any[]
  const recompApp = t('data.recompApp', { returnObjects: true }) as any
  const additionalServices = t('data.additionalServices', { returnObjects: true }) as any[]
  const templates = t('data.templates', { returnObjects: true }) as any[]
  const localAi = t('data.localAi', { returnObjects: true }) as any

  const webService = mainServices[0]
  const marketingService = mainServices[1]

  const goToPage = (page: Page) => {
    navigate(`/${page}`)
  }

  const tabsMeta: { id: MoreTab; label: string; icon: typeof FaBrain }[] = [
    { id: 'apps', label: t('services.tabs.apps'), icon: FaWandMagicSparkles },
    { id: 'additional', label: t('services.tabs.additional'), icon: FaLaptopCode },
    { id: 'templates', label: t('services.tabs.templates'), icon: FaWallet },
  ]

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const forward = e.key === 'ArrowRight' || e.key === 'ArrowDown'
    const nextIndex = forward
      ? (currentIndex + 1) % TAB_ORDER.length
      : (currentIndex - 1 + TAB_ORDER.length) % TAB_ORDER.length
    const nextTab = TAB_ORDER[nextIndex]
    setActiveTab(nextTab)
    document.getElementById(`services-tab-${nextTab}`)?.focus()
  }

  const renderSplitPillar = (svc: any, isWeb: boolean) => (
    <SpotlightCard
      key={svc.id}
      className="h-full"
      style={{ background: 'var(--bg)' }}
    >
      <div className="group p-6 sm:p-8 lg:p-9 h-full flex flex-col">
        <div className="flex items-center justify-between gap-2.5 mb-5 flex-wrap">
          <div
            className="flex items-center justify-center w-11 h-11 rounded-[12px] shrink-0 transition-transform duration-300 group-hover:scale-105"
            style={{
              background: 'var(--accent-soft)',
              border: '1px solid var(--border)',
              color: 'var(--accent2)',
            }}
          >
            {isWeb ? <FaLaptop size={18} aria-hidden="true" /> : <FaChartLine size={18} aria-hidden="true" />}
          </div>
          <span
            className="lunetra-pill inline-flex items-center gap-1.5 text-[11px] font-normal px-3 py-1"
            style={{ color: 'var(--text)' }}
          >
            <FaTag size={9} aria-hidden="true" style={{ color: 'var(--accent2)' }} />
            <span className="font-medium" style={{ color: 'var(--white)' }}>
              {t('services.discountFormat', { discount: svc.discount })}
            </span>
            <span style={{ color: 'var(--muted)' }}>· {t('services.promoTerms')}</span>
          </span>
        </div>

        <h3
          className="font-medium tracking-[-0.025em] leading-snug mb-2.5"
          style={{ fontSize: 'clamp(20px, 1.8vw, 25px)', color: 'var(--white)' }}
        >
          {svc.title}
        </h3>

        <p
          className="font-light leading-relaxed mb-6 text-[13.5px] max-w-lg"
          style={{ color: 'var(--muted)' }}
        >
          {svc.description}
        </p>

        <div className="pt-4 mb-7 flex-1" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="text-[11px] font-medium tracking-wide mb-3" style={{ color: 'var(--accent2)' }}>
            {svc.benefitsTitle}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
            {svc.benefits.map((item: string) => (
              <li key={item} className="flex items-start gap-2 text-[12.5px] font-light leading-snug" style={{ color: 'var(--text)' }}>
                <FaCheck size={9} aria-hidden="true" style={{ color: 'var(--accent2)', marginTop: 4, flexShrink: 0 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
          className="group lunetra-btn-glass mt-auto w-full sm:w-fit text-[13px] pl-6 pr-3 py-3"
        >
          <span>{svc.cta}</span>
          <PillArrow />
        </button>
      </div>
    </SpotlightCard>
  )

  return (
    <section
      id="servicios"
      className="relative px-4 min-[320px]:px-6 md:px-10 lg:px-12 py-12 md:py-16 overflow-x-clip"
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{ background: 'var(--wash-top)' }}
      />

      <div className="relative text-center mb-9 md:mb-11">
        <FadeIn>
          <h2
            className="font-light leading-[0.98] tracking-[-0.04em] gradient-heading"
            style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
          >
            {t('services.heading')}
          </h2>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="font-light text-[14.5px] sm:text-[16px] leading-relaxed mt-3.5 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
            {t('services.subtitle')}
          </p>
        </FadeIn>
      </div>

      {/* === TIER 1A: FULL-WIDTH FLAGSHIP AI AGENTS ORBITAL COMMAND DECK === */}
      <div className="relative max-w-6xl mx-auto mb-5">
        <FadeIn y={20}>
          <div className="relative">
            <CornerCrosshairs className="hidden sm:block z-20" />
            <SpotlightCard
              className="rounded-[24px]"
              glow={isLight ? 'rgba(29,90,136,0.10)' : 'rgba(136,193,237,0.18)'}
              style={{
                background: isLight
                  ? 'linear-gradient(135deg, rgba(70,134,183,0.11) 0%, #FFFFFF 52%, #EEF3F9 100%)'
                  : 'linear-gradient(135deg, rgba(70,134,183,0.22) 0%, rgba(7,14,24,0.92) 55%, rgba(0,0,0,0.98) 100%)',
                border: '1px solid var(--border-strong)',
                boxShadow: isLight
                  ? '0 20px 48px -28px rgba(29,90,136,0.25)'
                  : '0 24px 64px -26px rgba(70,134,183,0.42)',
              }}
            >
              {/* Animated dashed Lunetra orbital rings */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="pointer-events-none absolute -right-24 -top-24 w-[420px] h-[420px] opacity-25 orbit-slow"
                style={{ color: 'var(--accent2)' }}
              >
                <circle cx="250" cy="250" r="190" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 9" />
                <circle cx="250" cy="250" r="132" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-10 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, var(--accent2), transparent)' }}
              />

              <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 lg:gap-10 items-center">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 flex-wrap mb-5">
                    <div
                      className="flex items-center justify-center w-12 h-12 rounded-[14px] shrink-0"
                      style={{
                        background: 'var(--accent2-soft)',
                        border: '1px solid var(--border-strong)',
                        color: 'var(--accent2)',
                      }}
                    >
                      <DataIcon icon="robot" size={21} />
                    </div>
                    <span
                      className="lunetra-pill inline-flex items-center gap-2 text-[11px] font-medium px-3.5 py-1.5"
                      style={{ color: 'var(--white)' }}
                    >
                      <StatusDot pulse size={5} />
                      {t('services.automationSubtitle')}
                    </span>
                  </div>

                  <h3
                    className="font-light tracking-[-0.035em] leading-[1.05] mb-3.5 gradient-heading"
                    style={{ fontSize: 'clamp(22px, 2.4vw, 34px)' }}
                  >
                    {t('services.automationTitle')}
                  </h3>

                  <p className="font-light leading-relaxed mb-7 text-[14px] sm:text-[15px] max-w-md" style={{ color: 'var(--text)', opacity: 0.88 }}>
                    {t('services.automationDesc')}
                  </p>

                  <button
                    type="button"
                    onClick={() => goToPage('ia-local')}
                    className="group lunetra-btn-primary text-[13.5px] pl-6 pr-3 py-3"
                  >
                    <span>{t('services.automationCta')}</span>
                    <PillArrow inverted />
                  </button>
                </div>

                {/* 2x3 architectural mini-modules */}
                <div className="min-w-0">
                  <p className="text-[11px] font-medium tracking-wide mb-3" style={{ color: 'var(--accent2)' }}>
                    {t('services.automationIncludes')}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {localAi.features.map((feat: { icon: string; text: string }) => (
                      <div
                        key={feat.text}
                        className="flex items-start gap-3 p-3.5 rounded-[14px] transition-colors duration-200 hover:border-[var(--border-strong)]"
                        style={{
                          background: isLight ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.38)',
                          border: '1px solid var(--border)',
                          backdropFilter: 'blur(8px)',
                        }}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 shrink-0"
                          style={{ color: 'var(--accent2)' }}
                        >
                          <DataIcon icon={feat.icon} size={13} />
                        </span>
                        <span className="text-[12.5px] font-light leading-snug" style={{ color: 'var(--text)' }}>
                          {feat.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </FadeIn>
      </div>

      {/* === TIER 1B: MONOLITHIC ZERO-GAP SPLIT (SOFTWARE & MARKETING) === */}
      <div className="relative max-w-6xl mx-auto mb-10 md:mb-12">
        <FadeIn delay={0.08} y={20}>
          <div
            className="rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]"
            style={{ border: '1px solid var(--border)' }}
          >
            {webService && renderSplitPillar(webService, true)}
            {marketingService && renderSplitPillar(marketingService, false)}
          </div>
        </FadeIn>
      </div>

      {/* === TIER 2: LINEAR/GITHUB MASTER-DETAIL SIDEBAR EXPLORER === */}
      <div className="relative max-w-6xl mx-auto">
        <FadeIn y={16}>
          <div className="flex items-center gap-2.5 mb-5">
            <StatusDot size={6} />
            <span className="text-sm font-medium tracking-[-0.01em]" style={{ color: 'var(--white)' }}>
              {t('services.moreLabel')}
            </span>
          </div>

          <div
            className="rounded-[20px] overflow-hidden grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)]"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
            }}
          >
            {/* Left Sidebar Rail (top 3-col bar on <lg, vertical nav on lg+) */}
            <div
              role="tablist"
              aria-label={t('services.tabs.ariaLabel')}
              className="grid grid-cols-3 lg:flex lg:flex-col p-2 lg:p-3 gap-1 border-b lg:border-b-0 lg:border-r"
              style={{
                borderColor: 'var(--border)',
                background: isLight ? 'var(--surface-2)' : 'rgba(7,14,24,0.65)',
              }}
            >
              {tabsMeta.map((tab, idx) => {
                const isSelected = activeTab === tab.id
                const TabIcon = tab.icon
                return (
                  <button
                    key={tab.id}
                    id={`services-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`services-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="relative flex flex-col lg:flex-row items-center lg:justify-between gap-1.5 lg:gap-2 px-2 lg:px-3.5 py-2.5 lg:py-3 rounded-[12px] text-center lg:text-left font-medium text-[9.5px] min-[390px]:text-[10.5px] lg:text-[13px] tracking-[-0.01em] transition-colors duration-200"
                    style={{ color: isSelected ? 'var(--white)' : 'var(--muted)' }}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-rail-active"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[12px]"
                        style={{
                          background: isLight ? '#FFFFFF' : 'var(--accent-soft)',
                          border: '1px solid var(--border-strong)',
                        }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex flex-col lg:flex-row items-center gap-1 lg:gap-2.5 min-w-0">
                      <TabIcon
                        size={13}
                        aria-hidden="true"
                        style={{ color: isSelected ? 'var(--accent2)' : 'var(--muted)', flexShrink: 0 }}
                      />
                      <span className="leading-tight lg:truncate">{tab.label}</span>
                    </span>
                    <FaChevronRight
                      aria-hidden="true"
                      size={10}
                      className="relative z-10 hidden lg:block shrink-0 transition-opacity"
                      style={{ color: 'var(--accent2)', opacity: isSelected ? 1 : 0 }}
                    />
                  </button>
                )
              })}
            </div>

            {/* Right Detail Stage */}
            <div className="p-5 sm:p-7 min-w-0 flex items-center">
              <AnimatePresence mode="wait">
                {/* Panel 1: Apps con IA */}
                {activeTab === 'apps' && (
                  <motion.div
                    key="apps"
                    id="services-panel-apps"
                    role="tabpanel"
                    aria-labelledby="services-tab-apps"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="w-full grid xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-7 items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5 mb-4">
                        <span
                          className="lunetra-pill inline-flex items-center gap-1.5 text-[11px] font-normal px-3 py-1"
                          style={{ color: 'var(--text)' }}
                        >
                          <FaBrain size={10} aria-hidden="true" style={{ color: 'var(--accent2)' }} />
                          {recompApp.badge}
                        </span>
                      </div>

                      <h3
                        className="font-light tracking-[-0.03em] leading-tight mb-1.5"
                        style={{ fontSize: 'clamp(21px, 2.1vw, 28px)', color: 'var(--white)' }}
                      >
                        {recompApp.title}
                      </h3>
                      <p className="text-[12.5px] font-medium mb-2.5" style={{ color: 'var(--accent2)' }}>
                        {recompApp.subtitle}
                      </p>
                      <p className="font-light leading-relaxed mb-6 text-[13.5px] max-w-xl" style={{ color: 'var(--muted)' }}>
                        {recompApp.description}
                      </p>

                      <button
                        type="button"
                        onClick={() => goToPage('ia-apps')}
                        className="group lunetra-btn-primary text-[13px] pl-6 pr-3 py-3"
                      >
                        <span>{recompApp.cta}</span>
                        <PillArrow inverted />
                      </button>
                    </div>

                    {/* Glossy hairline-joined squircle matrix */}
                    <div className="grid grid-cols-2 min-[420px]:grid-cols-3 rounded-[16px] overflow-hidden hairline-grid border border-[var(--border)]">
                      {recompApp.apps.map((app: { name: string; icon: string; color: string }) => (
                        <button
                          key={app.name}
                          type="button"
                          onClick={() => goToPage('ia-apps')}
                          className="group/app gh-table-row flex flex-col items-center justify-center gap-2.5 p-4 sm:p-5"
                          style={{ background: 'var(--surface)' }}
                        >
                          <div
                            className="flex items-center justify-center w-11 h-11 rounded-[14px] shrink-0 transition-transform duration-300 group-hover/app:scale-110"
                            style={{
                              background: isLight
                                ? 'linear-gradient(145deg, #EEF3F9, #FFFFFF)'
                                : 'linear-gradient(145deg, rgba(70,134,183,0.22), rgba(7,14,24,0.9))',
                              border: '1px solid var(--border)',
                              color: 'var(--accent2)',
                            }}
                          >
                            <DataIcon icon={app.icon} size={18} />
                          </div>
                          <span className="font-medium tracking-[-0.01em] text-[12px] text-center leading-tight" style={{ color: 'var(--white)' }}>
                            {app.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Panel 2: Servicios adicionales: GitHub Directory Table */}
                {activeTab === 'additional' && (
                  <motion.div
                    key="additional"
                    id="services-panel-additional"
                    role="tabpanel"
                    aria-labelledby="services-tab-additional"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="w-full rounded-[16px] overflow-hidden"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="divide-y divide-[var(--border)]">
                      {additionalServices.map((svc: any, i: number) => {
                        const servicePage = servicePageMap[i] ?? null
                        return (
                          <div
                            key={svc.title}
                            className="gh-table-row flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 px-4 sm:px-5 py-4"
                          >
                            <div className="flex items-start gap-3.5 min-w-0 flex-1">
                              <div
                                className="flex items-center justify-center w-10 h-10 rounded-[11px] shrink-0 mt-0.5"
                                style={{
                                  background: 'var(--accent-soft)',
                                  border: '1px solid var(--border)',
                                  color: 'var(--accent2)',
                                }}
                              >
                                {i === 0 ? (
                                  <FaGraduationCap size={16} aria-hidden="true" />
                                ) : i === 1 ? (
                                  <FaLaptopCode size={16} aria-hidden="true" />
                                ) : i === 2 ? (
                                  <FaStore size={16} aria-hidden="true" />
                                ) : (
                                  <FaFileAlt size={16} aria-hidden="true" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-medium tracking-[-0.015em] text-[14px] leading-snug mb-1" style={{ color: 'var(--white)' }}>
                                  {svc.title}
                                </h3>
                                <p className="font-light leading-relaxed text-[12.5px]" style={{ color: 'var(--muted)' }}>
                                  {svc.desc}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => { if (servicePage) goToPage(servicePage) }}
                              className="group lunetra-btn-glass shrink-0 w-fit text-[12px] pl-4 pr-2.5 py-2 whitespace-nowrap"
                            >
                              <span>{svc.cta}</span>
                              <PillArrow />
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Panel 3: Plantillas Excel: Fintech Split Pricing */}
                {activeTab === 'templates' && (
                  <motion.div
                    key="templates"
                    id="services-panel-templates"
                    role="tabpanel"
                    aria-labelledby="services-tab-templates"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    className="w-full"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-5">
                      <h3 className="font-light tracking-[-0.025em]" style={{ fontSize: 'clamp(20px, 2vw, 26px)', color: 'var(--white)' }}>
                        {t('services.templatesTitle')}
                      </h3>
                      <p className="font-light text-[13px]" style={{ color: 'var(--muted)' }}>
                        {t('services.templatesDesc')}
                      </p>
                    </div>

                    <div
                      className="rounded-[16px] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]"
                      style={{ border: '1px solid var(--border)' }}
                    >
                      {templates.map((tpl: any, i: number) => {
                        const templatePage = templatePageMap[i] ?? null
                        return (
                          <SpotlightCard
                            key={tpl.title}
                            style={{ background: 'var(--surface)' }}
                          >
                            <div className="p-6 h-full flex flex-col">
                              <div className="flex items-center justify-between gap-3 mb-4">
                                <div
                                  className="flex items-center justify-center w-11 h-11 rounded-[12px] shrink-0"
                                  style={{
                                    background: 'var(--accent-soft)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--accent2)',
                                  }}
                                >
                                  {i === 0 ? <FaWallet size={19} aria-hidden="true" /> : <FaCalendarCheck size={19} aria-hidden="true" />}
                                </div>
                                <span
                                  className="font-light tabular-nums text-2xl tracking-[-0.03em]"
                                  style={{ color: 'var(--white)' }}
                                >
                                  {tpl.price}
                                </span>
                              </div>
                              <h4 className="font-medium tracking-[-0.015em] text-[16px] mb-2" style={{ color: 'var(--white)' }}>
                                {tpl.title}
                              </h4>
                              <p className="font-light leading-relaxed mb-5 text-[13px] flex-1" style={{ color: 'var(--muted)' }}>
                                {tpl.desc}
                              </p>
                              <button
                                type="button"
                                onClick={() => { if (templatePage) goToPage(templatePage) }}
                                className="group lunetra-btn-glass w-fit text-[12px] pl-4 pr-2.5 py-2"
                              >
                                <span>{tpl.cta}</span>
                                <PillArrow />
                              </button>
                            </div>
                          </SpotlightCard>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
