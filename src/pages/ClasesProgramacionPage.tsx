import { SiPython, SiJavascript, SiReact, SiMysql, SiHtml5, SiCss, SiNodedotjs, SiGit, SiVite } from 'react-icons/si'
import { FaFileExcel, FaGears } from 'react-icons/fa6'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import SpotlightCard from '../components/SpotlightCard'
import { useTranslation } from 'react-i18next'
import { wa } from '../lib/whatsapp'

const TECH_CARDS = [
  { name: 'HTML5 & CSS', icon: SiHtml5, color: '#E34F26' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React JS', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'SQL', icon: SiMysql, color: '#4479A1' },
  { name: 'Git & GitHub', icon: SiGit, color: '#F05032' },
  { name: 'React Native', icon: SiReact, color: '#61DAFB' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'Vite + Tailwind', icon: SiVite, color: '#646CFF' },
  { name: 'Excel VBA', icon: FaFileExcel, color: '#217346' },
  { name: 'Power Query', icon: FaGears, color: '#9747FF' },
  { name: 'CSS3', icon: SiCss, color: '#1572B6' },
]

export default function ClasesProgramacionPage() {
  const { t } = useTranslation()
  const data = {
    hero: { title: t('servicePages.clasesProgramacion.hero.title'), subtitle: t('servicePages.clasesProgramacion.hero.subtitle') },
    featured: {
      title: t('servicePages.clasesProgramacion.featured.title'),
      subtitle: t('servicePages.clasesProgramacion.featured.subtitle'),
      highlights: t('servicePages.clasesProgramacion.featured.highlights', { returnObjects: true }) as string[],
      bonuses: t('servicePages.clasesProgramacion.featured.bonuses'),
    },
    benefits: t('servicePages.clasesProgramacion.benefits', { returnObjects: true }) as { title: string; desc: string; icon: string }[],
    audience: t('servicePages.clasesProgramacion.audience', { returnObjects: true }) as { persona: string; desc: string }[],
    process: t('servicePages.clasesProgramacion.process', { returnObjects: true }) as { step: number; title: string; desc: string }[],
    languages: t('servicePages.clasesProgramacion.languages', { returnObjects: true }) as string[],
    sectionTitles: t('servicePages.clasesProgramacion.sectionTitles', { returnObjects: true }) as Record<string, string>,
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
            <ContactButton label={data.sectionTitles.heroButton} href={wa('Hola, vine por el servicio de clases de programación')} />
          </FadeIn>
        </div>
      </section>

      {/* Featured: Excel Avanzado */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <span
                className="font-mono text-xs tracking-widest uppercase inline-block mb-3 px-4 py-2 rounded-full"
                style={{ background: 'var(--bg)', color: 'var(--accent2)' }}
              >
                {data.featured.subtitle}
              </span>
              <h2
                className="font-light tracking-[-0.035em] tracking-tight break-words gradient-heading"
                style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
              >
                {data.featured.title}
              </h2>
            </div>
          </FadeIn>

          {/* GitHub Repository Syllabus Card */}
          <FadeIn delay={0.1}>
            <div
              className="rounded-[20px] overflow-hidden"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <div
                className="flex items-center justify-between gap-3 px-5 py-3.5"
                style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--border-strong)' }} />
                    <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent2)' }} />
                  </span>
                  <h3 className="font-medium text-[13px] truncate" style={{ color: 'var(--white)' }}>
                    {data.sectionTitles.featuredLearn}
                  </h3>
                </div>
              </div>

              <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
                <ul className="divide-y divide-[var(--border)]">
                  {data.featured.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="gh-table-row flex items-start gap-4 px-5 py-3.5 text-[13px] font-light"
                      style={{ color: 'var(--text)' }}
                    >
                      <span className="flex-1">{highlight}</span>
                      <span style={{ color: 'var(--accent2)' }} aria-hidden="true">✓</span>
                    </li>
                  ))}
                </ul>

                <div className="p-6 sm:p-8 flex flex-col justify-center" style={{ background: 'var(--surface)' }}>
                  <h3
                    className="font-medium tracking-[-0.015em] mb-3 text-[15px]"
                    style={{ color: 'var(--accent2)' }}
                  >
                    {data.sectionTitles.featuredBonuses}
                  </h3>
                  <p
                    className="font-light text-[13.5px] leading-relaxed mb-7"
                    style={{ color: 'var(--muted)' }}
                  >
                    {data.featured.bonuses}
                  </p>
                  <div className="w-fit">
                    <ContactButton label={data.sectionTitles.featuredButton} href={wa('Hola, vine por el servicio de clases de programación')} />
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.benefits}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.benefits.map((benefit, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div
                  className="group p-6 md:p-8 rounded-[16px] h-full transition-all duration-300 hover:translate-y-[-4px]"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-[16px] mx-auto mb-4 transition-transform duration-300 group-hover:scale-110" style={{ background: 'var(--accent-soft)', color: 'var(--accent2)' }}><DataIcon icon={benefit.icon} size={24} /></div>
                  <h3
                    className="font-medium tracking-[-0.01em] mb-2 tracking-tight uppercase text-sm md:text-base text-center"
                    style={{ color: 'var(--white)' }}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className="font-light text-xs md:text-sm leading-relaxed text-center"
                    style={{ color: 'var(--muted)' }}
                  >
                    {benefit.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section
        className="px-6 md:px-12 py-12 md:py-16"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn>
            <span
              className="font-mono text-xs tracking-widest uppercase inline-block mb-3 px-4 py-2 rounded-full"
              style={{ background: 'var(--bg)', color: 'var(--accent2)' }}
            >
              {data.sectionTitles.techStack}
            </span>
            <h2
              className="font-light tracking-[-0.035em] mb-4 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.techLanguages}
            </h2>
            <p
              className="font-light text-sm mb-12 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.sectionTitles.techDesc}
            </p>
          </FadeIn>

          {/* Zero-Gap Hairline-Joined Tech Matrix */}
          <div
            className="rounded-[20px] overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 hairline-grid"
            style={{ border: '1px solid var(--border)' }}
          >
            {TECH_CARDS.map((tech) => (
              <SpotlightCard
                key={tech.name}
                style={{ background: 'var(--bg)' }}
              >
                <div className="group p-5 sm:p-6 flex flex-col items-center justify-center gap-3 h-full">
                  <div
                    className="w-11 h-11 rounded-[12px] flex items-center justify-center text-lg sm:text-xl transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border)',
                      color: 'var(--accent2)',
                    }}
                  >
                    <tech.icon aria-hidden={true} role="presentation" />
                  </div>
                  <span
                    className="font-medium tracking-[-0.01em] text-[11.5px] sm:text-xs leading-tight"
                    style={{ color: 'var(--white)' }}
                  >
                    {tech.name}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Section */}
      <section className="px-6 md:px-12 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-16 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.audience}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.audience.map((aud, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div
                  className="p-8 rounded-[16px]"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <h3
                    className="font-medium tracking-[-0.01em] mb-3 tracking-tight uppercase text-sm md:text-base"
                    style={{ color: 'var(--accent)' }}
                  >
                    {aud.persona}
                  </h3>
                  <p
                    className="font-light text-sm leading-relaxed"
                    style={{ color: 'var(--muted)' }}
                  >
                    {aud.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              {data.sectionTitles.methodology}
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.process.map((proc, i) => (
              <FadeIn key={i} delay={0.15 * i}>
                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-medium tracking-[-0.01em] text-lg mb-4 mx-auto"
                    style={{
                      background: 'var(--white)',
                      color: 'var(--on-accent)',
                    }}
                  >
                    {proc.step}
                  </div>
                  <h3
                    className="font-medium tracking-[-0.01em] text-center mb-3 tracking-tight uppercase text-sm"
                    style={{ color: 'var(--white)' }}
                  >
                    {proc.title}
                  </h3>
                  <p
                    className="font-light text-xs text-center leading-relaxed"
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
      <section className="px-6 md:px-12 py-12 md:py-16 text-center">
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
          <ContactButton label={data.sectionTitles.ctaButton} href={wa('Hola, vine por el servicio de clases de programación')} />
        </FadeIn>
      </section>
    </main>
  )
}
