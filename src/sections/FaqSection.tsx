import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import FadeIn from '../components/FadeIn'

interface ReviewItem {
  author: string
  role: string
  service: string
  rating?: number
  quote: string
}

function getInitials(name: string): string {
  const parts = name.replace(/\./g, '').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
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
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 items-start">
          {/* Row 1 Left: FAQ Header */}
          <FadeIn className="order-1 lg:col-start-1 lg:row-start-1 pb-5 lg:pb-6">
            <h2
              className="font-syne font-black uppercase leading-none tracking-tight mb-2.5"
              style={{ fontSize: 'clamp(30px,3.8vw,56px)', color: 'var(--white)' }}
            >
              {t('faq.heading')}
            </h2>
            <p className="font-mono text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 420 }}>
              {t('faq.subtitle')}
            </p>
          </FadeIn>

          {/* Row 2 Left: FAQ Accordion List */}
          <FadeIn y={20} className="order-2 lg:col-start-1 lg:row-start-2">
            <div id="faq-accordion-list">
              {faqItems.map((item, i) => (
                <AccordionItem
                  key={i}
                  q={item.q}
                  a={item.a}
                  isOpen={openIndex === i}
                  toggle={() => setOpenIndex(openIndex === i ? null : i)}
                  index={i}
                  isFirst={i === 0}
                />
              ))}
            </div>
          </FadeIn>

          {/* Row 1 Right: Reviews Header */}
          <FadeIn delay={0.05} className="order-3 mt-10 lg:mt-0 lg:col-start-2 lg:row-start-1 pb-5 lg:pb-6">
            <h3
              className="font-syne font-black uppercase leading-none tracking-tight mb-2.5"
              style={{ fontSize: 'clamp(30px,3.8vw,56px)', color: 'var(--white)' }}
            >
              {t('faq.reviewsHeading')}
            </h3>
            <p className="font-mono text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 480 }}>
              {t('faq.reviewsSubtitle')}
            </p>
          </FadeIn>

          {/* Row 2 Right: Compact Review Card + Controls */}
          <div
            className="order-4 lg:col-start-2 lg:row-start-2 flex flex-col"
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
              className="relative overflow-hidden rounded-3xl border p-5 sm:p-6"
              style={{
                background: 'linear-gradient(145deg, var(--surface), var(--bg))',
                borderColor: 'var(--border)',
                boxShadow: '0 20px 60px rgba(8,10,15,0.14)',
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
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                    <span
                      className="inline-flex rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                      style={{ color: 'var(--accent2)', borderColor: 'rgba(0,229,195,0.28)', background: 'rgba(0,229,195,0.06)' }}
                    >
                      {activeReview.service}
                    </span>
                    <div className="flex items-center gap-1" aria-label={`${activeReview.rating ?? 5} / 5`}>
                      {Array.from({ length: activeReview.rating ?? 5 }).map((_, starIdx) => (
                        <FaStar key={starIdx} size={13} style={{ color: '#F5B301' }} aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <blockquote
                    className="font-syne text-sm sm:text-[15px] lg:text-base font-medium leading-relaxed break-words"
                    style={{ color: 'var(--text)' }}
                  >
                    “{activeReview.quote}”
                  </blockquote>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5" style={{ borderColor: 'var(--border)' }}>
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-syne font-black text-xs"
                        style={{
                          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                          color: 'var(--on-accent)',
                        }}
                        aria-hidden="true"
                      >
                        {getInitials(activeReview.author)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-syne font-bold text-sm truncate" style={{ color: 'var(--white)' }}>
                          {activeReview.author}
                        </div>
                        <div className="font-mono text-[11px] truncate" style={{ color: 'var(--muted)' }}>
                          {activeReview.role}
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] tabular-nums shrink-0" style={{ color: 'var(--muted)' }}>
                      {t('faq.reviewCount', { current: activeReviewIndex + 1, total: reviewItems.length })}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </article>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-y-2">
              <button
                type="button"
                onClick={() => changeReview(-1)}
                aria-label={t('faq.previousReview')}
                aria-controls="faq-review-slide"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent"
                style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
              >
                <FiChevronLeft aria-hidden="true" size={18} />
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
                    className="inline-flex h-10 w-7 shrink-0 items-center justify-center sm:w-8"
                  >
                    <span
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: index === activeReviewIndex ? 20 : 7,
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
                className="order-2 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent hover:text-accent sm:order-3"
                style={{ color: 'var(--text)', borderColor: 'var(--border)' }}
              >
                <FiChevronRight aria-hidden="true" size={18} />
              </button>
            </div>

            <p className="font-mono text-[10px] text-center mt-2" style={{ color: 'var(--muted)' }}>
              {t('faq.reviewsFootnote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
