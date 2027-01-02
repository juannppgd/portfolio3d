import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import FadeIn from '../components/FadeIn'
import SpotlightCard from '../components/SpotlightCard'
import { CornerCrosshairs, StatusDot } from '../components/LunetraUI'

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
}: {
  q: string
  a: string
  isOpen: boolean
  toggle: () => void
  index: number
}) {
  const answerId = `faq-home-answer-${index}`
  const questionId = `faq-home-q-${index}`
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        id={questionId}
        className="group w-full flex items-start justify-between gap-4 py-4 sm:py-5 text-left transition-colors duration-200 hover:text-[var(--accent2)]"
        style={{ color: 'var(--white)' }}
      >
        <span className="font-medium text-[14px] sm:text-[15px] tracking-[-0.015em] leading-snug min-w-0">
          {q}
        </span>
        <span
          aria-hidden="true"
          className="font-light text-xl leading-none flex-shrink-0 mt-0.5 transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', color: 'var(--accent2)' }}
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
          <p className="font-light leading-relaxed pb-5 text-[13px] sm:text-[13.5px]" style={{ color: 'var(--muted)' }}>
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
      className="relative px-4 min-[320px]:px-6 md:px-12 py-12 md:py-16 z-30 overflow-x-clip"
      style={{
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        scrollMarginTop: '64px',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] gap-y-14 lg:gap-x-14 items-start">
          {/* Left Column: Open Swiss Hairline FAQ List (no outer box!) */}
          <div className="min-w-0">
            <FadeIn className="pb-6 lg:pb-7">
              <h2
                className="font-light leading-[0.98] tracking-[-0.04em] mb-3 gradient-heading-mono"
                style={{ fontSize: 'clamp(28px, 3.6vw, 46px)' }}
              >
                {t('faq.heading')}
              </h2>
              <p className="font-light text-[13.5px] sm:text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 460 }}>
                {t('faq.subtitle')}
              </p>
            </FadeIn>

            <FadeIn y={20}>
              <div id="faq-accordion-list" style={{ borderTop: '1px solid var(--border)' }}>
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

          {/* Right Column: Elevated Spotlight Quote Stage */}
          <div className="min-w-0">
            <FadeIn delay={0.05} className="pb-6 lg:pb-7">
              <h3
                className="font-light leading-[0.98] tracking-[-0.04em] mb-3 gradient-heading-mono"
                style={{ fontSize: 'clamp(28px, 3.6vw, 46px)' }}
              >
                {t('faq.reviewsHeading')}
              </h3>
              <p className="font-light text-[13.5px] sm:text-[14.5px] leading-relaxed" style={{ color: 'var(--muted)', maxWidth: 500 }}>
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
              <div className="relative">
                <CornerCrosshairs className="hidden sm:block z-20" />
                <SpotlightCard
                  id="faq-review-slide"
                  className="rounded-[24px] p-6 sm:p-8"
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                  }}
                >
                  {/* Subtle architectural quotation watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 right-5 font-light leading-none"
                    style={{ fontSize: '120px', color: 'var(--accent2)', opacity: 0.08 }}
                  >
                    “
                  </span>

                  <div aria-live="polite" aria-atomic="true" className="relative z-10">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeReviewIndex}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.24 }}
                      >
                        <div className="mb-5">
                          <span
                            className="lunetra-pill inline-flex items-center gap-2 px-3 py-1 text-[11px] font-normal"
                            style={{ color: 'var(--text)' }}
                          >
                            <StatusDot size={5} />
                            {activeReview.service}
                          </span>
                        </div>

                        <blockquote
                          className="text-[16px] sm:text-[18px] lg:text-[19.5px] font-light leading-[1.6] tracking-[-0.015em] break-words min-h-[104px]"
                          style={{ color: 'var(--white)' }}
                        >
                          “{activeReview.quote}”
                        </blockquote>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                          <div className="min-w-0">
                            <div className="font-medium text-sm tracking-[-0.01em] truncate" style={{ color: 'var(--white)' }}>
                              {activeReview.author}
                            </div>
                            <div className="text-[12px] font-light truncate" style={{ color: 'var(--muted)' }}>
                              {activeReview.role}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </SpotlightCard>
              </div>

              <div className="mt-4 flex items-center justify-between gap-1.5 flex-nowrap">
                <button
                  type="button"
                  onClick={() => changeReview(-1)}
                  aria-label={t('faq.previousReview')}
                  aria-controls="faq-review-slide"
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent2)] hover:text-[var(--white)]"
                  style={{ color: 'var(--muted)', borderColor: 'var(--border)', background: 'var(--bg)' }}
                >
                  <FiChevronLeft aria-hidden="true" size={17} />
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
                          width: index === activeReviewIndex ? 18 : 6,
                          background: index === activeReviewIndex ? 'var(--accent2)' : 'var(--border-strong)',
                          boxShadow: index === activeReviewIndex ? '0 0 8px var(--accent2)' : 'none',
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
                  className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent2)] hover:text-[var(--white)]"
                  style={{ color: 'var(--muted)', borderColor: 'var(--border)', background: 'var(--bg)' }}
                >
                  <FiChevronRight aria-hidden="true" size={17} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
