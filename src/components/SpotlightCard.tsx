import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  glow?: string
  id?: string
}

/**
 * Zero-re-render cursor-following radial spotlight card.
 * Updates CSS custom properties directly on the DOM node for 60fps hover sheen.
 */
export default function SpotlightCard({
  children,
  className = '',
  style,
  glow,
  id,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      id={id}
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight-card relative overflow-hidden ${className}`}
      style={
        glow
          ? ({ ...style, '--spot-glow': glow } as CSSProperties)
          : style
      }
    >
      <div aria-hidden="true" className="spotlight-surface pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
