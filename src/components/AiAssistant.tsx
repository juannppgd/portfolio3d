import { useState, useEffect, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWandMagicSparkles } from 'react-icons/fa6'
import { useDialogFocus } from '../hooks/useDialogFocus'
import type { AssistantPage } from '../lib/portfolioKnowledge'
import AiChatWorkspace from './AiChatWorkspace'

interface AiAssistantProps {
  onShare?: () => void
  onScrollToContact?: () => void
  onScrollToFooter?: () => void
  onNavigateToPage?: (page: AssistantPage) => void
}

const floatingVariants = {
  initial: { opacity: 0, scale: 0.85, y: 18 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.85, y: 18 },
}

const panelVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 32, scale: 0.96 },
}

export default function AiAssistant({
  onShare,
  onScrollToContact,
  onScrollToFooter,
  onNavigateToPage,
}: AiAssistantProps) {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const closeChat = useCallback(() => setIsOpen(false), [])
  const panelRef = useDialogFocus<HTMLDivElement>(isOpen, closeChat)

  useEffect(() => {
    if (!isOpen) return
    const isMobile = window.innerWidth < 768
    const prevOverflow = document.body.style.overflow
    if (isMobile) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      if (isMobile) document.body.style.overflow = prevOverflow
    }
  }, [isOpen])

  return (
    <>
      <motion.button
        type="button"
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        onClick={() => setIsOpen(true)}
        className={`${isOpen ? 'pointer-events-none opacity-0' : ''} fixed bottom-3 right-3 min-[320px]:bottom-4 min-[320px]:right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-11 h-11 min-[320px]:w-12 min-[320px]:h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-200 hover:scale-105 active:scale-95`}
        style={{
          background: 'var(--surface)',
          color: 'var(--accent2)',
          border: '1px solid var(--border-strong)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.42), 0 0 24px color-mix(in srgb, var(--accent) 28%, transparent)',
        }}
        aria-label={t('aiChat.ariaOpen')}
        aria-hidden={isOpen}
        tabIndex={isOpen ? -1 : undefined}
      >
        <FaWandMagicSparkles size={19} aria-hidden="true" />
        <span
          className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 animate-pulse"
          style={{ background: 'var(--accent2)', borderColor: 'var(--bg)', boxShadow: '0 0 8px var(--accent2)' }}
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={closeChat}
            />

            <motion.div
              ref={panelRef}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-0 min-[320px]:inset-x-0 min-[320px]:top-auto min-[320px]:bottom-0 md:bottom-6 md:right-6 md:left-auto w-full md:w-[420px] md:max-w-[calc(100vw-3rem)] h-[100dvh] min-[320px]:h-[88dvh] md:h-[620px] md:max-h-[84vh] z-50 flex flex-col overflow-hidden rounded-none min-[320px]:rounded-t-[24px] md:rounded-[20px] shadow-2xl"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
              }}
              role="dialog"
              aria-modal="true"
              aria-label={t('aiChat.title')}
              tabIndex={-1}
            >
              <AiChatWorkspace
                variant="floating"
                isOpen={isOpen}
                onClose={closeChat}
                onShare={onShare}
                onScrollToContact={onScrollToContact}
                onScrollToFooter={onScrollToFooter}
                onNavigateToPage={onNavigateToPage}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
