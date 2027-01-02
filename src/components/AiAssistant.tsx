import { useState, useEffect, useRef, useCallback, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPaperPlane, FaWandMagicSparkles, FaRotateRight } from 'react-icons/fa6'
import { AI_CHAT_ENDPOINT, CONTACT_EMAIL, SOCIAL, WHATSAPP_USERNAME } from '../lib/constants'
import { useDialogFocus } from '../hooks/useDialogFocus'
import {
  askAiAssistant,
  type AiAction,
  type AssistantPage,
  type ChatTurn,
} from '../lib/portfolioKnowledge'

interface AiAssistantProps {
  onShare?: () => void
  onScrollToContact?: () => void
  onScrollToFooter?: () => void
  onNavigateToPage?: (page: AssistantPage) => void
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  actions?: AiAction[]
  suggestions?: string[]
  source?: 'gemini' | 'local'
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

/** Safely renders **bold**, *italic*, and `code` inline markdown without dangerouslySetInnerHTML */
function renderInline(line: string): ReactNode[] {
  const parts = line.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`|\*[^*\s][^*\n]*?\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold" style={{ color: 'var(--white)' }}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded text-[11px] font-mono"
          style={{ background: 'var(--accent-soft)', color: 'var(--accent2)' }}
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} style={{ color: 'var(--muted)' }}>
          {part.slice(1, -1)}
        </em>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split('\n')
  return (
    <div className="space-y-1.5 text-[13px] leading-relaxed break-words">
      {lines.map((line, i) => {
        const trimmed = line.trim()
        if (!trimmed) return <div key={i} className="h-1" />
        if (trimmed === '---') {
          return <hr key={i} className="my-2 border-0 border-t" style={{ borderColor: 'var(--border)' }} />
        }
        if (/^[-*•]\s+/.test(trimmed)) {
          return (
            <div key={i} className="flex items-start gap-1.5">
              <span style={{ color: 'var(--accent2)' }} aria-hidden="true">•</span>
              <span className="min-w-0 flex-1">{renderInline(trimmed.replace(/^[-*•]\s+/, ''))}</span>
            </div>
          )
        }
        return <p key={i}>{renderInline(line)}</p>
      })}
    </div>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

const isDesktopPointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  window.innerWidth >= 768

export default function AiAssistant({
  onShare,
  onScrollToContact,
  onScrollToFooter,
  onNavigateToPage,
}: AiAssistantProps) {
  const { t, i18n } = useTranslation()
  const lang: 'es' | 'en' = i18n.language?.startsWith('en') ? 'en' : 'es'
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [activeSource, setActiveSource] = useState<'gemini' | 'local'>(AI_CHAT_ENDPOINT ? 'gemini' : 'local')

  const closeChat = useCallback(() => setIsOpen(false), [])
  const panelRef = useDialogFocus<HTMLDivElement>(isOpen, closeChat)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const lastLangRef = useRef(lang)

  const makeWelcome = useCallback((): Message => ({
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    content: t('aiChat.initial'),
    suggestions: t('aiChat.starterQuestions', { returnObjects: true }) as string[],
    source: AI_CHAT_ENDPOINT ? 'gemini' : 'local',
  }), [t])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([makeWelcome()])
    }
  }, [isOpen, messages.length, makeWelcome])

  useEffect(() => {
    if (lastLangRef.current !== lang) {
      lastLangRef.current = lang
      if (messages.length === 1 && messages[0].role === 'assistant') {
        setMessages([makeWelcome()])
      }
    }
  }, [lang, messages, makeWelcome])

  useEffect(() => {
    if (!isOpen) return
    const isMobile = window.innerWidth < 768
    const prevOverflow = document.body.style.overflow
    if (isMobile) {
      document.body.style.overflow = 'hidden'
    }
    const focusTimer = window.setTimeout(() => {
      if (isDesktopPointer()) inputRef.current?.focus({ preventScroll: true })
    }, 150)
    return () => {
      if (isMobile) document.body.style.overflow = prevOverflow
      window.clearTimeout(focusTimer)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || isLoading || !isDesktopPointer()) return
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isOpen, isLoading])

  const sendMessage = useCallback(async (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || isLoading) return

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    }

    const history: ChatTurn[] = messages
      .filter((m) => !m.id.startsWith('welcome-'))
      .map((m) => ({ role: m.role, content: m.content }))

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)
    if (isDesktopPointer()) {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true })
      })
    }

    try {
      const reply = await askAiAssistant(trimmed, lang, history)
      setActiveSource(reply.source)
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: reply.text,
          actions: reply.actions,
          suggestions: reply.suggestions,
          source: reply.source,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: t('aiChat.errorMessage'),
          actions: [{ label: lang === 'en' ? 'Go to contact' : 'Ir al contacto', type: 'contact' }],
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [isLoading, messages, lang, t])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void sendMessage(input)
  }

  const handleReset = useCallback(() => {
    setMessages([makeWelcome()])
    setInput('')
    inputRef.current?.focus()
  }, [makeWelcome])

  const handleAction = useCallback((action: AiAction) => {
    switch (action.type) {
      case 'navigate':
        if (action.page) {
          onNavigateToPage?.(action.page)
          setIsOpen(false)
        }
        break
      case 'contact':
        onScrollToContact?.()
        setIsOpen(false)
        break
      case 'footer':
        onScrollToFooter?.()
        setIsOpen(false)
        break
      case 'share':
        onShare?.()
        setIsOpen(false)
        break
      case 'email':
        window.open(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Consulta desde el portafolio')}`, '_blank', 'noopener,noreferrer')
        break
      case 'whatsapp':
        window.open(
          `https://wa.me/${WHATSAPP_USERNAME}?text=${encodeURIComponent(action.message || 'Hola Juan Pablo, te contacto desde tu portafolio web')}`,
          '_blank',
          'noopener,noreferrer',
        )
        break
      case 'github':
        window.open(SOCIAL.GITHUB, '_blank', 'noopener,noreferrer')
        break
      case 'youtube':
        window.open(SOCIAL.YOUTUBE, '_blank', 'noopener,noreferrer')
        break
    }
  }, [onNavigateToPage, onScrollToContact, onScrollToFooter, onShare])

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
              {/* Header */}
              <div
                className="flex items-center justify-between gap-2 px-3 min-[320px]:px-4 py-3 md:px-5 md:py-4 shrink-0"
                style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-9 h-9 min-[320px]:w-10 min-[320px]:h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-strong)',
                      color: 'var(--accent2)',
                    }}
                  >
                    <FaWandMagicSparkles size={15} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-medium text-xs min-[320px]:text-sm tracking-[-0.01em] truncate" style={{ color: 'var(--white)' }}>
                      {t('aiChat.title')}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)' }} />
                      <span className="text-[11px] font-light truncate" style={{ color: 'var(--muted)' }}>
                        {activeSource === 'gemini' && AI_CHAT_ENDPOINT ? t('aiChat.statusCloud') : t('aiChat.status')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="p-2 rounded-lg transition-colors hover:bg-[var(--bg)]"
                    style={{ color: 'var(--muted)' }}
                    aria-label={t('aiChat.ariaReset')}
                    title={t('aiChat.restart')}
                  >
                    <FaRotateRight size={13} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeChat}
                    className="p-2 rounded-lg transition-colors hover:bg-[var(--bg)]"
                    style={{ color: 'var(--muted)' }}
                    aria-label={t('aiChat.ariaClose')}
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div
                aria-live="polite"
                className="flex-1 overflow-y-auto px-3 min-[320px]:px-4 py-4 space-y-3"
                style={{ background: 'var(--bg)' }}
              >
                {messages.map((msg, msgIndex) => {
                  const isLastMessage = msgIndex === messages.length - 1
                  const showSuggestions =
                    msg.role === 'assistant' &&
                    isLastMessage &&
                    !isLoading &&
                    msg.suggestions &&
                    msg.suggestions.length > 0
                  return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className="max-w-[92%] sm:max-w-[86%] px-3.5 py-2.5 rounded-[16px]"
                      style={
                        msg.role === 'user'
                          ? {
                              background: 'var(--white)',
                              color: 'var(--on-accent)',
                              borderBottomRightRadius: '6px',
                            }
                          : {
                              background: 'var(--surface)',
                              border: '1px solid var(--border)',
                              color: 'var(--text)',
                              borderBottomLeftRadius: '6px',
                            }
                      }
                    >
                      {msg.role === 'user' ? (
                        <p className="text-[13px] font-medium leading-relaxed break-words">{msg.content}</p>
                      ) : (
                        <FormattedMessage content={msg.content} />
                      )}

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5" style={{ borderTop: '1px solid var(--border)' }}>
                          {msg.actions.map((action, idx) => (
                            <button
                              key={`${msg.id}-act-${idx}`}
                              type="button"
                              onClick={() => handleAction(action)}
                              className="px-3 py-1.5 rounded-full font-medium text-[11px] tracking-[-0.01em] transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-[var(--accent2)]"
                              style={{
                                background: 'var(--accent-soft)',
                                color: 'var(--accent2)',
                                border: '1px solid var(--border-strong)',
                              }}
                            >
                              {action.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {showSuggestions && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                        {msg.suggestions!.slice(0, msg.id.startsWith('welcome-') ? 3 : 2).map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            disabled={isLoading}
                            onClick={() => void sendMessage(suggestion)}
                            className="px-3 py-1.5 rounded-full text-[11px] font-light text-left transition-colors disabled:opacity-40"
                            style={{
                              border: '1px solid var(--border)',
                              background: 'var(--surface)',
                              color: 'var(--muted)',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = 'var(--accent2)'
                              e.currentTarget.style.color = 'var(--white)'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = 'var(--border)'
                              e.currentTarget.style.color = 'var(--muted)'
                            }}
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                  )
                })}

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div
                      className="px-3.5 py-2.5 rounded-2xl flex items-center gap-2"
                      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                    >
                      <span className="text-xs font-light" style={{ color: 'var(--muted)' }}>{t('aiChat.typing')}</span>
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input form */}
              <form
                onSubmit={handleSubmit}
                className="px-3 min-[320px]:px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0"
                style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)' }}
              >
                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={500}
                    placeholder={t('aiChat.placeholder')}
                    aria-busy={isLoading}
                    aria-label={t('aiChat.placeholder')}
                    className="flex-1 min-w-0 px-4 py-2.5 rounded-full text-[13px] font-light outline-none transition-colors focus:border-[var(--accent2)]"
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      color: 'var(--text)',
                    }}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    aria-label={t('aiChat.ariaSend')}
                    className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-transform hover:scale-105 active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
                    style={{
                      background: 'var(--white)',
                      color: 'var(--on-accent)',
                    }}
                  >
                    <FaPaperPlane size={13} aria-hidden="true" />
                  </button>
                </div>
                <p className="text-[10px] font-light text-center mt-1.5 truncate" style={{ color: 'var(--muted)' }}>
                  {t('aiChat.privacyNote')}
                </p>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
