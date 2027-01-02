import { useState, useEffect, useRef, useCallback, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  FaCalendarCheck,
  FaCalendarDays,
  FaClock,
  FaEnvelope,
  FaPaperPlane,
  FaRotateRight,
  FaVideo,
  FaWandMagicSparkles,
} from 'react-icons/fa6'
import { AI_CHAT_ENDPOINT, CONTACT_EMAIL, SOCIAL, WHATSAPP_USERNAME } from '../lib/constants'
import {
  askAiAssistant,
  bookCalendarSlot,
  dispatchAiEmailToJuanPablo,
  type AiAction,
  type AssistantPage,
  type BookingConfirmationPayload,
  type CalendarSlot,
  type CalendarSlotsPayload,
  type ChatTurn,
  type EmailDispatchPayload,
  type SentMessageConfirmation,
} from '../lib/portfolioKnowledge'

export interface AiChatWorkspaceProps {
  variant: 'floating' | 'embedded'
  isOpen?: boolean
  onClose?: () => void
  onShare?: () => void
  onScrollToContact?: () => void
  onScrollToFooter?: () => void
  onNavigateToPage?: (page: AssistantPage) => void
  customWelcome?: string
  customStarters?: string[]
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  actions?: AiAction[]
  suggestions?: string[]
  source?: 'gemini' | 'local'
  calendarSlots?: CalendarSlotsPayload
  bookingConfirmation?: BookingConfirmationPayload
  slotsBooked?: boolean
  sentMessage?: SentMessageConfirmation
  failedEmailDispatch?: EmailDispatchPayload
}

const SCHEDULING_INTENT_RE =
  /\b(agendar|agenda|reunion|reunión|cita|citas|meet|horario|horarios|disponib\w*|llamada|calendario|calendar|schedule|book\w*|meeting|call|available|mañana|manana|lunes|martes|miercoles|miércoles|jueves|viernes|sabado|sábado|domingo|\d{1,2}\s*(am|pm|a\.m\.|p\.m\.|:\d{2}))\b/i

const EMAIL_SIMPLE_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function getVisitorTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Bogota'
  } catch {
    return 'America/Bogota'
  }
}

function formatDateHeading(dateStr: string, lang: 'es' | 'en'): string {
  try {
    const dt = new Date(`${dateStr}T12:00:00-05:00`)
    if (Number.isNaN(dt.getTime())) return dateStr
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-CO', {
      timeZone: 'America/Bogota',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(dt)
  } catch {
    return dateStr
  }
}

function formatLocalTime(iso: string, timeZone: string, lang: 'es' | 'en'): string {
  try {
    const dt = new Date(iso)
    if (Number.isNaN(dt.getTime())) return ''
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-CO', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(dt)
  } catch {
    return ''
  }
}

