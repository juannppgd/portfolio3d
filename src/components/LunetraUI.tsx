/**
 * Lunetra-inspired architectural UI primitives:
 * - BrandMark: asymmetric 6-stroke radial crosshair mark
 * - CornerCrosshairs: 4 delicate Swiss "+" corner ticks
 * - PillArrow: circular chevron badge for capsule CTAs
 * - StatusDot: luminous indicator dot with soft sapphire halo
 */

export function BrandMark({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="12" y1="2.5" x2="12" y2="8.5" />
      <line x1="12" y1="15.5" x2="12" y2="21.5" />
      <line x1="2.5" y1="12" x2="8.5" y2="12" />
      <line x1="5.3" y1="5.3" x2="9.4" y2="9.4" />
      <line x1="18.7" y1="5.3" x2="14.6" y2="9.4" />
      <line x1="5.3" y1="18.7" x2="9.4" y2="14.6" />
      {/* Detached precision tick in open bottom-right quadrant */}
      <circle cx="17.8" cy="17.2" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function CornerCrosshairs({ className = '' }: { className?: string }) {
  const tickClass = 'pointer-events-none absolute w-[9px] h-[9px] select-none'
  const tickStyle = { color: 'var(--accent2)', opacity: 0.45 } as const

  const Cross = ({ pos }: { pos: string }) => (
    <svg
      aria-hidden="true"
      viewBox="0 0 9 9"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`${tickClass} ${pos} ${className}`}
      style={tickStyle}
    >
      <line x1="4.5" y1="0" x2="4.5" y2="9" />
      <line x1="0" y1="4.5" x2="9" y2="4.5" />
    </svg>
  )

  return (
    <>
      <Cross pos="-top-[4.5px] -left-[4.5px]" />
      <Cross pos="-top-[4.5px] -right-[4.5px]" />
      <Cross pos="-bottom-[4.5px] -left-[4.5px]" />
      <Cross pos="-bottom-[4.5px] -right-[4.5px]" />
    </>
  )
}

export function PillArrow({
  inverted = false,
  className = '',
}: {
  inverted?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}
      style={
        inverted
          ? { background: 'var(--bg)', color: 'var(--white)' }
          : { background: 'var(--white)', color: 'var(--on-accent)' }
      }
    >
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </span>
  )
}

export function StatusDot({
  pulse = false,
  size = 6,
  className = '',
}: {
  pulse?: boolean
  size?: number
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block rounded-full shrink-0 ${pulse ? 'animate-pulse' : ''} ${className}`}
      style={{
        width: size,
        height: size,
        background: 'var(--accent2)',
        boxShadow: '0 0 10px color-mix(in srgb, var(--accent2) 70%, transparent)',
      }}
    />
  )
}
