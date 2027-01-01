import { useEffect, useState } from 'react'

const SECTION_IDS = ['about', 'servicios', 'conocimientos', 'faq', 'contacto']

export function useActiveSection(active = true) {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    if (!active) {
      setCurrent('')
      return
    }

    const visible = new Map<string, number>()
    let observer: IntersectionObserver | null = null

    const attach = () => {
      const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
      if (!elements.length) return false

      observer?.disconnect()
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visible.set(entry.target.id, entry.intersectionRatio)
            } else {
              visible.delete(entry.target.id)
            }
          })

          let bestId = ''
          let bestRatio = 0
          visible.forEach((ratio, id) => {
            if (ratio > bestRatio) {
              bestRatio = ratio
              bestId = id
            }
          })
          if (bestId) setCurrent(bestId)
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] },
      )

      elements.forEach((el) => observer?.observe(el))
      return elements.length === SECTION_IDS.length
    }

    attach()
    const timer = window.setTimeout(attach, 600)
    const timer2 = window.setTimeout(attach, 1500)

    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(timer2)
      observer?.disconnect()
    }
  }, [active])

  return current
}
