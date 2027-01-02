import { useTranslation } from 'react-i18next'
import FadeIn from '../components/FadeIn'
import ContactButton from '../components/ContactButton'
import DataIcon from '../components/DataIcon'
import SpotlightCard from '../components/SpotlightCard'
import { PillArrow, StatusDot } from '../components/LunetraUI'
import { wa } from '../lib/whatsapp'

export default function VentasOnlinePage() {
  const { t } = useTranslation()
  const data = {
    hero: { title: t('servicePages.ventasOnline.hero.title'), subtitle: t('servicePages.ventasOnline.hero.subtitle') },
    stores: t('servicePages.ventasOnline.stores', { returnObjects: true }) as { name: string; desc: string; cta: string; url: string; color: string }[],
    whyUs: t('servicePages.ventasOnline.whyUs', { returnObjects: true }) as { title: string; desc: string }[],
    ctas: t('servicePages.ventasOnline.ctas', { returnObjects: true }) as { label: string; desc: string; icon: string; action: string }[],
    sectionTitles: t('servicePages.ventasOnline.sectionTitles', { returnObjects: true }) as Record<string, string>,
  }
  return (
    <main id="main-content" className="min-h-screen" style={{ background: 'var(--bg)' }}>
      {/* Hero Section */}
      <section className="relative min-h-[55vh] md:min-h-[65vh] flex items-center px-6 md:px-12 pt-24 md:pt-28 pb-10 md:pb-12 overflow-hidden">
        {/* Gradient background */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full"
          style={{ background: 'var(--wash-top)' }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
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
              className="font-light text-xs sm:text-sm md:text-base leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto px-2"
              style={{ color: 'var(--muted)' }}
            >
              {data.hero.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <ContactButton label={data.sectionTitles.heroButton} href={wa('Hola, vine por el servicio de venta de garaje en línea')} />
          </FadeIn>
        </div>
      </section>

      {/* Verified Stores Section */}
      <section
        className="px-6 md:px-12 py-10 md:py-14"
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
              {data.sectionTitles.stores}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p
              className="text-center font-light text-sm mb-8 md:mb-10"
              style={{ color: 'var(--muted)', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}
            >
              {data.sectionTitles.storesDesc}
            </p>
          </FadeIn>

          <div
            className="rounded-[22px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]"
            style={{ border: '1px solid var(--border-strong)' }}
          >
            {data.stores.map((store, i) => (
              <SpotlightCard key={i} style={{ background: 'var(--bg)' }}>
                <div className="p-7 md:p-9 h-full flex flex-col">
                  <span
                    className="lunetra-pill inline-flex items-center gap-2 w-fit px-3 py-1 text-[11px] font-medium mb-5"
                    style={{ color: 'var(--text)' }}
                  >
                    <StatusDot size={5} />
                    {store.name}
                  </span>

                  <h3
                    className="font-medium tracking-[-0.02em] text-lg md:text-xl mb-6 flex-1"
                    style={{ color: 'var(--white)' }}
                  >
                    {store.desc}
                  </h3>

                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group lunetra-btn-primary w-fit text-[12.5px] pl-5 pr-2.5 py-2.5"
                  >
                    <span>{store.cta}</span>
                    <PillArrow inverted />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="px-6 md:px-12 py-10 md:py-14">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-8 md:mb-10 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.whyUs}
            </h2>
          </FadeIn>

          <div
            className="rounded-[20px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 hairline-grid"
            style={{ border: '1px solid var(--border)' }}
          >
            {data.whyUs.map((reason, i) => (
              <SpotlightCard key={i} style={{ background: 'var(--surface)' }}>
                <div className="p-6 h-full">
                  <h3 className="font-medium tracking-[-0.015em] mb-2 text-[14px]" style={{ color: 'var(--white)' }}>
                    {reason.title}
                  </h3>
                  <p className="font-light text-[12.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {reason.desc}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-10 md:py-14">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <h2
              className="font-light tracking-[-0.035em] text-center mb-3 tracking-tight break-words gradient-heading"
              style={{ fontSize: 'clamp(24px,3.2vw,42px)' }}
            >
              {data.sectionTitles.nextStep}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p
              className="text-center font-light text-sm mb-8 md:mb-10 max-w-2xl mx-auto"
              style={{ color: 'var(--muted)' }}
            >
              {data.sectionTitles.nextStepDesc}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {data.ctas.map((cta, i) => {
              const ctaUrl = cta.action === 'buyOnline'
                ? 'https://listado.mercadolibre.com.co/_CustId_458406036?item_id=MCO1405179747&category_id=MCO180874&seller_id=458406036&client=recoview-selleritems&recos_listing=true'
                : cta.action === 'marketplace'
                  ? 'https://www.facebook.com/marketplace/profile/100028152081570/'
                  : wa('Hola, quiero aprender a vender e-commerce')
              return (
                <FadeIn key={i} delay={0.12 * i}>
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={cta.label}
                    className="group relative flex flex-col items-center text-center gap-3 p-6 md:p-7 rounded-[20px] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 h-full"
                    style={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--accent)'
                      e.currentTarget.style.boxShadow = '0 20px 45px -20px rgba(70,134,183,0.42)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-[16px] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: 'var(--white)',
                        color: 'var(--on-accent)',
                      }}
                    >
                      <DataIcon icon={cta.icon} size={24} />
                    </div>
                    <h3
                      className="font-medium tracking-[-0.015em] tracking-tight text-sm md:text-base"
                      style={{ color: 'var(--white)' }}
                    >
                      {cta.label}
                    </h3>
                    <p
                      className="font-light text-xs leading-relaxed flex-1"
                      style={{ color: 'var(--muted)' }}
                    >
                      {cta.desc}
                    </p>
                    <span
                      className="inline-flex items-center gap-2 mt-1 font-medium tracking-[-0.01em] text-[11px] tracking-widest uppercase px-5 py-2.5 rounded-full transition-all duration-300"
                      style={{
                        background: 'var(--accent-soft)',
                        color: 'var(--accent)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      {data.sectionTitles.ctaStart}
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </span>
                  </a>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="px-6 md:px-12 py-10 md:py-14 text-center"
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
          <ContactButton label={data.sectionTitles.ctaButton} href={wa('Hola, vine por el servicio de venta de garaje en línea')} />
        </FadeIn>
      </section>
    </main>
  )
}
