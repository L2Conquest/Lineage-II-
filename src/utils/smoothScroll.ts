/**
 * Easing: ease-in-out cúbico (suave no início e no fim)
 */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Anima o scroll do elemento até `targetScrollTop` em `durationMs` ms,
 * com easing suave (ease-in-out cúbico).
 */
export function smoothScrollTo(
  element: HTMLElement,
  targetScrollTop: number,
  durationMs: number = 1200,
  onComplete?: () => void
): void {
  const start = element.scrollTop
  const distance = targetScrollTop - start
  const startTime = performance.now()

  function step(now: number) {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / durationMs, 1)
    const eased = easeInOutCubic(progress)
    element.scrollTop = start + distance * eased
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      onComplete?.()
    }
  }

  requestAnimationFrame(step)
}

/**
 * Retorna o scrollTop que centraliza a seção no viewport do container.
 */
export function getScrollTopToCenterSection(
  container: HTMLElement,
  section: HTMLElement
): number {
  const viewportHeight = container.clientHeight
  const sectionHeight = section.offsetHeight
  const sectionTop = section.offsetTop
  // Centralizar: centro da seção alinhado ao centro do viewport
  const target = sectionTop - viewportHeight / 2 + sectionHeight / 2
  const maxScroll = container.scrollHeight - viewportHeight
  return Math.max(0, Math.min(target, maxScroll))
}

/**
 * Retorna a seção filha do container cujo centro está mais próximo do centro do viewport.
 */
export function getNearestSection(container: HTMLElement): HTMLElement | null {
  const sections = Array.from(container.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement
  )
  if (sections.length === 0) return null
  const viewportCenter = container.scrollTop + container.clientHeight / 2
  let nearest = sections[0]
  let nearestDist = Infinity
  for (const section of sections) {
    const sectionCenter = section.offsetTop + section.offsetHeight / 2
    const dist = Math.abs(sectionCenter - viewportCenter)
    if (dist < nearestDist) {
      nearestDist = dist
      nearest = section
    }
  }
  return nearest
}

/**
 * Retorna a seção anterior (-1) ou próxima (+1) em relação à mais próxima do viewport.
 */
export function getAdjacentSection(
  container: HTMLElement,
  direction: 1 | -1
): HTMLElement | null {
  const sections = Array.from(container.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement
  )
  if (sections.length === 0) return null
  const current = getNearestSection(container)
  if (!current) return null
  const idx = sections.indexOf(current)
  if (idx === -1) return null
  const nextIdx = direction > 0
    ? Math.min(idx + 1, sections.length - 1)
    : Math.max(idx - 1, 0)
  return sections[nextIdx]
}
