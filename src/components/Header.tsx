import { useState } from 'react'

interface HeaderProps {
  isLoggedIn?: boolean
  onDashboardClick?: () => void
  onScrollToSection?: (href: string) => void
}

function Header({ isLoggedIn = false, onDashboardClick, onScrollToSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [activeItem, setActiveItem] = useState<string | null>(null)

  const navItems = [
    { name: 'Início', href: '#inicio', type: 'link' as const },
    { name: 'Informações', href: '#informacoes', type: 'link' as const },
    { name: 'Ranking', href: '#top-server', type: 'link' as const },
    { name: 'Downloads', href: '#downloads', type: 'install' as const },
    { name: 'Account', href: '#account', type: 'account' as const },
  ]

  const handleLinkClick = (href: string, name: string) => {
    setIsMenuOpen(false)
    setActiveItem(name)
    if (href === '#account' && isLoggedIn && onDashboardClick) {
      onDashboardClick()
      return
    }
    window.location.hash = href
    if (onScrollToSection) {
      onScrollToSection(href)
    } else {
      const element = document.querySelector(href)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const whiteBtnStyle = (name: string) => {
    const isActive = hoveredItem === name || activeItem === name
    return {
      background: isActive
        ? 'linear-gradient(180deg, #FFF8E8 0%, #F5DFA0 100%)'
        : 'linear-gradient(180deg, #FFFFFF 0%, #F0E8D0 100%)',
      boxShadow: isActive
        ? '0 0 12px rgba(200,168,75,0.6), 0 2px 8px rgba(0,0,0,0.2)'
        : '0 2px 8px rgba(0,0,0,0.15), inset 0 1px 0px rgba(255,255,255,0.9)',
      border: isActive ? '1px solid #A87820' : '1px solid #C8A84B',
      color: '#8B6010',
      transform: hoveredItem === name ? 'translateY(-1px)' : 'translateY(0)',
      transition: 'all 0.2s ease',
    }
  }

  const goldBtnStyle = (name: string) => {
    const isHovered = hoveredItem === name
    return {
      background: isHovered
        ? 'linear-gradient(180deg, #FFF0A0 0%, #EDD060 40%, #C09020 65%, #EDD060 85%, #FFF0A0 100%)'
        : 'linear-gradient(180deg, #F5EAA0 0%, #DEBB50 40%, #A87820 65%, #DEBB50 85%, #F5EAA0 100%)',
      boxShadow: isHovered
        ? '0 0 14px rgba(220,180,50,0.7), 0 4px 10px rgba(0,0,0,0.3)'
        : '0 2px 8px rgba(0,0,0,0.25), inset 0 1px 0px rgba(255,245,150,0.6)',
      border: isHovered ? '1px solid #9A6500' : '1px solid #7A5500',
      color: '#2a1500',
      transform: isHovered ? 'translateY(-1px)' : 'translateY(0)',
      transition: 'all 0.2s ease',
    }
  }

  return (
    <>
    <header 
      className="sticky top-0 z-50 header-transparent"
      style={{ backgroundColor: 'transparent', background: 'transparent', backgroundImage: 'none', border: 'none', boxShadow: 'none' }}
    >
      <div className="w-full px-3 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center min-w-0">
            <div className="flex-shrink-0">
              <img
                src="/img/Logo-eregion.png"
                alt="L2 Eregion Logo"
                className="h-40 sm:h-56 w-auto object-contain max-w-[500px] sm:max-w-none"
                style={{ marginTop: '60px' }}
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2 mr-16">
            {navItems.map((item) => (
              item.type === 'install' ? (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(item.href, item.name) }}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="px-3 py-1 rounded-full font-cinzel text-sm font-medium tracking-wide cursor-pointer"
                  style={goldBtnStyle(item.name)}
                >
                  {item.name}
                </a>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(item.href, item.name) }}
                  onMouseEnter={() => setHoveredItem(item.name)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="px-3 py-1 rounded-full font-cinzel text-sm font-medium tracking-wide cursor-pointer"
                  style={whiteBtnStyle(item.name)}
                >
                  {item.type === 'account' ? (isLoggedIn ? 'Dashboard' : item.name) : item.name}
                </a>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md border border-white/30 hover:border-white hover:bg-white/10 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 bg-black/60 rounded-lg p-3">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                item.type === 'install' ? (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(item.href, item.name) }}
                    className="px-5 py-2 rounded-full font-cinzel text-sm font-medium text-center"
                    style={{ background: 'linear-gradient(180deg, #F5EAA0 0%, #DEBB50 40%, #A87820 65%, #DEBB50 85%, #F5EAA0 100%)', border: '1px solid #7A5500', color: '#2a1500' }}
                  >
                    {item.name}
                  </a>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(item.href, item.name) }}
                    className="px-5 py-2 rounded-full font-cinzel text-sm font-medium text-center"
                    style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F0E8D0 100%)', border: '1px solid #C8A84B', color: '#8B6010' }}
                  >
                    {item.type === 'account' ? (isLoggedIn ? 'Dashboard' : item.name) : item.name}
                  </a>
                )
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
    </>
  )
}

export default Header
