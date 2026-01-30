import { useEffect, useRef, type RefObject } from 'react'

/**
 * Hook que replica o comportamento do react-use-scroll-snap:
 * após o usuário parar de rolar (após `delay` ms), faz snap suave para a seção mais próxima.
 */
export function useScrollSnap(
  options: {
    ref: RefObject<HTMLElement | null>
    duration?: number
    delay?: number
  }
) {
  const { ref, duration = 300, delay = 100 } = options
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isScrollingRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const getSnapChildren = (): HTMLElement[] => {
      return Array.from(el.children).filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement &&
          (child.classList.contains('snap-start') || child.classList.contains('snap-center'))
      ) as HTMLElement[]
    }

    const snapToNearest = () => {
      const children = getSnapChildren()
      if (children.length === 0) return

      const scrollTop = el.scrollTop
      const viewportHeight = el.clientHeight

      let nearest = children[0]
      let nearestDist = Infinity

      for (const child of children) {
        const top = child.offsetTop
        const mid = top + child.offsetHeight / 2
        const dist = Math.abs(mid - (scrollTop + viewportHeight / 2))
        if (dist < nearestDist) {
          nearestDist = dist
          nearest = child
        }
      }

      const targetTop = Math.max(0, nearest.offsetTop)
      if (el.scrollTop === targetTop) return

      isScrollingRef.current = true
      el.scrollTo({ top: targetTop, behavior: 'smooth' })

      const done = () => {
        isScrollingRef.current = false
      }
      const t = setTimeout(done, duration)
      return () => clearTimeout(t)
    }

    const scheduleSnap = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null
        if (!isScrollingRef.current) snapToNearest()
      }, delay)
    }

    el.addEventListener('scroll', scheduleSnap, { passive: true })
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      el.removeEventListener('scroll', scheduleSnap)
    }
  }, [ref, duration, delay])
}
