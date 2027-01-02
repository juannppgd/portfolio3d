import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import {
  FaHtml5, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaMobileAlt, FaPython,
  FaBrain, FaVideo, FaChartBar, FaFlask, FaHandshake, FaCode, FaJsSquare,
  FaEnvelope, FaAd, FaFacebook, FaChartLine, FaCut, FaRobot, FaCloud, FaBolt,
} from 'react-icons/fa'
import { SiVite, SiCanva, SiShopify, SiWordpress } from 'react-icons/si'
import FadeIn from '../components/FadeIn'
import SpotlightCard from '../components/SpotlightCard'
import { CornerCrosshairs, StatusDot } from '../components/LunetraUI'

type IconComponent = React.ComponentType<{ className?: string; size?: number; 'aria-hidden'?: boolean; role?: string }>

const ICONS: Record<string, IconComponent> = {
  FaHtml5, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaMobileAlt, FaPython,
  FaBrain, FaVideo, FaChartBar, FaFlask, FaHandshake, FaCode, FaJsSquare,
  FaEnvelope, FaAd, FaFacebook, FaChartLine, FaCut, FaRobot, FaCloud, FaBolt,
  SiVite, SiCanva, SiShopify, SiWordpress,
}

function TelemetryGauge({ name, pct, index, icon }: { name: string; pct: number; index: number; icon?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const Icon = icon ? ICONS[icon] : null

  return (
    <div ref={ref} className="gh-table-row rounded-[10px] px-2.5 py-2 -mx-2.5">
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span className="flex items-center gap-2 text-[12.5px] font-normal min-w-0" style={{ color: 'var(--text)' }}>
          {Icon && (
            <Icon size={12} aria-hidden={true} role="presentation" className="shrink-0" />
          )}
          <span className="truncate">{name}</span>
        </span>
        <span className="font-mono text-[12px] tabular-nums shrink-0" style={{ color: 'var(--accent2)' }}>
          {pct}%
        </span>
      </div>
      <div className="relative w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface-2)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))' }}
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${pct}%` : 0 }}
          transition={{ duration: 0.78, delay: Math.min(index * 0.05, 0.35), ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </div>
  )
}

export default function KnowledgeSection() {
  const { t } = useTranslation()

  const aiStack = t('aiStack.items', { returnObjects: true }) as { name: string; cat: string; icon: string; color: string }[]
  const devStack = t('devStack.items', { returnObjects: true }) as { name: string; icon: string; color: string }[]
  const softwareTools = t('softwareTools.items', { returnObjects: true }) as { name: string; cat: string; icon: string; color: string }[]
  const skills = t('skills.items', { returnObjects: true }) as { name: string; pct: number; icon: string }[]

  return (
    <section
      id="conocimientos"
      className="relative px-4 min-[320px]:px-6 md:px-12 py-12 md:py-16 z-20 overflow-x-clip"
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

      <div className="relative max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <FadeIn>
            <h2
              className="font-light leading-[0.98] tracking-[-0.04em]"
              style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', color: 'var(--white)' }}
            >
              {t('knowledge.heading')}
              <span className="gradient-heading font-normal">{t('knowledge.headingHighlight')}</span>
            </h2>
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="font-light text-[13.5px] sm:text-[15px] leading-relaxed max-w-md md:text-right" style={{ color: 'var(--muted)' }}>
              {t('knowledge.subtitle')}
            </p>
          </FadeIn>
        </div>

        {/* === 3-ZONE BENTO TELEMETRY DASHBOARD (all visible at a glance!) === */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-5 mb-5">
          {/* Zone 1: Architecture & Dev Stack */}
          <FadeIn y={18}>
            <div className="relative h-full">
              <CornerCrosshairs className="hidden sm:block z-20" />
              <SpotlightCard
                className="rounded-[20px] h-full"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="p-5 sm:p-6 flex flex-col justify-between h-full">
                  {/* AI Agents & Automation Nodes */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="inline-flex items-center gap-2 text-[12px] font-medium" style={{ color: 'var(--accent2)' }}>
                        <StatusDot pulse size={5} />
                        {t('knowledge.aiTag')}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {aiStack.map((item) => {
                        const Ic = item.icon ? ICONS[item.icon] : FaBrain
                        return (
                          <div
                            key={item.name}
                            className="gh-table-row p-3 rounded-[12px] flex items-center gap-3"
                            style={{
                              background: 'var(--bg)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            <div
                              className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                              style={{
                                background: 'var(--accent-soft)',
                                border: '1px solid var(--border)',
                                color: 'var(--accent2)',
                              }}
                            >
                              {Ic && <Ic size={15} aria-hidden={true} role="presentation" />}
                            </div>
                            <div className="min-w-0">
                              <div className="font-medium text-[12.5px] tracking-[-0.01em] truncate" style={{ color: 'var(--white)' }}>
                                {item.name}
                              </div>
                              <div className="text-[10.5px] font-light truncate" style={{ color: 'var(--muted)' }}>
                                {item.cat}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Dev Stack Squircle Row */}
                  <div className="pt-5 mt-5" style={{ borderTop: '1px solid var(--border)' }}>
                    <span className="text-[12px] font-medium block mb-3.5" style={{ color: 'var(--accent2)' }}>
                      {t('knowledge.stackTag')}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {devStack.map((item) => {
                        const Icon = item.icon ? ICONS[item.icon] : null
                        return (
                          <div
                            key={item.name}
                            className="gh-table-row p-3 rounded-[12px] flex flex-col items-center gap-2 text-center"
                            style={{
                              background: 'var(--bg)',
                              border: '1px solid var(--border)',
                            }}
                          >
                            {Icon && (
                              <span style={{ color: 'var(--accent2)' }}>
                                <Icon size={16} aria-hidden={true} role="presentation" />
                              </span>
                            )}
                            <span className="font-medium text-[11px] leading-tight" style={{ color: 'var(--white)' }}>
                              {item.name}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </FadeIn>

          {/* Zone 2: Lunetra / GitHub Telemetry Skills Window */}
          <FadeIn delay={0.08} y={18}>
            <div
              className="rounded-[20px] h-full flex flex-col overflow-hidden"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              {/* Minimal Dashboard Window Bar */}
              <div
                className="flex items-center justify-between gap-3 px-5 py-3.5"
                style={{
                  borderBottom: '1px solid var(--border)',
                  background: 'var(--bg)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent2)' }} />
                  </span>
                  <span className="text-[12px] font-medium truncate" style={{ color: 'var(--white)' }}>
                    {t('knowledge.skillsTag')}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-1.5">
                {skills.map((s, i) => (
                  <TelemetryGauge key={s.name} name={s.name} pct={s.pct} index={i} icon={s.icon} />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Zone 3: Full-Width Zero-Gap Hairline Tools Wall (Vercel/Stripe aesthetic) */}
        <FadeIn delay={0.14} y={18}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[12px] font-medium" style={{ color: 'var(--accent2)' }}>
              {t('knowledge.toolsTag')}
            </span>
          </div>
          <div
            className="rounded-[20px] overflow-hidden grid grid-cols-2 sm:grid-cols-5 hairline-grid"
            style={{ border: '1px solid var(--border)' }}
          >
            {softwareTools.map((st) => {
              const Ic = st.icon ? ICONS[st.icon] : null
              return (
                <SpotlightCard
                  key={st.name}
                  style={{ background: 'var(--surface)' }}
                >
                  <div className="p-4 sm:p-5 h-full flex flex-col items-center justify-center text-center gap-2">
                    {Ic && (
                      <div
                        className="w-9 h-9 rounded-[10px] flex items-center justify-center"
                        style={{
                          background: 'var(--accent-soft)',
                          border: '1px solid var(--border)',
                          color: 'var(--accent2)',
                        }}
                      >
                        <Ic size={16} aria-hidden={true} role="presentation" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-[12px] tracking-[-0.01em] leading-tight" style={{ color: 'var(--white)' }}>
                        {st.name}
                      </div>
                      <div className="text-[10px] font-light mt-0.5" style={{ color: 'var(--muted)' }}>
                        {st.cat}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              )
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