function formatFullDateTime(iso: string, timeZone: string, lang: 'es' | 'en'): string {
  try {
    const dt = new Date(iso)
    if (Number.isNaN(dt.getTime())) return iso
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'es-CO', {
      timeZone,
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(dt)
  } catch {
    return iso
  }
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

interface CalendarSlotsCardProps {
  payload: CalendarSlotsPayload
  lang: 'es' | 'en'
  visitorTz: string
  onSlotSelect: () => void
  onBooked: (booking: BookingConfirmationPayload) => void
}

function CalendarSlotsCard({ payload, lang, visitorTz, onSlotSelect, onBooked }: CalendarSlotsCardProps) {
  const { t } = useTranslation()
  const [selectedSlot, setSelectedSlot] = useState<CalendarSlot | null>(null)
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [topic, setTopic] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const showLocalTime = visitorTz && visitorTz !== 'America/Bogota'
  const dateHeading = formatDateHeading(payload.date, lang)

  const handleConfirm = async (e: FormEvent) => {
    e.preventDefault()
    if (!selectedSlot || submitting) return

    const trimmedName = clientName.trim()
    const trimmedEmail = clientEmail.trim().toLowerCase()

    if (trimmedName.length < 2) {
      setErrorMsg(t('aiChat.bookingCard.invalidName'))
      return
    }
    if (!EMAIL_SIMPLE_RE.test(trimmedEmail)) {
      setErrorMsg(t('aiChat.bookingCard.invalidEmail'))
      return
    }

    setErrorMsg('')
    setSubmitting(true)

    const res = await bookCalendarSlot({
      startIso: selectedSlot.startIso,
      clientName: trimmedName,
      clientEmail: trimmedEmail,
      topic: topic.trim(),
      lang,
      clientTimezone: visitorTz,
    })

    setSubmitting(false)

    if (res.ok && res.booking) {
      onBooked(res.booking)
      return
    }

    if (res.code === 'SLOT_TAKEN') {
      setErrorMsg(t('aiChat.bookingCard.slotTakenError'))
    } else if (res.code === 'INVALID_NAME') {
      setErrorMsg(t('aiChat.bookingCard.invalidName'))
    } else if (res.code === 'INVALID_EMAIL') {
      setErrorMsg(t('aiChat.bookingCard.invalidEmail'))
    } else {
      setErrorMsg(t('aiChat.bookingCard.genericError'))
    }
  }

  return (
    <div
      className="mt-2.5 w-full max-w-[96%] sm:max-w-[90%] rounded-[16px] p-3.5 space-y-3"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border-strong)',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.06em]" style={{ color: 'var(--accent2)' }}>
            <FaCalendarDays size={11} aria-hidden="true" />
            <span>{t('aiChat.bookingCard.title')}</span>
          </div>
          <p className="text-[13px] font-medium capitalize mt-0.5 truncate" style={{ color: 'var(--white)' }}>
            {dateHeading}
          </p>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0"
          style={{ background: 'var(--accent-soft)', color: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          COT (UTC-5)
        </span>
      </div>

      {payload.shiftedToNextDay && (
        <p className="text-[11px] font-light leading-snug" style={{ color: 'var(--muted)' }}>
          {t('aiChat.bookingCard.shiftedNote')}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {payload.slots.map((slot) => {
          const isSelected = selectedSlot?.startIso === slot.startIso
          const localTime = showLocalTime ? formatLocalTime(slot.startIso, visitorTz, lang) : ''
          return (
            <button
              key={slot.startIso}
              type="button"
              onClick={() => {
                setSelectedSlot(slot)
                setErrorMsg('')
                onSlotSelect()
              }}
              className="min-h-[40px] px-3 py-1.5 rounded-xl text-left transition-[border-color,background-color,transform] duration-150 hover:-translate-y-0.5"
              style={{
                background: isSelected ? 'var(--accent-soft)' : 'var(--bg)',
                border: `1px solid ${isSelected ? 'var(--accent2)' : 'var(--border)'}`,
                color: isSelected ? 'var(--accent2)' : 'var(--white)',
              }}
            >
              <div className="flex items-center gap-1.5 text-[12px] font-medium">
                <FaClock size={10} aria-hidden="true" />
                <span>{slot.labelCot}</span>
              </div>
              {showLocalTime && localTime && (
                <div className="text-[10px] font-light mt-0.5" style={{ color: 'var(--muted)' }}>
                  {t('aiChat.bookingCard.localTimeNote')} {localTime}
                </div>
              )}
            </button>
          )
        })}
      </div>

      {!selectedSlot ? (
        <p className="text-[11px] font-light" style={{ color: 'var(--muted)' }}>
          {t('aiChat.bookingCard.selectSlotHint')}
        </p>
      ) : (
        <form
          onSubmit={(e) => void handleConfirm(e)}
          className="space-y-2 pt-2.5"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            maxLength={80}
            required
            placeholder={t('aiChat.bookingCard.namePlaceholder')}
            className="w-full min-h-[38px] px-3 py-2 rounded-xl text-[12px] font-light outline-none transition-colors focus:border-[var(--accent2)]"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          />
          <input
            type="email"
            value={clientEmail}
            onChange={(e) => setClientEmail(e.target.value)}
            maxLength={120}
            required
            placeholder={t('aiChat.bookingCard.emailPlaceholder')}
            className="w-full min-h-[38px] px-3 py-2 rounded-xl text-[12px] font-light outline-none transition-colors focus:border-[var(--accent2)]"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          />
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            maxLength={240}
            placeholder={t('aiChat.bookingCard.topicPlaceholder')}
            className="w-full min-h-[38px] px-3 py-2 rounded-xl text-[12px] font-light outline-none transition-colors focus:border-[var(--accent2)]"
            style={{
              background: 'var(--bg)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          />

          {errorMsg && (
            <p className="text-[11px] leading-snug" style={{ color: '#f87171' }} role="alert">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[40px] px-4 py-2 rounded-full text-[12px] font-medium flex items-center justify-center gap-2 transition-[transform,opacity] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            style={{
              background: 'var(--white)',
              color: 'var(--on-accent)',
            }}
          >
            <FaVideo size={12} aria-hidden="true" />
            <span>{submitting ? t('aiChat.bookingCard.confirmingBtn') : t('aiChat.bookingCard.confirmBtn')}</span>
          </button>
        </form>
      )}
    </div>
  )
}

interface MeetingConfirmedCardProps {
  booking: BookingConfirmationPayload
  lang: 'es' | 'en'
  visitorTz: string
}

function MeetingConfirmedCard({ booking, lang, visitorTz }: MeetingConfirmedCardProps) {
  const { t } = useTranslation()
  const showLocalTime = visitorTz && visitorTz !== 'America/Bogota'
  const cotDateTime = formatFullDateTime(booking.startIso, 'America/Bogota', lang)
  const localDateTime = showLocalTime ? formatFullDateTime(booking.startIso, visitorTz, lang) : ''

  return (
    <div
      className="mt-2.5 w-full max-w-[96%] sm:max-w-[90%] rounded-[16px] p-3.5 space-y-3"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--accent2)',
        boxShadow: '0 8px 24px color-mix(in srgb, var(--accent) 16%, transparent)',
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)' }}
          aria-hidden="true"
        />
        <span className="text-[11px] font-mono uppercase tracking-[0.06em]" style={{ color: 'var(--accent2)' }}>
          {t('aiChat.bookingCard.confirmedTitle')}
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-[13px] font-medium leading-snug" style={{ color: 'var(--white)' }}>
          {booking.summary || (lang === 'en' ? `Meeting with Juan Pablo · ${booking.clientName}` : `Reunión con Juan Pablo · ${booking.clientName}`)}
        </p>
        <p className="text-[12px] font-light flex items-center gap-1.5" style={{ color: 'var(--text)' }}>
          <FaCalendarCheck size={11} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
          <span>{cotDateTime} (COT)</span>
        </p>
        {showLocalTime && localDateTime && (
          <p className="text-[11px] font-light" style={{ color: 'var(--muted)' }}>
            {t('aiChat.bookingCard.localTimeNote')} {localDateTime}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={booking.meetLink}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[38px] px-3.5 py-1.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
          style={{
            background: 'var(--white)',
            color: 'var(--on-accent)',
          }}
        >
          <FaVideo size={11} aria-hidden="true" />
          <span>{t('aiChat.bookingCard.openMeet')}</span>
        </a>
        {booking.calendarLink && (
          <a
            href={booking.calendarLink}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3.5 py-1.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors hover:border-[var(--accent2)]"
            style={{
              background: 'var(--accent-soft)',
              color: 'var(--accent2)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <FaCalendarDays size={11} aria-hidden="true" />
            <span>{t('aiChat.bookingCard.openCalendar')}</span>
          </a>
        )}
      </div>

      <p className="text-[11px] font-light leading-snug" style={{ color: 'var(--muted)' }}>
        {t('aiChat.bookingCard.inviteSentTo', { email: booking.clientEmail })}
      </p>
    </div>
  )
}

function MessageSentCard({ sent }: { sent: SentMessageConfirmation }) {
  const { t } = useTranslation()
  return (
    <div
      className="mt-2.5 w-full max-w-[96%] sm:max-w-[90%] rounded-[16px] p-3.5 space-y-2.5"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--accent2)',
        boxShadow: '0 8px 24px color-mix(in srgb, var(--accent) 14%, transparent)',
      }}
    >
      <div className="flex items-center gap-2">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)' }}
          aria-hidden="true"
        />
        <span className="text-[11px] font-mono uppercase tracking-[0.06em]" style={{ color: 'var(--accent2)' }}>
          {t('aiChat.emailCard.confirmedTitle')}
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-[13px] font-medium leading-snug" style={{ color: 'var(--white)' }}>
          {sent.subject}
        </p>
        <p className="text-[12px] font-light leading-relaxed" style={{ color: 'var(--text)' }}>
          {sent.summary}
        </p>
      </div>

      <p className="text-[11px] font-light leading-snug pt-2" style={{ color: 'var(--muted)', borderTop: '1px solid var(--border)' }}>
        {sent.autoReplySent
          ? t('aiChat.emailCard.sentToNote', {
              ownerEmail: CONTACT_EMAIL,
              clientEmail: sent.clientEmail,
            })
          : t('aiChat.emailCard.sentToOwnerOnly', {
              ownerEmail: CONTACT_EMAIL,
            })}
      </p>
    </div>
  )
}

function FailedEmailRetryCard({
  payload,
  onRetry,
}: {
  payload: EmailDispatchPayload
  onRetry: () => Promise<void>
}) {
  const { t } = useTranslation()
  const [retrying, setRetrying] = useState(false)

  const handleClick = async () => {
    if (retrying) return
    setRetrying(true)
    await onRetry()
    setRetrying(false)
  }

  return (
    <div
      className="mt-2.5 w-full max-w-[96%] sm:max-w-[90%] rounded-[16px] p-3.5 flex flex-wrap gap-2"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border-strong)',
      }}
    >
      <button
        type="button"
        disabled={retrying}
        onClick={() => void handleClick()}
        className="min-h-[38px] px-3.5 py-1.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5 disabled:opacity-50"
        style={{ background: 'var(--white)', color: 'var(--on-accent)' }}
      >
        <FaRotateRight size={10} aria-hidden="true" />
        <span>{retrying ? t('aiChat.emailCard.retryingBtn') : t('aiChat.emailCard.retryBtn')}</span>
      </button>
      <a
        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.message)}`}
        className="min-h-[38px] px-3.5 py-1.5 rounded-full text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors hover:border-[var(--accent2)]"
        style={{
          background: 'var(--accent-soft)',
          color: 'var(--accent2)',
          border: '1px solid var(--border-strong)',
        }}
      >
        <FaEnvelope size={10} aria-hidden="true" />
        <span>{t('aiChat.emailCard.directEmailBtn')}</span>
      </a>
    </div>
  )
}

const isDesktopPointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(pointer: fine)').matches &&
  window.innerWidth >= 768

export default function AiChatWorkspace({
  variant,
  isOpen = true,
  onClose,
  onShare,
  onScrollToContact,
  onScrollToFooter,
  onNavigateToPage,
  customWelcome,
  customStarters,
}: AiChatWorkspaceProps) {
  const { t, i18n } = useTranslation()
  const lang: 'es' | 'en' = i18n.language?.startsWith('en') ? 'en' : 'es'
  const isEmbedded = variant === 'embedded'

  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [loadingMode, setLoadingMode] = useState<'chat' | 'calendar' | 'email'>('chat')
  const [activeSource, setActiveSource] = useState<'gemini' | 'local'>(AI_CHAT_ENDPOINT ? 'gemini' : 'local')

  const visitorTz = getVisitorTimezone()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const lastLangRef = useRef(lang)
  const hasUserInteractedRef = useRef(false)

  const makeWelcome = useCallback((): Message => ({
    id: `welcome-${Date.now()}`,
    role: 'assistant',
    content: customWelcome || t('aiChat.initial'),
    suggestions: customStarters || (t('aiChat.starterQuestions', { returnObjects: true }) as string[]),
    source: AI_CHAT_ENDPOINT ? 'gemini' : 'local',
  }), [t, customWelcome, customStarters])

  const scrollToBottom = useCallback(() => {
    const el = scrollContainerRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [])

  // Only scroll the INTERNAL message container (never the outer browser window)
  useEffect(() => {
    if (isEmbedded && messages.length <= 1 && !isLoading) return
    scrollToBottom()
  }, [messages, isLoading, isEmbedded, scrollToBottom])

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

  // Auto-focus ONLY for floating drawer open (never for embedded Contact panel on page load!)
  useEffect(() => {
    if (isEmbedded || !isOpen) return
    const focusTimer = window.setTimeout(() => {
      if (isDesktopPointer()) inputRef.current?.focus({ preventScroll: true })
    }, 150)
    return () => window.clearTimeout(focusTimer)
  }, [isEmbedded, isOpen])

  // Keep focus after reply only when desktop user is actively chatting
  useEffect(() => {
    if (!isOpen || isLoading || !isDesktopPointer()) return
    if (isEmbedded && !hasUserInteractedRef.current) return
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isOpen, isLoading, isEmbedded])

  const sendMessage = useCallback(async (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || isLoading) return

    hasUserInteractedRef.current = true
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
    setLoadingMode(SCHEDULING_INTENT_RE.test(trimmed) ? 'calendar' : 'chat')
    setIsLoading(true)
    if (isDesktopPointer()) {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus({ preventScroll: true })
      })
    }

    try {
      const reply = await askAiAssistant(trimmed, lang, history)
      setActiveSource(reply.source)

      if (reply.emailDispatch) {
        setLoadingMode('email')
        const dispatch = reply.emailDispatch
        const emailResult = await dispatchAiEmailToJuanPablo(dispatch)

        if (emailResult.ok) {
          setMessages((prev) => [
            ...prev,
            {
              id: `ai-${Date.now()}`,
              role: 'assistant',
              content: reply.text,
              source: reply.source,
              sentMessage: {
                clientName: dispatch.clientName,
                clientEmail: dispatch.clientEmail,
                subject: dispatch.subject,
                summary: dispatch.summary,
                autoReplySent: emailResult.autoReplySent,
              },
            },
          ])
        } else {
          setMessages((prev) => [
            ...prev,
            {
              id: `ai-email-err-${Date.now()}`,
              role: 'assistant',
              content: t('aiChat.emailCard.failedText'),
              source: reply.source,
              failedEmailDispatch: dispatch,
            },
          ])
        }
        return
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: reply.text,
          actions: reply.actions,
          suggestions: reply.suggestions,
          source: reply.source,
          ...(reply.calendarSlots ? { calendarSlots: reply.calendarSlots } : {}),
          ...(reply.bookingConfirmation ? { bookingConfirmation: reply.bookingConfirmation } : {}),
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: t('aiChat.errorMessage'),
          actions: [{ label: lang === 'en' ? 'Open WhatsApp' : 'Escribir por WhatsApp', type: 'whatsapp' }],
        },
      ])
    } finally {
      setIsLoading(false)
      setLoadingMode('chat')
    }
  }, [isLoading, messages, lang, t])

  const handleRetryEmail = useCallback(async (messageId: string, payload: EmailDispatchPayload) => {
    const emailResult = await dispatchAiEmailToJuanPablo(payload)
    if (!emailResult.ok) return
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? {
              ...m,
              content:
                lang === 'en'
                  ? `Done, I sent your details to Juan Pablo by email. He will get back to you very soon.`
                  : `Listo, ya le envié esa información a Juan Pablo por correo. Se estará contactando contigo muy pronto.`,
              failedEmailDispatch: undefined,
              sentMessage: {
                clientName: payload.clientName,
                clientEmail: payload.clientEmail,
                subject: payload.subject,
                summary: payload.summary,
                autoReplySent: emailResult.autoReplySent,
              },
            }
          : m,
      ),
    )
  }, [lang])

  const handleSlotBooked = useCallback((sourceMessageId: string, booking: BookingConfirmationPayload) => {
    hasUserInteractedRef.current = true
    setMessages((prev) => [
      ...prev.map((m) => (m.id === sourceMessageId ? { ...m, slotsBooked: true } : m)),
      {
        id: `booked-${Date.now()}`,
        role: 'assistant',
        content:
          lang === 'en'
            ? `Your **Google Meet** call with Juan Pablo is now scheduled. The official invite was sent to **${booking.clientEmail}**.`
            : `Tu reunión por **Google Meet** con Juan Pablo quedó agendada. La invitación oficial fue enviada a **${booking.clientEmail}**.`,
        source: 'gemini',
        bookingConfirmation: booking,
      },
    ])
  }, [lang])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    void sendMessage(input)
  }

  const handleReset = useCallback(() => {
    hasUserInteractedRef.current = true
    setMessages([makeWelcome()])
    setInput('')
    inputRef.current?.focus({ preventScroll: true })
  }, [makeWelcome])

  const handleAction = useCallback((action: AiAction) => {
    switch (action.type) {
      case 'navigate':
        if (action.page) {
          onNavigateToPage?.(action.page)
          onClose?.()
        }
        break
      case 'contact':
        if (isEmbedded) {
          inputRef.current?.focus({ preventScroll: true })
        } else {
          onScrollToContact?.()
          onClose?.()
        }
        break
      case 'footer':
        onScrollToFooter?.()
        onClose?.()
        break
      case 'share':
        onShare?.()
        onClose?.()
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
      case 'schedule':
        void sendMessage(
          lang === 'en'
            ? 'I want to schedule a Google Meet call with Juan Pablo'
            : 'Quiero agendar una reunión por Google Meet con Juan Pablo',
        )
        break
    }
  }, [isEmbedded, onNavigateToPage, onScrollToContact, onScrollToFooter, onShare, onClose, sendMessage, lang])

  const handleSlotSelectScroll = useCallback(() => {
    window.requestAnimationFrame(() => {
      window.setTimeout(scrollToBottom, 60)
    })
  }, [scrollToBottom])

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      {isEmbedded ? (
        <div
          className="flex items-center justify-between gap-2 px-4 py-2.5 shrink-0"
          style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: 'var(--accent2)', boxShadow: '0 0 8px var(--accent2)' }}
              aria-hidden="true"
            />
            <span className="text-[11px] font-mono tracking-[0.04em] truncate" style={{ color: 'var(--muted)' }}>
              {activeSource === 'gemini' && AI_CHAT_ENDPOINT ? t('contact.aiBadge') : t('aiChat.status')}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg transition-colors hover:bg-[var(--bg)] shrink-0"
            style={{ color: 'var(--muted)' }}
            aria-label={t('aiChat.ariaReset')}
            title={t('aiChat.restart')}
          >
            <FaRotateRight size={12} aria-hidden="true" />
          </button>
        </div>
      ) : (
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
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg transition-colors hover:bg-[var(--bg)]"
                style={{ color: 'var(--muted)' }}
                aria-label={t('aiChat.ariaClose')}
              >
                <CloseIcon />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Messages */}
      <div
        ref={scrollContainerRef}
        aria-live="polite"
        className="flex-1 min-h-0 overflow-y-auto px-3 min-[320px]:px-4 py-4 space-y-3"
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

                {msg.actions && msg.actions.length > 0 && (() => {
                  const visibleActions = isEmbedded
                    ? msg.actions.filter((a) => a.type !== 'contact')
                    : msg.actions
                  if (visibleActions.length === 0) return null
                  return (
                    <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5" style={{ borderTop: '1px solid var(--border)' }}>
                      {visibleActions.map((action, idx) => (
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
                  )
                })()}
              </div>

              {msg.role === 'assistant' && msg.calendarSlots && !msg.slotsBooked && (
                <CalendarSlotsCard
                  payload={msg.calendarSlots}
                  lang={lang}
                  visitorTz={visitorTz}
                  onSlotSelect={handleSlotSelectScroll}
                  onBooked={(booking) => handleSlotBooked(msg.id, booking)}
                />
              )}

              {msg.role === 'assistant' && msg.bookingConfirmation && (
                <MeetingConfirmedCard
                  booking={msg.bookingConfirmation}
                  lang={lang}
                  visitorTz={visitorTz}
                />
              )}

              {msg.role === 'assistant' && msg.sentMessage && (
                <MessageSentCard sent={msg.sentMessage} />
              )}

              {msg.role === 'assistant' && msg.failedEmailDispatch && (
                <FailedEmailRetryCard
                  payload={msg.failedEmailDispatch}
                  onRetry={() => handleRetryEmail(msg.id, msg.failedEmailDispatch!)}
                />
              )}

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
              <span className="text-xs font-light" style={{ color: 'var(--muted)' }}>
                {loadingMode === 'calendar'
                  ? t('aiChat.checkingCalendar')
                  : loadingMode === 'email'
                    ? t('aiChat.sendingEmail')
                    : t('aiChat.typing')}
              </span>
              <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--accent2)', animationDelay: '300ms' }} />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className={`px-3 min-[320px]:px-4 pt-2.5 shrink-0 ${isEmbedded ? 'pb-3' : 'pb-[max(0.75rem,env(safe-area-inset-bottom))]'}`}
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
        <p className="text-[10px] font-light text-center mt-1.5" style={{ color: 'var(--muted)' }}>
          {t('aiChat.privacyNote')}
          {isEmbedded && (
            <>
              {' · '}
              <Link
                to="/privacidad"
                state={{ returnToContact: true }}
                className="underline decoration-[var(--accent2)] decoration-1 underline-offset-2"
                style={{ color: 'var(--text)' }}
              >
                {t('contact.privacyConsentLink')}
              </Link>
            </>
          )}
        </p>
      </form>
    </div>
  )
}
