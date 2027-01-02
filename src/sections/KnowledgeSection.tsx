import { useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import {
  FaHtml5, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaMobileAlt, FaPython,
  FaBrain, FaVideo, FaChartBar, FaFlask, FaHandshake, FaCode, FaJsSquare,
  FaEnvelope, FaAd, FaFacebook, FaChartLine, FaCut, FaRobot, FaCloud, FaBolt, FaTools, FaLayerGroup,
} from 'react-icons/fa'
import { SiVite, SiCanva, SiShopify, SiWordpress } from 'react-icons/si'
import FadeIn from '../components/FadeIn'

type IconComponent = React.ComponentType<{ className?: string; size?: number; 'aria-hidden'?: boolean; role?: string }>
type KnowledgeTab = 'stackAi' | 'tools' | 'skills'
const TAB_ORDER: KnowledgeTab[] = ['stackAi', 'tools', 'skills']

const ICONS: Record<string, IconComponent> = {
  FaHtml5, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaMobileAlt, FaPython,
  FaBrain, FaVideo, FaChartBar, FaFlask, FaHandshake, FaCode, FaJsSquare,
  FaEnvelope, FaAd, FaFacebook, FaChartLine, FaCut, FaRobot, FaCloud, FaBolt,
  SiVite, SiCanva, SiShopify, SiWordpress,
}

function SkillBar({ name, pct, index, icon }: { name: string; pct: number; index: number; icon?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const Icon = icon ? ICONS[icon] : null

  return (
    <div
      ref={ref}
      className="p-3.5 sm:p-4 rounded-2xl"
      style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="flex items-center gap-2 font-mono text-xs sm:text-[13px] min-w-0" style={{ color: 'var(--text)' }}>
          {Icon && (
            <span className="shrink-0" style={{ color: 'var(--accent)' }}>
              <Icon size={14} aria-hidden={true} role="presentation" />
            </span>
          )}
          <span className="truncate">{name}</span>
        </span>
        <span className="font-mono text-xs font-bold tabular-nums shrink-0" style={{ color: 'var(--accent2)' }}>
          {pct}%
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg,var(--accent),var(--accent2))' }}
          initial={{ width: 0 }}
          animate={{ width: isInView ? `${pct}%` : 0 }}
          transition={{ duration: 0.75, delay: Math.min(index * 0.05, 0.35), ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </div>
  )
}

export default function KnowledgeSection() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<KnowledgeTab>('stackAi')

  const aiStack = t('aiStack.items', { returnObjects: true }) as { name: string; cat: string; icon: string; color: string }[]
  const devStack = t('devStack.items', { returnObjects: true }) as { name: string; icon: string; color: string }[]
  const softwareTools = t('softwareTools.items', { returnObjects: true }) as { name: string; cat: string; icon: string; color: string }[]
  const skills = t('skills.items', { returnObjects: true }) as { name: string; pct: number; icon: string }[]

  const tabsMeta: { id: KnowledgeTab; label: string; icon: IconComponent; dot: string; activeBg: string; activeBorder: string }[] = [
    {
      id: 'stackAi',
      label: t('knowledge.tabs.stackAi'),
      icon: FaLayerGroup,
      dot: 'var(--emerald)',
      activeBg: 'linear-gradient(135deg, rgba(16,185,129,0.22), rgba(6,182,212,0.14))',
      activeBorder: 'rgba(16,185,129,0.48)',
    },
    {
      id: 'tools',
      label: t('knowledge.tabs.tools'),
      icon: FaTools,
      dot: 'var(--accent)',
      activeBg: 'linear-gradient(135deg, rgba(79,127,255,0.22), rgba(0,229,195,0.12))',
      activeBorder: 'rgba(79,127,255,0.5)',
    },
    {
      id: 'skills',
      label: t('knowledge.tabs.skills'),
      icon: FaChartBar,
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
    document.getElementById(`knowledge-tab-${nextTab}`)?.focus()
  }

  return (
    <section
      id="conocimientos"
      className="px-4 min-[320px]:px-6 md:px-12 pt-14 md:pt-16 pb-16 md:pb-20 relative z-20"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header + Segmented Tabs */}
        <div className="mb-6">
          <FadeIn>
            <h2
              className="font-syne font-black uppercase leading-none tracking-tight mb-2.5"
              style={{ fontSize: 'clamp(21px,4.2vw,52px)', color: 'var(--white)' }}
            >
              {t('knowledge.heading')}
              <span className="gradient-heading">{t('knowledge.headingHighlight')}</span>
            </h2>
          </FadeIn>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-3">
            <FadeIn delay={0.08}>
              <p className="font-mono text-xs sm:text-sm leading-relaxed max-w-md" style={{ color: 'var(--muted)' }}>
                {t('knowledge.subtitle')}
              </p>
            </FadeIn>

            <FadeIn delay={0.12}>
              <div
                role="tablist"
                aria-label={t('knowledge.tabs.ariaLabel')}
                className="grid grid-cols-3 gap-1 p-1 rounded-2xl w-full sm:inline-flex sm:w-fit sm:gap-1.5 sm:p-1.5 sm:rounded-full shrink-0"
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
                      id={`knowledge-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={`knowledge-panel-${tab.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center leading-tight min-w-0 font-syne font-bold text-[9px] min-[390px]:text-[10px] sm:text-[11px] tracking-wide sm:tracking-wider uppercase px-1.5 sm:px-3.5 py-2 rounded-xl sm:rounded-full transition-all duration-200 hover:opacity-100 sm:whitespace-nowrap"
                      style={{
                        background: isSelected ? tab.activeBg : 'transparent',
                        color: isSelected ? 'var(--white)' : 'var(--text)',
                        opacity: isSelected ? 1 : 0.82,
                        border: isSelected ? `1px solid ${tab.activeBorder}` : '1px solid transparent',
                      }}
                    >
                      <TabIcon size={12} aria-hidden={true} role="presentation" />
                      <span className="max-w-full">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Main Tabbed Panel */}
        <FadeIn y={16}>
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

            {/* Tab 1: Desarrollo & IA */}
            {activeTab === 'stackAi' && (
              <div
                id="knowledge-panel-stackAi"
                role="tabpanel"
                aria-labelledby="knowledge-tab-stackAi"
                className="knowledge-tab-panel space-y-6"
              >
                {/* AI Agents & Automation (6 items: exact 3x2 / 2x3) */}
                <div>
                  <span
                    className="font-mono text-[11px] tracking-widest uppercase block mb-3"
                    style={{ color: 'var(--emerald)' }}
                  >
                    {t('knowledge.aiTag')}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {aiStack.map((item) => {
                      const Ic = item.icon ? ICONS[item.icon] : FaBrain
                      return (
                        <div
                          key={item.name}
                          className="group interactive-card relative p-3.5 sm:p-4 rounded-2xl flex items-center gap-3 overflow-hidden"
                          style={{
                            background: 'var(--bg)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{ background: `radial-gradient(ellipse at 20% 50%, ${item.color}1F 0%, transparent 70%)` }}
                          />
                          <div
                            className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                            style={{ background: `${item.color}1A`, color: item.color }}
                          >
                            {Ic && <Ic size={17} aria-hidden={true} role="presentation" />}
                          </div>
                          <div className="relative z-10 min-w-0">
                            <div
                              className="font-syne font-bold text-xs sm:text-[13px] tracking-tight leading-tight truncate"
                              style={{ color: 'var(--white)' }}
                            >
                              {item.name}
                            </div>
                            <div
                              className="font-mono text-[10px] tracking-wider uppercase mt-0.5"
                              style={{ color: 'var(--muted)' }}
                            >
                              {item.cat}
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Development Stack (8 items: exact 4x2 / 2x4) */}
                <div className="pt-5" style={{ borderTop: '1px solid var(--border)' }}>
                  <span
                    className="font-mono text-[11px] tracking-widest uppercase block mb-3"
                    style={{ color: 'var(--accent2)' }}
                  >
                    {t('knowledge.stackTag')}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {devStack.map((item) => {
                      const Icon = item.icon ? ICONS[item.icon] : null
                      return (
                        <div
                          key={item.name}
                          className="group interactive-card relative p-3.5 rounded-2xl flex flex-col items-center gap-2 overflow-hidden"
                          style={{
                            background: 'var(--bg)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{ background: `radial-gradient(ellipse at 50% 0%, ${item.color}22 0%, transparent 70%)` }}
                          />
                          {Icon && (
                            <div
                              className="relative z-10 w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                              style={{ background: `${item.color}18`, color: item.color }}
                            >
                              <Icon size={17} aria-hidden={true} role="presentation" />
                            </div>
                          )}
                          <span
                            className="relative z-10 font-syne font-bold text-[10.5px] sm:text-[11px] leading-tight text-center"
                            style={{ color: 'var(--white)' }}
                          >
                            {item.name}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Software & Tools (10 items: exact 5x2 / 2x5) */}
            {activeTab === 'tools' && (
              <div
                id="knowledge-panel-tools"
                role="tabpanel"
                aria-labelledby="knowledge-tab-tools"
                className="knowledge-tab-panel"
              >
                <span
                  className="font-mono text-[11px] tracking-widest uppercase block mb-3.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {t('knowledge.toolsTag')}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {softwareTools.map((st) => {
                    const Ic = st.icon ? ICONS[st.icon] : null
                    return (
                      <div
                        key={st.name}
                        className="group interactive-card relative p-4 rounded-2xl flex flex-col items-center text-center gap-2 overflow-hidden"
                        style={{
                          background: 'var(--bg)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                          style={{ background: `radial-gradient(ellipse at 50% 0%, ${st.color}22 0%, transparent 70%)` }}
                        />
                        {Ic && (
                          <div
                            className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                            style={{ background: `${st.color}18`, color: st.color }}
                          >
                            <Ic size={17} aria-hidden={true} role="presentation" />
                          </div>
                        )}
                        <div className="relative z-10 min-w-0">
                          <div
                            className="font-syne font-bold text-[11px] uppercase tracking-tight leading-tight"
                            style={{ color: 'var(--white)' }}
                          >
                            {st.name}
                          </div>
                          <div
                            className="font-mono text-[9.5px] tracking-wider uppercase mt-1"
                            style={{ color: 'var(--muted)' }}
                          >
                            {st.cat}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Tab 3: Core Skills (8 items: exact 2x4) */}
            {activeTab === 'skills' && (
              <div
                id="knowledge-panel-skills"
                role="tabpanel"
                aria-labelledby="knowledge-tab-skills"
                className="knowledge-tab-panel"
              >
                <span
                  className="font-mono text-[11px] tracking-widest uppercase block mb-3.5"
                  style={{ color: 'var(--purple)' }}
                >
                  {t('knowledge.skillsTag')}
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {skills.map((s, i) => (
                    <SkillBar key={s.name} name={s.name} pct={s.pct} index={i} icon={s.icon} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>

      <style>{`
        @keyframes knowledgeTabFade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .knowledge-tab-panel {
          animation: knowledgeTabFade 0.24s ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .knowledge-tab-panel { animation: none; }
        }
      `}</style>
    </section>
  )
}
