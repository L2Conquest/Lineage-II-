import { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Downloads from './components/Downloads'
import InformacoesServidor from './components/InformacoesServidor'
import TopServer from './components/TopServer'
import Account from './components/Account'
import Dashboard from './components/Dashboard'
import Regras from './components/Regras'
import Footer from './components/Footer'
import SocialIcons from './components/SocialIcons'
import {
  getScrollTopToCenterSection,
  getNearestSection,
  getAdjacentSection,
} from './utils/smoothScroll'

const LERP_FACTOR = 1
const WHEEL_SNAP_DELAY_MS = 500
const WHEEL_SECTION_COOLDOWN_MS = 100

/** Verifica se o alvo está dentro de um elemento que corresponde ao seletor. */
function isInsideElement(target: Element, selector: string): boolean {
  let el: Element | null = target
  while (el) {
    if (el.matches?.(selector)) return true
    el = el.parentElement
  }
  return false
}

/** Verifica se o alvo está dentro de um elemento com scroll próprio. */
function isInsideScrollableElement(target: Element, main: HTMLElement | null): boolean {
  if (!main) return false
  let el: Element | null = target
  while (el && el !== main) {
    if (el instanceof HTMLElement) {
      const style = getComputedStyle(el)
      const overflowY = style.overflowY
      if ((overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight) {
        return true
      }
    }
    el = el.parentElement
  }
  return false
}

function App() {
  const mainRef = useRef<HTMLElement>(null)
  const targetScrollRef = useRef(0)
  const apiBaseUrl = import.meta.env.VITE_TOP_SERVER_API_BASE_URL || '/api'

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [accountName, setAccountName] = useState('')
  const [showDashboard, setShowDashboard] = useState(false)
  const [showRegras, setShowRegras] = useState(() => window.location.hash === '#regras')
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches)

  const getAuthHeaders = (): Record<string, string> => {
    const headers: Record<string, string> = {}
    if (typeof window === 'undefined') return headers
    const token = window.localStorage.getItem('authToken')
    if (token) headers.Authorization = `Bearer ${token}`
    return headers
  }

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const handler = () => setIsMobile(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const scrollToSection = (href: string) => {
    const main = mainRef.current
    const element = document.querySelector(href) as HTMLElement | null
    if (!main || !element) return
    if (isMobile) {
      element.scrollIntoView({ behavior: 'auto', block: 'start' })
      return
    }
    targetScrollRef.current = getScrollTopToCenterSection(main, element)
  }

  // Scroll suave contínuo: RAF lerp + wheel + snap ao parar (apenas desktop; no mobile scroll livre) — só na página principal
  useEffect(() => {
    if (showDashboard && isLoggedIn) return
    if (showRegras) return
    if (isMobile) return
    const main = mainRef.current
    if (!main) return

    targetScrollRef.current = main.scrollTop
    let rafId: number
    let snapTimeoutId: ReturnType<typeof setTimeout>
    let lastTouchY = 0
    let lastWheelSectionTime = 0
    let lastTouchInsideInformacoes = false

    const scheduleSnap = () => {
      clearTimeout(snapTimeoutId)
      snapTimeoutId = setTimeout(() => {
        const el = mainRef.current
        if (!el) return
        const nearest = getNearestSection(el)
        if (nearest) {
          targetScrollRef.current = getScrollTopToCenterSection(el, nearest)
        }
      }, WHEEL_SNAP_DELAY_MS)
    }

    const clampTarget = (value: number) => {
      const m = mainRef.current
      if (!m) return value
      const max = Math.max(0, m.scrollHeight - m.clientHeight)
      return Math.max(0, Math.min(max, value))
    }

    const onWheel = (e: WheelEvent) => {
      const m = mainRef.current
      if (!m) return
      if (isInsideElement(e.target as Element, '#informacoes') && isInsideScrollableElement(e.target as Element, m)) return
      if (isInsideScrollableElement(e.target as Element, m)) return
      e.preventDefault()
      const now = Date.now()
      if (now - lastWheelSectionTime < WHEEL_SECTION_COOLDOWN_MS) return
      lastWheelSectionTime = now
      const direction: 1 | -1 = e.deltaY > 0 ? 1 : -1
      const nextSection = getAdjacentSection(m, direction)
      if (nextSection) {
        targetScrollRef.current = getScrollTopToCenterSection(m, nextSection)
      }
    }

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY
        lastTouchInsideInformacoes = isInsideElement(e.target as Element, '#informacoes')
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return
      const m = mainRef.current
      if (isInsideElement(e.target as Element, '#informacoes') && isInsideScrollableElement(e.target as Element, m)) return
      if (isInsideScrollableElement(e.target as Element, m)) return
      const clientY = e.touches[0].clientY
      const deltaY = lastTouchY - clientY
      lastTouchY = clientY
      targetScrollRef.current = clampTarget(targetScrollRef.current + deltaY)
      e.preventDefault()
    }

    const onTouchEnd = () => {
      if (!lastTouchInsideInformacoes) scheduleSnap()
    }

    const step = () => {
      const el = mainRef.current
      if (!el) {
        rafId = requestAnimationFrame(step)
        return
      }
      const max = Math.max(0, el.scrollHeight - el.clientHeight)
      const target = Math.max(0, Math.min(max, targetScrollRef.current))
      const current = el.scrollTop
      const diff = target - current
      if (Math.abs(diff) > 0.5) {
        el.scrollTop = current + diff * LERP_FACTOR
      }
      rafId = requestAnimationFrame(step)
    }

    // Sincroniza target com a posição real quando o usuário interage com a barra de scroll (arrastar, setas)
    const onMainScroll = () => {
      const el = mainRef.current
      if (el) targetScrollRef.current = el.scrollTop
    }
    main.addEventListener('scroll', onMainScroll, { passive: true })

    document.body.addEventListener('wheel', onWheel, { passive: false })
    document.body.addEventListener('touchstart', onTouchStart, { passive: true })
    document.body.addEventListener('touchmove', onTouchMove, { passive: false })
    document.body.addEventListener('touchend', onTouchEnd, { passive: true })

    rafId = requestAnimationFrame(step)

    return () => {
      main.removeEventListener('scroll', onMainScroll)
      document.body.removeEventListener('wheel', onWheel)
      document.body.removeEventListener('touchstart', onTouchStart)
      document.body.removeEventListener('touchmove', onTouchMove)
      document.body.removeEventListener('touchend', onTouchEnd)
      cancelAnimationFrame(rafId)
      clearTimeout(snapTimeoutId)
    }
  }, [showDashboard, showRegras, isLoggedIn, isMobile])

  useEffect(() => {
    let mounted = true
    async function restoreSession() {
      try {
        const response = await fetch(`${apiBaseUrl}/auth/me`, {
          method: 'GET',
          credentials: 'include',
          headers: getAuthHeaders(),
        })
        if (!response.ok) return
        const payload = await response.json().catch(() => null)
        if (!mounted || !payload?.authenticated) return
        setIsLoggedIn(true)
        setAccountName(payload?.login || payload?.email || 'User')
      } catch {
        // silently ignore when session does not exist
      }
    }
    restoreSession()
    return () => {
      mounted = false
    }
  }, [apiBaseUrl])

  const handleLogin = (name: string) => {
    setAccountName(name)
    setIsLoggedIn(true)
    // Redirect to dashboard after login
    setShowDashboard(true)
  }

  const handleLogout = async () => {
    try {
      await fetch(`${apiBaseUrl}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: getAuthHeaders(),
      })
    } catch {
      // always clear local state even on network failure
    }
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('authToken')
    }
    setIsLoggedIn(false)
    setAccountName('')
    setShowDashboard(false)
    window.location.hash = ''
    // Scroll to top when logging out
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleAccessDashboard = () => {
    setShowDashboard(true)
    window.location.hash = '#dashboard'
  }

  // Handle hash changes for navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      setShowRegras(hash === '#regras')
      if (hash === '#account' && isLoggedIn) {
        setShowDashboard(true)
      } else if (hash === '#dashboard' && isLoggedIn) {
        setShowDashboard(true)
      } else if (hash === '#account' && !isLoggedIn) {
        setShowDashboard(false)
      } else if (hash === '#regras') {
        setShowDashboard(false)
      } else if (hash && hash !== '#account' && hash !== '#dashboard') {
        setShowDashboard(false)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    handleHashChange() // Check initial hash

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [isLoggedIn])

  // Ao exibir a página principal com hash de seção, rolar até a seção
  useEffect(() => {
    if (showDashboard || showRegras || isMobile) return
    const hash = window.location.hash
    if (hash && mainRef.current) {
      const el = document.querySelector(hash) as HTMLElement | null
      if (el) scrollToSection(hash)
    }
  }, [showDashboard, showRegras, isMobile])

  // If showing Regras page (hash #regras)
  if (showRegras) {
    return (
      <div className="h-screen bg-dark-2 flex flex-col overflow-hidden">
        <Header isLoggedIn={isLoggedIn} onDashboardClick={handleAccessDashboard} onScrollToSection={scrollToSection} />
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth bg-dark-2">
          <Regras />
          <Footer />
        </main>
      </div>
    )
  }

  // If showing dashboard, render it as a separate page
  if (showDashboard && isLoggedIn) {
    return (
      <div className="h-screen bg-[#1A1A1A] overflow-hidden flex flex-col">
        <Header isLoggedIn={isLoggedIn} onDashboardClick={handleAccessDashboard} />
        <main className="flex-1 overflow-y-auto scroll-smooth bg-[#1A1A1A]">
          <Dashboard accountName={accountName} onLogout={handleLogout} />
          <Footer />
        </main>
      </div>
    )
  }

  // Main page: no desktop scroll suave; no mobile scroll livre (overflow nativo)
  return (
    <div className="relative h-screen overflow-hidden bg-[#1A1A1A]">
      <main
        ref={mainRef}
        className={`absolute inset-0 overflow-x-hidden bg-[#1A1A1A] ${isMobile ? 'overflow-y-auto overscroll-y-auto touch-pan-y' : 'overflow-y-scroll'}`}
      >
        <Hero />
        <InformacoesServidor />
        <TopServer />
        <Downloads />
        <Account 
          onLogin={handleLogin} 
          isLoggedIn={isLoggedIn}
          onAccessDashboard={handleAccessDashboard}
        />
        <Footer onNavigate={scrollToSection} />
      </main>
      <div className="absolute top-0 left-0 right-0 z-50 pointer-events-none [&>*]:pointer-events-auto">
        <Header isLoggedIn={isLoggedIn} onDashboardClick={handleAccessDashboard} onScrollToSection={scrollToSection} />
      </div>
      <SocialIcons />
    </div>
  )
}

export default App
