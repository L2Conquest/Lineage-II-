import { useState } from 'react'

interface HeaderProps {
  isLoggedIn?: boolean
  onDashboardClick?: () => void
  onScrollToSection?: (href: string) => void
}

function Header({ isLoggedIn = false, onDashboardClick, onScrollToSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: 'Home', href: '#inicio', type: 'link' as const },
    { name: 'Server Info', href: '#informacoes', type: 'link' as const },
    { name: 'Top Server', href: '#top-server', type: 'link' as const },
    { name: 'Downloads', href: '#downloads', type: 'install' as const },
    { name: 'Account', href: '#account', type: 'account' as const },
  ]

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false)
    
    // If logged in and clicking Dashboard, trigger dashboard access
    if (href === '#account' && isLoggedIn && onDashboardClick) {
      onDashboardClick()
      return
    }
    
    window.location.hash = href
    // Scroll suave no container principal (estilo L2 Reborn)
    if (onScrollToSection) {
      onScrollToSection(href)
    } else {
      const element = document.querySelector(href)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header 
      className="sticky top-0 z-50 text-white header-transparent"
      style={{ 
        backgroundColor: 'transparent',
        background: 'transparent',
        backgroundImage: 'none',
        border: 'none',
        boxShadow: 'none',
      }}
    >
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center min-w-0">
            <div className="flex-shrink-0">
              <img
                src="/img/logo-aegis.png"
                alt="L2 Aegis Logo"
                className="h-12 sm:h-16 w-auto object-contain max-w-[140px] sm:max-w-none"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              item.type === 'link' ? (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.href)
                  }}
                  className="px-4 py-2 rounded-md text-sm font-medium border border-transparent hover:border-white/50 hover:text-white hover:bg-dark-2 transition-all duration-200"
                >
                  {item.name}
                </a>
              ) : item.type === 'install' ? (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.href)
                  }}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#21B36C] text-white hover:bg-[#1a8f55] transition-all duration-200 ml-2"
                >
                  {item.name}
                </a>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(item.href)
                  }}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#7060FF] text-white hover:bg-[#5a4dd9] transition-all duration-200 ml-2"
                >
                  {isLoggedIn ? 'Dashboard' : item.name}
                </a>
              )
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md border border-white/30 hover:border-white hover:text-white hover:bg-dark-2 transition-all"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => (
                item.type === 'link' ? (
                  <a
                    key={item.name}
                    href={item.href}
                    className="px-4 py-2 rounded-md text-sm font-medium border border-transparent hover:border-white/50 hover:text-white hover:bg-dark-2 transition-all duration-200"
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.href)
                    }}
                  >
                    {item.name}
                  </a>
                ) : item.type === 'install' ? (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.href)
                    }}
                    className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#21B36C] text-white hover:bg-[#1a8f55] transition-all duration-200 mt-2"
                  >
                    {item.name}
                  </a>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.href)
                    }}
                    className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#7060FF] text-white hover:bg-[#5a4dd9] transition-all duration-200 mt-2"
                  >
                    {isLoggedIn ? 'Dashboard' : item.name}
                  </a>
                )
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
