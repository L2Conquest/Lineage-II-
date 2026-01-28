import { useState } from 'react'

interface HeaderProps {
  isLoggedIn?: boolean
  onDashboardClick?: () => void
}

function Header({ isLoggedIn = false, onDashboardClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#inicio' },
    { name: 'Server Info', href: '#informacoes' },
  ]

  const handleLinkClick = (href: string) => {
    setIsMenuOpen(false)
    
    // If logged in and clicking Dashboard, trigger dashboard access
    if (href === '#account' && isLoggedIn && onDashboardClick) {
      onDashboardClick()
      return
    }
    
    window.location.hash = href
    // Force scroll to element
    setTimeout(() => {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  return (
    <header 
      className="sticky top-0 z-50 text-white backdrop-blur-sm header-transparent"
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0)',
        background: 'transparent',
        backgroundImage: 'none'
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <img
                src="/logo-aegis.png"
                alt="L2 Aegis Logo"
                className="h-16 w-auto object-contain"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(link.href)
                }}
                className="px-4 py-2 rounded-md text-sm font-medium border border-transparent hover:border-white/50 hover:text-white hover:bg-dark-2 transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
            {/* Install Aegis Button */}
            <a
              href="#downloads"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick('#downloads')
              }}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#21B36C] text-white hover:bg-[#1a8f55] transition-all duration-200 ml-2"
            >
              Install Aegis
            </a>
            {/* Account Button */}
            <a
              href="#account"
              onClick={(e) => {
                e.preventDefault()
                handleLinkClick('#account')
              }}
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#7060FF] text-white hover:bg-[#5a4dd9] transition-all duration-200 ml-2"
            >
              {isLoggedIn ? 'Dashboard' : 'Account'}
            </a>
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
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 rounded-md text-sm font-medium border border-transparent hover:border-white/50 hover:text-white hover:bg-dark-2 transition-all duration-200"
                  onClick={(e) => {
                    e.preventDefault()
                    handleLinkClick(link.href)
                  }}
                >
                  {link.name}
                </a>
              ))}
              {/* Install Aegis Button */}
              <a
                href="#downloads"
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick('#downloads')
                }}
                className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#21B36C] text-white hover:bg-[#1a8f55] transition-all duration-200 mt-2"
              >
                Install Aegis
              </a>
              {/* Account Button */}
              <a
                href="#account"
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick('#account')
                }}
                className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#7060FF] text-white hover:bg-[#5a4dd9] transition-all duration-200 mt-2"
              >
                {isLoggedIn ? 'Dashboard' : 'Account'}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
