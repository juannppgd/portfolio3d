import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import FadeIn from '../components/FadeIn'

interface ReviewItem {
  author: string
  role: string
  service: string
  rating?: number
  quote: string
}

function AccordionItem({
  q,
  a,
  isOpen,
  toggle,
  index,
  isFirst,
}: {
  q: string
  a: string
  isOpen: boolean
  toggle: () => void
  index: number
  isFirst: boolean
}) {
  const answerId = `faq-home-answer-${index}`
  const questionId = `faq-home-q-${index}`
  return (
    <div
      style={{
        borderTop: isFirst ? '1px solid var(--border)' : undefined,
        borderBottom: '1px solid var(--border)',
      }}
      className="last:border-b-0"
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        id={questionId}
        className="w-full flex items-center justify-between gap-4 py-3.5 sm:py-4 text-left transition-colors duration-200 hover:text-accent"
        style={{ color: 'var(--text)' }}
      >
        <span className="font-syne font-bold text-xs sm:text-sm uppercase tracking-tight">{q}</span>
        <span
          aria-hidden="true"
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
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
        style={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="overflow-hidden">
          <p className="font-mono font-light leading-relaxed pb-4 text-xs sm:text-sm" style={{ color: 'var(--muted)' }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FaqSection() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [activeReviewIndex, setActiveReviewIndex] = useState(0)
  const touchStartX = useRef(0)

  const faqItems = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]
  const reviewItems = t('faq.reviews', { returnObjects: true }) as ReviewItem[]
  const activeReview = reviewItems[activeReviewIndex] ?? reviewItems[0]

  const changeReview = (direction: number) => {
    setActiveReviewIndex((current) => (current + direction + reviewItems.length) % reviewItems.length)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const onTouchEnd = (e: React.TouchEvent) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) < 40) return
    if (delta < 0) changeReview(1)
    else changeReview(-1)
  }

  return (
    <section
      id="faq"
      className="px-4 min-[320px]:px-6 md:px-12 pt-10 md:pt-12 pb-16 md:pb-20 relative z-30"
      style={{
        background: 'var(--surface)',
        borderRadius: '40px 40px 0 0',
        marginTop: -40,
        borderTop: '1px solid var(--border)',
        scrollMarginTop: '64px',
      }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-10 lg:gap-x-10 items-start">
          {/* Left Column: FAQ Header + Accordion */}
          <div className="min-w-0">
            <FadeIn className="pb-4 lg:pb-5">
              <h2
                className="font-syne font-black uppercase leading-none tracking-tight mb-2.5"
                style={{ fontSize: 'clamp(30px,3.8vw,56px)', color: 'var(--white)' }}
              >
                {t('faq.heading')}
              </h2>
              <p className="font-mono text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 460 }}>
                {t('faq.subtitle')}
              </p>
            </FadeIn>

            <FadeIn y={20}>
              <div
                id="faq-accordion-list"
                className="rounded-[24px] px-5 sm:px-6 py-2"
                style={{
                  background: 'var(--bg)',
                  border: '1px solid var(--border)',
                }}
              >
                {faqItems.map((item, i) => (
                  <AccordionItem
                    key={i}
                    q={item.q}
                    a={item.a}
                    isOpen={openIndex === i}
                    toggle={() => setOpenIndex(openIndex === i ? null : i)}
                    index={i}
                    isFirst={false}
                  />
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Reviews Header + Carousel */}
          <div className="min-w-0">
            <FadeIn delay={0.05} className="pb-4 lg:pb-5">
              <h3
                className="font-syne font-black uppercase leading-none tracking-tight mb-2.5"
                style={{ fontSize: 'clamp(30px,3.8vw,56px)', color: 'var(--white)' }}
              >
                {t('faq.reviewsHeading')}
              </h3>
              <p className="font-mono text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 500 }}>
                {t('faq.reviewsSubtitle')}
              </p>
            </FadeIn>

            <div
              className="flex flex-col"
              role="region"
              aria-roledescription={t('faq.carouselRole')}
              aria-label={t('faq.reviewsHeading')}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <article
                id="faq-review-slide"
                aria-live="polite"
                aria-atomic="true"
                className="relative overflow-hidden rounded-[24px] border p-5 sm:p-6"
                style={{
                  background: 'var(--bg)',
                  borderColor: 'var(--border)',
                  boxShadow: '0 20px 60px rgba(8,10,15,0.12)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, var(--accent), var(--accent2), transparent)' }}
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReviewIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="mb-3">
                      <span
                        className="inline-flex rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: 'var(--accent2)', borderColor: 'rgba(0,229,195,0.28)', background: 'rgba(0,229,195,0.06)' }}
                      >
                        {activeReview.service}
                      </span>
                    </div>

                    <blockquote
                      className="font-syne text-sm sm:text-[15px] lg:text-base font-medium leading-relaxed break-words"
                      style={{ color: 'var(--text)' }}
                    >
                      “{activeReview.quote}”
                    </blockquote>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
                      <div className="min-w-0">
                        <div className="font-syne font-bold text-sm truncate" style={{ color: 'var(--white)' }}>
                          {activeReview.author}
                        </div>
                        <div className="font-mono text-[11px] truncate" style={{ color: 'var(--muted)' }}>
                          {activeReview.role}
                        </div>
                      </div>

                      <span className="font-mono text-[11px] tabular-nums shrink-0" style={{ color: 'var(--muted)' }}>
                        {t('faq.reviewCount', { current: activeReviewIndex + 1, total: reviewItems.length })}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </article>

              <div className="mt-3 flex items-center justify-between gap-1.5 flex-nowrap">
                <button
                  type="button"
                  onClick={() => changeReview(-1)}
                  aria-label={t('faq.previousReview')}
                  aria-controls="faq-review-slide"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent"
                  style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
                >
                  <FiChevronLeft aria-hidden="true" size={18} />
                </button>

                <div
                  className="flex flex-1 items-center justify-center flex-nowrap min-w-0"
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
                      className="inline-flex h-9 w-5 sm:w-7 shrink-0 items-center justify-center"
                    >
                      <span
                        className="h-1.5 rounded-full transition-all"
                        style={{
                          width: index === activeReviewIndex ? 16 : 6,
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
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent"
                  style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
                >
                  <FiChevronRight aria-hidden="true" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
