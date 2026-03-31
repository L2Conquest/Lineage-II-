interface FooterProps {
  onNavigate?: (href: string) => void
}

const Footer = ({ onNavigate }: FooterProps) => {
  const currentYear = new Date().getFullYear()

  const pageLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Server Info', href: '#informacoes' },
    { label: 'Top Server', href: '#top-server' },
    { label: 'Downloads', href: '#downloads' },
    { label: 'Account', href: '#account' },
    { label: 'Regras', href: '#regras' },
  ]

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    window.location.hash = href
    if (onNavigate) onNavigate(href)
    else {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-dark-2 border-t border-dark-3 text-white/80 py-6 mt-auto">
      <div className="max-w-5xl mx-auto px-4">
        {/* Links das páginas */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-4">
          {pageLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleLinkClick(e, href)}
              className="text-sm font-medium text-white/80 hover:text-gold transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Copyright e créditos */}
        <div className="border-t border-dark-3 pt-4 flex flex-col items-center gap-2 text-xs text-white/60">
          <p>© {currentYear} L2 Aegis. Todos os direitos reservados.</p>
          <p className="text-white/70">
            Need Help?{' '}
            <a href="mailto:support@aegis.org" className="text-gold/90 hover:text-gold-light transition-colors">
              support@aegis.org
            </a>
          </p>
          <p className="flex items-center gap-1.5 flex-wrap justify-center">
            <span>Desenvolvido com</span>
            <svg className="w-3.5 h-3.5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
              <path
                fillRule="evenodd"
                d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                clipRule="evenodd"
              />
            </svg>
            <span>por</span>
            <a
              href="https://github.com/DEVinFreire"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/90 hover:text-gold-light font-medium transition-colors"
              aria-label="DevInFreire GitHub"
            >
              DevInFreire
            </a>
          </p>
        </div>

        {/* DevInFreire discreto: logo + links pequenos */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 opacity-70">
          <img
            src="/logodevinfreire.png"
            alt="DevInFreire"
            className="h-5 w-auto object-contain"
          />
          <a
            href="https://github.com/DEVinFreire"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-gold transition-colors duration-200"
            aria-label="GitHub DevInFreire"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a
            href="https://wa.me/5585999210922"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 hover:text-gold transition-colors duration-200"
            aria-label="WhatsApp DevInFreire"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
