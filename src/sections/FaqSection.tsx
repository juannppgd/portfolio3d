import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import FadeIn from '../components/FadeIn'

function AccordionItem({ q, a, isOpen, toggle, index }: { q: string; a: string; isOpen: boolean; toggle: () => void; index: number }) {
  const answerId = `faq-home-answer-${index}`
  const questionId = `faq-home-q-${index}`
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        id={questionId}
        className="w-full flex items-center justify-between gap-4 py-5 text-left transition-colors duration-200 hover:text-accent"
        style={{ color: 'var(--text)' }}
      >
        <span className="font-syne font-bold text-sm uppercase tracking-tight">{q}</span>
        <span
          className="font-mono text-lg flex-shrink-0 transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', color: 'var(--accent)' }}
        >
          +
        </span>
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!isOpen}
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? '300px' : '0',
        }}
      >
        <p className="font-mono font-light leading-relaxed pb-5 text-sm" style={{ color: 'var(--muted)' }}>
          {a}
        </p>
      </div>
    </div>
  )
}

export default function FaqSection() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]

  return (
    <section
      id="faq"
      className="px-6 md:px-12 pt-12 md:pt-10 lg:pt-12 pb-20 md:pb-16 lg:pb-20 relative z-30"
      style={{
        background: 'var(--surface)',
        borderRadius: '40px 40px 0 0',
        marginTop: -40,
        borderTop: '1px solid var(--border)',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div>
          {/* Left: FAQ */}
          <div>
            <FadeIn>
              <h2
                className="font-syne font-black uppercase leading-none tracking-tight mb-3"
                style={{ fontSize: 'clamp(34px,4vw,64px)', color: 'var(--white)' }}
              >
                {t('faq.heading')}
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="font-mono text-sm leading-relaxed mb-6 md:mb-4 lg:mb-6" style={{ color: 'var(--muted)', maxWidth: 360 }}>
                {t('faq.subtitle')}
              </p>
            </FadeIn>

            <FadeIn y={20}>
              <div className="mx-auto grid max-w-5xl grid-cols-1 gap-x-8 sm:grid-cols-2">
                {faqItems.map((item, i) => (
                  <AccordionItem
                    key={i}
                    q={item.q}
                    a={item.a}
                    isOpen={openIndex === i}
                    toggle={() => setOpenIndex(openIndex === i ? null : i)}
                    index={i}
                  />
                ))}
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  )
}
