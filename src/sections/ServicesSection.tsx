import { useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import {
  FaGraduationCap, FaLaptopCode, FaStore, FaFileAlt,
  FaLaptop, FaChartLine, FaTag,
  FaWallet, FaCalendarCheck, FaBrain, FaCheck,
} from 'react-icons/fa'
import { FaWandMagicSparkles } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import DataIcon from '../components/DataIcon'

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

  const tabsMeta: { id: MoreTab; label: string; dot: string; activeBg: string; activeBorder: string }[] = [
    {
      id: 'apps',
      label: t('services.tabs.apps'),
      dot: 'var(--purple)',
      activeBg: 'linear-gradient(135deg, rgba(168,85,247,0.22), rgba(236,72,153,0.16))',
      activeBorder: 'rgba(168,85,247,0.5)',
    },
    {
      id: 'additional',
      label: t('services.tabs.additional'),
      dot: 'var(--accent)',
      activeBg: 'linear-gradient(135deg, rgba(79,127,255,0.22), rgba(0,229,195,0.12))',
      activeBorder: 'rgba(79,127,255,0.5)',
    },
    {
      id: 'templates',
      label: t('services.tabs.templates'),
      dot: 'var(--accent2)',
      activeBg: 'linear-gradient(135deg, rgba(0,229,195,0.22), rgba(79,127,255,0.12))',
      activeBorder: 'rgba(0,229,195,0.5)',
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
    document.getElementById(`services-tab-${nextTab}`)?.focus()
  }

  const renderMainCard = (svc: any, accentVar: string, accentBg: string, isWeb: boolean, delay: number) => (
    <FadeIn key={svc.id} delay={delay} y={20}>
      <div
        className="group interactive-card relative p-5 sm:p-6 h-full flex flex-col overflow-hidden"
        style={{
          border: '1px solid var(--border)',
          borderRadius: 26,
          background: 'var(--bg)',
        }}
      >
        <div className="flex items-center justify-between gap-2.5 mb-4 flex-wrap">
          <div
            className="flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
            style={{ background: accentBg, color: accentVar }}
          >
            {isWeb ? <FaLaptop size={21} aria-hidden="true" /> : <FaChartLine size={21} aria-hidden="true" />}
          </div>
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
            style={{
              background: 'linear-gradient(135deg,rgba(79,127,255,0.14),rgba(0,229,195,0.1))',
              color: 'var(--accent2)',
              border: '1px solid rgba(0,229,195,0.22)',
            }}
          >
            <FaTag size={9} aria-hidden="true" />
            <span style={{ color: 'var(--accent)' }}>{t('services.discountFormat', { discount: svc.discount })}</span>
            <span style={{ color: 'var(--muted)' }}>· {t('services.promoTerms')}</span>
          </span>
        </div>

        <h3
          className="font-syne font-bold uppercase tracking-tight mb-2.5 break-words"
          style={{ fontSize: 'clamp(17px,1.55vw,21px)', color: 'var(--white)' }}
        >
          {svc.title}
        </h3>

        <p
          className="font-mono font-light leading-relaxed mb-4 text-xs sm:text-[13px]"
          style={{ color: 'var(--muted)' }}
        >
          {svc.description}
        </p>

        <p
          className="font-syne font-bold text-[11px] tracking-widest uppercase mb-2.5"
          style={{ color: accentVar }}
        >
          {svc.benefitsTitle}
        </p>

        <ul className="space-y-2 mb-6 flex-1">
          {svc.benefits.map((item: string) => (
            <li key={item} className="flex items-start gap-2 font-mono text-xs leading-snug" style={{ color: 'var(--text)' }}>
              <FaCheck size={10} aria-hidden="true" style={{ color: accentVar, marginTop: 3, flexShrink: 0 }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
          className="mt-auto w-full font-syne font-bold text-[11px] tracking-widest uppercase px-5 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            color: 'var(--on-accent)',
          }}
        >
          {svc.cta}
        </button>
      </div>
    </FadeIn>
  )

  return (
    <section
      id="servicios"
      className="px-4 min-[320px]:px-6 md:px-10 lg:px-12 py-12 md:py-16 relative z-10"
      style={{
        background: 'var(--surface)',
        borderRadius: '40px 40px 0 0',
        marginTop: -40,
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="text-center mb-8 md:mb-10">
        <FadeIn>
          <h2
            className="font-syne font-black uppercase leading-none tracking-tight break-words gradient-heading"
            style={{ fontSize: 'clamp(26px,4.5vw,58px)' }}
          >
            {t('services.heading')}
          </h2>
        </FadeIn>
        <FadeIn delay={0.08}>
          <p className="font-mono text-xs sm:text-sm leading-relaxed mt-3 max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
            {t('services.subtitle')}
          </p>
        </FadeIn>
      </div>

      {/* === TIER 1: 3 PILARES PRINCIPALES === */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8 md:mb-10">
        {webService && renderMainCard(webService, 'var(--accent)', 'rgba(79,127,255,0.12)', true, 0)}

        {/* Pilar central destacado: Automatización con Agentes de IA */}
        <FadeIn delay={0.08} y={20}>
          <div
            className="group interactive-card relative p-5 sm:p-6 h-full flex flex-col overflow-hidden"
            style={{
              border: '1px solid rgba(16,185,129,0.42)',
              borderRadius: 26,
              background: 'var(--bg)',
              boxShadow: '0 12px 40px -22px rgba(16,185,129,0.4)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #10B981, #06B6D4, transparent)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.14) 0%, transparent 70%)' }}
            />

            <div className="relative flex flex-col h-full">
              <div className="flex items-center justify-between gap-2.5 mb-4 flex-wrap">
                <div
                  className="flex items-center justify-center w-11 h-11 rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, rgba(16,185,129,0.18), rgba(6,182,212,0.12))',
                    color: 'var(--emerald)',
                  }}
                >
                  <DataIcon icon="robot" size={21} />
                </div>
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{
                    background: 'rgba(16,185,129,0.14)',
                    color: 'var(--emerald)',
                    border: '1px solid rgba(16,185,129,0.32)',
                  }}
                >
                  <FaBrain size={10} aria-hidden="true" />
                  {t('services.automationSubtitle')}
                </span>
              </div>

              <h3
                className="font-syne font-bold uppercase tracking-tight mb-2.5 break-words"
                style={{ fontSize: 'clamp(17px,1.55vw,21px)', color: 'var(--white)' }}
              >
                {t('services.automationTitle')}
              </h3>

              <p className="font-mono font-light leading-relaxed mb-4 text-xs sm:text-[13px]" style={{ color: 'var(--muted)' }}>
                {t('services.automationDesc')}
              </p>

              <p
                className="font-syne font-bold text-[11px] tracking-widest uppercase mb-2.5"
                style={{ color: 'var(--emerald)' }}
              >
                {t('services.automationIncludes')}
              </p>

              <ul className="space-y-2 mb-6 flex-1">
                {localAi.features.map((feat: { icon: string; text: string }) => (
                  <li key={feat.text} className="flex items-start gap-2 font-mono text-xs leading-snug" style={{ color: 'var(--text)' }}>
                    <FaCheck size={10} aria-hidden="true" style={{ color: 'var(--emerald)', marginTop: 3, flexShrink: 0 }} />
                    <span>{feat.text}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => goToPage('ia-local')}
                className="mt-auto w-full inline-flex items-center justify-center gap-2 font-syne font-bold text-[11px] tracking-widest uppercase px-5 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg,#10B981,#06B6D4)',
                  color: '#0A0D14',
                  boxShadow: '0 0 24px rgba(16,185,129,0.22)',
                }}
              >
                {t('services.automationCta')}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </button>
            </div>
          </div>
        </FadeIn>

        {marketingService && renderMainCard(marketingService, 'var(--accent2)', 'rgba(0,229,195,0.12)', false, 0.16)}
      </div>

      {/* === TIER 2: CONTENEDOR COMPACTO CON PESTAÑAS === */}
      <div className="max-w-6xl mx-auto">
        <FadeIn y={16}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 mb-4">
            <span
              className="inline-flex items-center gap-2.5 font-syne font-bold text-xs sm:text-sm tracking-widest uppercase"
              style={{ color: 'var(--white)' }}
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
              />
              {t('services.moreLabel')}
            </span>

            <div
              role="tablist"
              aria-label={t('services.tabs.ariaLabel')}
              className="grid grid-cols-3 gap-1 p-1 rounded-2xl w-full sm:inline-flex sm:w-fit sm:gap-1.5 sm:p-1.5 sm:rounded-full"
              style={{
                background: 'var(--bg)',
                border: '1px solid rgba(79,127,255,0.28)',
              }}
            >
              {tabsMeta.map((tab, idx) => {
                const isSelected = activeTab === tab.id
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
                    className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 text-center leading-tight min-w-0 font-syne font-bold text-[9px] min-[390px]:text-[10px] sm:text-[11px] tracking-wide sm:tracking-wider uppercase px-1.5 sm:px-4 py-2 rounded-xl sm:rounded-full transition-all duration-200 hover:opacity-100 hover:bg-[var(--surface)] sm:whitespace-nowrap"
                    style={{
                      background: isSelected ? tab.activeBg : 'transparent',
                      color: isSelected ? 'var(--white)' : 'var(--text)',
                      opacity: isSelected ? 1 : 0.82,
                      border: isSelected ? `1px solid ${tab.activeBorder}` : '1px solid transparent',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: tab.dot, opacity: isSelected ? 1 : 0.7 }}
                    />
                    <span className="max-w-full">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="relative p-5 sm:p-6 md:p-7 overflow-hidden"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              borderRadius: 26,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-px transition-all duration-300"
              style={{ background: `linear-gradient(90deg, transparent, ${currentTabMeta.dot}, transparent)` }}
            />
            {/* Panel 1: Apps con IA */}
            {activeTab === 'apps' && (
              <div
                id="services-panel-apps"
                role="tabpanel"
                aria-labelledby="services-tab-apps"
                className="services-tab-panel relative grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-6 items-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full"
                  style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.09) 0%, transparent 70%)' }}
                />
                <div className="relative min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <div
                      className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(236,72,153,0.12))',
                        color: 'var(--purple)',
                      }}
                    >
                      <FaWandMagicSparkles size={18} aria-hidden="true" />
                    </div>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full"
                      style={{
                        background: 'rgba(168,85,247,0.14)',
                        color: 'var(--purple)',
                        border: '1px solid rgba(168,85,247,0.28)',
                      }}
                    >
                      <FaBrain size={10} aria-hidden="true" />
                      {recompApp.badge}
                    </span>
                  </div>

                  <h3
                    className="font-syne font-bold uppercase tracking-tight mb-1.5 break-words"
                    style={{ fontSize: 'clamp(17px,1.8vw,24px)', color: 'var(--white)' }}
                  >
                    {recompApp.title}
                  </h3>
                  <p className="font-mono text-xs tracking-wide mb-2.5" style={{ color: 'var(--accent2)' }}>
                    {recompApp.subtitle}
                  </p>
                  <p className="font-mono font-light leading-relaxed mb-5 text-xs sm:text-sm max-w-xl" style={{ color: 'var(--muted)' }}>
                    {recompApp.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => goToPage('ia-apps')}
                    className="inline-flex items-center gap-2 font-syne font-bold text-[11px] sm:text-xs tracking-widest uppercase px-6 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      background: 'linear-gradient(135deg,#A855F7,#EC4899)',
                      color: '#0A0D14',
                      boxShadow: '0 0 24px rgba(168,85,247,0.22)',
                    }}
                  >
                    {recompApp.cta}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H7M17 7v10" />
                    </svg>
                  </button>
                </div>

                <div className="relative grid grid-cols-2 min-[420px]:grid-cols-3 gap-2.5">
                  {recompApp.apps.map((app: { name: string; icon: string; color: string }) => (
                    <button
                      key={app.name}
                      type="button"
                      onClick={() => goToPage('ia-apps')}
                      className="group/app flex flex-col items-center gap-2 p-3.5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-transform duration-300 group-hover/app:scale-110"
                        style={{ background: `${app.color}1A`, color: app.color }}
                      >
                        <DataIcon icon={app.icon} size={19} />
                      </div>
                      <span className="font-syne font-bold uppercase tracking-tight text-[10px] sm:text-[11px] text-center leading-tight" style={{ color: 'var(--white)' }}>
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Panel 2: Servicios adicionales */}
            {activeTab === 'additional' && (
              <div
                id="services-panel-additional"
                role="tabpanel"
                aria-labelledby="services-tab-additional"
                className="services-tab-panel"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {additionalServices.map((svc: any, i: number) => {
                    const servicePage = servicePageMap[i] ?? null
                    const color = i === 0 ? 'var(--purple)' : i === 1 ? '#F59E0B' : i === 2 ? 'var(--emerald)' : '#EC4899'
                    const bg = i === 0 ? 'rgba(168,85,247,0.12)' : i === 1 ? 'rgba(245,158,11,0.12)' : i === 2 ? 'rgba(16,185,129,0.12)' : 'rgba(236,72,153,0.12)'
                    return (
                      <div
                        key={svc.title}
                        className="group interactive-card p-4 sm:p-5 h-full flex flex-col rounded-2xl"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                            style={{ background: bg, color }}
                          >
                            {i === 0 ? (
                              <FaGraduationCap size={18} aria-hidden="true" />
                            ) : i === 1 ? (
                              <FaLaptopCode size={18} aria-hidden="true" />
                            ) : i === 2 ? (
                              <FaStore size={18} aria-hidden="true" />
                            ) : (
                              <FaFileAlt size={18} aria-hidden="true" />
                            )}
                          </div>
                          <h3 className="font-syne font-bold uppercase tracking-tight text-xs sm:text-[13px] leading-tight" style={{ color: 'var(--white)' }}>
                            {svc.title}
                          </h3>
                        </div>
                        <p className="font-mono font-light leading-relaxed mb-4 flex-1 text-xs" style={{ color: 'var(--muted)' }}>
                          {svc.desc}
                        </p>
                        <button
                          type="button"
                          onClick={() => { if (servicePage) goToPage(servicePage) }}
                          className="mt-auto w-full font-syne font-bold text-[10px] tracking-widest uppercase px-3 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5"
                          style={{
                            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                            color: 'var(--on-accent)',
                          }}
                        >
                          {svc.cta}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Panel 3: Plantillas Excel */}
            {activeTab === 'templates' && (
              <div
                id="services-panel-templates"
                role="tabpanel"
                aria-labelledby="services-tab-templates"
                className="services-tab-panel"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-5">
                  <h3 className="font-syne font-bold uppercase tracking-tight" style={{ fontSize: 'clamp(17px,1.8vw,22px)', color: 'var(--white)' }}>
                    {t('services.templatesTitle')}
                  </h3>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                    {t('services.templatesDesc')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {templates.map((tpl: any, i: number) => {
                    const templatePage = templatePageMap[i] ?? null
                    return (
                      <div
                        key={tpl.title}
                        className="group interactive-card p-5 flex flex-col min-[380px]:flex-row items-start min-[380px]:items-center gap-4 h-full rounded-2xl"
                        style={{
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div
                          className="flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            background: i === 0 ? 'rgba(79,127,255,0.12)' : 'rgba(0,229,195,0.12)',
                            color: i === 0 ? 'var(--accent)' : 'var(--accent2)',
                          }}
                        >
                          {i === 0 ? <FaWallet size={21} aria-hidden="true" /> : <FaCalendarCheck size={21} aria-hidden="true" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <h4 className="font-syne font-bold uppercase tracking-tight text-sm" style={{ color: 'var(--white)' }}>
                              {tpl.title}
                            </h4>
                            <span
                              className="font-mono text-[10px] tracking-widest px-2.5 py-0.5 rounded-full shrink-0"
                              style={{ background: 'rgba(79,127,255,0.14)', color: 'var(--accent)' }}
                            >
                              {tpl.price}
                            </span>
                          </div>
                          <p className="font-mono font-light leading-relaxed mb-3.5 text-xs sm:text-[13px]" style={{ color: 'var(--muted)' }}>
                            {tpl.desc}
                          </p>
                          <button
                            type="button"
                            onClick={() => { if (templatePage) goToPage(templatePage) }}
                            className="font-syne font-bold text-[10px] sm:text-[11px] tracking-widest uppercase px-4 py-2 rounded-full transition-colors duration-200 border border-[var(--accent)] text-[var(--accent)] bg-transparent hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
                          >
                            {tpl.cta}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>

      <style>{`
        @keyframes servicesTabFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .services-tab-panel {
          animation: servicesTabFade 0.24s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .services-tab-panel { animation: none; }
        }
      `}</style>
    </section>
  )
}
