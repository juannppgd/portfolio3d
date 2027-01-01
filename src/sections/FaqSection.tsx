import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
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
  const [activeReviewIndex, setActiveReviewIndex] = useState(0)
  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]
  const reviewItems = t('faq.reviews', { returnObjects: true }) as { quote: string; service: string }[]
  const activeReview = reviewItems[activeReviewIndex]

  const changeReview = (direction: number) => {
    setActiveReviewIndex((current) => (current + direction + reviewItems.length) % reviewItems.length)
  }

  return (
    <section
      id="faq"
      className="px-6 md:px-12 pt-12 md:pt-10 lg:pt-12 pb-20 md:pb-16 lg:pb-20 relative z-30"
      style={{
        background: 'var(--surface)',
        borderRadius: '40px 40px 0 0',
        marginTop: -40,
        borderTop: '1px solid var(--border)',
        scrollMarginTop: '64px',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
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
              <div className="mt-8">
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

          <FadeIn delay={0.1} y={20}>
            <div className="lg:pt-1">
              <h3
                className="font-syne font-bold uppercase leading-tight tracking-tight mb-3"
                style={{ fontSize: 'clamp(24px,2.5vw,34px)', color: 'var(--white)' }}
              >
                {t('faq.reviewsHeading')}
              </h3>
              <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                {t('faq.reviewsDisclaimer')}
              </p>

              <div
                className="mt-4"
                role="region"
                aria-roledescription={t('faq.carouselRole')}
                aria-label={t('faq.reviewsHeading')}
              >
                <article
                  id="faq-review-slide"
                  aria-live="polite"
                  aria-atomic="true"
                  className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl border p-6 sm:p-8"
                  style={{
                    background: 'linear-gradient(145deg, var(--surface), var(--bg))',
                    borderColor: 'var(--border)',
                    boxShadow: '0 20px 60px rgba(8,10,15,0.10)',
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
                  />
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="inline-flex rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: 'var(--accent)', borderColor: 'var(--border)' }}
                      >
                        {activeReview.service}
                      </span>
                      <span aria-hidden="true" className="font-syne text-5xl font-black leading-none" style={{ color: 'var(--accent)', opacity: 0.55 }}>
                        “
                      </span>
                    </div>
                    <blockquote className="mt-3 border-l-2 pl-4 font-syne text-base font-medium leading-relaxed sm:text-lg" style={{ color: 'var(--text)', borderColor: 'var(--accent)' }}>
                      {activeReview.quote}
                    </blockquote>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                    <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                      {t('faq.reviewCount', { current: activeReviewIndex + 1, total: reviewItems.length })}
                    </span>
                  </div>
                </article>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-y-2">
                  <button
                    type="button"
                    onClick={() => changeReview(-1)}
                    aria-label={t('faq.previousReview')}
                    aria-controls="faq-review-slide"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent"
                    style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
                  >
                    <FiChevronLeft aria-hidden="true" size={20} />
                  </button>

                  <div
                    className="order-3 flex basis-full flex-wrap items-center justify-center sm:order-2 sm:basis-auto sm:flex-nowrap"
                    role="group"
                    aria-label={t('faq.reviewPagination')}
                  >
                    {reviewItems.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActiveReviewIndex(index)}
                        aria-label={t('faq.goToReview', { number: index + 1 })}
                        aria-current={index === activeReviewIndex ? 'true' : undefined}
                        className="inline-flex h-11 w-9 shrink-0 items-center justify-center sm:w-11"
                      >
                        <span
                          className="h-2 rounded-full transition-all"
                          style={{
                            width: index === activeReviewIndex ? 20 : 8,
                            background: index === activeReviewIndex ? 'var(--accent)' : 'var(--border)',
                          }}
                        />
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => changeReview(1)}
                    aria-label={t('faq.nextReview')}
                    aria-controls="faq-review-slide"
                    className="order-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent sm:order-3"
                    style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
                  >
                    <FiChevronRight aria-hidden="true" size={20} />
                  </button>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
